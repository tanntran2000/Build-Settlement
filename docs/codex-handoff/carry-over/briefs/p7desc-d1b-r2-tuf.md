# Orchestrator release: P7-DESC D1b, release 2 (helper buffer and one e2e pin, continue to push), TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread. Your second HOLD (`80a57080`) is a helper buffer error, not a product problem. `briefs/p7desc-d1b-tuf.md` and `briefs/p7desc-d1b-r1-tuf.md` stay in force except where this file differs.

## Decision

Two edits, both in `carry-over/p7desc-d1b-local/release-2/cloud-fix-2.patch`. No product file changes.

1. `packages/simulation/src/__tests__/fixtures/p7desc-d1-path-diff.ts:16`: your proposed `maxBuffer: 5_000_000`. I ran the fixed `--verify` in the cloud on your tree: exit 0, all eleven hashes match, all protected files unchanged.
2. `tests/e2e/mansion-rooms.spec.ts` (allowlisted), the v14 IndexedDB test: `expect(loaded.npcs).toEqual(state.npcs)` fails, because the source NPCs were just generated and carry wear from their past, while an upgraded owned NPC gets a fresh condition (approved Decision, spec §5). The new expectation keeps every other field exact, writes the fresh condition as a literal, and first asserts that at least one source NPC has wear above 0, so it proves the rule. You would have met this one in the full smoke.

Cloud result with your release-1 tree plus these edits: `typecheck` and `lint` exit 0; unit 4,986 / 4,986 (before edit 2, which touches no unit test); full smoke 605 of 610. The other 4 failures came from my own run, which skipped `build:regression`; after the rebuild, `error-log`, `smoke` and `mansion-rooms` pass 29 / 29. `npm run test:smoke` builds it for you.

## Steps

1. Same worktree and branch, your uncommitted tree as it stands. Do not regenerate `society-v19`, the golden or the snapshot. Keep both `HOLD.txt` files. New empty runner directory `<T3>/local-drafts/p7desc-d1/delivery-d1b/release-2/runner`, new config `p7desc-d1b-r2-run.json`, same allowlist.
2. Apply the two edits; keep BOM and line endings. Run `--verify` once, so that it writes the proof and the manifest.
3. Continue from step 4 of release 1: focused run, commit(s), `d1b-gates`, `d1b-smoke`, `d1b-size`, `d1b-push`, report.
4. The release-1 rule for same-kind pins stays. New: an error in your own evidence, packaging or runner script, which changes no product file, assertion, fixture, timeout or cap, may be fixed once without a HOLD. List it in the report. A second failure of the same script is a HOLD (AGENTS §4).

Deliver to `delivery-d1b/release-2/`; T3 Claude on TUF relays it under `carry-over/p7desc-d1b-local/release-2/`, add/overwrite only, without trace.zip files. Do not repeat the files already relayed (`generator-v18.json`, `RED.patch`). Open no PR.
