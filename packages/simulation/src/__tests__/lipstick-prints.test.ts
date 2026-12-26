import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { runBondStep } from '../npc-bonds-week.js';
import { completeConsentAction } from '../npc-interaction-command.js';
import { denied, fixture, gag, npc, ok, reload, seedFor, tavern, wear, type S } from './lipstick-fixture.js';

function print(s: S, from = 'another', colour: core.LipstickColour = 'cherry'): core.LipPrint<core.LordRegion> {
  return { from, name: from, colour, region: 'neck', untilWeek: s.city.world.week + (colour === 'peach' ? 1 : 0) };
}
it.each(['date', 'intimacy', 'request'] as const)('L2.2 agreed %s leaves one named print in the allowed regions', action => {
  const s = wear(tavern(), 'cherry');
  if (action === 'request') npc(s).household.notice = 'request';
  else seedFor(s, seed => core.actionRoll(seed, s.city.world.week, 0, 'consent') < core.consentChance(s, npc(s), action).percent);
  const next = action === 'request' ? ok(s, 'ANSWER_NOTICE', { npcId: npc(s).character.id, choice: 'accept', part: 'hand' }).next
    : ok(s, 'NPC_ACTION', { npcId: npc(s).character.id, action, ...(action === 'intimacy' ? { part: 'hand' } : {}) }).next;
  expect(next.player.prints).toHaveLength(1); expect(next.player.prints[0]).toMatchObject({ from: npc(s).character.id, name: npc(s).character.name, colour: 'cherry', untilWeek: s.city.world.week });
  expect((action === 'date' ? ['cheek', 'hand', 'neck'] : ['neck', 'chest', 'belly'])).toContain(next.player.prints[0].region);
  expect(reload(next).player.prints).toStrictEqual(next.player.prints);
});
it('L2.2 a gag, forced action and refused action leave no print; the seventh removes only the oldest', () => {
  for (const [gagged, forced] of [[true, false], [false, true]]) {
    const s = wear(fixture(), 'cherry'); if (gagged) gag(s); completeConsentAction(s, npc(s), 'intimacy', 'hand', 0, forced); expect(s.player.prints).toStrictEqual([]);
  }
  const s = wear(tavern(), 'peach'); s.player.prints = Array.from({ length: 6 }, (_, i) => print(s, 'old-' + i));
  completeConsentAction(s, npc(s), 'date', null, 0);
  expect(s.player.prints.map(p => p.from)).toStrictEqual(['old-1', 'old-2', 'old-3', 'old-4', 'old-5', npc(s).character.id]);
  expect(s.player.prints.at(-1)?.untilWeek).toBe(s.city.world.week + 1);
  const refused = wear(tavern(), 'cherry'); seedFor(refused, seed => core.actionRoll(seed, refused.city.world.week, 0, 'consent') >= core.consentChance(refused, npc(refused), 'date').percent);
  expect(ok(refused, 'NPC_ACTION', { npcId: npc(refused).character.id, action: 'date' }).next.player.prints).toStrictEqual([]);
});
it.each([0, 1, 2])('L2.2 lovers with %i wearers print independently without touching bruises', count => {
  const s = fixture(2), week = s.city.world.week;
  s.bonds = [{ a: npc(s).character.id, b: npc(s, 1).character.id, closeness: 90, rivalry: 0, lovers: true, since: 1 }];
  for (let i = 0; i < count; i++) wear(s, i === 0 ? 'cherry' : 'peach', i);
  npc(s).condition.marks = [{ region: 'hand', kind: 'bruise', untilWeek: week + 3 }];
  runBondStep(s, { week: week + 1, seed: 42 });
  expect(npc(s, 1).condition.prints).toHaveLength(count > 0 ? 1 : 0); expect(npc(s).condition.prints).toHaveLength(count === 2 ? 1 : 0);
  if (count > 0) expect(npc(s, 1).condition.prints[0]).toMatchObject({ from: npc(s).character.id, name: npc(s).character.name, colour: 'cherry', untilWeek: week + 1 });
  if (count === 2) expect(npc(s).condition.prints[0].untilWeek).toBe(week + 2);
  expect(npc(s).condition.marks).toStrictEqual([{ region: 'hand', kind: 'bruise', untilWeek: week + 3 }]);
});
it('L2.2 End Week removes expired Lord and NPC prints but keeps Peach one more week', () => {
  const s = fixture(); s.player.prints = [print(s), print(s, 'peach', 'peach')];
  npc(s).condition.prints = s.player.prints.map(p => ({ ...p, region: 'hand' }));
  const next = ok(s, 'END_WEEK', { expectedWeek: s.city.world.week }).next;
  expect(next.player.prints).toStrictEqual([print(s, 'peach', 'peach')]); expect(npc(next).condition.prints).toHaveLength(1); expect(core.isLiveCharacterLifeSessionState(next)).toBe(true);
});
it.each(['talk', 'date', 'intimacy'] as const)('L2.2 Tsundere foreign print changes %s once and keeps preview equal to the roll', action => {
  const s = tavern(); npc(s).interaction.tsundere = true; npc(s).character.relationshipToPlayer.affection = 20;
  const plain = core.consentChance(s, npc(s), action === 'talk' ? 'date' : action).percent;
  s.player.prints = [print(s)];
  expect(core.consentChance(s, npc(s), action === 'talk' ? 'date' : action).percent).toBe(plain - 5);
  if (action !== 'talk') seedFor(s, seed => { const roll = core.actionRoll(seed, s.city.world.week, 0, 'consent'); return roll >= plain - 5 && roll < plain; });
  const before = JSON.stringify(s), result = ok(s, 'NPC_ACTION', { npcId: npc(s).character.id, action, ...(action === 'intimacy' ? { part: 'hand' } : {}) });
  const next = result.next; expect(npc(next).interaction.noticed).toBe('scolded');
  expect(npc(next).character.relationshipToPlayer.resentment).toBe(2); expect(npc(next).character.relationshipToPlayer.attraction).toBe(51);
  if (action !== 'talk') expect(next.player.actions.entries[0].outcome).toBe('refused');
  else {
    const again = ok(next, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'talk' }).next;
    expect(npc(again).character.relationshipToPlayer.resentment).toBe(2); expect(npc(again).character.relationshipToPlayer.attraction).toBe(51);
  }
  expect(JSON.stringify(s)).toBe(before);
});
it('L2.2 Tsundere own print gives 1 affection, foreign wins, Gift and other NPCs ignore it', () => {
  const own = fixture(); npc(own).interaction.tsundere = true; own.player.prints = [print(own, npc(own).character.id)];
  const pleased = ok(own, 'NPC_ACTION', { npcId: npc(own).character.id, action: 'talk' }).next;
  expect(npc(pleased).character.relationshipToPlayer.affection).toBe(51); expect(npc(pleased).interaction.noticed).toBe('pleased');
  const foreign = structuredClone(own); foreign.player.prints.push(print(foreign));
  const scold = ok(foreign, 'NPC_ACTION', { npcId: npc(foreign).character.id, action: 'talk' }).next;
  expect(npc(scold).character.relationshipToPlayer.affection).toBe(50); expect(npc(scold).interaction.noticed).toBe('scolded');
  const ordinary = fixture(); ordinary.player.prints = [print(ordinary)];
  expect(npc(ok(ordinary, 'NPC_ACTION', { npcId: npc(ordinary).character.id, action: 'talk' }).next).interaction.noticed).toBeNull();
});
it('L2.2 Bath spends one action, clears all prints, and refuses atomically without prints or points', () => {
  const s = fixture(); denied(s, 'BATHE', {}, 'NO_PRINTS'); s.player.prints = [print(s), print(s, 'second', 'peach')];
  const next = ok(s, 'BATHE').next; expect(next.player.prints).toStrictEqual([]); expect(core.actionPointsLeft(next)).toBe(4);
  expect(next.player.actions.entries).toStrictEqual([{ seq: 0, action: 'bathe', npcId: null, outcome: 'done' }]);
  s.player.actions.entries = Array.from({ length: 5 }, (_, seq) => ({ seq, action: 'talk', npcId: npc(s).character.id, outcome: 'done' })); denied(s, 'BATHE', {}, 'NO_ACTION_POINTS');
  const pending = fixture(); pending.player.prints = [print(pending)]; pending.player.actions.entries = [{ seq: 0, action: 'date', npcId: npc(pending).character.id, outcome: 'refused' }]; pending.player.actions.pending = { seq: 0, action: 'date', npcId: npc(pending).character.id, part: null }; denied(pending, 'BATHE', {}, 'REFUSAL_OPEN');
});
it('L2.2 End Week reports Tsundere once, resets notice and hides bath from action report', () => {
  let s = fixture(); npc(s).interaction.tsundere = true; s.player.prints = [print(s)];
  s = ok(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'talk' }).next; s = ok(s, 'BATHE').next;
  const result = ok(s, 'END_WEEK', { expectedWeek: s.city.world.week });
  expect(result.report?.interactions?.body).toContainEqual({ npcId: npc(s).character.id, line: 'tsundere', text: `${npc(s).character.name} saw another woman's lips on you. "Go and wash," she said, and looked at you a little too long.` });
  expect(result.report?.interactions?.actions.some(a => a.action === 'bathe')).toBe(false); expect(npc(result.next).interaction.noticed).toBeNull();
});
