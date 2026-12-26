import {payNpcWages} from '../../simulation/src/household-week.js';
import {buildItemWeekContext} from '@haven/core';
import { isCondom, lipstickColour, NPC_LIPSTICK, SCENE_OPEN, ITEM_CATALOG, ITEM_TRIAL, effectiveSkills, buildingWorkerCap, TRIAL_BUILDINGS, OUTSIDE_TRIAL, type ItemDefinition, type ItemInstance, type ItemsState, type Slot, type CharacterLifeSessionState, type Skill, type TileTrialState, type ItemWeekReport } from '@haven/core';
import { BASIC_PIECES, gearWeek, wornGear, takeOffPercent, NPC_BONDS, NPC_CONDITION, NPC_ONLY_SLOTS, npcOutfit, outfitWeek, CRAFT_TRIAL, npcCityPostActive, mansionResidentRole, MANSION_CATALOG, MANSION_TILE_ID, RECIPES, type WorldNpc } from '@haven/core';
import { resolveWorkshopOperation } from '@haven/simulation';
import { forecastWorkshopOperation } from './society-view.js';
import { projectMansionWeek } from './mansion-projection.js';

export const itemTitle = (s: string) => s.replace(/(^|[-_ ])\w/g, part => part.replace(/[-_]/g,' ').toUpperCase());
const everyday: Slot[] = ['earrings','necklace','top','bottom','shoes','ring','weapon','hand'];
export function equipmentSlots(kind: 'player'|'npc') {
  return [...everyday,...(kind==='npc'?NPC_ONLY_SLOTS:[])].map(id=>({id,label:itemTitle(id),intimate:NPC_ONLY_SLOTS.includes(id)}));
}
// What an intimate piece is, for any wearer.
export function intimateLines({intimate,beauty}:ItemDefinition):string[] {
  if(!intimate)return [];
  if(intimate.type==='underwear')return [`Sensual underwear · Beauty ${beauty} · Consent +${NPC_CONDITION.gear.underwearConsent} for Intimacy`];
  return [`${itemTitle(intimate.type)} · Arousal ${intimate.arousal} a week${intimate.max?`, rising to ${intimate.max}`:''}`];
}
const gearEffects = (values: ReturnType<typeof gearWeek>) => (['arousal', 'stress', 'obedience'] as const).flatMap(key => values[key] ? [`${itemTitle(key)} +${values[key]} a week`] : []);
const gearText = (parts: string[]) => parts.length ? parts.join(' · ') : 'no weekly change';
// A spare piece starts with its own weeks, even when another copy of its definition is worn.
export function gearLine(s:CharacterLifeSessionState,id:string,item:ItemInstance,chance=true):string|null {
  const {intimate,slot}=ITEM_CATALOG[item.defId], npc=intimate?s.npcs.find(n=>n.character.id===id):undefined;if(!npc||!intimate||!slot)return null;
  const parts=gearEffects(gearWeek(s,npc,[{slot,item,intimate}]));
  if(chance&&npc.life.mind<NPC_BONDS.arcs.road.lightMax)parts.push(`may take it off (about ${takeOffPercent(npc,'takeOff')}%)`);
  return `Alone on ${npc.character.name}: ${gearText(parts)}`;
}
// Rounding, caps and the one removal roll apply to the whole worn group.
export function allGearLine(s:CharacterLifeSessionState,id:string):string|null {
  const npc=s.npcs.find(n=>n.character.id===id);if(!npc)return null;
  const pieces=wornGear(s,npc);if(!pieces.length)return null;
  const parts=gearEffects(gearWeek(s,npc,pieces));
  if(npc.life.mind<NPC_BONDS.arcs.road.lightMax)parts.push(`may take one piece off (about ${takeOffPercent(npc,'takeOff')}%)`);
  return `All intimate pieces on ${npc.character.name}: ${gearText(parts)}`;
}
export function itemPresentation(d: ItemDefinition) {
  const colours:Record<string,string>={makers:'#b78149',luminaries:'#79b8ff',merchants:'#f1ce62',free:'#83c785',slaves:'#c3c3c3',bound:'#c3c3c3'};
  return {rarity:itemTitle(d.rarity),frame:d.rarity,colour:d.kind==='player'?'#ff9990':colours[d.exclusiveClass??'']??'#ffffff',exclusive:d.exclusiveClass?`Exclusive ${itemTitle(d.exclusiveClass)}`:''};
}
function character(s: CharacterLifeSessionState,id:string) {
  return id===s.player.character.id?s.player.character:s.npcs.find(n=>n.character.id===id)!.character;
}
function worn(s:CharacterLifeSessionState,id:string) { return Object.values(s.city.society!.items.equipped[id]??{}).map(i=>ITEM_CATALOG[i.defId]); }
// Work outfits help at her current post only.
function postType(s:CharacterLifeSessionState,id:string):string|undefined {
  const tileId=s.npcs.find(n=>n.character.id===id)?.postTileId;
  return tileId?s.city.tiles.find(t=>t.id===tileId)?.building?.typeId:undefined;
}
export function characterTotals(s:CharacterLifeSessionState,id:string) {
  const c=character(s,id), player=id===s.player.character.id, defs=worn(s,id), effective=effectiveSkills(c.skills,defs,player?null:c.socialClass,postType(s,id));
  return {skills:(Object.keys(effective) as Skill[]).map(skill=>({skill,base:c.skills[skill],value:effective[skill],bonus:effective[skill]-c.skills[skill]})),
    regen:player?1+defs.reduce((n,d)=>n+(d.regen??0)*(d.slot==='set'?ITEM_TRIAL.setMultiplier:1),0):null};
}
export function itemPreview(s:CharacterLifeSessionState,id:string,d:ItemDefinition) {
  const c=character(s,id), social=id===s.player.character.id?null:c.socialClass;
  const before=effectiveSkills(c.skills,worn(s,id),social,postType(s,id));
  const removed=d.slot==='set'?['set','top','bottom','shoes']:['top','bottom','shoes'].includes(d.slot??'')?[d.slot,'set']:[d.slot];
  const after=effectiveSkills(c.skills,[...worn(s,id).filter(old=>!removed.includes(old.slot)),d],social,postType(s,id));
  return (Object.keys(before) as Skill[]).map(skill=>({skill,before:before[skill],after:after[skill]}));
}
export function outfitLines(d:ItemDefinition):string[] {
  if(!d.style)return [];
  const kind=d.style==='work'?`Work outfit · ${itemTitle(d.group!)} posts only`:`${itemTitle(d.style)} outfit`;
  return [kind,`Exposure ${d.exposure} · Comfort ${d.comfort} · Beauty ${d.beauty}`];
}
export function basicSet(s:CharacterLifeSessionState,id:string) {
  const npc=s.npcs.find(n=>n.character.id===id);if(!npc)return null;
  const outfit=npcOutfit(s,npc),state=outfit.naked?['Naked']:[...(outfit.braless?['Braless']:[]),...(outfit.pantieless?['Pantieless']:[])];
  const week=(Object.entries(outfitWeek(npc,outfit)) as [string,number][]).filter(([,change])=>change).map(([key,change])=>`${itemTitle(key)} ${change>0?'+':'−'}${Math.abs(change)}`);
  return {week:week.length?`Each week in these clothes: ${week.join(', ')}.`:null,pieces:BASIC_PIECES.map(piece=>({piece,on:npc.condition.basics[piece]})),
    line:[`Exposure ${outfit.exposure} of ${NPC_CONDITION.exposure.cap}`,...state].join(' · ')};
}
export function matchesItem(d:ItemDefinition,filter:string,slot:string):boolean {
  if(filter==='Player'||filter==='NPC')return d.kind===filter.toLowerCase();
  if(filter==='This slot')return d.slot===slot||(d.slot==='set'&&['top','bottom','shoes'].includes(slot));
  return filter==='All'||d.category===filter.toLowerCase();
}
export function materialRows(items:ItemsState) {
  return Object.entries(items.materials).map(([id,count])=>({id,name:ITEM_CATALOG[id].name,rarity:itemTitle(ITEM_CATALOG[id].rarity),count})).sort((a,b)=>a.name.localeCompare(b.name));
}
export const itemError=(code:string)=>({SCENE_OPEN:SCENE_OPEN.message,INVENTORY_FULL:'There is no room in the inventory.',KIND_MISMATCH:'Choose an item for this character.',SLOT_MISMATCH:'This item does not fit that slot.',STALE_COMMAND:'The inventory changed. Try again.',REFUSAL_OPEN:'Answer the pending refusal first.',FORBIDDEN:'Plan next week before changing items.',ITEM_UNKNOWN:'This item is no longer available.',NOT_ENOUGH_MONEY:'Not enough Money.',NO_SHOP:'This shop is not operating.',NOT_SELLABLE:'Legendary items cannot be sold.',RECIPE_UNKNOWN:'This recipe is no longer available.',NO_WORKSHOP:'Choose an enabled workshop for this recipe.',MISSING_INPUT:'The required inputs are no longer available.',QUEUE_FULL:'The workshop queue is full.',ORDER_UNKNOWN:'This order is no longer available.',WORKSHOP_BUSY:'Cancel orders and make room for ready outputs before replacing this workshop.'}[code]??'The item action could not be completed.');

export function parseItemCount(text:string,available:number):number|null {
  if(!/^\d+$/.test(text))return null;const count=Number(text);
  return Number.isSafeInteger(count)&&count>0&&count<=available?count:null;
}
// Care items are for NPCs only, so the Player gets no Use button for them.
export function careLine(defId:string):string|null {
  const {ointment,perfume,perfumeWeeks,clearsPermanent}=NPC_CONDITION.care;
  if(Object.hasOwn(ointment,defId))return `One body part: wear −${ointment[defId as keyof typeof ointment]}${clearsPermanent.some(id=>id===defId)?', and clears permanent wear':''}`;
  return Object.hasOwn(perfume,defId)?`Scent ${perfume[defId as keyof typeof perfume]==='rose'?'Alluring':'Pleasant'} for ${perfumeWeeks} weeks`:null;
}
const signed = (label: string, value: number) => `${label} ${value < 0 ? '−' : '+'}${Math.abs(value)}`;
const effectList = (effects: Record<string, number>) => Object.entries(effects).map(([key, value]) => signed(itemTitle(key), value)).join(' · ');
// What a potion, a book, a condom or a gift stone does, in the numbers of the rules. Null for every other item.
export function npcItemLine(defId: string): string | null {
  const colour = lipstickColour(defId), rules = NPC_LIPSTICK.colours;
  if (colour) {
    const duration = colour === 'strawberry' ? rules.strawberry.weeks : NPC_LIPSTICK.weeks;
    const lines = {
      lychee: `Closeness +${rules.lychee.closeness} a week · Planned event Live +${rules.lychee.live}, at most once a week`,
      cherry: `Date consent +${rules.cherry.dateConsent} · Harassment chance +${rules.cherry.harassmentPercent} points`,
      strawberry: `Talk and Gift affection +${rules.strawberry.affection}`,
      peach: `Stress −${Math.abs(rules.peach.stress)} a week · Prints last ${rules.peach.printWeeks} weeks`,
      grape: `Lust +${rules.grape.lust} a week · Stress +${rules.grape.lightStress} a week while her Mind is below ${NPC_BONDS.arcs.road.lightMax}`,
      blackberry: `Obedience +${rules.blackberry.obedience} a week · Talk and Date affection −${Math.abs(rules.blackberry.affection)}, never below 0`,
    };
    return lines[colour] + ` · ${duration} weeks`;
  }
  const { potions, books, condoms, stones } = NPC_CONDITION, { 'berserker-potion': berserker, 'love-potion': love } = potions;
  if (defId === 'lust-potion') return effectList(potions['lust-potion']);
  if (defId === 'love-potion') return `${signed('Affection', love.affection)} until End Week · ${signed('Consent', love.consent)} for Date and Intimacy this week`;
  if (defId === 'berserker-potion') return `${signed('Combat', berserker.combat)} for ${berserker.weeks} weeks · ${signed('Stress', berserker.stressAfter)} when it ends`;
  if (defId === 'mindbreak-potion') return effectList(potions['mindbreak-potion']);
  if (defId === 'magic-book') return `+${books['magic-book'].skill} to one skill you choose, up to 100`;
  if (defId === 'lust-book' || defId === 'perverse-book') {
    const { part, sexExp, ...effects } = books[defId];
    return `${effectList(effects)} · ${itemTitle(part)} experience +${sexExp} · ${signed('Stress', books.lightStress)} for a Light NPC`;
  }
  if (isCondom(defId)) return `One Intimacy without wear${Object.hasOwn(condoms, defId) ? ` · then ${signed('Lust', condoms['magic-condom'].lust)} and Arousal ${condoms['magic-condom'].arousal}` : ''}`;
  return Object.hasOwn(stones, defId) ? `Gift: ${signed('Mind', stones[defId as keyof typeof stones])}` : null;
}
export const CARE_ITEMS=[...Object.keys(NPC_CONDITION.care.ointment),...Object.keys(NPC_CONDITION.care.perfume)];
export function potionShop(state:TileTrialState,tileId:string):boolean {
  const b=state.tiles.find(t=>t.id===tileId)?.building;if(!b?.enabled)return false;
  if(b.typeId==='drug-store')return true;
  const gold=state.world.settlements[state.world.activeSettlementId!].inventory.gold;
  return b.typeId==='hospital'&&b.workers===buildingWorkerCap(b.typeId,b.level)&&gold>=TRIAL_BUILDINGS.hospital.upkeepMilli*b.level&&state.society!.stocksMilli.herbs>=OUTSIDE_TRIAL.hospitalHerbsPerLevelMilli*b.level;
}
export function healthLine(session:CharacterLifeSessionState):string {
  const hospitals = session.city.tiles.filter(t => t.building?.enabled && t.building.typeId === 'hospital');
  const operation = hospitals.length ? forecastWorkshopOperation(session.city, session) : undefined;
  const hospital = hospitals.some(t => operation?.byTile[t.id]?.operating);
  const concubines = session.npcs.filter(({ household }) => household.home === MANSION_TILE_ID && mansionResidentRole(household) === 'concubine').length;
  let regen = characterTotals(session,session.player.character.id).regen! + Number(hospital) + concubines * MANSION_CATALOG.concubineRegen;
  if (session.city.society!.mansion.rooms.some(room => room.furniture.some(id => MANSION_CATALOG.furniture[id].effects.some(effect => effect.kind === 'playerRegen')))) {
    const projection = projectMansionWeek(session);
    if (!projection) return `Health ${session.player.character.health} / 100 \u00b7 Regen unavailable this week`;
    const { opening, terms, charge, report } = projection;
    const fatal = report.crimeEvent?.wifeSaved || opening.player.character.health - (report.crimeEvent?.lordHealthLoss ?? 0) <= 0;
    regen = fatal ? 0 : report.items.regen + (report.crimeEvent?.event?.outcome === 'killed' ? 0 : (charge.paid ? terms.paid : terms.plain).playerRegen);
  }
  return `Health ${session.player.character.health} / 100 · Regen +${regen}/week`;
}
export const ITEM_GOAL_LABELS={calm:'Calm city',authority:'Authority 90+ for 4 weeks',week52:'Week 52',research:'Research complete'} as const;
export const WORKSHOP_IDLE_COPY='No orders completed. Check workers, supplies and upkeep.';
type CraftedOutput=NonNullable<ItemWeekReport['crafted']>[number];
export const craftWork=(entry:CraftedOutput)=>RECIPES[entry.recipeId].kind==='refine'?'Refined':ITEM_CATALOG[entry.output].category==='consumable'?'Brewed':'Crafted';
export const craftDestination=(place:CraftedOutput['place'])=>({inventory:'Inventory',consumables:'Potion inventory',materials:'Material stack',storage:'Temporary storage',ready:'Waiting for room'}[place]);
export function craftingHint(definition:ItemDefinition):string|null {
  if(!definition.slot||!['common','rare'].includes(definition.rarity))return null;
  const recipe=Object.values(RECIPES).find(recipe=>recipe.kind==='upgrade'&&recipe.workshops.includes('smithy')&&recipe.inputs.some(input=>ITEM_CATALOG[input.defId].name===definition.name));
  const material=recipe?.inputs.find(input=>ITEM_CATALOG[input.defId].category==='material');
  return material?`Can upgrade at the Smithy · Needs ${material.count} ${ITEM_CATALOG[material.defId].name} (${itemTitle(ITEM_CATALOG[material.defId].rarity)}).`:null;
}
export function itemReportRows(report:ItemWeekReport,id:'steward'|'quartermaster') {
  const rows:{label:string;value:string;tone:'gain'|'loss'|'muted'}[]=[];
  const add=(label:string,value:string,tone:'gain'|'loss'|'muted')=>rows.push({label,value,tone});
  if(id==='steward'){
    if(report.legendary)add('Legendary earned',`${ITEM_CATALOG[report.legendary.defId].name} · ${ITEM_GOAL_LABELS[report.legendary.goal]}`,'gain');
    for(const goal of report.pendingLegendary??[])add('Reward waiting',`${ITEM_GOAL_LABELS[goal]} · Make room in inventory or temporary storage.`,'loss');
  }else{
    for(const m of report.materials)add(m.lost?'Material lost':'Material found',`${ITEM_CATALOG[m.materialId].name} · ${m.tileId}${m.lost?' · stack full (999)':''}`,m.lost?'loss':'gain');
    if(report.found){const f=report.found;add(f.lost?'Item lost':'Item found',`${ITEM_CATALOG[f.defId].name} · ${f.lost?'inventory and temporary storage full':f.stored?'temporary storage':'inventory'}`,f.lost?'loss':'gain');}
    for(const id of report.expired)add('Expired item',ITEM_CATALOG[id].name,'loss');
    for(const entry of report.crafted??[]){
      const label=entry.place==='ready'?'Waiting for room':({Refined:'Material refined',Brewed:'Potion brewed',Crafted:'Item crafted'} as const)[craftWork(entry)];
      add(label,`${ITEM_CATALOG[entry.output].name} · ${entry.tileId} · ${craftDestination(entry.place)}`,entry.place==='ready'?'loss':'gain');
    }
    for(const tileId of report.workshopsIdle??[])add('Workshop idle',`${tileId} · ${WORKSHOP_IDLE_COPY}`,'loss');
  }
  return rows;
}

// Planning projection only: placement does not require workers, Herbs or upkeep.
export function craftingRecipes(state:TileTrialState,tileId:string,moneyMilli:number) {
  const building=state.tiles.find(t=>t.id===tileId)?.building,items=state.society!.items;
  if(!building?.enabled||(items.workshops?.[tileId]?.orders.length??0)>=CRAFT_TRIAL.queueCap)return [];
  const owned=[...items.inventory,...items.consumables].sort((a,b)=>a.id-b.id);
  return Object.entries(RECIPES).flatMap(([recipeId,recipe])=>{
    if(!recipe.workshops.some(type=>type===building.typeId)||moneyMilli<recipe.feeMilli)return [];
    if(!recipe.inputs.every(input=>ITEM_CATALOG[input.defId].category==='material'?(items.materials[input.defId]??0)>=input.count:owned.some(item=>item.defId===input.defId)))return [];
    const itemInput=recipe.inputs.find(input=>ITEM_CATALOG[input.defId].category!=='material');
    const item=itemInput?owned.find(item=>item.defId===itemInput.defId):undefined;
    return [{recipeId,group:recipe.kind==='refine'?'Refine':recipe.kind==='upgrade'?'Upgrade':building.typeId==='smithy'?'Make':'Brew',inputs:recipe.inputs,
      before:itemInput?.defId,output:recipe.output,feeMilli:recipe.feeMilli,fields:{tileId,recipeId,...(item?{itemId:item.id}:{})}}];
  });
}

function postedEquipment(state:TileTrialState,npcs:readonly WorldNpc[],tileId:string) {
  // A patient misses her post for the week of her surgery.
  const npc=npcs.find(n=>n.postTileId===tileId&&npcCityPostActive(n)&&n.life.working&&n.condition.surgeryWeek!==state.world.week),equipped=state.society!.items.equipped;
  const worn=npc?Object.values(Object.hasOwn(equipped,npc.character.id)?equipped[npc.character.id]:{}).map(item=>ITEM_CATALOG[item.defId]):[];
  return {npc,worn};
}

export function workshopForecast(state:TileTrialState,npcs:readonly WorldNpc[],tileId:string,session?:CharacterLifeSessionState):{capacity:number;reason:string|null}|undefined {
  try {
    const opening=session?payNpcWages(session).session:undefined;
    const city=opening?.city??state,roster=opening?.npcs??npcs;
    const b=city.tiles.find(t=>t.id===tileId)?.building;
    if(!b||!['smithy','hospital','drug-store'].includes(b.typeId))return {capacity:0,reason:'No workshop selected.'};
    const operation=resolveWorkshopOperation(city,opening?buildItemWeekContext(opening):roster).byTile[tileId];
    if(!operation.operating){
      const reason=operation.reason==='disabled'?'Idle this week: workshop paused.':
        operation.reason==='upkeep'?'Idle this week: upkeep unpaid.':
        operation.reason==='herbs'?'Idle this week: not enough Herbs.':
        b.workers===0?'Idle this week: no workers.':'Idle this week: Hospital is not fully staffed.';
      return {capacity:0,reason};
    }
    const {npc,worn}=postedEquipment(city,roster,tileId);
    const skill=npc?effectiveSkills(npc.character.skills,worn,npc.character.socialClass,b.typeId)[b.typeId==='smithy'?'technical':'medical']:0;
    return {capacity:(b.typeId==='drug-store'?CRAFT_TRIAL.drugStoreBase:b.workers)+CRAFT_TRIAL.skillSteps.filter(step=>skill>=step).length,reason:null};
  } catch {
    // Imported checkpoints can exceed safe arithmetic in the weekly projection.
    return undefined;
  }
}
export const workshopCapacity=(state:TileTrialState,npcs:readonly WorldNpc[],tileId:string):number|undefined=>workshopForecast(state,npcs,tileId)?.capacity;
