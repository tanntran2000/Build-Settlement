import * as M from './main.mjs'; import * as F from './f2.mjs'; import {dense} from './dense.mjs';
const {s:m}=dense(3); const wk=m.city.world.week;
const wrap=(s,r)=>JSON.stringify({format:'haven.character-life-session.save',schemaVersion:1,cityRulesetId:'tile-society-'+r,state:s});
const file=(V,s,r)=>{const x=V.pers.deserializeCharacterLifeSave(wrap(s,r));return x.success?'OK planned='+JSON.stringify(x.state.npcs.map(n=>n.ntr.planned).filter(Boolean)):x.error.code;};
const recs=(V,rec)=>{try{const o=V.pers.recordsToSession(rec);return 'OK planned='+JSON.stringify(o.npcs.map(n=>n.ntr.planned).filter(Boolean));}catch(e){return e.constructor.name+':'+e.message;}};
const free=m.npcs.find(n=>n.household.home!=='estate-1');
const p=structuredClone(m); for(const n of p.npcs)n.ntr.planned=null; const q=p.npcs.find(n=>n.character.id===free.character.id);
q.ntr.strayed=true;q.ntr.planned={week:wk,kind:'harassment',laneId:'strangers',venue:'tavern',part:'hand',absent:false};
const r1=M.pers.sessionToRecords('s',p);
console.log('1 file   main',file(M,p,22),'| f1',file(F,p,22)); console.log('1 record main',recs(M,r1),'| f1',recs(F,structuredClone(r1)));
// 2: one bad room, current version of each
for(const [name,V,s,rs] of [['main',M,m,22],['f1',F,F.pers.deserializeCharacterLifeSave(wrap(m,22)).state,23]]){
  const inM=s.npcs.filter(n=>n.household.home==='estate-1'); const rows=V.pers.sessionToRecords('s',s);
  const ids=rows.filter(r=>r.table==='characters'&&r.value.kind==='npc').map(r=>r.id); console.log(name,'control',recs(V,rows).slice(0,20),'mansion',inM.length,'first row',ids[0]);
  for(const id of [ids[5],inM.at(-1)?.character.id].filter(Boolean)){
    const c=structuredClone(rows);const row=c.find(r=>r.id===id);row.value.npc.household.room='room-999';console.log('2',name,'room of',id,'->',recs(V,c));
    const d=structuredClone(rows);d.find(r=>r.id===id).value.npc.household.home='house-999';console.log('2',name,'home of',id,'->',recs(V,d));}
  const full=structuredClone(rows);let k=0;const h=s.npcs.find(n=>n.household.home!=='estate-1').household.home;for(const r of full)if(r.value?.kind==='npc'&&r.value.npc.household.home!=='estate-1'){r.value.npc.household.home=h;k++;}
  console.log('2',name,k,'in one home ->',recs(V,full));
  const dup=structuredClone(rows),nr=dup.filter(r=>r.value?.kind==='npc');nr[7].value.npc.character.name=nr[3].value.npc.character.name;console.log('2',name,'same name rows 3,7:',nr[7].id,'->',recs(V,dup));
}
