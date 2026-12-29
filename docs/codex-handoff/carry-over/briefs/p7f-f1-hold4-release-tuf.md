# P7-F F1: release after HOLD 4 (one new test), then finish fix-1

**Released.** Owner (Tân), 2026-12-29, verbatim: "Cho sửa lượt 3 fix-1". Recorded in the plan under "Fix-1 after TASK-67".

- Same Builder thread (`mcp:aa5e5145-d642-490e-8c11-b01a386da4a8`), same worktree, branch `feat/work-slots-rules`, from head `9661b2f926af03709de13b7f0c6d66394d07bd20`, with the pending diff of `carry-over/p7f-f1-local/hold-4/pending-tests.patch` (mailbox `6e321424`) kept as it is.
- `p7f-f1-fix1-tuf.md` (`98ed0a5a`) still applies: files, points 1 to 4, order, HOLD rules.

## The correction

Only the test "passes same-post neighbour flags through End Week" in `packages/simulation/src/__tests__/post-teams.test.ts` changes. The old version started at Stress 0 and expected the values of `runNpcLifeWeek` alone; later steps of End Week lower Stress again, and the floor of 0 hid the effect. The new version starts at 40 and compares with the same week without the bond: friend -2, rival +1, both -1. Replace the whole `it.each` with:

```ts
it.each([[60, 0, -2], [0, 60, 1], [60, 60, -1]])(
  'passes same-post neighbour flags through End Week: closeness=%i rivalry=%i',
  (closeness, rivalry, change) => {
    const s = fixture();
    s.city.society!.wallRing = 3;
    s.city.tiles.find(tile => tile.id === 'field-1')!.building!.level = 1;
    s.npcs[2].postTileId = null;
    s.npcs[2].postLead = false;
    s.city.tiles.find(tile => tile.id === 'house-5')!.building = {
      typeId: 'retainers-hall', level: 1, workers: 0, enabled: true,
    };
    s.npcs[1].household.home = 'house-5';
    const inventory = s.city.world.settlements[s.city.world.activeSettlementId!].inventory;
    for (const resource of Object.keys(inventory)) Reflect.set(inventory, resource, 100_000_000);
    for (const npc of s.npcs) {
      npc.life.stress = 40;
      npc.character.relationshipToPlayer.affection = 0;
      npc.household.will = {
        preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 },
      };
    }
    const [a, b] = s.npcs.map(npc => npc.character.id);
    s.bonds = [{ a, b, closeness, rivalry, lovers: false, since: 1 }];
    expect(core.isCharacterLifeSessionState(s)).toBe(true);
    const week = (state: core.CharacterLifeSessionState) => {
      const result = executeCharacterLifeCommand(state, {
        type: 'END_WEEK', expectedRevision: state.city.revision, expectedWeek: state.city.world.week,
      });
      if (!result.success) throw Error(result.error.message);
      return [a, b].map(id => result.next.npcs.find(npc => npc.character.id === id)!.life.stress);
    };
    const control = week({ ...structuredClone(s), bonds: [] });
    expect(control.every(value => value > 10 && value < 90)).toBe(true);
    expect(week(s)).toEqual(control.map(value => value + change));
  },
);
```

Trial in the cloud on `9661b2f9` + the pending patch + this block:

- `post-teams.test.ts`: 35 of 35 pass on the unchanged product; type check of `packages/simulation` and eslint are clean.
- Broken point A: End Week passes all-false flags to `runNpcLifeWeek` (`character-life-command.ts:172`). Exactly these three cases fail (40 instead of 38, 41 and 39).
- Broken point B: one material roll for each member (`tile-trial-week.ts:34`). Exactly the Mine test fails (0.8630... instead of 0.7006...).
- The 12 failures of `upgrade-v22.test.ts` are the intended RED of points 1, 2 and 4. The 100-row fixtures load on this head in both versions once the count of index builds is left out.

## Finish

1. Show broken points A and B yourself (temporary local change, output in the packet, then restore the exact bytes).
2. RED commit `test(...)`, then GREEN commit `fix(persistence): ...`.
3. Gates 1-7, push, report the new head at once.
4. All measurements of `p7f-f1-fix1-tuf.md`, order step 4, at that head. Packet to `carry-over/p7f-f1-local/delivery/`.
5. A different new problem follows AGENTS §4 as usual. This End Week test failing once more is a HOLD at once, to `hold-5/`.
