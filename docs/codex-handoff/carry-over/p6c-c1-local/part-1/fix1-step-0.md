# Fix1 review — R2

Authority: 1a82eb94cc9b1ddea861d4673acfbaf621038f5c; owner: “Giữ một PR C1”.

Only session-records.ts and five new C1_P06 cases in item-records.test.ts change. No existing assertion, accepted save, error reference, timeout or budget changes. The previous full-suite D306 timeout is the measured regression; R2 explicitly releases C1_P06 without RED because it protects existing error behavior.

The row-placement rules and ordering are unchanged. The success path validates the completed item state, removing per-row scans. For rejected states without workshops, it rebuilds a fresh set of lists row by row to preserve the first bad row, including two-fault cases. Workshop failures still throw directly, matching the previous behavior. Final validation is retained. No input record is changed: the city was cloned before list reconstruction.

Expected final tree: bd664c60f6efc1bdd73b5175298b494fd3cde7e1.

```diff
diff --git a/packages/persistence/src/__tests__/item-records.test.ts b/packages/persistence/src/__tests__/item-records.test.ts
index 1cb1c0a4..e37264fe 100644
--- a/packages/persistence/src/__tests__/item-records.test.ts
+++ b/packages/persistence/src/__tests__/item-records.test.ts
@@ -24,6 +24,19 @@ it('rejects unknown place with StoreRecordError ref items:item:1',()=>{
  let error:unknown;try{recordsToSession(rows);}catch(e){error=e;}
  expect(error).toBeInstanceOf(StoreRecordError);expect((error as StoreRecordError).ref).toBe('items:item:1');
 });
+it.each([
+ ['a refused place alone',{5:{defId:'common-weapon',place:'void'}},7,'items:item:5'],
+ ['a wrong list alone',{2:{defId:'heal-potion-1',place:'inventory'}},7,'items:item:2'],
+ ['a wrong list before a refused place',{2:{defId:'heal-potion-1',place:'inventory'},5:{defId:'common-weapon',place:'void'}},7,'items:item:2'],
+ ['a refused place before a wrong list',{2:{defId:'rare-top',place:'void'},4:{defId:'epic-top',place:'consumables'}},7,'items:item:2'],
+ ['a next item id below the stored ids',{},4,'items:item:4'],
+] as const)('C1_P06 names the first bad item row: %s',(_,changes,nextItemId,ref)=>{
+ const rows=sessionToRecords('main',stocked());
+ for(const [id,value] of Object.entries(changes))Object.assign(rows.find(r=>r.id==='item:'+id)!,{value});
+ Object.assign((rows.find(r=>r.table==='city')!.value as {society:{items:object}}).society.items,{nextItemId});
+ let error:unknown;try{recordsToSession(rows);}catch(e){error=e;}
+ expect(error).toBeInstanceOf(StoreRecordError);expect((error as StoreRecordError).ref).toBe(ref);
+});
 it('reads historical v7 records without changing bytes and refuses checkpoint import unchanged',()=>{
  const bytes=readFileSync(new URL('./fixtures/society-v7/life-new-game.json',import.meta.url),'utf8'),s=JSON.parse(bytes).state,before=structuredClone(s);
  expect(recordsToSession(sessionToRecords('main',s))).toEqual(s);expect(s).toEqual(before);
diff --git a/packages/persistence/src/session-records.ts b/packages/persistence/src/session-records.ts
index 601e74a4..b40d53ce 100644
--- a/packages/persistence/src/session-records.ts
+++ b/packages/persistence/src/session-records.ts
@@ -154,7 +154,7 @@ export function recordsToSession(records: StoredRecord[]): CharacterLifeSessionS
       items.workshops=workshops as unknown as ItemsState['workshops'];
     }
     const characterIds=records.filter(r=>r.table==='characters').map(r=>r.id);
-    for(const r of [...itemRows].sort((a,b)=>Number(a.id.slice(5))-Number(b.id.slice(5)))){
+    const place=(r:StoredRecord)=>{
       const value=r.value;
       if(!/^item:[1-9]\d*$/.test(r.id)||!Number.isSafeInteger(Number(r.id.slice(5)))||!hasWeeklyKeys(value,['defId','place'])||typeof value.defId!=='string'||!Object.hasOwn(ITEM_CATALOG,value.defId)||typeof value.place!=='string')bad(r);
       const v=value as {defId:string;place:string},item={id:Number(r.id.slice(5)),defId:v.defId};
@@ -183,7 +183,14 @@ export function recordsToSession(records: StoredRecord[]): CharacterLifeSessionS
         if(Object.hasOwn(worn,slot))bad(r);
         Object.assign(worn,{[slot]:item});
       }
-      if(!items.workshops&&!isItemsState(items,characterIds))bad(r);
+    };
+    const rows=[...itemRows].sort((a,b)=>Number(a.id.slice(5))-Number(b.id.slice(5)));
+    // One check of the whole list; only a refused list is filled again row by row, to name its first bad row.
+    let whole=true;
+    try{rows.forEach(place);whole=!!items.workshops||isItemsState(items,characterIds);}catch(error){if(items.workshops)throw error;whole=false;}
+    if(!whole){
+      Object.assign(items,{inventory:[],consumables:[],storage:[],equipped:{}});
+      for(const r of rows){place(r);if(!isItemsState(items,characterIds))bad(r);}
     }
     if(!isItemsState(items,characterIds))throw new StoreRecordError('city:city');
     if(!hasShelf)delete (items as Partial<ItemsState>).drugShelf;
```
