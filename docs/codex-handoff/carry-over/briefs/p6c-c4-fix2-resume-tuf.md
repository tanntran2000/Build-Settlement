# P6-C C4 fix-2, resume after the HOLD (PR #163)

**Release:** same Builder thread "P6-C C4", same worktree. Continue from the kept state: tests commit `93968921`, staged candidate `5e9fe3c3f85dda4c16f73297af6d6eb100b901a3`.
**Authority (Tân, verbatim):** "Duyệt sửa test C4_E17". Plan Correction 12.4 at `9b089a4cdf8b30560e19b7a396ee3db7cb678e0a` on `docs/p7-npc-design`. This is the answer to the HOLD question; neither A nor B of the relay is needed.

**Cause (measured in the cloud on your candidate):** the prepared load holds the outside map in objects without a prototype (`loaded.next.outside` and 108 objects below it), as on `main`. An exported save comes from JSON. `toStrictEqual` compares the kind of object too, so equal content fails with "serializes to the same string". No product defect.

**The one change**, in `tests/e2e/npc-items.spec.ts`, C4_E17:

```ts
expect(await exportLife(page)).toStrictEqual(JSON.parse(JSON.stringify(loaded.next)));
```

With it, all 33 tests of `npc-items` passed in the cloud on your candidate.

**Steps:** make the change; gates 1–7; one browser run of `npc-items` and `items` (`--trace off`); commit `fix(ui): two findings of TASK-47` with the two product files and this test line; push at once (the same push may be repeated after a network stop); check the remote head. Delivery in `carry-over/p6c-c4-local/delivery/fix-2/`, files with the prefix `resume-1-`, the report updated.
