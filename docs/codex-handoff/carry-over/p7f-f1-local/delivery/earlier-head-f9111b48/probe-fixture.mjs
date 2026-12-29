import {createRequire} from 'node:module';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
const root=process.cwd(),out=path.dirname(fileURLToPath(import.meta.url));
const require=createRequire(path.join(root,'package.json'));
await require('esbuild').build({stdin:{contents:`
import * as c from '@haven/core';
import {withNpcs,NPC_TEST_KEYS} from './packages/core/src/__tests__/helpers/npcs.ts';
const made=c.createCharacterLifeSession(42,{...c.DEFAULT_PLAYER_DRAFT,currentName:'Team Keeper'});
if(!made.success)throw Error('create');
const s=withNpcs(made.value,NPC_TEST_KEYS);
const show=label=>console.log(JSON.stringify({label,city:c.isTileTrialState(s.city),npcs:c.isWorldNpcList(s.npcs,s.city),bonds:c.isNpcBondList(s.bonds,s.npcs),life:c.isCharacterLifeSessionState(s)}));
show('start');
s.city.tiles.find(t=>t.id==='field-1').building.level=2;
for(const [i,n]of s.npcs.entries()){n.postTileId='field-1';n.postLead=i===0;n.character.skills={management:100,technical:100,medical:100,combat:100,negotiation:100};}
show('team');
s.city.tiles.find(t=>t.id==='field-1').building.level=1;s.npcs[2].postTileId=null;s.npcs[2].postLead=false;show('valid Farm team');
s.city.society.wallRing=3;show('wall ring');
s.city.tiles.find(t=>t.id==='house-5').building={typeId:'retainers-hall',level:1,workers:0,enabled:true};s.npcs[1].household.home='house-5';show('homes');
const inv=s.city.world.settlements[s.city.world.activeSettlementId].inventory;for(const key of Object.keys(inv))inv[key]=100000000;show('funding');
for(const n of s.npcs){n.life.stress=0;n.character.relationshipToPlayer.affection=0;n.household.will={preference:{id:'privacy',strength:0},flaw:{id:'impatient',strength:0}};}show('traits');
const[a,b]=s.npcs.map(n=>n.character.id);s.bonds=[{a,b,closeness:60,rivalry:0,lovers:false,since:1}];show('bonds');
const big=structuredClone(made.value);
for(const id of ['estate-2','house-5'])big.city.tiles.find(t=>t.id===id).building={typeId:'retainers-hall',level:2,workers:0,enabled:true};
for(let i=0;i<100;i++){const{npc,profile}=c.generateNpc(42,1,'guild',i%4,i%8);npc.character.id=profile.id='load-resident-'+i;npc.character.name+=' '+i;npc.household.home=i<50?'estate-2':'house-5';big.npcs.push(npc);big.profiles.push(profile);}
console.log(JSON.stringify({label:'100 rows before ring',life:c.isCharacterLifeSessionState(big),city:c.isTileTrialState(big.city),npcs:c.isWorldNpcList(big.npcs,big.city)}));
big.city.society.wallRing=3;console.log(JSON.stringify({label:'100 rows after ring',life:c.isCharacterLifeSessionState(big)}));
`,resolveDir:root,loader:'ts'},bundle:true,platform:'node',format:'cjs',target:'node24',outfile:path.join(out,'probe-fixture.cjs'),
 alias:{'@haven/core':path.join(root,'packages/core/src/index.ts')},logLevel:'silent'});
const result=spawnSync(process.execPath,[path.join(out,'probe-fixture.cjs')],{shell:false,encoding:'utf8'});
process.stdout.write(result.stdout??'');
process.stderr.write(result.stderr??'');
process.exitCode=result.status??1;
