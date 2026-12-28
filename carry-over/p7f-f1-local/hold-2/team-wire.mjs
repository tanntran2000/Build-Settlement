import fs from 'node:fs';
function edit(p,fn){const s=fs.readFileSync(p,'utf8').replaceAll('\r\n','\n');fs.writeFileSync(p,fn(s));}
function rep(s,a,b){if(!s.includes(a))throw Error(`Missing anchor: ${a.slice(0,90)}`);return s.replace(a,b);}
edit('packages/core/src/trial/items.ts',s=>{
 s=rep(s,"import { npcCityPostActive } from '../mansion/rules.js';\nimport { ntrPostSkills } from '../ntr/rules.js';","import { buildPostWork, type PostTeam, type PostNeighbours } from '../posts/rules.js';");
 s=rep(s,'postSkills:Record<string,Skills>;postTraits:Record<string,string[]>;','posts:Record<string,PostTeam>;workedAt?:ReadonlyMap<string,string>;neighbours?:PostNeighbours;');
 s=rep(s,'const player=definitions(session.player.character.id),postSkills:Record<string,Skills>={},postTraits:Record<string,string[]>={};','const player=definitions(session.player.character.id),work=buildPostWork(session.city,session.npcs,session.bonds);');
 const start=s.indexOf('  for(const npc of session.npcs)if(npc.postTileId&&');const end=s.indexOf('  return {postSkills,postTraits,',start);if(start<0||end<0)throw Error('context loop');s=s.slice(0,start)+s.slice(end);
 return rep(s,'return {postSkills,postTraits,','return {...work,');
});
edit('packages/simulation/src/workshop-operation.ts',s=>{
 s=rep(s,'npcCityPostActive, npcSkills, ntrPostSkills, LAW_CATALOG, lawTerms, ITEM_CATALOG, ITEM_TRIAL, effectiveSkills, isWearable, isOpenItemSlot,','buildPostTeams, teamBonus, LAW_CATALOG, lawTerms, ITEM_TRIAL,');
 s=rep(s,"Pick<ItemWeekContext,'postSkills'|'postTraits'>","Pick<ItemWeekContext,'posts'>");
 const start=s.indexOf('  if(!context||');const end=s.indexOf('\n}\n',start);s=s.slice(0,start)+"  return !context || 'posts' in context ? context : {posts:buildPostTeams(state,context)};"+s.slice(end);
 s=rep(s,'  const skills=ctx?.postSkills[tileId];if(!skills)return amount;','  const team=ctx?.posts[tileId];if(!team)return amount;');
 s=rep(s,'const skillPercent=Math.min(effects.outputCapPercent,Math.floor(Math.max(0,skills[skill]-effects.threshold)/effects.outputStep)*effects.outputPercent);','const skillPercent=teamBonus(team,skills=>Math.min(effects.outputCapPercent,Math.floor(Math.max(0,skills[skill]-effects.threshold)/effects.outputStep)*effects.outputPercent));');
 return rep(s,"ctx?.postTraits[tileId]?.includes('ledger')","team.leadTraits.includes('ledger')");
});
edit('packages/simulation/src/world-npc.ts',s=>{
 s=rep(s,'import { isNpcBondList,','import { freePostPlaces, settlePostLeads, isNpcBondList,');
 s=rep(s,'"NO_BED" |','"NO_CITY_POST" | "ALREADY_LEAD" | "NO_BED" |');
 s=rep(s,'UNASSIGN_NPC: ["npcId"],','UNASSIGN_NPC: ["npcId"], SET_POST_LEAD: ["npcId"],');
 s=rep(s,'    if (c.type === "MOVE_NPC_HOME") {','    if (c.type === "SET_POST_LEAD") {\n      if (npc.postTileId === null) return fail("NO_CITY_POST", "Select an NPC with a city post.");\n      if (npc.postLead) return fail("ALREADY_LEAD", "She already leads that team.");\n      for (const member of next.npcs) if (member.postTileId === npc.postTileId) member.postLead = member === npc;\n    } else if (c.type === "MOVE_NPC_HOME") {');
 s=rep(s,'if (next.npcs.some(n => n.postTileId === c.tileId)) return fail("POST_OCCUPIED", "Another NPC already manages that building.");','if (freePostPlaces(next, c.tileId!) === 0) return fail("POST_OCCUPIED", "Every place there is taken.");');
 s=rep(s,'    next.city.revision =','    settlePostLeads(next.npcs, next.city);\n    next.city.revision =');return s;
});
edit('packages/simulation/src/world-npc-apply.ts',s=>{
 s=rep(s,'import { managerSlotTileIds,','import { settlePostLeads, managerSlotTileIds,');
 return rep(s,'    return { success: true, next:', '    const promoted = settlePostLeads(npcs, city);\n    const report = result.report && promoted.length ? Object.freeze({...result.report, newLeads: promoted.map(npcId => ({npcId,tileId:npcs.find(npc=>npc.character.id===npcId)!.postTileId!}))}) : result.report;\n    return { success: true, next:').replace('...(result.report ? { report: result.report } : {})','...(report ? { report } : {})');
});
edit('packages/simulation/src/mansion-command.ts',s=>rep(rep(s,'  actionPointsLeft,','  settlePostLeads, actionPointsLeft,'),'    city.revision =','    settlePostLeads(next.npcs, city);\n    city.revision ='));
edit('packages/simulation/src/npc-acquisition.ts',s=>rep(rep(s,'  ACQUISITION_SOURCES,','  settlePostLeads, ACQUISITION_SOURCES,'),'    city.revision =','    settlePostLeads(next.npcs, city);\n    city.revision ='));
edit('packages/simulation/src/character-life-command.ts',s=>{
 s=rep(s,'buildItemWeekContext, npcCityPostActive,','buildItemWeekContext, settlePostLeads,');
 s=s.replaceAll("'UNASSIGN_NPC' | 'MOVE_NPC_HOME'","'UNASSIGN_NPC' | 'SET_POST_LEAD' | 'MOVE_NPC_HOME'").replaceAll("'UNASSIGN_NPC', 'MOVE_NPC_HOME'","'UNASSIGN_NPC', 'SET_POST_LEAD', 'MOVE_NPC_HOME'").replaceAll("type === 'UNASSIGN_NPC' ? ['npcId']","(type === 'UNASSIGN_NPC' || type === 'SET_POST_LEAD') ? ['npcId']").replaceAll("type === 'UNASSIGN_NPC' || type === 'MOVE_NPC_HOME'","type === 'UNASSIGN_NPC' || type === 'SET_POST_LEAD' || type === 'MOVE_NPC_HOME'");
 const start=s.indexOf('    const worked = context &&');const end=s.indexOf('    const result =',start);if(start<0||end<0)throw Error('worked');s=s.slice(0,start)+'    const workedAt = context?.workedAt;\n    const worked = workedAt && new Set(workedAt.keys());\n'+s.slice(end);
 s=rep(s,'bonds: next.bonds });','bonds: next.bonds, workedAt, neighbours: context?.neighbours });');
 s=rep(s,'{ week, seed: worldSeed, worked }','{ week, seed: worldSeed, worked, workedAt }');
 s=rep(s,'      const interactionWeek =','      const promoted = settlePostLeads(next.npcs, next.city);\n      if (promoted.length) report = Object.freeze({...report, newLeads: [...(report.newLeads ?? []), ...promoted.map(npcId => ({npcId,tileId:next.npcs.find(npc=>npc.character.id===npcId)!.postTileId!}))]});\n      const interactionWeek =');return s;
});
edit('packages/simulation/src/npc-life-week.ts',s=>{
 s=rep(s,'type NpcBond,','type PostNeighbours, type NpcBond,');
 s=rep(s,'bonds?: readonly NpcBond[]','bonds?: readonly NpcBond[]; workedAt?: ReadonlyMap<string,string>; neighbours?: PostNeighbours');
 s=rep(s,'  for (const npc of next) {',`  const neighbours = input.neighbours ?? new Map(npcs.map(npc => [npc.character.id, {friend:false,rival:false}]));
  if (!input.neighbours) for (const bond of input.bonds ?? []) {
    const a=residents.get(bond.a), b=residents.get(bond.b);
    if (!a || !b || !(a.household.home===b.household.home || input.workedAt?.has(bond.a) && input.workedAt.get(bond.a)===input.workedAt.get(bond.b))) continue;
    for (const id of [bond.a,bond.b]) { const flags=neighbours.get(id)!; flags.friend ||= bond.closeness>=NPC_BONDS.bonds.home.friendMin; flags.rival ||= bond.rivalry>=NPC_BONDS.bonds.home.rivalMin; }
  }
  for (const npc of next) {`);
 const start=s.indexOf('      const neighbours = (input.bonds');const end=s.indexOf('      delta =',start);if(start<0||end<0)throw Error('neighbours');s=s.slice(0,start)+`      const flags = neighbours.get(npc.character.id);
      if (flags?.friend) denominator *= home.friendDivisor;
      if (flags?.rival) numerator += home.rivalAdd * denominator;
`+s.slice(end);return s;
});
edit('packages/simulation/src/npc-interaction-week.ts',s=>rep(s,'worked?: ReadonlySet<string>','worked?: ReadonlySet<string>; workedAt?: ReadonlyMap<string,string>'));
edit('packages/simulation/src/npc-bonds-week.ts',s=>rep(rep(s,'week: number): boolean {','week: number, workedAt?: ReadonlyMap<string,string>): boolean {'),'return a.household.home === b.household.home ||','return a.household.home === b.household.home || (workedAt?.has(a.character.id) && workedAt.get(a.character.id)===workedAt.get(b.character.id)) ||').replaceAll('met(a, b, input.week)','met(a, b, input.week, input.workedAt)').replace('input: { week: number; seed: number }): NonNullable<InteractionReport[\'bonds\']>','input: { week: number; seed: number; workedAt?: ReadonlyMap<string,string> }): NonNullable<InteractionReport[\'bonds\']>'));
console.log('Team context and lead lifecycle wired.');
