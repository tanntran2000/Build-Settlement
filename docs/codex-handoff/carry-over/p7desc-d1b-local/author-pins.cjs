// Apply the released BEFORE-AFTER inventory; dry mode is read-only.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const W='C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b',root='C:/Users/ADMIN/.t3/local-drafts/p7desc-d1';
const allow=JSON.parse(fs.readFileSync(path.join(__dirname,'allowlist.json'),'utf8'));
const before=fs.readFileSync(path.join(root,'BEFORE-AFTER.md'),'utf8').replace(/\r\n/g,'\n');
const pending=new Map(),errors=[];
function get(file){if(!pending.has(file)){const raw=fs.readFileSync(path.join(W,file),'utf8');pending.set(file,{raw,text:raw.replace(/\r\n/g,'\n')});}return pending.get(file);}
function replace(file,a,b,count=1){const item=get(file),n=item.text.split(a).length-1;if(n!==count){errors.push(file+': anchor '+a.slice(0,85)+' count '+n+' expected '+count);return;}item.text=item.text.split(a).join(b);}
const literalChanges=[];
for(const line of before.split('## Appearance data:')[0].split('\n')){
  const m=line.match(/^\| ([^|]+):(\d+) \| `(.*)` \| `(.*)` \|$/);if(!m)continue;
  const [,file,lineNo,a,b]=m;if(!file.includes('/__tests__/')&&!file.startsWith('tests/e2e/'))continue;
  const item=get(file),lines=item.text.split('\n'),old=a.replace(/\\\|/g,'|'),next=b.replace(/\\\|/g,'|');
  if(lines[+lineNo-1]!==old){errors.push(file+': released line '+lineNo+' differs');continue;}
  lines[+lineNo-1]=next;item.text=lines.join('\n');literalChanges.push({file,line:+lineNo,before:old,after:next});
}
const routes=['packages/persistence/src/__tests__/item-records.test.ts','packages/persistence/src/__tests__/npc-life-records.test.ts','packages/persistence/src/__tests__/society-new-game-fixture.test.ts','packages/persistence/src/__tests__/upgrade-v14.test.ts','packages/simulation/src/__tests__/crisis-fixtures.test.ts','packages/simulation/src/__tests__/law-fixture.test.ts','packages/ui/src/__tests__/v14-load.test.ts','tests/e2e/mansion-rooms.spec.ts'];
for(const file of routes)get(file).text=get(file).text.replaceAll('society-v18/','society-v19/');
const keys="'character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body'";
const strip="'intent', 'arc', 'secret', 'ntr', 'body'";
for(const file of allow.filter(p=>p.endsWith('.test.ts')&&!p.includes('/condition/')&&!p.endsWith('/upgrade-v18.test.ts')&&!p.endsWith('/v18-load.test.ts'))){
  if(!fs.existsSync(path.join(W,file)))continue;const item=get(file);
  item.text=item.text.replaceAll(keys,keys+", 'condition'").replaceAll(strip+']',strip+", 'condition']");
  item.text=item.text.replaceAll("Reflect.deleteProperty(npc, 'ntr'); Reflect.deleteProperty(npc, 'body');","Reflect.deleteProperty(npc, 'ntr'); Reflect.deleteProperty(npc, 'body'); Reflect.deleteProperty(npc, 'condition');");
  item.text=item.text.replaceAll('delete npc.ntr; delete npc.body;','delete npc.ntr; delete npc.body; delete npc.condition;');
}
get('tests/e2e/mansion-rooms.spec.ts').text=get('tests/e2e/mansion-rooms.spec.ts').text.replaceAll(strip+']',strip+", 'condition']");
const bonds='packages/core/src/bonds/__tests__/npc-bonds-state.test.ts';
replace(bonds,'    expect(JSON.stringify(legacy)).toBe(JSON.stringify(row.result));','    legacy.profile.appearance = row.result.profile.appearance;\n    expect(JSON.stringify(legacy)).toBe(JSON.stringify(row.result));');
replace(bonds,'    expect(made.profile).toStrictEqual(row.result.profile);','    expect({ ...made.profile, appearance: row.result.profile.appearance }).toStrictEqual(row.result.profile);');
const ntr='packages/core/src/ntr/__tests__/npc-ntr-state.test.ts';
replace(ntr,'lastTier: string;','lastTier: string; strayed: boolean;');
replace(ntr,"lastTier: 'pure',","lastTier: 'pure', strayed: false,");
replace(ntr,'const { ntr, body, ...oldNpc } = augmented;','const { ntr, body, condition, ...oldNpc } = augmented;');
replace(ntr,'    expect([ntr, body]).toStrictEqual([ZERO, expectedBody]);','    expect([ntr, body]).toStrictEqual([ZERO, expectedBody]);\n    expect(condition).toBeDefined();');
replace(ntr,'JSON.stringify({ npc: oldNpc, profile: made.profile })','JSON.stringify({ npc: oldNpc, profile: { ...made.profile, appearance: row.result.profile.appearance } })');
const generator='packages/core/src/world/__tests__/npc-generator.test.ts';
get(generator).text="import { readFileSync } from 'node:fs';\n"+get(generator).text;
replace(generator,'const samplePins = [',"const basePins = JSON.parse(readFileSync(new URL('../../condition/__tests__/fixtures/generator-v18.json', import.meta.url), 'utf8')).samplePins as { seed: number; week: number; source: string; slot: number | 'lot'; result: { profile: core.CharacterProfile } }[];\nconst samplePins = [");
replace(generator,'const { interaction, intent, arc, secret, ntr, body, ...npc }','const { interaction, intent, arc, secret, ntr, body, condition, ...npc }');
replace(generator,'    expect(sha({ ...generated, npc })).toBe(hash);',"    const witness = basePins.find(row => row.seed === seed && row.week === week && row.source === source && row.slot === slot);\n    expect(witness).toBeDefined(); expect(condition).toBeDefined();\n    expect(sha({ ...generated, npc, profile: { ...generated.profile, appearance: witness!.result.profile.appearance } })).toBe(hash);");
const records='packages/persistence/src/__tests__/session-records.test.ts';
replace(records,"|| version === 'society-v17')", "|| version === 'society-v17' || version === 'society-v18')");
replace(records,"if (version === 'society-v18')", "if (version === 'society-v19')");
replace(records,'interaction, intent, arc, secret, ntr, body, household:', 'interaction, intent, arc, secret, ntr, body, condition, household:');
const fullCondition={parts:Object.fromEntries(['hand','mouth','breast','vagina','ass'].map(p=>[p,{wear:0,worn:0,permanent:false,load:0,careWeek:null}])),marks:[],perfume:null,surgeryWeek:null,basics:{rags:true,bra:true,panties:true}};
for(const file of ['packages/persistence/src/__tests__/upgrade-v15.test.ts','packages/persistence/src/__tests__/upgrade-v16.test.ts','packages/persistence/src/__tests__/upgrade-v17.test.ts','packages/simulation/src/__tests__/npc-ntr-imports.test.ts','packages/ui/src/__tests__/v17-load.test.ts']){
  const item=get(file);item.text=item.text.replace("lastTier: 'pure'","lastTier: 'pure', strayed: false");
}
for(const version of [15,16,17]){
  const file='packages/persistence/src/__tests__/upgrade-v'+version+'.test.ts';
  const item=get(file);item.text=item.text.replace("import * as persistence from '../index.js';", "import * as persistence from '../index.js';\nconst D1_CONDITION = "+JSON.stringify(fullCondition)+';');
  if(version===17){
    replace(file,'body: structuredClone(bodies[i])','body: structuredClone(bodies[i]), condition: structuredClone(D1_CONDITION)');
    get(file).text=get(file).text.replaceAll('encode(next, 18)','encode(next, 19)').replaceAll('encode(state, 18)','encode(state, 19)');
  }else replace(file,'body: earlierBody(npc.life.history.counters)','body: earlierBody(npc.life.history.counters), condition: structuredClone(D1_CONDITION)');
}
const ui='packages/ui/src/__tests__/v17-load.test.ts';
replace(ui,'  return next;','  for (const npc of next.npcs) Object.assign(npc, { condition: '+JSON.stringify(fullCondition)+' });\n  return next;');
replace('packages/core/src/__tests__/catalog-data.test.ts','ffb8fb8c36a4de3ec4f4102bc400a38f1e1be9bf46dd37f3c9f6b70339f522be','ced0292a589fbec017737b8737f5afbb742ad6110af8461bfa9dce54ece9a857');
// Correction1 releases only the generated look words in this one description.
const catalog=fs.readFileSync(path.join(W,'packages/core/src/character/catalog.ts'),'utf8');
const ids=name=>[...catalog.slice(catalog.indexOf('export const '+name+':')).split(']);')[0].matchAll(/\bid: '([^']+)'/g)].map(m=>m[1]);
const oldCatalog=JSON.parse(fs.readFileSync(path.join(W,'packages/core/src/data/npc-generator.json'),'utf8'));
const nextAppearance=structuredClone(oldCatalog.appearance);
nextAppearance.skinTone=ids('SKIN_TONES');nextAppearance.eyeColor=ids('EYE_COLORS');nextAppearance.build=ids('BUILDS');
for(const [key,name]of Object.entries({color:'HAIR_COLORS',length:'HAIR_LENGTHS',texture:'HAIR_TEXTURES',style:'HAIR_STYLES'}))nextAppearance.hair[key]=ids(name);
nextAppearance.face={shape:ids('FACE_SHAPES'),features:ids('FACE_FEATURES').map(x=>[x])};
function look(a){let hash=2166136261;for(const c of 'npc_w1_guild_0')hash=Math.imul(hash^c.charCodeAt(0),16777619)>>>0;let state=(3^hash^0x4e504c31)>>>0;
  const random=()=>{state=(state+0x6d2b79f5)|0;let word=Math.imul(state^(state>>>15),state|1);word^=word+Math.imul(word^(word>>>7),word|61);return((word^(word>>>14))>>>0)/4294967296;};
  const draws=Array.from({length:60},random),traits=1+Math.floor(draws[10]*2);let index=23+traits;
  const one=list=>list[Math.floor(draws[index++]*list.length)];
  return{presentation:one(a.presentation),skinTone:one(a.skinTone),eyeColor:one(a.eyeColor),hair:{color:one(a.hair.color),length:one(a.hair.length),texture:one(a.hair.texture),style:one(a.hair.style)},face:{shape:one(a.face.shape),features:one(a.face.features)},build:one(a.build),heightCm:one(a.heightCm),weightKg:one(a.weightKg),outfit:one(a.outfit)};
}
const oldLook=look(oldCatalog.appearance),newLook=look(nextAppearance);
assert.equal(oldLook.skinTone,'deep_brown');assert.equal(oldLook.eyeColor,'green');assert.equal(oldLook.build,'slim');
assert.deepEqual([oldLook.hair.length,oldLook.hair.texture,oldLook.hair.color],['shoulder_length','wavy','black']);
const words=id=>({shoulder_length:'shoulder-length',straight:'',heavy_set:'heavy-set',average:'average build'}[id]??id.replaceAll('_',' '));
const oldDescription='Idrel Emberloom · 47 · Technician from Ashfield · average height, slim · deep brown skin · shoulder-length wavy black hair · green eyes · steady learner';
const newDescription='Idrel Emberloom · 47 · Technician from Ashfield · average height, '+words(newLook.build)+' · '+words(newLook.skinTone)+' skin · '+[newLook.hair.length,newLook.hair.texture,newLook.hair.color].map(words).filter(Boolean).join(' ')+' hair · '+words(newLook.eyeColor)+' eyes · steady learner';
replace('packages/core/src/character/__tests__/session.test.ts',oldDescription,newDescription);
const report={literalChanges,correction1:{before:oldDescription,after:newDescription,oldLook,newLook},changed:[...pending].filter(([,v])=>v.raw.replace(/\r\n/g,'\n')!==v.text).map(([p])=>p),errors};
if(process.argv.includes('--write')){
  assert.equal(errors.length,0,errors.join('\n'));
  for(const [file,item] of pending){if(item.raw.replace(/\r\n/g,'\n')===item.text)continue;assert(allow.includes(file),file);fs.writeFileSync(path.join(W,file),item.raw.includes('\r\n')?item.text.replace(/\n/g,'\r\n'):item.text,'utf8');}
  fs.writeFileSync(path.join(__dirname,'released-pins.json'),JSON.stringify(report,null,2),'utf8');
}
console.log(JSON.stringify({changed:report.changed,correction1:report.correction1,errors},null,2));
