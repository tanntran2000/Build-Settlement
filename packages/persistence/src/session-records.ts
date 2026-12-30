import { V23_RULESET, hasPreCampActions, upgradeV23City, upgradeV23NpcRows } from './upgrade-v23.js';
import { emptyCamp, hasCampActionProof, hasCampBondProof, isCamp } from '@haven/core';
import { V22_RULESET, upgradeV22City, upgradeV22NpcRows } from './upgrade-v22.js';
import {
  createNpcValidationIndex, firstInvalidWorldNpcId, isWorldNpcRecord, validTrainingCount, CHARACTER_LIMITS,
} from '@haven/core';
﻿import type { CharacterLifeSessionState, CharacterProfile, WorldNpc, PlayerCharacter, TileTrialState } from '@haven/core';
import { CHARACTER_LIFE_SAVE_FORMAT, recoverV18NtrPlans } from './character-life-save.js';
import { captureSaveData } from './world-session-save.js';
import { isNpcBondList, createSocietyState, isNamedCharacterRecord, isNpcLife, managerSlotTileIds, npcAge, WORLD_TRAITS, GOODS_STOCK_RULESET, hasWeeklyKeys, isCanonicalGameState, isCharacterProfile, isHistoricalPlayerCharacter, isHistoricalHouseholdNpcList, isPlayerCharacter, isSocietyState, isTileTrialState, isWorldNpcList, isWorldSessionState, SOCIETY_RULESET } from '@haven/core';
import type { StoredRecord, TableName } from './game-store.js';
import { upgradeV14Session, V14_RULESET } from './upgrade-v14.js';
import { isV15PlayerCharacter, upgradeV15City, upgradeV15NpcWorldSession, upgradeV15Session, V15_RULESET } from './upgrade-v15.js';
import { isV16PlayerCharacter, upgradeV16City, upgradeV16NpcWorldSession, upgradeV16Session, V16_RULESET } from './upgrade-v16.js';
import { upgradeV17City, upgradeV17NpcWorldSession, upgradeV17Session, V17_RULESET } from './upgrade-v17.js';
import { upgradeV18City, upgradeV18NpcWorldSession, upgradeV18Session, V18_RULESET } from './upgrade-v18.js';
import { isV19Items, upgradeV19City, upgradeV19NpcWorldSession, upgradeV19Session, V19_RULESET } from './upgrade-v19.js';
import { isV20PlayerCharacter, upgradeV20City, upgradeV20NpcWorldSession, upgradeV20Session, V20_RULESET } from './upgrade-v20.js';
import { isV21PlayerCharacter, upgradeV21City, upgradeV21NpcWorldSession, upgradeV21Session, V21_RULESET } from './upgrade-v21.js';
import { hasAcquisitionRosterProof, isAcquisitionReplay } from '@haven/core';
import { ITEM_CATALOG, RECIPES, isItemsState, isOpenItemSlot, isWearable, type ItemsState, type ItemInstance } from '@haven/core';
import { hasWanderLogProof, isClueScene, isLipPrints, isWanderState, NPC_LIPSTICK } from '@haven/core';
export class StoreRecordError extends Error {
  constructor(public readonly ref: string) { super(`Invalid store record: ${ref}`); this.name = 'StoreRecordError'; }
}
const count = (n: unknown): n is number => Number.isSafeInteger(n) && (n as number) >= 0;
const historicalSocietyRuleset = /^tile-society-(0[1-9]|1[0-4])$/;
const historicalNpcLifeRuleset = /^tile-society-1[0-4]$/;
const historicalHouseholdRuleset = /^tile-society-1[234]$/;
// Historical records remain readable for the caller's existing old-ruleset refusal.
// Validate their original shape without migrating or returning a current-ruleset view.
function isStoredCity(raw: unknown): raw is CharacterLifeSessionState['city'] {
  try {
    if (!hasWeeklyKeys(raw, ['world','revision','phase','tiles','happiness','goodsStock','society']) ||
        !raw.society || typeof raw.society !== 'object') return false;
    const ruleset = Object.getOwnPropertyDescriptor(raw.society, 'rulesetId')?.value;
    if (ruleset === SOCIETY_RULESET) return isTileTrialState(raw);
    if (ruleset === V15_RULESET) return upgradeV15City(raw) !== null;
    if (ruleset === V16_RULESET) return upgradeV16City(raw) !== null;
    if (ruleset === V17_RULESET) return upgradeV17City(raw) !== null;
    if (ruleset === V18_RULESET) return upgradeV18City(raw) !== null;
    if (ruleset === V19_RULESET) return upgradeV19City(raw) !== null;
    if (ruleset === V20_RULESET) return upgradeV20City(raw) !== null;
    if (ruleset === V21_RULESET) return upgradeV21City(raw) !== null;
    if (ruleset === V22_RULESET) return upgradeV22City(raw) !== null;
    if (ruleset === V23_RULESET) return upgradeV23City(raw) !== null;
    const version = typeof ruleset === 'string' ? historicalSocietyRuleset.exec(ruleset) : null;
    if (!version || !isCanonicalGameState(raw.world) || !raw.world.activeSettlementId || !count(raw.revision) ||
        !['planning','report'].includes(raw.phase as string) || typeof raw.happiness !== 'number' ||
        !Number.isFinite(raw.happiness) || raw.happiness < 0 || raw.happiness > 100 ||
        !hasWeeklyKeys(raw.goodsStock, ['rulesetId','amountMilli']) || raw.goodsStock.rulesetId !== GOODS_STOCK_RULESET || !count(raw.goodsStock.amountMilli)) return false;
    const v = Number(version[1]);
    const keys = v >= 7
      ? ['rulesetId','standing','laws','crisis','pendingCard','order','classes','satisfaction','desperation','tension','debtPressure','corruption','luxuryStockMilli','training','wallRing','stocksMilli','outside','research']
      : ['rulesetId','classes','satisfaction','desperation','tension','debtPressure','corruption','luxuryStockMilli','training','wallRing'];
    if (v < 7) {
      if (v >= 2) keys.push('stocksMilli','outside','research');
      if (v >= 3) keys.push('order');
      if (v >= 4) keys.push('crisis','pendingCard');
      if (v >= 5) keys.push('standing');
      if (v >= 6) keys.push('laws');
    }
    if (v >= 8) keys.push('items');
    if (v >= 13) keys.push('acquisition');
    if (v === 14) keys.push('difficulty');
    if (!hasWeeklyKeys(raw.society, keys)) return false;
    const defaults = createSocietyState().society!;
    const validation: Record<string, unknown> = { ...defaults, ...raw.society, rulesetId: SOCIETY_RULESET };
    if (v >= 8) validation.items = withDrugShelf(raw.society.items);
    if (v === 2) {
      const research = raw.society.research;
      if (!hasWeeklyKeys(research, ['topic','progressMilli','paid','completed']) || !hasWeeklyKeys(research.progressMilli, ['deep-mining'])) return false;
      validation.research = { ...research, progressMilli: { ...defaults.research.progressMilli, ...research.progressMilli } };
    }
    if (v === 4) {
      const crisis = raw.society.crisis;
      if (!hasWeeklyKeys(crisis, ['stage','weeksInStage','hungerStreak','calmStreak','promise','lastChoice'])) return false;
      validation.crisis = { fallCause: null, ...crisis };
    }
    if (!isSocietyState(validation) || validation.acquisition.departures.some(entry => entry.kind === 'died')) return false;
    const tiles = raw.tiles;
    if (!Array.isArray(tiles) || Object.getPrototypeOf(tiles) !== Array.prototype || Reflect.ownKeys(tiles).length !== tiles.length + 1) return false;
    const ids = new Set<string>();
    for (let i = 0; i < tiles.length; i++) {
      const entry = Object.getOwnPropertyDescriptor(tiles, String(i));
      if (!entry?.enumerable || !('value' in entry)) return false;
      const tile = entry.value;
      if (!hasWeeklyKeys(tile, ['id','terrain','building']) || typeof tile.id !== 'string' || !tile.id.trim() || ids.has(tile.id) || typeof tile.terrain !== 'string' || !tile.terrain.trim()) return false;
      ids.add(tile.id);
      const b = tile.building;
      if (b !== null && (!hasWeeklyKeys(b, ['typeId','level','workers','enabled']) || typeof b.typeId !== 'string' || !b.typeId.trim() || !count(b.level) || b.level < 1 || !count(b.workers) || typeof b.enabled !== 'boolean')) return false;
    }
    return true;
  } catch { return false; }
}
// Item states before ruleset 20 have no shelf. An empty one completes a copy that is only validated.
function withDrugShelf(raw: unknown): unknown {
  if (!isV19Items(raw)) return null;
  const { workshops, ...rest } = raw;
  return { ...rest, drugShelf: [], ...(Object.hasOwn(raw, 'workshops') ? { workshops } : {}) };
}
const usesDetachedItems = (ruleset: string) => ruleset === SOCIETY_RULESET || ruleset === V14_RULESET || ruleset === V15_RULESET || ruleset === V16_RULESET || ruleset === V17_RULESET || ruleset === V18_RULESET || ruleset === V19_RULESET || ruleset === V20_RULESET || ruleset === V21_RULESET || ruleset === V22_RULESET || ruleset === V23_RULESET;

export function sessionToRecords(slotId: string, session: CharacterLifeSessionState): StoredRecord[] {
  const record = (table: TableName, id: string, value: unknown): StoredRecord => ({ slotId,id,table,schemaVersion: 1,value });
  const profile = (id: string) => ({ profile: session.profiles.find(p => p.id === id), profileOrder: session.profiles.findIndex(p => p.id === id) });
  const city = structuredClone(session.city), itemRecords:StoredRecord[]=[];
  if (city.society && usesDetachedItems(city.society.rulesetId)) {
    const items=city.society.items;
    const add=(item:ItemInstance,place:string)=>itemRecords.push(record('items',`item:${item.id}`,{defId:item.defId,place}));
    for(const item of items.inventory)add(item,'inventory');
    for(const item of items.consumables)add(item,'consumables');
    for(const {item,expiresWeek} of items.storage)add(item,`storage:${expiresWeek}`);
    for(const [characterId,worn] of Object.entries(items.equipped))for(const [slot,item] of Object.entries(worn))add(item,`equipped:${characterId}:${slot}`);
    for(const [tileId,workshop] of Object.entries(items.workshops??{})){
      workshop.orders.forEach((order,index)=>{for(const item of order.items)add(item,`order:${tileId}:${index}`);order.items=[];});
      workshop.ready.forEach((output,index)=>{if('item' in output){add(output.item,`ready:${tileId}:${index}`);(output as {item:ItemInstance|null}).item=null;}});
    }
    const {inventory,consumables,storage,equipped,...rest}=items;
    // Only this detached storage representation omits the instance collections.
    (city.society as unknown as {items:unknown}).items=rest;
    itemRecords.sort((a,b)=>Number(a.id.slice(5))-Number(b.id.slice(5)));
  }
  return structuredClone([
    record('meta','session',{ saveFormat: CHARACTER_LIFE_SAVE_FORMAT, rulesetId: session.city.society?.rulesetId, revision: session.city.revision, phase: session.city.phase }),
    record('city','city',city),record('world','outside',session.outside),
    ...(session.city.society?.rulesetId === SOCIETY_RULESET ? [record('world','camp',session.camp)] : []),
    ...(session.city.society?.rulesetId === SOCIETY_RULESET || session.city.society?.rulesetId === V17_RULESET || session.city.society?.rulesetId === V18_RULESET || session.city.society?.rulesetId === V19_RULESET || session.city.society?.rulesetId === V20_RULESET || session.city.society?.rulesetId === V21_RULESET || session.city.society?.rulesetId === V22_RULESET || session.city.society?.rulesetId === V23_RULESET ? [record('world','bonds',session.bonds)] : []),
    record('characters',session.player.character.id,{ kind: 'player', player: session.player, profile: session.player.profile }),
    ...session.npcs.map((npc,order) => record('characters',npc.character.id,{ kind: 'npc',npc,order,...profile(npc.character.id) })),
    ...itemRecords,
  ]);
}
export function recordsToSession(records: StoredRecord[]): CharacterLifeSessionState {
  const bad = (r: StoredRecord): never => { throw new StoreRecordError(`${r.table}:${r.id}`); };
  const seen = new Set<string>();
  for (const r of records) { const k = `${r.table}:${r.id}`; if (r.schemaVersion !== 1 || seen.has(k)) bad(r); seen.add(k); }
  const get = (table: TableName,id: string) => { const r = records.find(r => r.table === table && r.id === id); if (!r || !r.value || typeof r.value !== 'object') throw new StoreRecordError(`${table}:${id}`); return r.value; };
  const meta = get('meta','session');
  if (!hasWeeklyKeys(meta, ['saveFormat','rulesetId','revision','phase']) || meta.saveFormat !== CHARACTER_LIFE_SAVE_FORMAT ||
      typeof meta.rulesetId !== 'string' || !count(meta.revision) || !['planning','report'].includes(meta.phase as string)) throw new StoreRecordError('meta:session');
  if ((meta.rulesetId === V14_RULESET || meta.rulesetId === V15_RULESET || meta.rulesetId === V16_RULESET) && seen.has('world:bonds'))
    throw new StoreRecordError('world:bonds');
  const city = structuredClone(get('city','city'));
  const storedSociety=Object.getOwnPropertyDescriptor(city,'society')?.value;
  const storedRuleset=storedSociety&&typeof storedSociety==='object'?Object.getOwnPropertyDescriptor(storedSociety,'rulesetId')?.value:undefined;
  if(typeof storedRuleset==='string'&&storedRuleset!==meta.rulesetId)throw new StoreRecordError('meta:session');
  const itemRows=records.filter(r=>r.table==='items');
  const storedItems = storedSociety && typeof storedSociety === 'object' ? Object.getOwnPropertyDescriptor(storedSociety,'items')?.value : undefined;
  const hasShelf = meta.rulesetId === SOCIETY_RULESET || meta.rulesetId === V20_RULESET || meta.rulesetId === V21_RULESET || meta.rulesetId === V22_RULESET || meta.rulesetId === V23_RULESET, itemKeys = ['nextItemId','materials','market','goals',...(hasShelf ? ['drugShelf'] : [])];
  const detachedItems = hasWeeklyKeys(storedItems,itemKeys) || hasWeeklyKeys(storedItems,[...itemKeys,'workshops']);
  if (usesDetachedItems(meta.rulesetId) || (historicalNpcLifeRuleset.test(meta.rulesetId) && detachedItems)) {
    const society=Object.getOwnPropertyDescriptor(city,'society')?.value;
    if(!society||typeof society!=='object'||!detachedItems)throw new StoreRecordError('city:city');
    const rest=storedItems as Record<string, unknown>;
    const items:ItemsState={nextItemId:rest.nextItemId as number,inventory:[],consumables:[],materials:rest.materials as ItemsState['materials'],storage:[],equipped:{},market:rest.market as ItemsState['market'],goals:rest.goals as ItemsState['goals'],drugShelf:hasShelf?rest.drugShelf as ItemsState['drugShelf']:[]};
    if(Object.hasOwn(rest,'workshops')){
      const workshops=rest.workshops;
      const dense=(v:unknown):v is unknown[]=>Array.isArray(v)&&Object.getPrototypeOf(v)===Array.prototype&&Reflect.ownKeys(v).length===v.length+1&&Array.from({length:v.length},(_,i)=>Object.getOwnPropertyDescriptor(v,String(i))).every(d=>d?.enumerable&&'value' in d);
      if(!workshops||typeof workshops!=='object'||!hasWeeklyKeys(workshops,Object.keys(workshops)))throw new StoreRecordError('city:city');
      for(const workshop of Object.values(workshops)){
        if(!hasWeeklyKeys(workshop,['orders','ready'])||!dense(workshop.orders)||!dense(workshop.ready))throw new StoreRecordError('city:city');
        for(const order of workshop.orders)if(!hasWeeklyKeys(order,['recipeId','items','materials','feeMilli'])||!dense(order.items)||order.items.length)throw new StoreRecordError('city:city');
        for(const output of workshop.ready)if(!(hasWeeklyKeys(output,['item'])&&output.item===null)&&!hasWeeklyKeys(output,['material','count']))throw new StoreRecordError('city:city');
      }
      // Detached placeholders preserve mixed ready-list indices; only table rows
      // can fill them. The completed live state is validated after all rows land.
      items.workshops=workshops as unknown as ItemsState['workshops'];
    }
    let heldIds:string[]=[];
    try {
      const held=(records.find(r=>r.table==='world'&&r.id==='camp')?.value as {held?:CharacterLifeSessionState['camp']['held']}|undefined)?.held;
      if(meta.rulesetId===SOCIETY_RULESET&&Array.isArray(held))heldIds=held.flatMap(row=>typeof row?.npc?.character?.id==='string'?[row.npc.character.id]:[]);
    } catch { /* The ordinary camp guard below owns a damaged camp's diagnostic. */ }
    const characterIds=[...records.filter(r=>r.table==='characters').map(r=>r.id),...heldIds];
    const place=(r:StoredRecord)=>{
      const value=r.value;
      if(!/^item:[1-9]\d*$/.test(r.id)||!Number.isSafeInteger(Number(r.id.slice(5)))||!hasWeeklyKeys(value,['defId','place'])||typeof value.defId!=='string'||!Object.hasOwn(ITEM_CATALOG,value.defId)||typeof value.place!=='string')bad(r);
      const v=value as {defId:string;place:string},item={id:Number(r.id.slice(5)),defId:v.defId};
      if(items.workshops&&(item.id>=items.nextItemId||!isWearable(ITEM_CATALOG[item.defId])&&ITEM_CATALOG[item.defId].category!=='consumable'))bad(r);
      if(v.place==='inventory')items.inventory.push(item);
      else if(v.place==='consumables')items.consumables.push(item);
      else if(/^storage:[1-9]\d*$/.test(v.place))items.storage.push({item,expiresWeek:Number(v.place.slice(8))});
      else if(v.place.startsWith('order:')||v.place.startsWith('ready:')){
        const match=/^(order|ready):(.+):(0|[1-9]\d*)$/.exec(v.place);
        if(!match||!Number.isSafeInteger(Number(match[3]))||!items.workshops||!Object.hasOwn(items.workshops,match[2]))bad(r);
        const [,place,tileId,indexText]=match!,index=Number(indexText),workshop=items.workshops![tileId];
        if(place==='order'){
          const order=workshop.orders[index],recipe=order&&Object.hasOwn(RECIPES,order.recipeId)?RECIPES[order.recipeId]:undefined;
          if(!order||order.items.length||!recipe?.inputs.some(i=>i.defId===item.defId&&ITEM_CATALOG[i.defId].category!=='material'))bad(r);
          order.items.push(item);
        }else {
          const output=workshop.ready[index];if(!output||!('item' in output)||output.item!==null)bad(r);
          workshop.ready[index]={item};
        }
      }else {
        const match=/^equipped:(.+):([^:]+)$/.exec(v.place);
        if(!match||!characterIds.includes(match[1])||!isOpenItemSlot(match[2]))bad(r);
        const [,characterId,slot]=match!;
        const worn=Object.hasOwn(items.equipped,characterId)?items.equipped[characterId]:{};
        Object.defineProperty(items.equipped,characterId,{value:worn,enumerable:true,writable:true,configurable:true});
        if(Object.hasOwn(worn,slot))bad(r);
        Object.assign(worn,{[slot]:item});
      }
    };
    const rows=[...itemRows].sort((a,b)=>Number(a.id.slice(5))-Number(b.id.slice(5)));
    // One check of the whole list; only a refused list is filled again row by row, to name its first bad row.
    let whole=true;
    try{rows.forEach(place);whole=!!items.workshops||isItemsState(items,characterIds);}catch(error){if(items.workshops)throw error;whole=false;}
    if(!whole){
      Object.assign(items,{inventory:[],consumables:[],storage:[],equipped:{}});
      for(const r of rows){place(r);if(!isItemsState(items,characterIds))bad(r);}
    }
    if((!whole||items.workshops)&&!isItemsState(items,characterIds))throw new StoreRecordError('city:city');
    if(!hasShelf)delete (items as Partial<ItemsState>).drugShelf;
    society.items=items;
  } else if(itemRows.length)bad(itemRows[0]);
  const current = meta.rulesetId === SOCIETY_RULESET;
  const v14 = meta.rulesetId === V14_RULESET;
  const v15 = meta.rulesetId === V15_RULESET;
  const v16 = meta.rulesetId === V16_RULESET;
  const v17 = meta.rulesetId === V17_RULESET;
  const v18 = meta.rulesetId === V18_RULESET;
  const v19 = meta.rulesetId === V19_RULESET;
  const v20 = meta.rulesetId === V20_RULESET;
  const v21 = meta.rulesetId === V21_RULESET;
  const v22 = meta.rulesetId === V22_RULESET;
  const v23 = meta.rulesetId === V23_RULESET;
  if (!isStoredCity(city)) throw new StoreRecordError('city:city');
  if (meta.rulesetId !== city.society?.rulesetId || meta.revision !== city.revision || meta.phase !== city.phase) throw new StoreRecordError('meta:session');
  if (v22 || v23) {
    const upgraded = v23 ? upgradeV23City(city) : upgradeV22City(city);
    if (!upgraded) throw new StoreRecordError('city:city');
    Object.assign(city, upgraded);
  }
  const outside = get('world','outside');
  if (!isWorldSessionState({ city: createSocietyState(), outside })) throw new StoreRecordError('world:outside');
  const modern = current || v22 || v23;
  if (!current && seen.has('world:camp')) throw new StoreRecordError('world:camp');
  const camp = current ? structuredClone(get('world','camp')) : emptyCamp();
  const npcIndex = modern ? createNpcValidationIndex(city) : undefined;
  const oldPosts = new Set<string>();
  let player: PlayerCharacter | undefined;
  const npcs: { npc: WorldNpc; order: number }[] = [], profiles: { profile: CharacterProfile; order: number }[] = [];
  const validPlayer = current || v22 || v23 ? isPlayerCharacter : v21 ? isV21PlayerCharacter : v20 || v19 || v18 || v17 ? isV20PlayerCharacter : v16 ? isV16PlayerCharacter : v15 ? isV15PlayerCharacter : (raw: unknown) => isHistoricalPlayerCharacter(raw, v14);
  for (const r of records.filter(r => r.table === 'characters')) {
    try {
      const v = r.value as { kind: string; player: PlayerCharacter; npc: WorldNpc; order: number; profile: CharacterProfile; profileOrder: number };
      if (!v || !v.profile || v.profile.id !== r.id) bad(r);
      if (v.kind === 'player') { if (player || !validPlayer(v.player) || (v22 || v23) && !hasPreCampActions(v.player) || v.player.character.id !== r.id || !isCharacterProfile(v.profile,v.player.character)) bad(r); player = v.player; }
      else if (v.kind === 'npc') {
        // Recover only on an owned plain-data NPC, never on the source store row.
        const npc = (current || v22 || v23 || v21 || v20 || v19 || v18 ? captureSaveData(v.npc) : v.npc) as WorldNpc;
        if (v22 && !upgradeV22NpcRows([npc]) || v23 && !upgradeV23NpcRows([npc])) bad(r);
        const candidate = modern ? [npc] : [...npcs.map(n => n.npc), npc];
        const validNpcList = modern ? recoverV18NtrPlans(candidate, (raw): raw is WorldNpc[] =>
          Array.isArray(raw) && raw.every(npc => isWorldNpcRecord(npc, city, npcIndex)))
          : v21 ? upgradeV21NpcWorldSession({ city, outside, npcs: candidate, bonds: [] }) !== null
          : v20 ? upgradeV20NpcWorldSession({ city, outside, npcs: candidate, bonds: [] }) !== null
          : v19 ? upgradeV19NpcWorldSession({ city, outside, npcs: candidate, bonds: [] }) !== null
          : v18 ? upgradeV18NpcWorldSession({ city, outside, npcs: candidate, bonds: [] }) !== null
          : v17 ? upgradeV17NpcWorldSession({ city, outside, npcs: candidate, bonds: [] }) !== null
          : v16 ? upgradeV16NpcWorldSession({ city, outside, npcs: candidate }) !== null
          : v15 ? upgradeV15NpcWorldSession({ city, outside, npcs: candidate }) !== null
          : historicalHouseholdRuleset.test(meta.rulesetId) ? isHistoricalHouseholdNpcList(candidate, city)
            : historicalSocietyRuleset.test(meta.rulesetId) && isHistoricalNpcList(candidate, city, historicalNpcLifeRuleset.test(meta.rulesetId));
        if (!validNpcList || npc.character.id !== r.id || !isCharacterProfile(v.profile, npc.character) ||
            !Number.isInteger(v.order) || v.order < 0 || !Number.isInteger(v.profileOrder) || v.profileOrder < 0) bad(r);
        if (v22 && npc.postTileId !== null) {
          if (oldPosts.has(npc.postTileId)) bad(r);
          oldPosts.add(npc.postTileId);
        }
        npcs.push({ npc, order: v.order });
      }
      else bad(r);
      if (v.kind === 'npc') profiles.push({ profile: v.profile,order: v.profileOrder });
    } catch (error) {
      if (modern) {
        const earlier = firstInvalidWorldNpcId(npcs.map(entry => entry.npc), city, npcIndex!, false);
        if (earlier) throw new StoreRecordError('characters:' + earlier);
      }
      throw error;
    }
  }
  const recordOrder = npcs.map(entry => entry.npc);
  const roster = npcs.sort((a,b) => a.order-b.order).map(v => v.npc);
  if (modern && !isWorldNpcList(roster, city, npcIndex)) {
    const id = firstInvalidWorldNpcId(recordOrder, city, npcIndex!) ?? 'npc';
    throw new StoreRecordError('characters:' + id);
  }
  if (!player) throw new StoreRecordError('characters:player');
  if (!isCamp(camp, city, roster) || modern && !hasCampActionProof(camp, player.actions, city.world.week)) throw new StoreRecordError('world:camp');
  const wanderNpcs = [...roster, ...camp.held.map(row => row.npc)];
  if (modern && city.phase === 'planning') {
    if (!isAcquisitionReplay(city) || !hasAcquisitionRosterProof(city, [...roster, ...camp.held.map(row => row.npc)])) {
      throw new StoreRecordError('city:city');
    }
  }
  const readBonds = () => {
    try {
      const valid = (value: unknown) => isNpcBondList(value, roster) && value.every(bond => bond.since <= city.world.week);
      const value = get('world','bonds');
      if (!valid(value)) throw new StoreRecordError('world:bonds');
      const detached = structuredClone(value);
      if (!valid(detached)) throw new StoreRecordError('world:bonds');
      return detached;
    } catch { throw new StoreRecordError('world:bonds'); }
  };
  const state = { city,outside,npcs: roster,
    ...(current || v22 || v23 || v21 || v20 || v19 || v18 || v17 ? { bonds: readBonds() } : {}),player,profiles: profiles.sort((a,b) => a.order-b.order).map(v => v.profile), ...(modern ? {camp} : {}) };
  if (v14 || v15 || v16 || v17 || v18 || v19 || v20 || v21) {
    const upgraded = v14 ? upgradeV14Session(state, city.world.week)
      : v15 ? upgradeV15Session(state, city.world.week)
      : v16 ? upgradeV16Session(state, city.world.week)
      : v17 ? upgradeV17Session(state, city.world.week)
      : v18 ? upgradeV18Session(state, city.world.week)
      : v19 ? upgradeV19Session(state, city.world.week)
      : v20 ? upgradeV20Session(state, city.world.week) : upgradeV21Session(state, city.world.week);
    if (!upgraded) throw new StoreRecordError('city:city');
    return upgraded;
  }
  if (modern && !hasCampBondProof(camp, state.bonds as CharacterLifeSessionState['bonds'], roster)) throw new StoreRecordError('world:bonds');
  if (modern && (!isWanderState(player.wander, {city, npcs: wanderNpcs}) ||
      !hasWanderLogProof(player.wander, { city, npcs: wanderNpcs, actions: player.actions }) || !isClueScene(player.scene, { city, npcs: roster }) ||
      !isLipPrints(player.prints, city.world.week, [...new Set([...NPC_LIPSTICK.regions.date, ...NPC_LIPSTICK.regions.intimacy])]))) throw new StoreRecordError('characters:player');
  // Keep the remaining strict v22 file-boundary checks without checking its
  // complete roster a second time. Current rows retain their existing path.
  const condom = v22 ? player.actions.pending?.condom : undefined;
  if (v22 && (!isWorldSessionState({ city, outside }) ||
      !validTrainingCount(city, roster, player.needs.trainingSkill) ||
      condom !== undefined && condom >= (city.society?.items.nextItemId ?? 1) ||
      !roster.every((npc, i) => npc.character.age <= CHARACTER_LIMITS.ageMax &&
        isCharacterProfile(state.profiles[i], npc.character)))) throw new StoreRecordError('city:city');
  return structuredClone(state) as CharacterLifeSessionState;
}

function isHistoricalNpcList(raw: unknown, city: TileTrialState, hasLife: boolean): boolean {
  try {
    if (!Array.isArray(raw) || Object.getPrototypeOf(raw) !== Array.prototype ||
        Reflect.ownKeys(raw).length !== raw.length + 1) return false;
    const slots = managerSlotTileIds(city), traitIds = WORLD_TRAITS.map(t => t.id);
    const ids = new Set<string>(), posts = new Set<string>();
    for (let i = 0; i < raw.length; i++) {
      const entry = Object.getOwnPropertyDescriptor(raw, String(i));
      if (!entry?.enumerable || !('value' in entry)) return false;
      const npc = entry.value;
      const keys = hasLife ? ['character', 'traits', 'postTileId', 'life'] : ['character', 'traits', 'postTileId'];
      if (!hasWeeklyKeys(npc, keys)) return false;
      const c = npc.character, traits = npc.traits;
      if (!isNamedCharacterRecord(c) || ids.has(c.id) || !Array.isArray(traits) ||
          Object.getPrototypeOf(traits) !== Array.prototype || Reflect.ownKeys(traits).length !== traits.length + 1) return false;
      if (hasLife && (!isNpcLife(npc.life) || c.gender !== 'female' || c.age < 18 || npcAge(npc.life, city.world.week) < 18)) return false;
      const seenTraits = new Set<string>();
      for (let j = 0; j < traits.length; j++) {
        const trait = Object.getOwnPropertyDescriptor(traits, String(j));
        if (!trait?.enumerable || !('value' in trait) || typeof trait.value !== 'string' ||
            !traitIds.includes(trait.value) || seenTraits.has(trait.value)) return false;
        seenTraits.add(trait.value);
      }
      const post = npc.postTileId;
      if (post !== null && (typeof post !== 'string' || !slots.includes(post) || posts.has(post))) return false;
      ids.add(c.id); if (post !== null) posts.add(post);
    }
    return true;
  } catch { return false; }
}
