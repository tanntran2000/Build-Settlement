import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
const root=process.cwd(),folder=path.dirname(fileURLToPath(import.meta.url));
const git=args=>{const r=spawnSync('git',args,{shell:false,cwd:root,encoding:'utf8',maxBuffer:16*1024*1024});if(r.status!==0)throw Error(r.stderr);return r.stdout;};
const base='73ec00aa3d04655fdc469fd3f9075d0fc82344fc';
const packet=fs.readFileSync(path.join(folder,'../step-0/packet.md'),'utf8');
const all=git(['ls-tree','-r','--name-only',base]).trim().split('\n');
const aliases={C:'packages/core/src/',P:'packages/persistence/src/',S:'packages/simulation/src/',U:'packages/ui/src/',E:'tests/e2e/'};
const approved=new Set([...packet.matchAll(/\b([CPSUE])\/([\w/.-]+\.(?:ts|json))/g)].map(m=>aliases[m[1]]+m[2]));
const excluded=/\/(?:crime-view|crime-week|garrison-view|garrison-week)\.test\.ts$/;
const changed=[];
const write=(file,text)=>{if(!approved.has(file))throw Error('Unapproved existing file '+file);const before=fs.readFileSync(path.join(root,file),'utf8');if(text!==before){fs.writeFileSync(path.join(root,file),text,'utf8');changed.push(file);}};
for(const file of all.filter(f=>/\.ts$/.test(f)&&(/__tests__|tests\/e2e/.test(f))&&!/\/fixtures\//.test(f)&&approved.has(f)&&!excluded.test(f))){
  let s=fs.readFileSync(path.join(root,file),'utf8');
  if(file.endsWith('__tests__/helpers/npcs.ts'))continue;
  s=s.replaceAll('tile-society-22','tile-society-23');
  if(/persistence\/src\/__tests__\/upgrade-v(17|18|19|20)\.test\.ts/.test(file))s=s.replace(/encode\(([^\n;]*?),\s*22\)/g,'encode($1, 23)');
  // Current synthetic posts must identify their sole lead. Explicit invalid cases are corrected below.
  s=s.replace(/\b([A-Za-z_$][\w$]*(?:\([^;{}\n]*?\))?(?:\.[\w$]+|\[[^;\n]+?\])*)\.postTileId\s*=(?!=)\s*([^;\n]+);/g,(whole,npc)=>`${whole} Reflect.set(${npc}, 'postLead', ${npc}.postTileId !== null);`);
  s=s.replaceAll("'ntr', 'body', 'condition']","'ntr', 'body', 'condition', 'postLead']");
  // The prior replacement must not expand historical deletion lists; postLead is stripped explicitly there.
  // A singleton context's old values move without changing any expected number.
  s=s.replace(/\.postSkills\[([^\]]+)\]/g,'.posts[$1].members[0].skills').replace(/\.postTraits\[([^\]]+)\]/g,'.posts[$1].leadTraits');
  s=s.replace(/\.postSkills\b/g,'.posts').replace(/\.postTraits\b/g,'.posts');
  write(file,s);
}
const helper='packages/core/src/__tests__/helpers/npcs.ts';let h=fs.readFileSync(path.join(root,helper),'utf8');
h=h.replace("(state.city.society as {rulesetId?: string})?.rulesetId === 'tile-society-22'","['tile-society-22', 'tile-society-23'].includes((state.city.society as {rulesetId?: string})?.rulesetId ?? '')");
h+=`\n// Explicit ruleset-23 adapters for detached test copies; historical archives stay frozen.\nexport function withV23City<T extends { society?: unknown }>(city: T): T { Reflect.set(city.society as object, 'garrison', {}); return city; }\nexport function withV23<T extends { city: { society?: unknown }; npcs?: unknown[] }>(state: T): T { withV23City(state.city); for (const npc of state.npcs ?? []) Reflect.set(npc as object, 'postLead', Reflect.get(npc as object, 'postTileId') !== null); return state; }\nexport function withoutV23<T extends { city?: { society?: unknown }; npcs?: unknown[] }>(state: T): T { if (state.city?.society) Reflect.deleteProperty(state.city.society as object, 'garrison'); for (const npc of state.npcs ?? []) Reflect.deleteProperty(npc as object, 'postLead'); return state; }\n`;
write(helper,h);
// Current fixtures are a path-limited, exact schema projection; frozen v22 archives stay intact.
const fixtureRoot='packages/persistence/src/__tests__/fixtures/';
for(const name of fs.readdirSync(path.join(root,fixtureRoot,'society-v22'))){const raw=JSON.parse(fs.readFileSync(path.join(root,fixtureRoot,'society-v22',name),'utf8'));const life=name!=='new-game.json',city=life?raw.state.city:raw.state;raw[life?'cityRulesetId':'rulesetId']='tile-society-23';city.society.rulesetId='tile-society-23';city.society.garrison={};for(const n of raw.state.npcs??[])n.postLead=n.postTileId!==null;fs.mkdirSync(path.join(root,fixtureRoot,'society-v23'),{recursive:true});fs.writeFileSync(path.join(root,fixtureRoot,'society-v23',name),JSON.stringify(raw),'utf8');}
for(const file of ['packages/persistence/src/__tests__/society-new-game-fixture.test.ts','packages/persistence/src/__tests__/item-records.test.ts','packages/persistence/src/__tests__/npc-life-records.test.ts','packages/persistence/src/__tests__/upgrade-v14.test.ts','packages/persistence/src/__tests__/upgrade-v19.test.ts','packages/simulation/src/__tests__/crisis-fixtures.test.ts','packages/simulation/src/__tests__/law-fixture.test.ts','packages/ui/src/__tests__/v14-load.test.ts','tests/e2e/mansion-rooms.spec.ts']){write(file,fs.readFileSync(path.join(root,file),'utf8').replaceAll('society-v22/','society-v23/'));}
const golden='packages/simulation/src/__tests__/fixtures/catalog-golden.json';
const g=JSON.parse(fs.readFileSync(path.join(root,golden),'utf8'));for(const row of g){const saved=JSON.parse(row.session);saved.cityRulesetId=saved.state.city.society.rulesetId='tile-society-23';saved.state.city.society.garrison={};row.session=JSON.stringify(saved);}write(golden,JSON.stringify(g,null,2)+'\n');
fs.writeFileSync(path.join(folder,'red-existing-files.txt'),[...new Set(changed)].sort().join('\n')+'\n');
console.log(JSON.stringify({existingFiles:new Set(changed).size,newFixtures:10}));
