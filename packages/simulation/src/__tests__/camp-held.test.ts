import { expect, it } from 'vitest';
import * as core from '@haven/core';
import * as simulation from '../index.js';
import { withNpcs, NPC_TEST_KEYS } from '@haven/core/testing/npcs';
import { serializeCharacterLifeSave, deserializeCharacterLifeSave } from '@haven/persistence';

function api(name: string) { const fn = Reflect.get(core, name) ?? Reflect.get(simulation, name); expect(fn, name).toBeTypeOf('function'); return fn; }
function town() {
  const made = core.createCharacterLifeSession(42, {...core.DEFAULT_PLAYER_DRAFT,currentName:'Camp Keeper'});
  if (!made.success) throw Error(made.error.message);
  const s = withNpcs(made.value, NPC_TEST_KEYS);
  simulation.takeNpc(s, s.npcs[0].character.id);
  return s;
}
function phase(s: core.CharacterLifeSessionState, kind: core.Camp['event'] extends infer E ? NonNullable<E> extends {kind:infer K} ? K : never : never) {
  const row = s.camp.held[0], week = s.city.world.week;
  s.camp.event = {week,kind,npcId:row.npc.character.id};
  s.city.world.week++; s.player.actions = core.createPlayerActionLog(s.city.world.week); s.city.society!.acquisition = core.emptyAcquisition();
  return simulation.runCampWeek(s, {week:s.city.world.week,seed:42,away:[]});
}
function protectedData(n: core.WorldNpc) {
  return JSON.stringify({lust:n.life.lust,arousal:n.life.arousal,sexExp:n.life.sexExp,body:n.body,parts:n.condition.parts,
    perfume:n.condition.perfume,pheromone:n.condition.pheromoneUntil,gear:n.condition.gear,basics:n.condition.basics,
    lipstick:n.condition.lipstick,prints:n.condition.prints,lustOpen:n.condition.lustOpen,scent:core.npcScent(n,false)});
}
it.each([[39,8],[40,6],[70,4]])('hold rises by %i -> %i', (relationship, rise) => expect(api('holdRise')(relationship)).toBe(rise));
it.each(['quiet','court','men','slip'] as const)('%s never changes sexual stats, body records, wear or scent', kind => {
  const s=town(),n=s.camp.held[0].npc; n.character.relationshipToPlayer.affection=n.character.relationshipToPlayer.trust=70;
  const before=protectedData(n); phase(s,kind); expect(protectedData(n)).toBe(before);
});
it('runs the announced court event and the ordinary lane gain rule', () => {
  const s=town(),n=s.camp.held[0].npc; n.character.relationshipToPlayer.affection=n.character.relationshipToPlayer.trust=70;
  phase(s,'court'); expect(n.raiders!.hold).toBe(18); expect(n.ntr.lanes.find(l=>l.id==='leader')).toMatchObject({live:6,core:1});
});
it('mistreatment adds hold, stress, one safe bruise and at most three scars', () => {
  const s=town(),row=s.camp.held[0],n=row.npc; n.character.relationshipToPlayer.affection=n.character.relationshipToPlayer.trust=70;
  n.life.stress=0; phase(s,'men'); expect(n.raiders!.hold).toBe(26); expect(n.life.stress).toBe(20); expect(row.mistreated).toBe(1);
  expect(n.condition.marks).toHaveLength(1); expect(n.condition.marks[0].kind).toBe('bruise');
  expect(['hand','belly','leg']).toContain(n.condition.marks[0].region); expect(n.raiders!.scars).toBe(1);
  phase(s,'men'); phase(s,'men'); phase(s,'men'); expect(n.raiders!.scars).toBe(3); expect(row.mistreated).toBe(4);
});
it.each([[59,0,16],[60,1,12]])('slip requires relationship %i', (rel,scouting,hold) => {
  const s=town(),n=s.camp.held[0].npc; n.character.relationshipToPlayer.affection=n.character.relationshipToPlayer.trust=rel;
  phase(s,'slip'); expect(s.camp.scouting).toBe(scouting); expect(n.raiders!.hold).toBe(hold);
});
it('word lowers hold by six and the leader lane by two without passing Core', () => {
  const s=town(),n=s.camp.held[0].npc; n.raiders!.hold=50; n.ntr.lanes.find(l=>l.id==='leader')!.live=20;
  const baseline=structuredClone(s); s.camp.answer={kind:'word'}; phase(s,'quiet'); phase(baseline,'quiet');
  expect(n.raiders!.hold).toBe(baseline.camp.held[0].npc.raiders!.hold-6);
  expect(n.ntr.lanes.find(l=>l.id==='leader')!.live).toBe(baseline.camp.held[0].npc.ntr.lanes.find(l=>l.id==='leader')!.live-2);
  n.ntr.lanes.find(l=>l.id==='leader')!.core=10; n.ntr.lanes.find(l=>l.id==='leader')!.live=11;
  s.camp.answer={kind:'word'}; phase(s,'quiet'); expect(n.ntr.lanes.find(l=>l.id==='leader')!.live).toBe(10);
});
it('word and scout use one AP, stand once, and refuse without partial changes', () => {
  for(const kind of ['word','scout'] as const) {
    const s=town(),before=JSON.stringify(s),ap=core.actionPointsLeft(s);
    const r=simulation.executeCharacterLifeCommand(s,{type:'CAMP_ANSWER',expectedRevision:s.city.revision,answer:{kind}});
    expect(r.success).toBe(true); if(!r.success) throw Error(r.error.message);
    expect(core.actionPointsLeft(r.next)).toBe(ap-1); expect(JSON.stringify(s)).toBe(before);
    const refused=simulation.executeCharacterLifeCommand(r.next,{type:'CAMP_ANSWER',expectedRevision:r.next.city.revision,answer:{kind}});
    expect(refused).toMatchObject({success:false,error:{code:'ALREADY_DONE'}});
    phase(r.next,'quiet'); expect(r.next.camp.answer).toBeNull();
    if(kind==='scout') expect(r.next.camp.scouting).toBe(1);
  }
});
it('joins at 100 and releases the reserved bed', () => {
  const s=town(),n=s.camp.held[0].npc; n.raiders!.hold=99;
  const beds=core.homeResidents(s.npcs,n.household.home,s.camp.held); phase(s,'quiet');
  expect(n.raiders!.hold).toBe(100); expect(s.camp.held[0].joined).toBe(true);
  expect(core.homeResidents(s.npcs,n.household.home,s.camp.held)).toBe(beds-1); expect(s.camp.event).toBeNull();
});
it('each joined NPC adds five crime points and the opening context carries it', () => {
  const s=town(); s.camp.held[0].joined=true; s.camp.held[0].npc.raiders!.hold=100;
  expect(core.crimeChancePercent(20,false,1)).toBe(core.crimeChancePercent(20)+5);
  expect(core.buildItemWeekContext(s)).toMatchObject({campJoined:1});
});
it('holds timed scent and body conditions byte-identical and still saves after six weeks', () => {
  const s=town(),n=s.camp.held[0].npc; n.condition.perfume={kind:'rose',untilWeek:1};
  const before=protectedData(n);
  for(let i=0;i<6;i++) { phase(s,'quiet'); expect(protectedData(n)).toBe(before); const save=serializeCharacterLifeSave(s);
    expect(save.success).toBe(true); if(!save.success) throw Error(save.error.message); expect(deserializeCharacterLifeSave(save.text).success).toBe(true); }
});
it('three scars reduce effective Beauty by fifteen without editing the base, including price', () => {
  const s=town(),n=s.camp.held[0].npc; n.life.beauty=80; n.raiders!.scars=3;
  expect(api('npcBeauty')(n)).toBe(65); expect(n.life.beauty).toBe(80);
  const copy=structuredClone(n); copy.life.beauty=65; copy.raiders!.scars=0;
  expect(core.npcValueMilli(n,n.household.source,false)).toBe(core.npcValueMilli(copy,copy.household.source,false));
});
