import * as M from './main.mjs'; import {dense} from './dense.mjs'; import * as N from './f2.mjs'; import * as H from './f2-head.mjs';
const {s:m}=dense(3); const base=(v)=>{const s=structuredClone(m);if(v===21){delete s.player.wander;s.city.society.rulesetId='tile-society-21';}return s;};
const env=(s,v)=>JSON.stringify({format:'haven.character-life-session.save',schemaVersion:1,cityRulesetId:'tile-society-'+v,state:s});
const file=(V,s,v)=>{const r=V.pers.deserializeCharacterLifeSave(env(s,v));return r.success?'OK':r.error.code;};
const rec=(V,s)=>{try{V.pers.recordsToSession(M.pers.sessionToRecords('s',s));return 'OK';}catch(e){return e.ref??e.message;}};
for(const v of [21,22])for(const k of ['none','plan','plan+health']){const s=base(v);const n=s.npcs.find(n=>n.household.home!=='estate-1'&&n!==s.npcs[0]);if(k!=='none'){n.ntr.strayed=true;n.ntr.choice='peek';n.ntr.planned={week:s.city.world.week,kind:'harassment',laneId:'strangers',venue:'tavern',part:'hand',absent:false};}if(k==='plan+health')n.character.health=-1;
 for(const [name,V] of [['main',M],['head f9111b48',H],['trial',N]])console.log('v'+v,k.padEnd(12),name.padEnd(14),'file',file(V,s,v).padEnd(18),'records',rec(V,s));}
