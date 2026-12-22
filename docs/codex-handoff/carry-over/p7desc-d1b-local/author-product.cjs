const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const W='C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b',edits=[];
function edit(file,change){const raw=fs.readFileSync(path.join(W,file),'utf8');let text=raw.replace(/\r\n/g,'\n');const replace=(a,b,n=1)=>{assert.equal(text.split(a).length-1,n,file+': '+a.slice(0,65));text=text.split(a).join(b);};change(replace,()=>text,s=>{text=s;});edits.push({file,raw,text});}
edit('packages/core/src/data/validate.ts',replace=>{replace('readonly rulesetId: "tile-society-18"','readonly rulesetId: "tile-society-19"');replace('literal("tile-society-18")','literal("tile-society-19")');});
edit('packages/core/src/data/tuning.json',replace=>replace('"rulesetId": "tile-society-18"','"rulesetId": "tile-society-19"'));
edit('packages/core/src/trial/society.ts',replace=>replace("export const SOCIETY_RULESET = 'tile-society-18';","export const SOCIETY_RULESET = 'tile-society-19';"));
edit('packages/core/src/ntr/types.ts',replace=>replace('lastTier: NtrTier;','lastTier: NtrTier; strayed: boolean;'));
edit('packages/core/src/ntr/body.ts',replace=>replace("lastTier: 'pure' };","lastTier: 'pure', strayed: false };"));
edit('packages/core/src/ntr/invariants.ts',replace=>{replace("'boundaries', 'lastTier'])","'boundaries', 'lastTier', 'strayed'])");replace("typeof raw.letGo !== 'boolean' || !known(raw.lastTier", "typeof raw.letGo !== 'boolean' || typeof raw.strayed !== 'boolean' || !known(raw.lastTier");});
edit('packages/core/src/world/npc.ts',replace=>{
  replace("import type { NpcNtr, NpcBody } from '../ntr/types.js';","import type { NpcNtr, NpcBody } from '../ntr/types.js';\nimport type { NpcCondition } from '../condition/types.js';\nimport { isNpcCondition } from '../condition/invariants.js';");
  replace('ntr: NpcNtr; body: NpcBody }','ntr: NpcNtr; body: NpcBody; condition: NpcCondition }');
  replace("'ntr', 'body'])","'ntr', 'body', 'condition'])");
  replace('!isNpcBody(npc.body)))','!isNpcBody(npc.body) || !isNpcCondition(npc.condition, city.world.week)))');
});
edit('packages/core/src/world/npc-generator.ts',replace=>{
  replace("import { emptyNtr, bodyFromCounters } from '../ntr/body.js';","import { emptyNtr, bodyFromCounters } from '../ntr/body.js';\nimport { conditionFromBody } from '../condition/rules.js';");
  replace('  const secretId = secretFor(seed, id);','  const secretId = secretFor(seed, id);\n  const body = bodyFromCounters(life.history.counters);');
  replace('ntr: emptyNtr(), body: bodyFromCounters(life.history.counters) }, profile','ntr: emptyNtr(), body, condition: conditionFromBody(body) }, profile');
});
edit('packages/core/src/index.ts',(_replace,get,set)=>set(get().trimEnd()+"\nexport * from './condition/invariants.js';\nexport * from './condition/rules.js';\n"));
edit('packages/core/src/data/npc-generator.json',(_replace,get,set)=>{
  const data=JSON.parse(get()),original=structuredClone(data),catalog=fs.readFileSync(path.join(W,'packages/core/src/character/catalog.ts'),'utf8');
  const ids=name=>[...catalog.slice(catalog.indexOf('export const '+name+':')).split(']);')[0].matchAll(/\bid: '([^']+)'/g)].map(m=>m[1]);
  const a=data.appearance;a.skinTone=ids('SKIN_TONES');a.eyeColor=ids('EYE_COLORS');a.build=ids('BUILDS');
  for(const [key,name]of Object.entries({color:'HAIR_COLORS',length:'HAIR_LENGTHS',texture:'HAIR_TEXTURES',style:'HAIR_STYLES'}))a.hair[key]=ids(name);
  a.face={shape:ids('FACE_SHAPES'),features:ids('FACE_FEATURES').map(id=>[id])};
  assert.deepEqual(a.outfit,['role_default']);
  const {appearance:oldAppearance,...oldRest}=original,{appearance:newAppearance,...newRest}=data;assert.deepEqual(newRest,oldRest);
  for(const key of ['presentation','heightCm','weightKg','measurements','outfit'])assert.deepEqual(newAppearance[key],oldAppearance[key]);
  set(JSON.stringify(data,null,2)+'\n');
});
edit('packages/persistence/src/upgrade-v17.ts',(_replace,_get,set)=>set(`import {
  bodyFromCounters, hasWeeklyKeys, type NpcNtr,
  type CharacterLifeSessionState, type NpcWorldSessionState, type TileTrialState, type WorldSessionState,
} from '@haven/core';
import { captureSaveData } from './world-session-save.js';
import { upgradeV18City, upgradeV18WorldSession, upgradeV18NpcWorldSession, upgradeV18Session } from './upgrade-v18.js';

export const V17_RULESET = 'tile-society-17';
type Data = Record<string, unknown>;
type V18NpcNtr = Omit<NpcNtr, 'strayed'>;
const record = (raw: unknown): raw is Data => !!raw && typeof raw === 'object' && !Array.isArray(raw);
function emptyV18Ntr(): V18NpcNtr {
  return { lanes: [{ id: 'strangers', live: 0, core: 0 }], regulars: [], sharing: { live: 0, core: 0 },
    pleas: 0, caught: 0, lastView: null, planned: null, choice: null, discovered: [],
    confrontations: [], letGo: false, boundaries: {}, lastTier: 'pure' };
}
function cityToV18(raw: unknown): boolean {
  if (!record(raw) || !record(raw.society) || raw.society.rulesetId !== V17_RULESET) return false;
  if (!Array.isArray(raw.tiles) || raw.tiles.some(tile => record(tile) && record(tile.building) && tile.building.typeId === 'brothel')) return false;
  raw.society.rulesetId = 'tile-society-18';
  return true;
}
function npcsToV18(raw: unknown): boolean {
  if (!Array.isArray(raw)) return false;
  for (const npc of raw) {
    if (!hasWeeklyKeys(npc, ['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret']) ||
        !record(npc.life) || !record(npc.life.history) || !record(npc.life.history.counters)) return false;
    Object.assign(npc, { ntr: emptyV18Ntr(), body: bodyFromCounters(npc.life.history.counters as Record<string, number>) });
  }
  return true;
}
function convert<T>(raw: unknown, change: (snapshot: Data) => unknown, finish: (value: unknown) => T | null): T | null {
  try {
    const snapshot: unknown = structuredClone(captureSaveData(raw));
    return record(snapshot) ? finish(change(snapshot)) : null;
  } catch { return null; }
}
export function upgradeV17City(raw: unknown): TileTrialState | null {
  return convert(raw, snapshot => cityToV18(snapshot) ? snapshot : null, upgradeV18City);
}
export function upgradeV17WorldSession(raw: unknown): WorldSessionState | null {
  return convert(raw, snapshot => hasWeeklyKeys(snapshot, ['city', 'outside']) && cityToV18(snapshot.city) ? snapshot : null, upgradeV18WorldSession);
}
export function upgradeV17NpcWorldSession(raw: unknown): NpcWorldSessionState | null {
  return convert(raw, snapshot => {
    if (!hasWeeklyKeys(snapshot, ['city', 'outside', 'npcs', 'bonds']) || !cityToV18(snapshot.city) || !npcsToV18(snapshot.npcs)) return null;
    return snapshot;
  }, upgradeV18NpcWorldSession);
}
export function upgradeV17Session(raw: unknown, week: number): CharacterLifeSessionState | null {
  if (!Number.isSafeInteger(week) || week < 1) return null;
  return convert(raw, snapshot => {
    if (!hasWeeklyKeys(snapshot, ['city', 'outside', 'npcs', 'bonds', 'player', 'profiles']) || !cityToV18(snapshot.city) ||
        !record(snapshot.city) || !record(snapshot.city.world) || snapshot.city.world.week !== week || !npcsToV18(snapshot.npcs)) return null;
    return snapshot;
  }, next => upgradeV18Session(next, week));
}
`));
const importV18="import { upgradeV18Session, V18_RULESET } from './upgrade-v18.js';";
edit('packages/persistence/src/character-life-save.ts',replace=>{
  replace("import { upgradeV17Session, V17_RULESET } from './upgrade-v17.js';", "import { upgradeV17Session, V17_RULESET } from './upgrade-v17.js';\n"+importV18);
  replace('version === V16_RULESET || version === V17_RULESET','version === V16_RULESET || version === V17_RULESET || version === V18_RULESET',2);
  replace(': upgradeV17Session(state, savedSessionWeek(state));', ': version === V17_RULESET ? upgradeV17Session(state, savedSessionWeek(state)) : upgradeV18Session(state, savedSessionWeek(state));');
});
edit('packages/persistence/src/world-session-save.ts',replace=>{
  replace("import { upgradeV17WorldSession, V17_RULESET } from './upgrade-v17.js';", "import { upgradeV17WorldSession, V17_RULESET } from './upgrade-v17.js';\nimport { upgradeV18WorldSession, V18_RULESET } from './upgrade-v18.js';");
  replace('value.cityRulesetId !== V17_RULESET)', 'value.cityRulesetId !== V17_RULESET && value.cityRulesetId !== V18_RULESET)');
  replace('value.cityRulesetId === V16_RULESET || value.cityRulesetId === V17_RULESET)', 'value.cityRulesetId === V16_RULESET || value.cityRulesetId === V17_RULESET || value.cityRulesetId === V18_RULESET)');
  replace(': upgradeV17WorldSession(state);', ': value.cityRulesetId === V17_RULESET ? upgradeV17WorldSession(state) : upgradeV18WorldSession(state);');
});
edit('packages/persistence/src/session-records.ts',replace=>{
  replace("import { upgradeV17City, upgradeV17NpcWorldSession, upgradeV17Session, V17_RULESET } from './upgrade-v17.js';", "import { upgradeV17City, upgradeV17NpcWorldSession, upgradeV17Session, V17_RULESET } from './upgrade-v17.js';\nimport { upgradeV18City, upgradeV18NpcWorldSession, upgradeV18Session, V18_RULESET } from './upgrade-v18.js';");
  replace('    if (ruleset === V17_RULESET) return upgradeV17City(raw) !== null;', '    if (ruleset === V17_RULESET) return upgradeV17City(raw) !== null;\n    if (ruleset === V18_RULESET) return upgradeV18City(raw) !== null;');
  replace('ruleset === V16_RULESET || ruleset === V17_RULESET;', 'ruleset === V16_RULESET || ruleset === V17_RULESET || ruleset === V18_RULESET;');
  replace('session.city.society?.rulesetId === V17_RULESET ?', 'session.city.society?.rulesetId === V17_RULESET || session.city.society?.rulesetId === V18_RULESET ?');
  replace('  const v17 = meta.rulesetId === V17_RULESET;', '  const v17 = meta.rulesetId === V17_RULESET;\n  const v18 = meta.rulesetId === V18_RULESET;');
  replace('current || v17 ?', 'current || v18 || v17 ?',2);
  replace('(current ? captureSaveData(v.npc) : v.npc)', '(current || v18 ? captureSaveData(v.npc) : v.npc)');
  replace('        : v17 ? upgradeV17NpcWorldSession', '        : v18 ? upgradeV18NpcWorldSession({ city, outside, npcs: candidate, bonds: [] }) !== null\n        : v17 ? upgradeV17NpcWorldSession');
  replace('if (v14 || v15 || v16 || v17)', 'if (v14 || v15 || v16 || v17 || v18)');
  replace(': upgradeV17Session(state, city.world.week);', ': v17 ? upgradeV17Session(state, city.world.week) : upgradeV18Session(state, city.world.week);');
});
edit('packages/persistence/src/index.ts',(_replace,get,set)=>set(get().trimEnd()+"\nexport { V18_RULESET, upgradeV18City, upgradeV18WorldSession, upgradeV18NpcWorldSession, upgradeV18Session } from './upgrade-v18.js';\n"));
edit('packages/ui/src/character-life-session.ts',replace=>{
  replace('upgradeV17Session, V14_RULESET','upgradeV17Session, upgradeV18Session, V14_RULESET');
  replace('V16_RULESET, V17_RULESET','V16_RULESET, V17_RULESET, V18_RULESET',3);
  replace(': version === V17_RULESET ? upgradeV17Session(snapshot, savedSessionWeek(snapshot)) : snapshot;', ': version === V17_RULESET ? upgradeV17Session(snapshot, savedSessionWeek(snapshot))\n      : version === V18_RULESET ? upgradeV18Session(snapshot, savedSessionWeek(snapshot)) : snapshot;');
  replace('&& !identifiesRuleset(records, V17_RULESET)', '&& !identifiesRuleset(records, V17_RULESET) && !identifiesRuleset(records, V18_RULESET)');
});
for(const [file,fn]of [['world-session.ts','upgradeV18WorldSession'],['world-npc-session.ts','upgradeV18NpcWorldSession']])edit('packages/ui/src/'+file,replace=>{
  const old=fn.replace('V18','V17');replace(old+', V14_RULESET',old+', '+fn+', V14_RULESET');
  replace('V16_RULESET, V17_RULESET }','V16_RULESET, V17_RULESET, V18_RULESET }');
  replace('version === V17_RULESET ? '+old+'(snapshot) : snapshot;', 'version === V17_RULESET ? '+old+'(snapshot) : version === V18_RULESET ? '+fn+'(snapshot) : snapshot;');
});
if(process.argv.includes('--write')){
  const allow=JSON.parse(fs.readFileSync(path.join(__dirname,'allowlist.json'),'utf8'));
  const hashes=allow.filter(p=>p.endsWith('.test.ts')&&fs.existsSync(path.join(W,p))).map(p=>({path:p,sha256:crypto.createHash('sha256').update(fs.readFileSync(path.join(W,p),'utf8').replace(/\r\n/g,'\n')).digest('hex')}));
  fs.writeFileSync(path.join(__dirname,'red-assertion-hashes.json'),JSON.stringify(hashes,null,2),'utf8');
  for(const {file,raw,text}of edits){assert(allow.includes(file),file);fs.writeFileSync(path.join(W,file),raw.includes('\r\n')?text.replace(/\n/g,'\r\n'):text,'utf8');}
}
console.log(JSON.stringify(edits.map(({file,raw,text})=>({file,beforeLines:raw.split('\n').length,afterLines:text.split('\n').length})),null,2));
