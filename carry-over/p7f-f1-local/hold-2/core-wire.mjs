import fs from 'node:fs';
function edit(file,fn){fs.writeFileSync(file,fn(fs.readFileSync(file,'utf8')),'utf8');}
for(const file of ['packages/core/src/trial/society.ts','packages/core/src/data/tuning.json','packages/core/src/data/validate.ts'])edit(file,s=>s.replaceAll('tile-society-22','tile-society-23'));
edit('packages/core/src/trial/society.ts',s=>"import { isGarrisonShape, type Garrison } from '../posts/invariants.js';\n"+s.replace('export interface SocietyState {','export interface SocietyState {\n  garrison: Record<string, Garrison>;').replace('mansion:createMansionState()','mansion:createMansionState(), garrison:{}').replace("'acquisition','mansion']","'acquisition','mansion','garrison']").replace('return isMansionStructure(raw.mansion)','return isGarrisonShape(raw.garrison) && isMansionStructure(raw.mansion)'));
edit('packages/core/src/trial/state.ts',s=>"import { isGarrison } from '../posts/invariants.js';\n"+s.replace('if (!isMansionState(s.society.mansion, s, []))','if (!isGarrison(s.society.garrison, s) || !isMansionState(s.society.mansion, s, []))'));
edit('packages/core/src/world/npc-generator.ts',s=>s.replace('condition: conditionFromBody(body, life.lust) }','condition: conditionFromBody(body, life.lust), postLead: false }'));
edit('packages/core/src/world/npc.ts',s=>{
 s="import { postPlaces } from '../posts/catalog.js';\n"+s;
 s=s.replace('postTileId: string | null; life:', 'postTileId: string | null; postLead: boolean; life:');
 s=s.replace('function validNpcList(raw: unknown, city: TileTrialState, historical: boolean): boolean','export function isWorldNpcRecord(raw: unknown, city: TileTrialState): raw is WorldNpc { return validNpcList([raw], city, false, false); }\n\nfunction validNpcList(raw: unknown, city: TileTrialState, historical: boolean, complete = true): boolean');
 s=s.replace('const names = new Set<string>(), residents = new Map<string, number>();','const names = new Set<string>(), residents = new Map<string, number>(), counts = new Map<string, number>(), leads = new Map<string, number>();\n    const buildings = new Map(city.tiles.map(t => [t.id, t.building]));');
 s=s.replace("'ntr', 'body', 'condition'])","'ntr', 'body', 'condition', 'postLead'])");
 s=s.replace('const post = npc.postTileId;','const post = npc.postTileId;\n      if (!historical && (typeof npc.postLead !== \'boolean\' || post === null && npc.postLead)) return false;');
 s=s.replace('!slots.includes(post) || posts.has(post)','!slots.includes(post) || historical && posts.has(post)');
 s=s.replace('ids.add(c.id); names.add(c.name); if (post !== null) posts.add(post);',`ids.add(c.id); names.add(c.name); if (post !== null) {
        posts.add(post); const used = (counts.get(post) ?? 0) + 1; counts.set(post, used); leads.set(post, (leads.get(post) ?? 0) + Number(npc.postLead));
        const b = buildings.get(post); if (!historical && complete && (!b || used > postPlaces(b.typeId, b.level))) return false;
      }`);
 s=s.replace('return historical || isMansionState',"if (!historical && complete && [...posts].some(id => leads.get(id) !== 1)) return false;\n    return historical || !complete || isMansionState");
 return s;
});
edit('packages/core/src/trial/types.ts',s=>s.replace('export interface TileTrialReport {','export interface TileTrialReport {\n  newLeads?: { tileId: string; npcId: string }[];'));
edit('packages/core/src/index.ts',s=>s+"\nexport * from './posts/catalog.js';\nexport * from './posts/rules.js';\nexport * from './posts/invariants.js';\nexport { validateNpcPosts } from './data/validate.js';\n");
edit('packages/core/src/data/check.ts',s=>"import npcPosts from './npc-posts.json' with { type: 'json' };\n"+s.replace('export const SHIPPED_CHECKS = {',"export const SHIPPED_CHECKS = {\n  validateNpcPosts: { file: 'npc-posts.json', json: npcPosts, check: validators.validateNpcPosts },"));
edit('packages/core/src/data/validate.ts',s=>"import npcBondsJson from './npc-bonds.json' with { type: 'json' };\nimport type { NpcPostsCatalog } from '../posts/catalog.js';\n"+s+`\nexport function validateNpcPosts(value: unknown): NpcPostsCatalog {
  const ref = 'npc-posts.json#';
  try {
    ntrObject({marker: literal('TRIAL'), places: ntrObject({byLevel: denseTuple([positive,positive,positive]), 'watch-house': positive}),
      skills: fields([...NPC_MANAGER_BUILDING_TYPES], oneOf('management','technical','medical','combat','negotiation')),
      helperDivisor: positive, rivalMin: stat, friendMin: stat,
      training: ntrObject({weeks:positive,volunteers:positive,goodCombat:stat,goodWeeks:positive,goodVolunteers:positive,soldierSecurity:positive,soldiersPerLifeSaved:positive})})(value,ref,'');
    const data=value as NpcPostsCatalog;
    if(data.friendMin!==npcBondsJson.bonds.home.friendMin)fail(ref,'friendMin','expected NPC_BONDS.bonds.home.friendMin');
    if(data.rivalMin!==npcBondsJson.bonds.home.rivalMin)fail(ref,'rivalMin','expected NPC_BONDS.bonds.home.rivalMin');
    if(data.training.goodWeeks>data.training.weeks)fail(ref,'training.goodWeeks','expected no more than training.weeks');
    return data;
  } catch(error) { if(error instanceof CatalogError)error.message=error.message.replace(ref+'.',ref); throw error; }
}\n`);
console.log('Core state and catalog wired.');
