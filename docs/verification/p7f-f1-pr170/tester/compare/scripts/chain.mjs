// A plan of the wrong kind (and other single faults) in every old version, file and records: main against new.
import * as M from './main.mjs'; import fs from 'node:fs'; const F=await import(process.argv[2]??'./f2.mjs');
const R='/home/user/haven-c15/packages/persistence/src/__tests__/fixtures/'; const out=[]; let n=0;
for(let v=14;v<=22;v++)for(const f of fs.readdirSync(R+'society-v'+v).filter(f=>f.startsWith('life-'))){const env=JSON.parse(fs.readFileSync(R+'society-v'+v+'/'+f,'utf8'));const s=env.state; if(!s)continue;
 const faults={none:()=>{},plan:(q)=>{if(q.ntr){q.ntr.strayed=true;if('choice' in q.ntr)q.ntr.choice='peek';q.ntr.planned={week:s.city.world.week,kind:'harassment',laneId:'strangers',venue:'tavern',part:'hand',absent:false};}},planHealth:(q)=>{faults.plan(q);q.character.health=-1;},health:q=>{q.character.health=-1;},room:q=>{q.household.room='room-999';}};
 for(const [k,fn] of Object.entries(faults))for(const idx of [...new Set([0,s.npcs.length-1])]){const c=structuredClone(s);if(c.npcs[idx])fn(c.npcs[idx]);else if(k!=='none')continue;const text=JSON.stringify({...env,state:c});
  const file=V=>{const r=V.pers.deserializeCharacterLifeSave(text);return r.success?'OK '+JSON.stringify(r.state.npcs.map(n=>[n.ntr.planned,n.ntr.choice])):r.error.code;};
  const rec=V=>{let rows;try{rows=V.pers.sessionToRecords('s',c);}catch{return 'norows';}try{return 'OK '+JSON.stringify(V.pers.recordsToSession(rows).npcs.map(n=>[n.ntr.planned,n.ntr.choice]));}catch(e){return e.ref??'THROW '+e.message;}};
  n++;const a=[file(M),rec(M)],b=[file(F),rec(F)];for(const i of [0,1])if(a[i]!==b[i])out.push(`v${v} ${f} ${k} npc${idx} ${i?'records':'file'}: main ${a[i].slice(0,50)} new ${b[i].slice(0,50)}`);}}
console.log('cases',n,'differences',out.length);console.log(out.slice(0,8).join('\n'));
