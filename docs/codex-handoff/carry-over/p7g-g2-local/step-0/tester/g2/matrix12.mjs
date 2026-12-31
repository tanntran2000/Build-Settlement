// node matrix12.mjs <engine> <from> <to>: every command in every camp situation; each execution error is a fault. A copy without camp facts shows what main does.
const M=await import(process.argv[2]);const {core:C,sim:S,pers:P,tnpc:T}=M;const [from,to]=[+process.argv[3],+process.argv[4]];
const n0={states:0,cmds:0,ok:0,fail:0,ends:0};const seen=new Map(),tags={};
const run=(s,f)=>S.executeCharacterLifeCommand(s,{expectedRevision:s.city.revision,...f});
const cov={};const W=+(process.argv[5]??3);const types=[...C.INTERACTION_ACTIONS??[]];
for(let seed=from;seed<to;seed++){const rng=C.createSeededRandom(seed*31+7);
 let s=C.createCharacterLifeSession(seed,{...C.DEFAULT_PLAYER_DRAFT,currentName:'Camp Keeper'}).value;s=T.withNpcs(s,T.NPC_TEST_KEYS);
 const inv=()=>s.city.world.settlements[s.city.world.activeSettlementId].inventory;Object.assign(inv(),{gold:5e6,food:5e6,wheat:5e6,wood:5e6,iron:5e6});s.player.purse.moneyMilli=9e5;
 const cmd=f=>{const r=run(s,f);if(r.success)s=r.next;return r.success;};
 for(const t of ['field-1','plain-1'])cmd({type:'SET_WORKERS',tileId:t,workers:0});cmd({type:'BUILD',tileId:'service-1',typeId:'military-barracks'});cmd({type:'SET_WORKERS',tileId:'service-1',workers:4});cmd({type:'BUILD',tileId:'service-2',typeId:'tavern'});cmd({type:'SET_WORKERS',tileId:'service-2',workers:C.buildingWorkerCap('tavern',1)});
 const suite=s.city.society.mansion.rooms.find(r=>r.typeId==='master-suite').id;
 for(let k=0;k<2;k++)cmd({type:'BUY_NPC',source:'guild',slot:k,homeTileId:'estate-2'});
 const lov=()=>{const L=[...s.npcs].map(n=>n.character.id).sort();if(L.length>2&&rng()<.7){const i=Math.floor(rng()*(L.length-1));if(!s.bonds.some(b=>b.a===L[i]&&b.b===L[i+1])&&!s.bonds.some(b=>b.lovers&&[b.a,b.b].some(x=>x===L[i]||x===L[i+1])))s.bonds.push({a:L[i],b:L[i+1],closeness:90,rivalry:0,lovers:true,since:s.city.world.week});}};
 if(seed%2)Object.assign(s.npcs[0].household,{home:'estate-1',room:suite,role:'concubine'});
 for(let w=0;w<W;w++){
  Object.assign(inv(),{gold:5e6,food:5e6,wheat:5e6,wood:5e6,iron:5e6});s.player.purse.moneyMilli=Math.max(s.player.purse.moneyMilli,9e5);
  lov();if(!C.isLiveCharacterLifeSessionState(s)){console.log('bad bonds',seed,w);break;}
  const base=s;
  for(const camp of ['held','joined','both','plan','guarded']){s=structuredClone(base);if(s.npcs.length<3)break;
   if(camp==='plan'||camp==='guarded'){if(s.camp.held.some(h=>!h.joined))continue;const n=s.npcs[Math.floor(rng()*s.npcs.length)];if(n.household.home==='estate-1')continue;s.camp.leader??={name:'Aldric',week:s.city.world.week};s.camp.plan={npcId:n.character.id,week:s.city.world.week,guarded:false};if(camp==='guarded'&&!cmd({type:'CAMP_GUARD',npcId:n.character.id}))continue;}
   else{for(const k of camp==='both'?[0,1]:[camp==='joined'?1:0]){if(k===0&&s.camp.held.filter(h=>!h.joined).length>=C.NPC_CAMP.kidnap.heldMax||k===1&&s.camp.held.filter(h=>h.joined).length>=C.NPC_CAMP.kidnap.joinedMax)continue;S.takeNpc(s,s.npcs[Math.floor(rng()*s.npcs.length)].character.id);if(k){const h=s.camp.held.at(-1);h.joined=true;h.npc.raiders.hold=100;}}}
   if(!C.isLiveCharacterLifeSessionState(s)){console.log('bad take',seed,w,camp);continue;}
   const mid=s;
   for(const extra of (process.argv[6]??'none,refusal,refusal2,scene,notice,confront,robbery,meeting,ap0').split(',')){s=mid;
    if(extra==='refusal'||extra==='refusal2'){s=structuredClone(s);const n=s.npcs[extra==='refusal'?0:s.npcs.length-1],act=extra==='refusal'?'date':'intimacy',seq=s.player.actions.entries.length;s.player.actions.entries.push({seq,action:act,npcId:n.character.id,outcome:'refused'});s.player.actions.pending={seq,npcId:n.character.id,action:act,part:act==='date'?null:'hand'};if(!C.isLiveCharacterLifeSessionState(s)){cov['bad '+extra]=(cov['bad '+extra]??0)+1;continue;}}
    if(extra==='notice'){s=structuredClone(s);const n=s.npcs.find(n=>n.household.status==='servant');if(!n)continue;n.household.notice='renewal';n.household.contract.weeksLeft=0;if(!C.isLiveCharacterLifeSessionState(s)){cov['bad notice']=(cov['bad notice']??0)+1;continue;}}
    if(extra==='confront'){s=structuredClone(s);const n=s.npcs[0];n.ntr.confrontations.push({id:'c1',laneId:'strangers',kind:'encounter',week:s.city.world.week});if(!C.isLiveCharacterLifeSessionState(s)){cov['bad confront']=(cov['bad confront']??0)+1;continue;}}
    if(extra==='scene'){s=structuredClone(s);const n=s.npcs[0];let done=false;for(const cand of [{npcId:n.character.id,kind:'away',laneId:'strangers',week:s.city.world.week,mood:'dark',colour:null,lips:null,act:'kissing',answer:null,view:null},{npcId:n.character.id,kind:'door',laneId:'strangers',week:s.city.world.week,mood:'dark',colour:null,lips:'untouched',act:'kissing',answer:null,view:null},{npcId:n.character.id,kind:'door',laneId:'strangers',week:s.city.world.week,mood:'light',colour:'cherry',lips:'smeared',act:'kissing',answer:null,view:null}]){s.player.scene=cand;if(C.isLiveCharacterLifeSessionState(s)){done=true;break;}}if(!done)continue;}
    if(extra==='robbery'){s=structuredClone(s);s.player.purse.robbery={id:'rob-1',week:s.city.world.week,excessMilli:1000};if(!C.isLiveCharacterLifeSessionState(s))continue;}
    if(extra==='meeting'){for(let i=0;i<4&&!s.player.wander.meeting;i++)if(!cmd({type:'GO_OUT',place:'streets'}))break;if(!s.player.wander.meeting)continue;}
    if(extra==='ap0'){while(cmd({type:'GO_OUT',place:'streets'})){if(s.player.wander.meeting)cmd({type:'ANSWER_MEETING',choice:'walk'});}}
    const pre=s;const barracks=C.barracksCounts(s.city,'service-1'),lead=s.npcs.find(n=>!C.campLeaderContractBusy(n)&&n.life.working)?.character.id??null;
    for(const a of [null,{kind:'word'},{kind:'scout'},{kind:'ransom'},{kind:'attack',guards:Math.max(1,barracks.guards),soldiers:0,npcId:null,sell:[]},{kind:'attack',guards:1,soldiers:0,npcId:lead,sell:s.camp.held.filter(h=>h.joined).map(h=>h.npc.character.id)}]){
     s=pre;const tag=[camp,extra,a?.kind??'no answer'].join('/');
     const chk=(st,f)=>{n0.cmds++;const r=run(st,f);if(r.success){n0.ok++;return r;}if(r.error.code==='EXECUTION_ERROR'){n0.fail++;const k=f.type+' in '+(extra==='refusal'?'refusal ':'')+tag;tags[f.type+(a?.kind==='attack'?'/attack':'')+(extra==='refusal'?'/refusal':'')]=(tags[f.type+(a?.kind==='attack'?'/attack':'')+(extra==='refusal'?'/refusal':'')]??0)+1;const kk=f.type+'/'+extra+'/'+(a?.kind??'');
       if(!seen.has(kk)){let ctl='';if(!f.type.startsWith('CAMP')){const c=structuredClone(st);c.npcs.push();c.camp=C.emptyCamp();for(const n of c.npcs){n.raiders=null;n.ntr.lanes=n.ntr.lanes.filter(l=>l.id!=='leader');}c.player.actions.entries=c.player.actions.entries.filter(e=>!e.action.startsWith('camp')).map((e,i)=>({...e,seq:i}));const live=C.isLiveCharacterLifeSessionState(c);const q=run(c,f);ctl=' | without camp: '+(live?q.success?'ok':q.error.code:'n/a');}
        seen.set(kk,1);console.log('EXEC',seed,w,tag,JSON.stringify(f).slice(0,170)+ctl);}}return r;};
     if(a){const r=chk(s,{type:'CAMP_ANSWER',answer:a});if(!r.success)continue;s=r.next;}
     n0.states++;cov[extra+(a?'/'+a.kind:'')]=(cov[extra+(a?'/'+a.kind:'')]??0)+1;
     for(let k=0;k<(a?.kind==='attack'?70:35);k++){let f=M.cm.drawCommand(s,rng);if(!f||typeof f!=='object'||Array.isArray(f)||typeof f.type!=='string')continue;delete f.expectedRevision;chk(s,f);}
     for(let k=0;k<4;k++)chk(s,{type:'SET_WORKERS',tileId:'service-1',workers:k});chk(s,{type:'SET_ENABLED',tileId:'service-1',enabled:false});chk(s,{type:'REPLACE',tileId:'service-1',typeId:'tavern'});chk(s,{type:'UPGRADE',tileId:'service-1'});
     for(const n of s.npcs.slice(0,4)){const npcId=n.character.id;for(const f of [{type:'RELEASE_NPC',npcId},{type:'SELL_NPC',npcId},{type:'MOVE_NPC_HOME',npcId,homeTileId:'estate-1',roomId:suite},{type:'ASSIGN_NPC',npcId,tileId:'service-1'},{type:'ANSWER_NOTICE',npcId,accept:false},{type:'CAMP_GUARD',npcId},{type:'NTR_BOUNDARY',npcId,laneId:'leader',kind:'encounter',allowed:true},{type:'NPC_ACTION',npcId,action:'talk'}])chk(s,f);}
     // the week itself, after open questions are answered
     let g=0;while((s.player.actions.pending||s.npcs.some(n=>n.household.notice==='renewal')||s.player.purse.robbery||s.player.wander.meeting||s.city.society.pendingCard)&&g++<8){if(s.player.actions.pending)cmd({type:'ANSWER_REFUSAL',choice:'accept'});else if(s.npcs.some(n=>n.household.notice==='renewal'))for(const n of s.npcs)cmd({type:'ANSWER_NOTICE',npcId:n.character.id,accept:rng()<.5});else if(s.player.wander.meeting)cmd({type:'ANSWER_MEETING',choice:'introduce'});else if(s.city.society.pendingCard){const c=s.city.society.pendingCard;for(const o of ['accept','refuse','negotiate','compromise','pay','grant','concede','ignore'])if(cmd({type:'CHOOSE_CARD_OPTION',cardId:c.id,option:o}))break;}else cmd({type:'ANSWER_ROBBERY',option:'let-go'});}
     n0.ends++;const e=chk(s,{type:'END_WEEK',expectedWeek:s.city.world.week});if(e.success&&e.next.city.society.crisis.stage!=='fallen')chk(e.next,{type:'NEXT_WEEK'});
    }}}
  s=base;let g=0;while((s.city.society.pendingCard||s.player.purse.robbery)&&g++<8){if(s.city.society.pendingCard){const c=s.city.society.pendingCard;for(const o of ['accept','refuse','negotiate','compromise','pay','grant','concede','ignore'])if(cmd({type:'CHOOSE_CARD_OPTION',cardId:c.id,option:o}))break;}else cmd({type:'ANSWER_ROBBERY',option:'let-go'});}
  if(rng()<.4&&s.npcs.length>4&&!s.camp.held.length)S.takeNpc(s=structuredClone(s),s.npcs[1].character.id);
  if(!cmd({type:'END_WEEK',expectedWeek:s.city.world.week})||!cmd({type:'NEXT_WEEK'}))break;
 }}
console.log(JSON.stringify(n0),JSON.stringify(tags),JSON.stringify(cov));
