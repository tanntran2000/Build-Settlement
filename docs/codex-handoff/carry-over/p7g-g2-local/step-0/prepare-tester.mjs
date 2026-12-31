import {spawnSync} from 'node:child_process';
import {mkdirSync,writeFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
const drafts=dirname(fileURLToPath(import.meta.url)),ref='91b95c2aa97b6c154812b801161af22a8675acb0',dir=join(drafts,'tester');
mkdirSync(join(dir,'original'),{recursive:true});mkdirSync(join(dir,'g2'),{recursive:true});
const files=['matrix12.mjs','whole12.mjs','graft.mjs','away10.mjs','g1-starve19.mjs'];
for(const file of files){
 const r=spawnSync('git',['show',`${ref}:docs/verification/p7g-g1-pr172/tester/random/${file}`],{shell:false,encoding:'utf8',maxBuffer:8*1024*1024});if(r.status!==0)throw Error(r.stderr);
 writeFileSync(join(dir,'original',file),r.stdout,'utf8');
 let s=r.stdout;
 // Fixture injection only occurs while a leader is free; commands still test refusals in every loaded state.
 if(file==='graft.mjs')s=s.replace('if(s.npcs.length>3&&rng()',"if((!s.camp.leader||C.campLeaderFree(s.camp,s.city.world.week))&&s.npcs.length>3&&rng()");
 if(file==='away10.mjs')s=s.replace('if(rng()<.5&&s.npcs.length', 'if((!s.camp.leader||C.campLeaderFree(s.camp,s.city.world.week))&&rng()<.5&&s.npcs.length');
 if(file==='g1-starve19.mjs'){
  s=s.replace("import * as M from './f19on.mjs';", "import * as M from './engine.mjs';");
  s=s.replace('if(!s.camp.held.length&&w<30&&s.npcs.length>1)', 'if((!s.camp.leader||C.campLeaderFree(s.camp,s.city.world.week))&&!s.camp.held.length&&w<30&&s.npcs.length>1)');
  s=s.replace('if(w===2){','if(w===2&&(!s.camp.leader||C.campLeaderFree(s.camp,s.city.world.week))){');
  s=s.replace('for(let w=0;w<45&&!dead;w++){',`for(let w=0;w<45&&!dead;w++){
  if(s.camp.caught)cmd({type:'ANSWER_LEADER',choice:['execute','jail','ransom'][Math.floor(rng()*3)]});
  if(s.camp.call)cmd({type:'ANSWER_CALL',npcId:s.camp.call.npcId,answer:rng()<.5?'stop':'follow'});
  const danger=s.npcs.find(n=>C.campDangerous(s).some(d=>d.id===n.character.id));if(danger&&rng()<.25)cmd({type:'KEEP_INSIDE',npcId:danger.character.id});`);
 }
 // New commands are probed independently before the original continuation in the corruption sweep.
 if(file==='whole12.mjs'){
  const marker='const c0=weeks(s);';
  if(!s.includes(marker))throw Error('Whole insertion point changed');
  s=s.replace(marker,`const g2Probe=t=>{if(t.city.phase!=='planning')return null;const fs=[...t.npcs.flatMap(n=>[{type:'KEEP_INSIDE',npcId:n.character.id},{type:'ADMIT_NPC',npcId:n.character.id,tileId:'service-2'},{type:'ADMIT_NPC',npcId:n.character.id,tileId:null},{type:'ANSWER_CALL',npcId:n.character.id,answer:'stop'},{type:'ANSWER_CALL',npcId:n.character.id,answer:'follow'}]),...['execute','jail','ransom'].map(choice=>({type:'ANSWER_LEADER',choice}))];for(const f of fs){const r=run(t,f);if(!r.success&&r.error.code==='EXECUTION_ERROR')return f.type+' EXECUTION_ERROR';if(r.success&&(!C.isLiveCharacterLifeSessionState(r.next)||!P.serializeCharacterLifeSave(r.next).success))return f.type+' SAVE';}return null;};
const c0=weeks(s);`);
  s=s.replace('const e=weeks(l.state,2);','const e=g2Probe(l.state)??weeks(l.state,2);');
 }
 writeFileSync(join(dir,'g2',file),s,'utf8');
}
const wrapper=`import e from '../../engines/camp.cjs';
export const {core,sim,pers,bot,props,tnpc,fx,sv,pv,hw,ls,iv}=e;
export const cm={...e.cm,drawCommand:(s,r)=>e.cm.drawCommand(s,r,false,true)};
`;
writeFileSync(join(dir,'g2','engine.mjs'),wrapper,'utf8');
writeFileSync(join(dir,'ADAPTATIONS.md'),`# G1 Tester scripts on G2\n\nSource: docs/p7-npc-design at ${ref}, docs/verification/p7g-g1-pr172/tester/random/. Originals are unchanged UTF-8 copies.\n\n- Shared engine wrapper passes preparedCamp=true to the existing bot command generator, adding all G2 commands. The ordinary product bot is unchanged.\n- Whole-save sweep independently probes KEEP_INSIDE, ADMIT_NPC, ANSWER_CALL and all ANSWER_LEADER choices on each loaded Planning state before its original continuation.\n- Graft/starve artificial captures occur only with a free leader. G2 capture/quiet periods are no longer valid manual kidnapping fixtures. Original corruption/load/continuation checks stay.\n- Starve imports the shared portable wrapper instead of its old fixed f19on name. LEADER RESTED remains in the original checks and is reported separately as the brief's known wrong expectation.\n\nSupplementary G2 state matrix covers real returned/patient/call/caught/quiet states and new commands; these are not present in every G1 starting fixture.\n`,'utf8');
console.log('Copied five Tester scripts; G2 adapters prepared.');
