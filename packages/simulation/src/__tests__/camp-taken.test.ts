import { beforeEach, expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import * as simulation from '../index.js';
import { withNpcs, NPC_TEST_KEYS } from '@haven/core/testing/npcs';
import { serializeCharacterLifeSave, deserializeCharacterLifeSave } from '@haven/persistence';
import { recruitCheck, recruitmentSpace } from '../npc-acquisition.js';

const setup = vi.hoisted(() => ({ enabled: true, random: undefined as undefined | typeof core.npcLifeRandom }));
vi.mock('../../../core/src/data/npc-camp.json', async load => {
  const real = await load<{ default: typeof core.NPC_CAMP }>();
  return { default: { ...real.default, get enabled() { return setup.enabled; } } };
});
vi.mock('../../../core/src/world/npc-life.js', async load => {
  const real = await load<typeof import('@haven/core')>(); setup.random = real.npcLifeRandom;
  return { ...real, npcLifeRandom: vi.fn(real.npcLifeRandom) };
});
beforeEach(() => { setup.enabled = true; vi.mocked(core.npcLifeRandom).mockImplementation(setup.random!); vi.clearAllMocks(); });
function api(name: string) { const fn = Reflect.get(core, name) ?? Reflect.get(simulation, name); expect(fn, name).toBeTypeOf('function'); return fn; }
function town() {
  const made = core.createCharacterLifeSession(42, { ...core.DEFAULT_PLAYER_DRAFT, currentName: 'Camp Keeper' });
  if (!made.success) throw Error(made.error.message);
  return withNpcs(made.value, NPC_TEST_KEYS);
}
function force() {
  vi.mocked(core.npcLifeRandom).mockImplementation((seed, salt) => salt.startsWith('camp-') ? () => 0 : setup.random!(seed, salt));
}
function threat() { const s = town(); s.camp.leader = {name:'Aldric',week:1}; s.camp.plan = {npcId:s.npcs[0].character.id,week:1,guarded:false}; return s; }
function command(s: core.CharacterLifeSessionState, fields: Record<string, unknown>) {
  return simulation.executeCharacterLifeCommand(s, {expectedRevision:s.city.revision,...fields});
}

it.each([[20,40,4],[0,100,1],[100,0,10]])('kidnap chance at crime %i security %i is %i', (crime, security, expected) => {
  expect(api('kidnapPercent')(crime, security)).toBe(expected);
});
it.each(['disabled','early','quiet','mansion','barracks'])('plans no kidnap and consumes no camp draw when %s', reason => {
  const s = town(); s.city.world.week = 12;
  if (reason === 'disabled') setup.enabled = false;
  if (reason === 'early') s.city.world.week = 11;
  if (reason === 'quiet') s.camp.quietUntil = 20;
  if (reason === 'mansion') s.npcs.forEach(n => { n.household.home = 'estate-1'; });
  if (reason === 'barracks') { s.city.tiles.find(t => t.id === 'spec-2')!.building = {typeId:'military-barracks',level:1,workers:0,enabled:true}; s.npcs.forEach(n => { n.postTileId = 'spec-2'; }); }
  vi.clearAllMocks();
  expect(api('planKidnap')(s, s.city.world.week, 42)).toBeNull();
  expect(vi.mocked(core.npcLifeRandom).mock.calls.filter(([, salt]) => salt.startsWith('camp-'))).toHaveLength(0);
});
it('plans an eligible Hall resident one week ahead and guards her for one AP', () => {
  const s = town(); s.city.world.week = 12; force();
  const plan = api('planKidnap')(s, 12, 42);
  expect(plan).toEqual({npcId:s.npcs[0].character.id,week:12,guarded:false});
  const threatened = threat(), before = JSON.stringify(threatened), points = core.actionPointsLeft(threatened);
  const r = command(threatened, {type:'CAMP_GUARD',npcId:threatened.npcs[0].character.id});
  expect(r.success).toBe(true); if (!r.success) throw Error(r.error.message);
  expect(r.next.camp.plan!.guarded).toBe(true); expect(core.actionPointsLeft(r.next)).toBe(points - 1);
  expect(JSON.stringify(threatened)).toBe(before);
  expect(command(r.next, {type:'CAMP_GUARD',npcId:r.next.npcs[0].character.id})).toMatchObject({success:false,error:{code:'ALREADY_DONE'}});
});
it.each(['guarded','mansion','barracks'])('keeps the planned target safe when %s', safety => {
  const s = threat(); force(); const id = s.npcs[0].character.id;
  if (safety === 'guarded') s.camp.plan!.guarded = true;
  if (safety === 'mansion') s.npcs[0].household.home = 'estate-1';
  if (safety === 'barracks') { s.city.tiles.find(t => t.id === 'spec-2')!.building = {typeId:'military-barracks',level:1,workers:0,enabled:true}; s.npcs[0].postTileId = 'spec-2'; }
  s.city.world.week = 2;
  api('runCampWeek')(s, {week:2,seed:42,away:[]});
  expect(s.npcs.some(n => n.character.id === id)).toBe(true); expect(s.camp.held).toHaveLength(0); expect(s.camp.plan).toBeNull();
});
it('moves the full record, clears every open card, settles the lead and reserves the bed', () => {
  const s = town(), [target, helper] = s.npcs, id = target.character.id;
  target.postTileId = helper.postTileId = 'field-1'; target.postLead = true;
  for (const key of core.REQUIRED_SKILLS) { target.character.skills[key] = 0; helper.character.skills[key] = 100; }
  target.household.notice = 'request';
  target.ntr.planned = {week:1,kind:'harassment',laneId:'strangers',venue:'post',part:'hand',absent:false};
  target.ntr.confrontations = [{id:'old-card',laneId:'strangers',kind:'encounter',week:1}];
  s.player.actions = {week:1,entries:[{seq:0,action:'date',npcId:id,outcome:'refused'}],pending:{seq:0,npcId:id,action:'date',part:null}};
  s.player.scene = {npcId:id,kind:'away',laneId:'strangers',week:1,mood:'middle',colour:null,lips:null,act:'kissing',answer:null,view:null};
  s.bonds = [{a:id,b:helper.character.id,closeness:50,rivalry:0,lovers:false,since:1}];
  s.city.society!.items.nextItemId = 2;
  s.city.society!.items.equipped[id] = {weapon:{id:1,defId:'rare-weapon'}};
  const contract = structuredClone(target.household.contract), body = JSON.stringify(target.body), beds = core.homeResidents(s.npcs, 'estate-2');
  api('takeNpc')(s, id);
  expect(s.npcs.some(n => n.character.id === id)).toBe(false); expect(s.profiles.some(p => p.id === id)).toBe(false);
  expect(s.camp.held).toHaveLength(1); const held = s.camp.held[0];
  expect(held.npc.household.contract).toEqual(contract); expect(JSON.stringify(held.npc.body)).toBe(body);
  expect(held.npc.postTileId).toBeNull(); expect(helper.postLead).toBe(true);
  expect(held.npc.household.notice).toBeNull(); expect(held.npc.ntr.planned).toBeNull(); expect(held.npc.ntr.confrontations).toEqual([]);
  expect(s.player.actions.pending).toBeNull(); expect(s.player.scene).toBeNull(); expect(s.bonds).toEqual([]); expect(held.bonds).toHaveLength(1);
  expect(s.city.society!.items.inventory.some(item => item.id === 1)).toBe(true); expect(s.city.society!.items.equipped[id]).toBeUndefined();
  expect(core.homeResidents(s.npcs, 'estate-2', s.camp.held)).toBe(beds);
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
  const encoded = serializeCharacterLifeSave(s); expect(encoded.success).toBe(true);
  if (!encoded.success) throw Error(encoded.error.message);
  expect(deserializeCharacterLifeSave(encoded.text)).toEqual({success:true,state:s});
});
it('does not pay a held wage or advance her contract at End Week', () => {
  const s = town(), id = s.npcs[0].character.id; api('takeNpc')(s,id);
  const contract = structuredClone(s.camp.held[0].npc.household.contract);
  const expected = s.npcs.reduce((sum,n) => sum + (n.household.contract?.wageMilli ?? 0), 0);
  const r = command(s, {type:'END_WEEK',expectedWeek:1});
  expect(r.success).toBe(true); if (!r.success) throw Error(r.error.message);
  expect(r.report!.household!.wagesPaidMilli).toBe(expected); expect(r.next.camp.held[0].npc.household.contract).toEqual(contract);
});
function fill(s: core.CharacterLifeSessionState, count: number) {
  if (count > 25) {
    s.city.tiles.find(t => t.id === 'estate-2')!.building!.level = 2;
    s.city.tiles.find(t => t.id === 'house-1')!.building = {typeId:'retainers-hall',level:2,workers:0,enabled:true};
  }
  for (let i = s.npcs.length; i < count; i++) {
    const {npc,profile} = core.generateNpc(42 + i,1,'guild',0);
    npc.character.id = profile.id = 'extra-' + i; npc.character.name = 'Extra Resident ' + i;
    npc.household.home = i < 50 ? 'estate-2' : 'house-1';
    s.npcs.push(npc); s.profiles.push(profile);
  }
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
}
it('keeps a held bed unavailable to recruitment', () => {
  const s = town(); fill(s,25); api('takeNpc')(s,s.npcs[0].character.id);
  expect(recruitmentSpace(s,'estate-2').free).toBe(0);
  expect(recruitCheck(s,'estate-2',0)).toEqual({error:'NO_BED'});
});
it('counts everyone held against 100 even when a Mansion bed is free', () => {
  const s = town(); fill(s,100); api('takeNpc')(s,s.npcs[0].character.id);
  s.city.society!.mansion.rooms.push({id:'room-3',typeId:'bedroom',level:1,furniture:[]}); s.city.society!.mansion.nextRoomSeq = 4;
  expect(recruitmentSpace(s,'estate-1').free).toBe(1);
  expect(recruitCheck(s,'estate-1',0)).toEqual({error:'NPC_CAP'});
  s.camp.held[0].joined = true; s.camp.held[0].npc.raiders!.hold = 100;
  expect(recruitCheck(s,'estate-1',0)).toEqual({error:'NPC_CAP'});
});
it('reserves a held name when a new market opens and the save stays provable', () => {
  const s = town(), npc = s.npcs[0]; s.city.world.week = 2; s.player.actions = core.createPlayerActionLog(2);
  s.city.society!.acquisition = core.emptyAcquisition();
  npc.character.id = s.profiles[0].id = 'held-market-name';
  npc.character.name = core.marketNpcName(42,2,'guild',0,0).name;
  expect(core.isCharacterLifeSessionState(s)).toBe(true); api('takeNpc')(s,npc.character.id);
  const result = command(s,{type:'BUILD',tileId:'service-1',typeId:'guild'});
  expect(result.success).toBe(true); if (!result.success) throw Error(result.error.message);
  expect(result.next.city.society!.acquisition.stock.find(o => o.source === 'guild' && o.slot === 0)!.nameSalt).toBeGreaterThan(0);
  expect(serializeCharacterLifeSave(result.next).success).toBe(true);
});
it('refuses a home move into a held reservation with NO_BED', () => {
  const s = town(); fill(s,25);
  s.city.society!.mansion.rooms.push({id:'room-3',typeId:'bedroom',level:1,furniture:[]}); s.city.society!.mansion.nextRoomSeq = 4;
  const mover = s.npcs[1]; Object.assign(mover.household,{home:'estate-1',room:'room-3'});
  const extra = core.generateNpc(99,1,'guild',0); extra.npc.character.id = extra.profile.id = 'move-filler'; extra.npc.character.name = 'Move Filler';
  s.npcs.push(extra.npc); s.profiles.push(extra.profile); api('takeNpc')(s,s.npcs[0].character.id);
  expect(core.isCharacterLifeSessionState(s)).toBe(true); const before = JSON.stringify(s);
  expect(command(s,{type:'MOVE_NPC_HOME',npcId:mover.character.id,homeTileId:'estate-2'})).toMatchObject({success:false,error:{code:'NO_BED'}});
  expect(JSON.stringify(s)).toBe(before);
});
it('closes the warning when its target is released and leaves a loadable session', () => {
  const s = threat(), id = s.npcs[0].character.id;
  const r = command(s,{type:'RELEASE_NPC',npcId:id});
  expect(r.success).toBe(true); if (!r.success) throw Error(r.error.message);
  expect(r.next.camp.plan).toBeNull(); expect(serializeCharacterLifeSave(r.next).success).toBe(true);
});
