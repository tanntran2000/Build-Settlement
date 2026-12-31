// node whole12.mjs <engine> <seed> <mode ransom|attack|both> <part> <parts> [filter]: one damaged value anywhere in a rich save with captives; it must be refused, or the return and the next week must work.
const M=await import(process.argv[2]);const {core:C,sim:S,pers:P,tnpc:T}=M;const seed=+process.argv[3],mode=process.argv[4],part=+process.argv[5],parts=+process.argv[6],filter=process.argv[7];
let s=T.withNpcs(C.createCharacterLifeSession(seed,{...C.DEFAULT_PLAYER_DRAFT,currentName:'Camp Keeper'}).value,T.NPC_TEST_KEYS);
const inv=()=>s.city.world.settlements[s.city.world.activeSettlementId].inventory;Object.assign(inv(),{gold:5e6,food:5e6,wheat:5e6,wood:5e6,iron:5e6});s.player.purse.moneyMilli=9e5;
const run=(s,f)=>S.executeCharacterLifeCommand(s,{expectedRevision:s.city.revision,...f}),cmd=(f)=>{const r=run(s,f);if(r.success)s=r.next;return r;};
for(const t of ['field-1','plain-1'])cmd({type:'SET_WORKERS',tileId:t,workers:0});cmd({type:'BUILD',tileId:'service-1',typeId:'military-barracks'});cmd({type:'SET_WORKERS',tileId:'service-1',workers:4});
cmd({type:'BUY_NPC',source:'guild',slot:0,homeTileId:'estate-2'});
let g=0;while(s.npcs.length<6&&g++<30){if(!cmd({type:'GO_OUT',place:'streets'}).success)break;if(s.player.wander.meeting){cmd({type:'ANSWER_MEETING',choice:'introduce'});if(s.npcs.length<5){s.player.wander.known.at(-1).affection=95;cmd({type:'PERSUADE',id:s.player.wander.known.at(-1).id,homeTileId:'estate-2'});}}}
const suite=s.city.society.mansion.rooms.find(r=>r.typeId==='master-suite').id;Object.assign(s.npcs[1].household,{home:'estate-1',room:suite,role:'concubine'});Object.assign(s.npcs[2].household,{home:'estate-1',room:suite,role:'fucktoy'});
const L=s.npcs.map(n=>n.character.id);const bond=(a,b,lovers=false)=>{const [x,y]=[a,b].sort();s.bonds=s.bonds.filter(q=>!(q.a===x&&q.b===y));s.bonds.push({a:x,b:y,closeness:90,rivalry:0,lovers,since:1});};
bond(L[0],L[1]);bond(L[1],L[2],true);bond(L[0],L[2]);if(L[3]){bond(L[0],L[3],true);bond(L[1],L[3]);}
if(!C.isCharacterLifeSessionState(s)){console.log('setup');process.exit(1);}
S.takeNpc(s,L[0]);if(mode!=='ransom'){S.takeNpc(s,L[1]);const h=s.camp.held.at(-1);h.joined=true;h.npc.raiders.hold=100;}
const ans=mode==='ransom'?{kind:'ransom'}:{kind:'attack',guards:4,soldiers:0,npcId:L[3]??null,sell:[]};let r=cmd({type:'CAMP_ANSWER',answer:ans});if(!r.success){r=cmd({type:'CAMP_ANSWER',answer:{...ans,npcId:null}});if(!r.success){console.log('answer',r.error);process.exit(1);}}
const saved=P.serializeCharacterLifeSave(s);if(!saved.success){console.log(saved.error);process.exit(1);}const good=JSON.parse(saved.text);
// a control of the same town in which nobody was ever taken: a value that breaks it too is a matter of main
const weeks=(t,k=3)=>{for(let i=0;i<k;i++){const f=t.city.phase==='planning'?{type:'END_WEEK',expectedWeek:t.city.world.week}:{type:'NEXT_WEEK'};const r=run(t,f);if(!r.success)return ['CARD_PENDING','CITY_FALLEN'].includes(r.error.code)?null:f.type+' '+r.error.code;t=r.next;if(t.city.phase==='planning'&&t.npcs.some(n=>n.household.notice==='renewal'))return null;const a=P.serializeCharacterLifeSave(t);if(t.city.phase==='planning'&&(!a.success||!P.deserializeCharacterLifeSave(a.text).success))return 'SAVE after '+f.type;}return null;};
const c0=weeks(s);if(c0){console.log('CONTROL',c0);process.exit(1);}
const pool={};const visit=(v,k)=>{if(v&&typeof v==='object'){for(const q of Object.keys(v))visit(v[q],/^\d+$/.test(q)?k:q);}else if(typeof v==='string'||typeof v==='number')(pool[k]??=new Set).add(v);};visit(good.state,'');
const people=[...L,...s.player.wander.known.map(r=>r.id)],names=[...s.npcs,...s.camp.held.map(h=>h.npc)].map(n=>n.character.name);
const w=s.city.world.week,vals=[null,0,1,2,3,-1,50,99,100,101,w+1,w+2,w+5,999,'',"x",true,false,[],{},0.5];
const paths=(v,p=[],o=[])=>{o.push(p);if(v&&typeof v==='object'){const K=Object.keys(v);for(const k of Array.isArray(v)?K.slice(0,p.at(-1)==='held'||p.at(-1)==='npcs'||p.at(-1)==='bonds'||p.at(-1)==='known'?6:2):K)paths(v[k],[...p,k],o);}return o;};
const get=(o,p)=>p.reduce((a,k)=>a[k],o);let tried=0,loaded=0;const bad=new Map();
const all=paths(good.state).filter(p=>p.length&&!(p.includes('tiles')&&+p[p.indexOf('tiles')+1]>14)&&(!filter||p.includes(filter)));
for(let i=part;i<all.length;i+=parts){const p=all[i],k=p.at(-1),cur=get(good.state,p);const extra=[...(pool[/^\d+$/.test(k)?p.at(-2):k]??[])].slice(0,8);if(typeof cur==='string')extra.push(...people,...names.slice(0,5));
 for(const v of new Set([...vals,...extra,'DEL','DUP','POP'])){const c=structuredClone(good),par=get(c.state,p.slice(0,-1));
  if(v==='DEL')delete par[k];else if(v==='DUP'){if(!Array.isArray(cur)||!cur.length)continue;par[k].push(structuredClone(cur[0]));}else if(v==='POP'){if(!Array.isArray(cur)||!cur.length)continue;par[k].pop();}else{if(JSON.stringify(cur)===JSON.stringify(v))continue;par[k]=structuredClone(v);}
  tried++;const l=P.deserializeCharacterLifeSave(JSON.stringify(c));if(!l.success)continue;loaded++;const e=weeks(l.state,2);if(e){const key=p.map(x=>/^\d+$/.test(x)?'*':x).join('.');if(!bad.has(key))bad.set(key,JSON.stringify(v)+' (was '+JSON.stringify(cur)?.slice(0,60)+') '+e+' at '+p.join('.'));}}}
console.log({seed,mode,part,people:L.length,known:s.player.wander.known.length,paths:all.length,tried,loaded});for(const [k,v] of bad)console.log('BAD',k,'|',v);
