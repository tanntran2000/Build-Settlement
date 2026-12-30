# P7-G PR G1, Step 0, third release

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, the **same thread "P7-G G1"**.

**Authority (Tân, verbatim, 2026-12-30, after hold 2 was explained):** "Duyệt cả gói". That covers: go on after the AGENTS §4 HOLD, the two test corrections below, no new save field for the sale, and your three limits for G2.

**Read anew** on `docs/p7-npc-design` at `203956913d2cfc2a7e865e5d527c802260e2dd6c`: spec v0.3 and the plan (Decisions 1, 2, 4, 5, 11, 13; Tasks G1.1, G1.4, G2.1, G2.2). They replace the version you read.

## Your limits for G2 are accepted

- Masochistic is out of P7-G. `told` and `intimacies` leave `raiders`, and `masochistic` leaves the data.
- Force is refused while her hold is above 0.
- Her meetings with the leader have no sexual scene, Peek, print or wear. They live in the new `camp.call`, which G1 only validates, so that G2 needs no new ruleset.

## The two red tests: the set-up was wrong, the product was right

I applied `trial.patch` to `1c407ef5` (tree `a9459c92`) and traced both.

1. **Sold without a bed.** The test sets the building of `estate-2` to null. Estates are fixed (`FIXED_BUILDING`), so no command can make that state and the validator refuses it rightly. The real case is an NPC who joined, whose bed was given away, with every bed full.
2. **Worn out.** `town()` puts 200 Money in the Purse. The first End Week draws a home robbery, and the second one answers `CARD_PENDING` ("Answer the robbery first."). With an empty Purse, or with the robbery answered, she is off work, off work, then working again.

With these in place the file is green (19 of 19). The full unit run of the trial with the change below gave 6,795 passed and 1 failed; the failure was a test of mine, since corrected.

```ts
it('a joined NPC whose bed was given away, with every bed full, is sold for half value',()=>{
  const made=core.createCharacterLifeSession(42,{...core.DEFAULT_PLAYER_DRAFT,currentName:'Camp Keeper'});if(!made.success)throw Error(made.error.message);
  made.value.city.world.week=12;made.value.player.actions=core.createPlayerActionLog(12);
  const keys=Array.from({length:26},(_,i)=>({week:1+Math.floor(i/3),source:'guild' as const,slot:i%3}));
  const s=withNpcs(made.value,keys.slice(0,25)),other=withNpcs(made.value,keys.slice(1));
  simulation.takeNpc(s,s.npcs[0].character.id);const row=s.camp.held[0],id=row.npc.character.id;
  row.joined=true;row.npc.raiders!.hold=100;
  s.npcs.push(other.npcs[24]);s.profiles.push(other.profiles[24]);
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
  const stock=s.city.world.settlements[s.city.world.activeSettlementId!].inventory,gold=stock.gold,value=core.npcValueMilli(row.npc,row.npc.household.source,false);
  expect(api('returnNpc')(s,id,null)).toBe('sold');expect(stock.gold).toBe(gold+Math.floor(value/2));
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
  const save=serializeCharacterLifeSave(s);expect(save.success).toBe(true);if(save.success)expect(deserializeCharacterLifeSave(save.text).success).toBe(true);
});
it.each([['an empty Purse',true],['the robbery answered',false]])('mistreated once, she works again in her third week: %s',(_name,poor)=>{
  const s=town(),row=s.camp.held[0],id=row.npc.character.id;if(poor)s.player.purse.moneyMilli=0;row.mistreated=1;api('returnNpc')(s,id,{tileId:'estate-2',roomId:null});
  let next=s;const working=()=>next.npcs.find(n=>n.character.id===id)!.life.working,seen=[working()];
  for(let i=1;i<=2;i++){if(next.player.purse.robbery){const a=cmd(next,{type:'ANSWER_ROBBERY',option:'pay'});if(!a.success)throw Error(a.error.message);next=a.next;}
    const r=cmd(next,{type:'END_WEEK',expectedWeek:next.city.world.week});if(!r.success)throw Error(r.error.message);next=r.next;
    const p=cmd(next,{type:'NEXT_WEEK'});if(!p.success)throw Error(p.error.message);next=p.next;seen.push(working());}
  expect(seen).toEqual([false,false,true]);
});
```

## The sale needs no new field

Take `campSale` out everywhere: `trial/acquisition.ts` and `trial/acquisition-replay.ts` go back to `main`, `drawAcquisition` keeps its old parameters, `returnNpc` pushes no departure. The sale happens before the new market is drawn from the roster without her, so the proof holds. I ran it for NPCs from the Guild and from the Slave Market over four End Weeks each, with a save and a load in every Planning week. Add the Auction House and a city with all three markets open.

## Answers to your five points

1. **Two held who have not joined:** no proof and no counter. The validator allows two and refuses three.
2. **One event a week** for one of them, the weekly rise for all; the percentage for the men reads the coming week, as you did. With two joined a third stops at 99.
3. **Conditions frozen** in the camp and cleared on the way home: yes. The Date reads `npcBeauty`; without scars every Date equals `main`.
4. **`securityWithout`** is today's Security less what the soldiers sent give, as you did. Say so in a comment. G3 words it that way.
5. **A Barracks that sent anyone trains nobody that week:** yes. **Full storage:** today's rule for departing gear. **Reserved places:** plan Decision 4; every check of beds, rooms and roles reads the residents and the held who have not joined, a room she keeps counts as occupied, and she always finds her place again. **The NPC who leads** does no other work that week. If she is taken, nothing else is added.

The End Week order (camp after interaction, household, Mansion and Purse, before the new market) is accepted.

## Work

Go on from your staged trial on `feat/camp-rules-trial`: finish G1.4, do G1.5, then every open line of your own table in `hold-2/packet.md` (points 1 to 11) at the final trial head, with lint, both architecture checks, build and the browser save and import tests. Same rules as before: local only, nothing pushed but the packet, no PR. Packet to `p7g-g1-local/step-0/`, with the complete list of files, changed old assertions and texts for one owner question.

AGENTS §4 still holds: two failed tries on one test, then stop and send what you have. Before a try, trace the refusal to the exact check that fails; for a state you build by hand, first show that a command can produce it.
