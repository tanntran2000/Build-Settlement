# P7-F F1: release after HOLD 3 (one line of a test helper)

**Released.** Owner (Tân), 2026-12-29, verbatim: "Cho sửa lượt 3 F1". Recorded in the plan under "Browser tests in F1".

- Same Builder thread (`mcp:aa5e5145-d642-490e-8c11-b01a386da4a8`), same worktree, branch `feat/work-slots-rules`, from head `13a67868032c64044831278e32d38447cbaca52d` with the pending diff of `carry-over/p7f-f1-local/hold-3/pending-tests.patch` (mailbox `f943b351`) kept as it is.

## The correction

`tests/e2e/character-life-navigation.helpers.ts:36`, in `withOnePlaceLeft`:

```ts
const resident = generateNpc(next.outside.seed, next.city.world.week, 'guild', index, 3);
```

It was `'guild', index + 3`. The fourth argument is the Guild slot (0-3); the fifth is the name salt, which gives a name other than the open offer's. The gap was in the Orchestrator's brief, which named the helper but not these arguments.

Nothing else changes. Trial in the cloud on `13a67868` + the pending patch + this line: the three spec files pass, 90 of 90; type check and eslint exit 0.

## Finish

As in `p7f-f1-browser-tests-tuf.md`: the 90 cases, one commit `test(ui): browser tests know two places`, gates 1-7, push, full `CI=1` smoke, guard bot and End Week measurements at the new head, delivery to `carry-over/p7f-f1-local/delivery/`. Any other failure is a HOLD.
