import { campAway } from '../camp/rules.js';
import { campDangerous } from '../camp/calls.js';
import { NPC_CAMP } from '../camp/catalog.js';
import { NPC_CONDITION, type NpcConditionCatalog } from '../condition/catalog.js';
import { buildPostWork, type PostTeam, type PostNeighbours } from '../posts/rules.js';
import type { WorldNpc } from '../world/npc.js';
import json from '../data/items.json' with { type: 'json' };
import { deepFreeze, shipped } from '../data/freeze.js';
import type { validateItems } from '../data/validate.js';
import { hasWeeklyKeys } from '../domain/canonical-state.js';
import { readDenseArray } from '../world/arrays.js';
import { createSeededRandom } from '../world/random.js';
import { mixSeed } from './crime.js';
import type { CharacterLifeSessionState } from '../character/types.js';
import { CRAFT_TRIAL, RECIPES } from './recipes.js';

export type Rarity = 'common' | 'rare' | 'epic' | 'legendary';
export type MaterialFamily = 'metal' | 'mineral' | 'cloth' | 'herb' | 'paper';
export type Category = 'material' | 'equipment' | 'accessory' | 'outfit' | 'consumable';
export type Slot = 'weapon' | 'earrings' | 'necklace' | 'ring' | 'hand' | 'top' | 'bottom' | 'shoes' | 'set' | 'nipple' | 'vagina' | 'anus' | 'mouth' | 'bra' | 'panties';
export type Skill = 'management' | 'technical' | 'medical' | 'combat' | 'negotiation';
export type Skills = Record<Skill, number>;
export type OutfitStyle = 'work' | 'casual' | 'lewd';
export type WorkGroup = keyof NpcConditionCatalog['workGroups'];
export interface IntimateItem { type: 'toy' | 'piercing' | 'underwear' | 'keepsake'; arousal: number; max?: number }
export interface ItemDefinition {
  name: string; category: Category; rarity: Rarity; kind?: 'player' | 'npc'; slot?: Slot;
  mainStat?: Skill; secondaryStat?: Skill; regen?: number; exclusiveClass?: string;
  trait?: string; basePriceMilli: number; building?: string[]; family?: MaterialFamily;
  // NPC outfits only; a group belongs to work outfits only.
  style?: OutfitStyle; group?: WorkGroup; exposure?: number; comfort?: number; beauty?: number;
  // NPCs only; sensual underwear also has beauty.
  intimate?: IntimateItem;
}
export interface ItemTrial {
  marker: 'TRIAL'; bonuses: Record<Rarity,{main:number;secondary:number;regen:number}>;
  setMultiplier:number; marketCounts:Record<'common'|'rare'|'epic',number>;
  marketPricesMilli:Record<'common'|'rare'|'epic',number>; resaleBps:number;
  potionPricesMilli:Record<'1'|'2'|'3',number>; potionHeal:Record<'1'|'2'|'3',number>;
  findOddsBps:Record<'common'|'rare'|'epic',number>; materialOddsBps:Record<Rarity,number>;
  stackCap:number; inventoryCap:number; consumableCap:number; storageCap:number; storageWeeks:number;
  effects:{threshold:number;outputStep:number;outputPercent:number;outputCapPercent:number;securityStep:number;securityCap:number;authorityStep:number;marketStep:number;marketCapPercent:number;fatalStep:number;fatalCap:number;woundStep:number;woundFloor:number;wardenSecurity:number;crownAuthority:number;ironhideWoundReduction:number;ledgerOutputPercent:number};
}
const catalog = shipped<ReturnType<typeof validateItems>>(json);
export const ITEM_CATALOG = deepFreeze(catalog.definitions);
export const ITEM_TRIAL = deepFreeze(catalog.ITEM_TRIAL);

export interface ItemInstance { id:number; defId:string }
export interface CraftOrder { recipeId:string; items:ItemInstance[]; materials:Record<string,number>; feeMilli:number }
export interface Workshop { orders:CraftOrder[]; ready:({item:ItemInstance}|{material:string;count:number})[] }
export const ITEM_GOAL_IDS = Object.freeze(['calm','authority','week52','research'] as const);
export type ItemGoal = typeof ITEM_GOAL_IDS[number];
export interface ItemsState {
  nextItemId:number; inventory:ItemInstance[]; consumables:ItemInstance[]; materials:Record<string,number>;
  storage:{item:ItemInstance;expiresWeek:number}[];
  equipped:Record<string,Partial<Record<Slot,ItemInstance>>>;
  market:{defId:string;priceMilli:number}[];
  goals:{calm:boolean;authority:boolean;week52:boolean;research:boolean;rebellionSeen:boolean;authorityStreak:number;pending?:ItemGoal[]};
  drugShelf:{defId:string;priceMilli:number}[];
  workshops?:Record<string,Workshop>;
}
export interface ItemWeekContext { campSecurity?:number;campDangerous?:{id:string;hold:number;mansion:boolean}[];campHospitals?:ReadonlySet<string>;campJoined?:number;campAway?:readonly import('../camp/types.js').CampAway[]; posts:Record<string,PostTeam>;workedAt?:ReadonlyMap<string,string>;neighbours?:PostNeighbours;playerSkills:Skills;playerTraits:string[];playerRegen:number }
export const ITEM_STREAM_SALT = Object.freeze({market:0x49544d31,find:0x49544631,material:0x49544d32,legendary:0x49544c31,steel:0x49545331,drug:0x49544431});
export function itemRandom(seed:number,week:number,stream:keyof typeof ITEM_STREAM_SALT):()=>number {
  return createSeededRandom(mixSeed(mixSeed(seed,week),ITEM_STREAM_SALT[stream]));
}
export function drawItemMarket(seed:number,week:number):ItemsState['market'] {
  const rng=itemRandom(seed,week,'market');
  const market:ItemsState['market']=[];
  for(const rarity of ['common','rare','epic'] as const){
    const pool=Object.keys(ITEM_CATALOG).filter(id=>isMarketItem(ITEM_CATALOG[id])&&ITEM_CATALOG[id].rarity===rarity);
    for(let i=0;i<ITEM_TRIAL.marketCounts[rarity];i++)market.push({defId:pool[Math.floor(rng()*pool.length)],priceMilli:ITEM_TRIAL.marketPricesMilli[rarity]});
  }
  return market;
}
const SHELF_RARITIES=['common','rare','epic'] as const;
const DRUG_SHELF_POOL=Object.fromEntries(SHELF_RARITIES.map(rarity=>[rarity,Object.keys(ITEM_CATALOG).filter(id=>ITEM_CATALOG[id].rarity===rarity&&
  (Object.hasOwn(NPC_CONDITION.stones,id)||!!ITEM_CATALOG[id].intimate&&ITEM_CATALOG[id].intimate.type!=='keepsake'))])) as Record<typeof SHELF_RARITIES[number],string[]>;
// One shelf serves every Drug Store; its own stream never moves the Town Market.
export function drawDrugShelf(seed:number,week:number):ItemsState['drugShelf'] {
  const rng=itemRandom(seed,week,'drug');
  return SHELF_RARITIES.flatMap(rarity=>Array.from({length:NPC_CONDITION.drugStore.shelf[rarity]},()=>{
    const pool=DRUG_SHELF_POOL[rarity],defId=pool[Math.floor(rng()*pool.length)];
    return {defId,priceMilli:ITEM_CATALOG[defId].basePriceMilli};
  }));
}
export function drawItemRarity(odds:Partial<Record<Rarity,number>>,rng:()=>number):Rarity|null {
  const roll=Math.floor(rng()*10000);let boundary=0;
  for(const rarity of ['common','rare','epic','legendary'] as const){
    boundary+=odds[rarity]??0;if(roll<boundary)return rarity;
  }
  return null;
}
export function createItemsState(seed:number):ItemsState {
  return {nextItemId:1,inventory:[],consumables:[],materials:{},storage:[],equipped:{},market:drawItemMarket(seed,1),
    goals:{calm:false,authority:false,week52:false,research:false,rebellionSeen:false,authorityStreak:0},drugShelf:drawDrugShelf(seed,1)};
}
export function hasRoomFor(items: ItemsState, count: number): boolean {
  return Math.max(0, ITEM_TRIAL.inventoryCap - items.inventory.length) + ITEM_TRIAL.storageCap - items.storage.length >= count;
}
// Worn pieces fill free inventory places first, then the storage; null when they do not all fit.
export function returnItems(items: ItemsState, list: readonly ItemInstance[], week: number): ItemsState | null {
  const expiresWeek = week + ITEM_TRIAL.storageWeeks;
  if (!hasRoomFor(items, list.length) || !Number.isSafeInteger(expiresWeek)) return null;
  const next = { ...items, inventory: [...items.inventory], storage: [...items.storage], equipped: { ...items.equipped } };
  for (const { id, defId } of [...list].sort((a, b) => a.id - b.id)) {
    if (next.inventory.length < ITEM_TRIAL.inventoryCap) next.inventory.push({ id, defId });
    else next.storage.push({ item: { id, defId }, expiresWeek });
  }
  next.inventory.sort((a, b) => a.id - b.id);
  next.storage.sort((a, b) => a.item.id - b.item.id);
  return next;
}
export function returnEquippedToStorage(items: ItemsState, characterId: string, week: number): ItemsState | null {
  const worn = Object.hasOwn(items.equipped, characterId) ? Object.values(items.equipped[characterId]) : [];
  if (!worn.length) return items;
  const next = returnItems(items, worn, week);
  if (!next) return null;
  delete next.equipped[characterId];
  return next;
}
// She puts these pieces away; null when they do not all fit. Owners keep the order of their first item id.
export function takeOffItems(items: ItemsState, characterId: string, slots: readonly Slot[], week: number): ItemsState | null {
  const worn = Object.entries(items.equipped[characterId]) as [Slot, ItemInstance][];
  const next = returnItems(items, worn.filter(([slot]) => slots.includes(slot)).map(([, item]) => item), week);
  if (!next) return null;
  next.equipped[characterId] = Object.fromEntries(worn.filter(([slot]) => !slots.includes(slot)));
  const first = (pieces: Partial<Record<Slot, ItemInstance>>) => Object.values(pieces)[0].id;
  next.equipped = Object.fromEntries(Object.entries(next.equipped).filter(([, pieces]) => Object.keys(pieces).length).sort((a, b) => first(a[1]) - first(b[1])));
  return next;
}
export const isWearable=(d:ItemDefinition):boolean=>['equipment','accessory','outfit'].includes(d.category);
// Items made for one NPC never enter the Town Market, the weekly find or the Legendary rewards.
export const isMarketItem=(d:ItemDefinition):boolean=>isWearable(d)&&!d.intimate;
export const NPC_ONLY_SLOTS:readonly Slot[]=Object.freeze(['nipple','vagina','anus','mouth','bra','panties'] as const);
const OPEN_SLOTS:ReadonlySet<unknown>=new Set(['weapon','earrings','necklace','ring','hand','top','bottom','shoes','set',...NPC_ONLY_SLOTS]);
export const isOpenItemSlot=(slot:unknown):slot is Slot=>OPEN_SLOTS.has(slot);
const count=(v:unknown):v is number=>Number.isSafeInteger(v)&&(v as number)>=0;
const plain=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==='object'&&hasWeeklyKeys(v,Object.keys(v));
const orderedKeys=(v:unknown,keys:readonly string[]):v is Record<string,unknown>=>hasWeeklyKeys(v,keys,true);
const INSTANCE_KEYS=['id','defId'] as const;
export function isItemsState(raw:unknown,characterIds:readonly string[]):raw is ItemsState {
  try {
    const keys=['nextItemId','inventory','consumables','materials','storage','equipped','market','goals','drugShelf'];
    if(plain(raw)&&Object.hasOwn(raw,'workshops'))keys.push('workshops');
    if(!orderedKeys(raw,keys)||!count(raw.nextItemId)||raw.nextItemId<1)return false;
    const nextItemId=raw.nextItemId,ids=new Set<number>();
    const instance=(v:unknown,category:'wearable'|'consumable'|'any'):v is ItemInstance=>{
      if(!orderedKeys(v,INSTANCE_KEYS)||!count(v.id)||v.id<1||v.id>=nextItemId||ids.has(v.id)||typeof v.defId!=='string'||!Object.hasOwn(ITEM_CATALOG,v.defId))return false;
      const d=ITEM_CATALOG[v.defId];if(!isWearable(d)&&d.category!=='consumable')return false;
      if(category==='wearable'&&!isWearable(d)||category==='consumable'&&d.category!=='consumable')return false;
      ids.add(v.id);return true;
    };
    const inventory=readDenseArray(raw.inventory),consumables=readDenseArray(raw.consumables),storage=readDenseArray(raw.storage),market=readDenseArray(raw.market),drugShelf=readDenseArray(raw.drugShelf);
    if(!inventory||!consumables||!storage||!market||!drugShelf||drugShelf.length>Object.values(NPC_CONDITION.drugStore.shelf).reduce((a,b)=>a+b,0)||inventory.length>ITEM_TRIAL.inventoryCap||consumables.length>ITEM_TRIAL.consumableCap||storage.length>ITEM_TRIAL.storageCap||market.length>Object.values(ITEM_TRIAL.marketCounts).reduce((a,b)=>a+b,0))return false;
    // Lists share the ascending-id order used to rebuild item-table records.
    for(const [list,category] of [[inventory,'wearable'],[consumables,'consumable']] as const){
      let previousId=0;
      for(const item of list){
        if(!instance(item,category)||item.id<=previousId)return false;
        previousId=item.id;
      }
    }
    let previousStorageId=0;
    for(const entry of storage){
      if(!orderedKeys(entry,['item','expiresWeek'])||!count(entry.expiresWeek)||entry.expiresWeek<1||!instance(entry.item,'any')||entry.item.id<=previousStorageId)return false;
      previousStorageId=entry.item.id;
    }
    if(!plain(raw.materials)||!Object.entries(raw.materials).every(([id,n])=>Object.hasOwn(ITEM_CATALOG,id)&&ITEM_CATALOG[id].category==='material'&&count(n)&&n>=1&&n<=ITEM_TRIAL.stackCap))return false;
    if(!plain(raw.equipped))return false;
    const known=new Set(characterIds);
    const ownerFirstIds:[string,number][]=[];
    for(const [characterId,worn] of Object.entries(raw.equipped)){
      if(!known.has(characterId)||!plain(worn)||!Object.keys(worn).length)return false;
      if(Object.hasOwn(worn,'set')&&['top','bottom','shoes'].some(s=>Object.hasOwn(worn,s)))return false;
      let previousWornId=0;
      for(const [slot,item] of Object.entries(worn)){
        if(!isOpenItemSlot(slot)||!instance(item,'wearable')||item.id<=previousWornId)return false;
        if(previousWornId===0)ownerFirstIds.push([characterId,item.id]);
        previousWornId=item.id;
        const d=ITEM_CATALOG[item.defId];if(d.slot!==slot||d.kind!==(characterId==='player'?'player':'npc'))return false;
      }
    }
    // Rebuild inserts owners at their first item id; integer-like keys enumerate first in JS.
    const ownerKeys=Object.keys(Object.fromEntries(ownerFirstIds.sort((a,b)=>a[1]-b[1])));
    if(!Object.keys(raw.equipped).every((key,i)=>key===ownerKeys[i]))return false;
    if(!market.every(v=>hasWeeklyKeys(v,['defId','priceMilli'])&&typeof v.defId==='string'&&Object.hasOwn(ITEM_CATALOG,v.defId)&&isMarketItem(ITEM_CATALOG[v.defId])&&ITEM_CATALOG[v.defId].rarity!=='legendary'&&count(v.priceMilli)))return false;
    // What is left of a drawn shelf: offers by rising rarity, no more of one than a draw holds, at the catalog price.
    const tiers=drugShelf.map(v=>hasWeeklyKeys(v,['defId','priceMilli'])?SHELF_RARITIES.findIndex(rarity=>DRUG_SHELF_POOL[rarity].includes(v.defId as string)):-1);
    if(!tiers.every((tier,i)=>tier>=(tiers[i-1]??0)&&(drugShelf[i] as {priceMilli:unknown}).priceMilli===ITEM_CATALOG[(drugShelf[i] as {defId:string}).defId].basePriceMilli)||
      SHELF_RARITIES.some((rarity,tier)=>tiers.filter(t=>t===tier).length>NPC_CONDITION.drugStore.shelf[rarity]))return false;
    if(!plain(raw.goals))return false;
    const goals=raw.goals,goalKeys=[...ITEM_GOAL_IDS,'rebellionSeen','authorityStreak'];
    if(!hasWeeklyKeys(goals,Object.hasOwn(goals,'pending')?[...goalKeys,'pending']:goalKeys)||!count(goals.authorityStreak)||[...ITEM_GOAL_IDS,'rebellionSeen'].some(k=>typeof goals[k]!=='boolean'))return false;
    if(Object.hasOwn(goals,'pending')){
      const pending=readDenseArray(goals.pending);if(!pending?.length)return false;
      let previous=-1;
      for(const goal of pending){
        const index=ITEM_GOAL_IDS.indexOf(goal as ItemGoal);
        if(index<=previous||goals[goal as ItemGoal]!==true)return false;
        previous=index;
      }
    }
    if(Object.hasOwn(raw,'workshops')){
      if(!plain(raw.workshops)||!Object.keys(raw.workshops).length)return false;
      let previousTile='';
      for(const [tileId,workshop] of Object.entries(raw.workshops)){
        if(tileId.trim()!==tileId||tileId<=previousTile||!orderedKeys(workshop,['orders','ready']))return false;
        previousTile=tileId;
        const orders=readDenseArray(workshop.orders),ready=readDenseArray(workshop.ready);
        if(!orders||!ready||orders.length>CRAFT_TRIAL.queueCap||!orders.length&&!ready.length)return false;
        for(const order of orders){
          if(!orderedKeys(order,['recipeId','items','materials','feeMilli'])||typeof order.recipeId!=='string'||!Object.hasOwn(RECIPES,order.recipeId))return false;
          const recipe=RECIPES[order.recipeId],held=readDenseArray(order.items);
          if(order.feeMilli!==recipe.feeMilli||!held)return false;
          const materials=Object.fromEntries(Object.keys(ITEM_CATALOG).flatMap(id=>recipe.inputs.filter(i=>i.defId===id&&ITEM_CATALOG[id].category==='material').map(i=>[id,i.count])));
          if(!orderedKeys(order.materials,Object.keys(materials)))return false;
          for(const [id,n] of Object.entries(materials))if(order.materials[id]!==n)return false;
          const inputs=recipe.inputs.filter(i=>ITEM_CATALOG[i.defId].category!=='material');
          if(held.length!==inputs.reduce((n,i)=>n+i.count,0))return false;
          let previousHeldId=0;
          for(const item of held){if(!instance(item,'any')||item.id<=previousHeldId)return false;previousHeldId=item.id;}
          if(inputs.some(input=>held.filter(item=>(item as ItemInstance).defId===input.defId).length!==input.count))return false;
        }
        for(const output of ready){
          if(orderedKeys(output,['item'])){if(!instance(output.item,'any'))return false;}
          else if(!orderedKeys(output,['material','count'])||typeof output.material!=='string'||!Object.hasOwn(ITEM_CATALOG,output.material)||ITEM_CATALOG[output.material].category!=='material'||!count(output.count)||output.count<1||output.count>ITEM_TRIAL.stackCap)return false;
        }
      }
    }
    return true;
  } catch {return false;}
}
function applies(d:ItemDefinition,socialClass:string|null):boolean {return isWearable(d)&&isOpenItemSlot(d.slot)&&(!d.exclusiveClass||d.exclusiveClass===socialClass);}
// A work outfit helps only at a post of its own group.
export function effectiveSkills(base:Skills,worn:readonly ItemDefinition[],socialClass:string|null,postTypeId?:string):Skills {
  const result={...base};
  for(const d of worn)if(applies(d,socialClass)&&(!d.group||postTypeId!==undefined&&NPC_CONDITION.workGroups[d.group].includes(postTypeId))){
    const bonus=ITEM_TRIAL.bonuses[d.rarity],m=d.slot==='set'?ITEM_TRIAL.setMultiplier:1;
    if(d.mainStat)result[d.mainStat]+=bonus.main*m;
    if(d.secondaryStat)result[d.secondaryStat]+=bonus.secondary*m;
  }
  for(const key of Object.keys(result) as Skill[])result[key]=Number.isFinite(result[key])?Math.min(100,Math.max(0,result[key])):0;
  // A gag costs her the trade.
  if(worn.some(d=>d.slot==='mouth')&&postTypeId!==undefined&&NPC_CONDITION.workGroups.trade.includes(postTypeId))result.negotiation=Math.max(0,result.negotiation+NPC_CONDITION.gear.gag.negotiation);
  return result;
}
// Her own skills, with the strength a Berserker Potion lends her while it works. Item bonuses come on top, up to 100.
export function npcSkills(npc: WorldNpc): Skills {
  const { skills } = npc.character;
  return npc.condition.berserkUntil === null ? skills : { ...skills, combat: skills.combat + NPC_CONDITION.potions['berserker-potion'].combat };
}
export function buildItemWeekContext(session:CharacterLifeSessionState):ItemWeekContext {
  const equipped=session.city.society!.items.equipped;
  const definitions=(id:string)=>Object.values(Object.hasOwn(equipped,id)?equipped[id]:{}).map(i=>ITEM_CATALOG[i.defId]);
  const leader=session.camp.answer?.kind==='attack'?session.camp.answer.npcId:null;
  const player=definitions(session.player.character.id),work=buildPostWork(session.city,leader?session.npcs.filter(n=>n.character.id!==leader):session.npcs,session.bonds);
  const away=campAway(session);
  const traits=(defs:ItemDefinition[],socialClass:string|null)=>defs.filter(d=>applies(d,socialClass)&&d.trait).map(d=>d.trait!);
  const joined=session.camp.held.filter(r=>r.joined).length;
  const dangerous = campDangerous(session);
  const quietSecurity = session.camp.executed && session.camp.quietUntil !== null && session.city.world.week < session.camp.quietUntil ? NPC_CAMP.leader.execute.security : 0;
  return {...work,...(quietSecurity?{campSecurity:quietSecurity}:{}),...(dangerous.length?{campDangerous:dangerous}:{}),...(joined?{campJoined:joined}:{}),...(away.length?{campAway:away}:{}),playerSkills:effectiveSkills(session.player.character.skills,player,null),playerTraits:traits(player,null),
    playerRegen:player.filter(d=>d.kind==='player'&&applies(d,null)).reduce((n,d)=>n+(d.regen??0)*(d.slot==='set'?ITEM_TRIAL.setMultiplier:1),0)};
}
