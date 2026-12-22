import { expect, it } from 'vitest';
import * as core from '../../index.js';
import { NPC_TEST_KEYS, withNpcs } from '../../__tests__/helpers/npcs.js';

type S = core.CharacterLifeSessionState;
function fixture(ids: readonly string[] = [], basics = { rags: true, bra: true, panties: true }): S {
  const made = core.createCharacterLifeSession(42, { ...structuredClone(core.DEFAULT_PLAYER_DRAFT), currentName: 'Synthetic Keeper' });
  if (!made.success) throw Error(made.error.message);
  const s = withNpcs(made.value, NPC_TEST_KEYS.slice(0, 1)), npc = s.npcs[0], items = s.city.society!.items;
  if (ids.length) items.equipped[npc.character.id] = Object.fromEntries(ids.map(defId => [core.ITEM_CATALOG[defId].slot!, { id: items.nextItemId++, defId }]));
  npc.condition = { ...core.freshCondition(), basics };
  expect(core.isLiveCharacterLifeSessionState(s), 'valid fixture').toBe(true);
  return s;
}
const outfit = (s: S) => core.npcOutfit(s, s.npcs[0]);
const full = ['common-top-npc', 'common-bottom-npc'];

it.each([
  ['work set', ['common-labour-set'], true, true, 0], ['plain top and bottom', full, true, true, 0],
  ['epic bottom and plain top', ['common-top-npc', 'epic-bottom-npc'], true, true, 1], ['rags', [], true, true, 2],
  ['only a top without rags', ['common-top-npc'], false, true, 3], ['only a bottom without rags', ['common-bottom-npc'], false, true, 3],
  ['lewd set', ['rare-lewd-set'], true, true, 3], ['nothing', [], false, true, 4], ['only shoes', ['common-shoes-npc'], false, true, 4],
  ['only a top over rags', ['common-top-npc'], true, true, 2],
  ['braless in a work set', ['common-labour-set'], true, false, 1], ['braless in rags', [], true, false, 3],
  ['braless in a lewd set', ['rare-lewd-set'], true, false, 4], ['braless and naked', [], false, false, 4],
] as const)('D3_O01 %s: exposure', (_name, ids, rags, bra, exposure) => {
  const result = outfit(fixture(ids, { rags, bra, panties: true }));
  expect(result.exposure).toBe(exposure); expect(result.braless).toBe(!bra); expect(result.pantieless).toBe(false);
});
it('D3_O02 naked means no set, top, bottom or rags; bra and panties do not count', () => {
  for (const [ids, rags, naked] of [[[], false, true], [['common-shoes-npc'], false, true], [['common-top-npc'], false, false],
    [['common-top-npc'], true, false], [[], true, false], [['common-set-npc'], false, false]] as const)
    for (const bra of [false, true]) for (const panties of [false, true])
      expect(outfit(fixture(ids, { rags, bra, panties })), JSON.stringify([ids, rags, bra, panties])).toMatchObject({ naked, braless: !bra, pantieless: !panties });
});
it('D3_O03 style, comfort and beauty come from top, bottom and shoes divided by 3, or from the set', () => {
  expect(outfit(fixture())).toMatchObject({ style: null, comfort: 0, beauty: 0 });
  expect(outfit(fixture(['epic-top-npc', 'epic-bottom-npc', 'epic-shoes-npc']))).toMatchObject({ style: 'casual', comfort: 3, beauty: 10 });
  expect(outfit(fixture(['rare-top', 'rare-bottom', 'rare-shoes']))).toMatchObject({ style: 'casual', comfort: 2, beauty: 5 });
  expect(outfit(fixture(['epic-top-npc', 'common-bottom-npc']))).toMatchObject({ style: 'casual', comfort: 1, beauty: 4 });
  expect(outfit(fixture(['rare-lewd-set']))).toMatchObject({ style: 'lewd', comfort: 0, beauty: 0 });
  expect(outfit(fixture(['rare-set']))).toMatchObject({ style: 'work', comfort: 0, beauty: 0 });
});
it.each([
  ['rose perfume on a permanent part', 'rose', true, 80, 0, false, 'alluring'], ['fresh perfume on a permanent part', 'fresh', true, 80, 90, true, 'pleasant'],
  ['a permanent part', null, true, 0, 90, true, 'heavy'], ['mean 50', null, false, 50, 80, true, 'heavy'],
  ['Mind 80', null, false, 49, 80, false, 'alluring'], ['Mind 60 in a lewd set', null, false, 30, 60, true, 'alluring'],
  ['Mind 60 without one', null, false, 30, 60, false, 'neutral'], ['Mind 59 in a lewd set', null, false, 30, 59, true, 'neutral'],
  ['mean 25', null, false, 25, 0, false, 'neutral'], ['mean 24', null, false, 24, 0, false, 'pleasant'],
] as const)('D3_O04 scent, first match wins: %s', (_name, perfume, permanent, wear, mind, lewd, scent) => {
  const npc = fixture().npcs[0]; npc.life.mind = mind;
  for (const part of Object.values(npc.condition.parts)) part.wear = wear;
  npc.condition.parts.ass.permanent = permanent; npc.condition.perfume = perfume && { kind: perfume, untilWeek: 99 };
  expect(core.npcScent(npc, lewd)).toBe(scent);
});
it.each([
  ['rags', [], true, true, 50, 0, 20], ['work set', ['common-set-npc'], true, true, 50, 0, 10], ['lewd and alluring', ['common-lewd-set'], true, true, 60, 0, 35],
  ['lewd, not alluring', ['common-lewd-set'], true, true, 59, 0, 25], ['naked, alluring, Corruption 100', [], false, true, 80, 100, 50],
  ['naked, Corruption 0', [], false, false, 50, 0, 30],
] as const)('D3_O05 harassment chance: %s', (_name, ids, rags, bra, mind, corruption, percent) => {
  const s = fixture(ids, { rags, bra, panties: true }); s.npcs[0].life.mind = mind; s.city.society!.corruption = corruption;
  expect(core.harassmentPercent(s, s.npcs[0])).toBe(percent);
});
