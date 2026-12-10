# P7-C C2 RED dry-run (Claude, Tester) — 2026-12-09

Base 95b4a544a229e2608cf0c3ddf414f57d860bd068 with only the Builder's RED files in place (2 new, 3 edited test files; no product file changed). Plan Correction 5 item 7.

| Check | Result |
|---|---|
| 5 RED files, own vitest run (`red-base.json`) | 106 passed, 67 failed; all 67 first failures are `AssertionError` (no import, compile or TypeError) |
| 76 new blocks vs RED-REPORT.md | 64 fail with the same first failure line as the report, 12 controls pass; 0 mismatches |
| E1–E4 | E1+E2 file SHA-256 465f9233… = Step 0 proposed after-hash; E2 1 fail, E3 2 fails, E4 file passes 43/43 |
| `npm run typecheck` with RED files (`typecheck.txt`) | exit 0; Svelte 0 errors 0 warnings |
| Fixture states (`fixture-check.setup.ts`, `fixture-check.ndjson`) | 151 states handed directly to product code by 66 of 76 blocks (nested End Week calls skipped): 132 pass `isCharacterLifeSessionState` and the real codec round trip; 19 are `report`-phase live states passed to `runInteractionWeek` or `NEXT_WEEK`, rejected by the Planning-only checkpoint validator as expected and all accepted by `isLiveCharacterLifeSessionState` (`probe.test.ts`, `probe-out.txt`) |

Verdict: RED accepted. Hooks and probes ran from this folder through `--config`; the worktree was not changed.
