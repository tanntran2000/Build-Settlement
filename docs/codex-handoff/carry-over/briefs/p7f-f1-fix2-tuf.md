# P7-F F1: fix-2 after TASK-68 (second review FAIL)

**Released.** Owner (Tân), 2026-12-29, verbatim: "Cho sửa 2 lỗi bản lưu". Recorded in the plan under "Fix-2 after TASK-68".

- PR #170, same Builder thread (`mcp:aa5e5145-d642-490e-8c11-b01a386da4a8`), same worktree, branch `feat/work-slots-rules`, from head `f9111b4825e47cf3882b4d9e1b6ed960f01d0bdc`.
- Report: `docs/codex-handoff/reports/TASK-68.md` at `4473c0d3`. The Orchestrator reproduced both findings against `main`.
- Measurements at `f9111b48` no longer count. Stop the ones this thread started; run them again at the new head.

## Files

Product: `packages/persistence/src/{upgrade-v22,session-records,character-life-save}.ts`, `packages/core/src/world/npc.ts`. Test: `packages/persistence/src/__tests__/upgrade-v22.test.ts`. Any other file, or a change to an existing assertion, is a HOLD.

## 1. A damaged v21 file is refused again

`upgradeV22Session` became tolerant, and v21 delegates to it. On `main` v21 and the live load (`prepareCharacterLifeLoad`) are strict.

- `upgradeV22Session` is strict by default. Only `deserializeCharacterLifeSave`, for a file whose own version is v22, asks for the recovery (for example a third parameter `recover = false`).
- The v22 record path keeps its own recovery. v14 to v21, file and records, behave as on `main`.

## 2. An earlier bad row is named before a later one

For v22 and current rows, a row that is bad on its own is reported at once, before the rows in front of it were checked together.

- When a character row is refused inside the loop, first check the rows collected so far as a roster without the lead rule. If one of them breaks it, name that one; otherwise name the refused row. This holds for every refusal in that loop: a player row, an unknown kind, a bad profile, a bad `order`, two old posts on one tile.
- The roster check comes before "no player row", as on `main`.
- Only a refused save pays for this. A valid save is still checked once, with one index.

## Tests

Append to `upgrade-v22.test.ts`:

```ts
it.each(['file', 'records'])('keeps refusing a v21 wrong-kind known part through %s', format => {
  const state = oldPosted();
  Reflect.deleteProperty(state.player, 'wander');
  Reflect.set(state.city.society!, 'rulesetId', 'tile-society-21');
  const load = (value: typeof state) => {
    if (format === 'records') return saves.recordsToSession(saves.sessionToRecords('v21', value));
    const result = saves.deserializeCharacterLifeSave(JSON.stringify({
      format: saves.CHARACTER_LIFE_SAVE_FORMAT, schemaVersion: 1, cityRulesetId: 'tile-society-21', state: value,
    }));
    if (!result.success) throw Error(result.error.code);
    return result.state;
  };
  expect(load(state).npcs).toHaveLength(3);
  state.npcs[1].ntr.strayed = true;
  state.npcs[1].ntr.planned = {
    week: 1, kind: 'harassment', laneId: 'strangers', venue: 'tavern', part: 'hand', absent: false,
  };
  state.npcs[1].ntr.choice = 'peek';
  const before = JSON.stringify(state);
  if (format === 'file') expect(() => load(state)).toThrow('INCOMPATIBLE_SAVE');
  else expectBadRow(saves.sessionToRecords('v21', state), state.npcs[1].character.id);
  expect(JSON.stringify(state)).toBe(before);
});

for (const version of ['current', 'v22']) {
  it.each(['health', 'order', 'player', 'no player'])('names an earlier roster fault before a later %s fault in ' + version, later => {
    const state = currentPosted();
    const rows = saves.sessionToRecords('mixed', versioned(state, version));
    const player = rows.findIndex(row => row.table === 'characters' && row.id === core.PLAYER_CHARACTER_ID);
    storedNpc(rows, state.npcs[1].character.id).character.name = state.npcs[0].character.name;
    if (later === 'health') storedNpc(rows, state.npcs[2].character.id).character.health = -1;
    if (later === 'order') (rows.find(row => row.id === state.npcs[2].character.id)!.value as { order: number }).order = -1;
    if (later === 'player') {
      const [row] = rows.splice(player, 1);
      (row.value as { player: core.PlayerCharacter }).player.character.health = -1;
      rows.push(row);
    }
    if (later === 'no player') rows.splice(player, 1);
    expectBadRow(rows, state.npcs[1].character.id);
  });
}
```

Trial in the cloud on `f9111b48`:

- With the two points above: 34 of 34 in this file; type check, eslint clean. Without them: exactly 9 fail (the v21 file case and the eight mixed cases); the v21 record case passes on both and guards `main`'s behaviour.
- About 2,780 stored saves with one to three faults each, `main` against the trial: the same row named every time, for v22 and for current rows. At `f9111b48`: 93 of 1,650 differ.

## Order

1. RED commit `test(persistence): ...`, GREEN commit `fix(persistence): ...`.
2. Gates 1-7, push, report the new head at once. The Tester and TASK-69 start there.
3. At that head: full `CI=1` smoke, guard bot 500 seeds, sameness, balance, first download, End Week timing (timing alone).
4. Packet to `carry-over/p7f-f1-local/delivery/`, scanned as before. Any other failing test, or two failed rounds on one point: HOLD, to `hold-6/`.
