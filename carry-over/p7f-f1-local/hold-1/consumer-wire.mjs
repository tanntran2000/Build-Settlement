import fs from 'node:fs';
function edit(p,fn){const s=fs.readFileSync(p,'utf8').replaceAll('\r\n','\n');fs.writeFileSync(p,fn(s));}
function rep(s,a,b){if(!s.includes(a))throw Error(`Missing anchor: ${a.slice(0,70)}`);return s.replace(a,b);}
edit('packages/simulation/src/order-week.ts',s=>{
 s=rep(s,'import { societySoldiers,','import { teamBonus, societySoldiers,');s=s.replaceAll('skills=ctx?.postSkills[tile.id]','team=ctx?.posts[tile.id]').replace('||!skills)','||!team)');
 s=rep(s,'+=Math.min(effects.securityCap,Math.floor(Math.max(0,skills.combat-effects.threshold)/effects.securityStep));','+=teamBonus(team,skills=>Math.min(effects.securityCap,Math.floor(Math.max(0,skills.combat-effects.threshold)/effects.securityStep)));');
 s=rep(s,"ctx?.postTraits[tile.id]?.includes('warden')","team.leadTraits.includes('warden')");
 return rep(s,'+=Math.floor(Math.max(0,skills.negotiation-effects.threshold)/effects.authorityStep);','+=teamBonus(team,skills=>Math.floor(Math.max(0,skills.negotiation-effects.threshold)/effects.authorityStep));');
});
edit('packages/simulation/src/craft-week.ts',s=>{
 s=rep(s,'import { CRAFT_TRIAL,','import { teamBonus, CRAFT_TRIAL,');s=rep(s,"        const skill=input.ctx?.postSkills[tileId]?.[type==='smithy'?'technical':'medical']??0;\n",'');
 return rep(s,'CRAFT_TRIAL.skillSteps.filter(step=>skill>=step).length','teamBonus(input.ctx?.posts[tileId],skills=>CRAFT_TRIAL.skillSteps.filter(step=>skills[type===\'smithy\'?\'technical\':\'medical\']>=step).length)');
});
edit('packages/simulation/src/tile-trial-week.ts',s=>{
 s=rep(s,'import { lawTerms,','import { teamBonus, lawTerms,');s=s.replaceAll('ctx?.postSkills[tile.id]','ctx?.posts[tile.id]');
 s=rep(s,'const effect=ITEM_TRIAL.effects,skill=ctx.postSkills[tile.id].negotiation;','const effect=ITEM_TRIAL.effects;');
 return rep(s,'Math.min(effect.marketCapPercent,Math.floor(Math.max(0,skill-effect.threshold)/effect.marketStep))','teamBonus(ctx.posts[tile.id],skills=>Math.min(effect.marketCapPercent,Math.floor(Math.max(0,skills.negotiation-effect.threshold)/effect.marketStep)))');
});
edit('packages/simulation/src/tile-trial-apply.ts',s=>{
 s=rep(s,'import { LAW_IDS,','import { trimGarrison, LAW_IDS,');
 s=rep(s,'        tile.building = { typeId, level,','        if (c.type === "REPLACE") delete next.society!.garrison[tile.id];\n        tile.building = { typeId, level,');
 s=rep(s,'          tile.building.workers = c.workers as number;','          tile.building.workers = c.workers as number;\n          trimGarrison(next.society!, tile.id, tile.building.workers);');
 return rep(s,'          if (!c.enabled) tile.building.workers = 0;','          if (!c.enabled) { tile.building.workers = 0; delete next.society!.garrison[tile.id]; }');
});
edit('packages/simulation/src/society-facilities.ts',s=>rep(rep(s,'import { OUTSIDE_PLOTS,','import { trimGarrison, OUTSIDE_PLOTS,'),'  b.workers-=released; excess[pool]-=released;','  b.workers-=released; excess[pool]-=released;\n  trimGarrison(city.society!, tile.id, b.workers);'));
edit('packages/simulation/src/crime-week.ts',s=>rep(rep(s,'import { societySoldiers,','import { trimGarrison, societySoldiers,'),'tile.building!.workers-=count;left-=count;','tile.building!.workers-=count;left-=count;trimGarrison(society,tile.id,tile.building!.workers);'));
edit('packages/simulation/src/character-life-observation.ts',s=>rep(rep(s,'  acquisitionEnabled,','  freePostPlaces, acquisitionEnabled,'),'  const held = new Set(session.npcs.map(n => n.postTileId));\n','').replace('filter(id => !held.has(id))','filter(id => freePostPlaces(session,id)>0)'));
edit('packages/ui/src/CharacterLifeCharacters.svelte',s=>rep(rep(s,'SCENE_OPEN, sceneOpen,','freePostPlaces, SCENE_OPEN, sceneOpen,'),'  $: held = new Set(session.npcs.map(npc => npc.postTileId));\n','').replace('slots.filter(id => !held.has(id))','slots.filter(id => freePostPlaces(session,id)>0)'));
edit('packages/ui/src/items-view.ts',s=>{
 s=rep(s,'import {buildItemWeekContext}','import {buildItemWeekContext, buildPostTeams, teamBonus}');s=rep(s,'CRAFT_TRIAL, npcCityPostActive,','CRAFT_TRIAL,');
 const start=s.indexOf('function postedEquipment('),end=s.indexOf('export function workshopForecast',start);if(start<0||end<0)throw Error('postedEquipment');s=s.slice(0,start)+s.slice(end);
 s=rep(s,'    const operation=resolveWorkshopOperation(city,opening?buildItemWeekContext(opening):roster).byTile[tileId];','    const ctx=opening?buildItemWeekContext(opening):{posts:buildPostTeams(city,roster)};\n    const operation=resolveWorkshopOperation(city,opening?ctx as ReturnType<typeof buildItemWeekContext>:roster).byTile[tileId];');
 s=rep(s,"    const {npc,worn}=postedEquipment(city,roster,tileId);\n    const skill=npc?effectiveSkills(npc.character.skills,worn,npc.character.socialClass,b.typeId)[b.typeId==='smithy'?'technical':'medical']:0;",'');
 return rep(s,'CRAFT_TRIAL.skillSteps.filter(step=>skill>=step).length','teamBonus(ctx.posts[tileId],skills=>CRAFT_TRIAL.skillSteps.filter(step=>skills[b.typeId===\'smithy\'?\'technical\':\'medical\']>=step).length)');
});
console.log('Formula consumers, garrison trimming and UI free places wired.');
