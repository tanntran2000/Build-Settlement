import { edit, note, out } from './common.mjs';
import { readFileSync, writeFileSync } from 'node:fs';
const cases=`const expiryCases: { owner: 'lord-print' | 'npc-print' | 'lipstick'; colour: core.LipstickColour; weeks: number }[] = [
  { owner: 'lord-print', colour: 'cherry', weeks: 1 }, { owner: 'lord-print', colour: 'peach', weeks: 2 },
  { owner: 'npc-print', colour: 'cherry', weeks: 1 }, { owner: 'npc-print', colour: 'peach', weeks: 2 },
  { owner: 'lipstick', colour: 'cherry', weeks: 4 }, { owner: 'lipstick', colour: 'strawberry', weeks: 2 },
];
const expiryEdges = expiryCases.flatMap(row => [
  { ...row, edge: 'last valid', offset: row.weeks - 1, accepted: true },
  { ...row, edge: 'first invalid', offset: row.weeks, accepted: false },
]);
`;
edit('packages/core/src/lipstick/__tests__/invariants.test.ts', text => text+'\n'+cases+`
it.each(expiryEdges)('TASK-54 $owner $colour $edge week through core guards', ({ owner, colour, offset, accepted }) => {
  const s = session(), week = s.city.world.week, untilWeek = week + offset;
  if (owner === 'lipstick') s.npcs[0].condition.lipstick = { colour, untilWeek };
  else {
    const prints = [{ ...print(), colour, untilWeek }];
    if (owner === 'lord-print') s.player.prints = prints;
    else s.npcs[0].condition.prints = prints;
    expect(core.isLipPrints(prints, week, ['hand'])).toBe(accepted);
  }
  if (owner !== 'lord-print') expect(core.isNpcCondition(s.npcs[0].condition, week)).toBe(accepted);
  expect(core.isCharacterLifeSessionState(s)).toBe(accepted);
});
`);
edit('packages/persistence/src/__tests__/upgrade-v20.test.ts', text => text.replace('expect, it, vi','expect, expectTypeOf, it, vi')+'\n'+cases+`
it.each(expiryEdges.flatMap(row => ['Import', 'detached rows'].map(route => ({ ...row, route }))))(
  'TASK-54 $owner $colour $edge week through $route', ({ owner, colour, offset, accepted, route }) => {
    const s = upgrade(source())!, untilWeek = s.city.world.week + offset;
    if (owner === 'lipstick') s.npcs[0].condition.lipstick = { colour, untilWeek };
    else {
      const print = { from: 'departed', name: 'Mira', colour, region: 'hand' as const, untilWeek };
      if (owner === 'lord-print') s.player.prints = [print];
      else s.npcs[0].condition.prints = [print];
    }
    const before = JSON.stringify(s);
    if (route === 'Import') {
      const text = encode(s, 21), loaded = persistence.deserializeCharacterLifeSave(text);
      if (accepted) expect(loaded).toStrictEqual({ success: true, state: s });
      else expect(loaded.success).toBe(false);
      expect(encode(s, 21)).toBe(text);
    } else {
      const rows = persistence.sessionToRecords('task-54', s), copy = structuredClone(rows);
      if (accepted) expect(persistence.recordsToSession(rows)).toStrictEqual(s);
      else expect(() => persistence.recordsToSession(rows)).toThrowError(persistence.StoreRecordError);
      expect(rows).toStrictEqual(copy);
    }
    expect(JSON.stringify(s)).toBe(before);
  }
);
it('TASK-54 refuses an expired Lord print by city week when the action clock is one week behind, without editing rows', () => {
  const s = upgrade(source())!, week = s.city.world.week;
  s.player.actions.week = week - 1;
  s.player.prints = [{ from: 'departed', name: 'Mira', colour: 'cherry', region: 'hand', untilWeek: week - 1 }];
  expect(core.isPlayerCharacter(s.player)).toBe(true);
  expect(core.isCharacterLifeSessionState(s)).toBe(false);
  expect(persistence.deserializeCharacterLifeSave(encode(s, 21)).success).toBe(false);
  const rows = persistence.sessionToRecords('task-54-clock', s), copy = structuredClone(rows);
  expect(() => persistence.recordsToSession(rows)).toThrowError('Invalid store record: characters:player');
  expect(rows).toStrictEqual(copy);
});
it('TASK-54 the v20 player guard narrows only fields that really exist', () => {
  const player: unknown = source().player;
  expect(persistence.isV20PlayerCharacter(player)).toBe(true);
  if (!persistence.isV20PlayerCharacter(player)) throw Error('Expected historical player');
  expectTypeOf(player).toEqualTypeOf<Omit<core.PlayerCharacter, 'prints' | 'scene'>>();
  expect(Object.hasOwn(player, 'prints')).toBe(false);
  expect(Object.hasOwn(player, 'scene')).toBe(false);
});
`);
// Reuse the argument-array runner, but point every output at this delivery.
writeFileSync(out+'run.mjs',readFileSync('C:/Users/ADMIN/.t3/local-drafts/lipstick-l1/delivery/run.mjs','utf8').replace('lipstick-l1/delivery/','lipstick-l1/delivery-fix-1/'));
note('RED adds 36 boundary cases: Lord/NPC prints Cherry/Peach and worn Cherry/Strawberry, last valid/first invalid, through core, Import and detached rows. Also adds stale action-clock row refusal and a compile-time exact Omit assertion. Existing assertions and starting states are unchanged.');
