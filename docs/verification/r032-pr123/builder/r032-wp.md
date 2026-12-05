# R-032: report-phase Order forecast ignores laws

**Status:** approved by the owner (G1), 2026-12-06 ("Duyệt G1"). Owner (Tân), verbatim, 2026-12-05/06: "Dependabot trước rồi tới R-032"; approach: "b đi", then after the dry run corrected the cause: "B" (answer to "B', A' hay C").

**Why:** `docs/verification/PLAYTEST-RISK-REGISTER.md` R-032: with Curfew enacted, one Order forecast shows Security target 10 while End Week uses 20, so the player sees a worse Order target than they will get.

**What the dry run found (corrects the first reading):** every Character Life save has a level-1 Mansion on `estate-1`, so in Planning `planningOrderCity` always dry-runs End Week and is already right (Security → 20). The wrong value appears in the **report phase** (after End Week, before "Plan next week"): `planningOrderCity` returns the city unchanged, and `orderRows` falls back to `orderFacts(...)` with no law terms, so the Information window shows `Security 30 → 10`. The next Planning and End Week use 20.

**Base:** `main` `73694fdae8c08db7e19f4148131d658c7b248ebb` (tree `c21a22858274a0c57945e209d23f0ff1652fa6e0`). **Branch:** `fix/r032-report-order-forecast`.
**Roles:** Builder Codex Sol 6.1 xhigh (new T3 thread, shared runner `_shared/haven-run.cjs` only); Reviewer Astra 6.2 high; Claude Tester; only dot or Tân merges.

## Approaches (owner chose B')

- **B' (this WP):** in the report phase, forecast on a copy as if "Plan next week" was chosen (`NEXT_WEEK`), then reuse the Planning forecast. The shown targets equal next week's Planning forecast and End Week by construction (laws, unfunded laws, item and skill effects, Mansion terms). The report keeps its own Order values.
- A': pass the active law terms into the fallback. Smaller, but still differs for unfunded laws and item effects.
- C: hide the target in the report phase.

## Decisions

- **D1:** `planningOrderCity` (in `packages/ui/src/society-view.ts`): when `city.phase === 'report'`, run `executeCharacterLifeCommand(structuredClone(session), { type: 'NEXT_WEEK', expectedRevision })`; if it succeeds, take `planningOrderCity(next)`'s projected targets and return `{ ...city, [planningOrderTargets]: targets }`; otherwise return `city` (today's behaviour). The session is never mutated.
- **D2:** a pending crisis card is not answered in the projection; if the player's card choice changes Order, the next Planning view shows the new value. No other phase changes.
- **D3:** UI-only change; no core, simulation, save format, ruleset or copy change. Cost: one `structuredClone` plus the same End Week dry run Planning already does, only while the Information window is open in the report phase.

## Scope

- Allowed, exactly the dry-run patch `delivery/red/r032.patch` (SHA-256 `b72ba11051d98cbcf99b0392eabc2a8ee2d525a45ee1e1345095c0d9bce7053c`, 2 files, +42/−1):
  - `packages/ui/src/society-view.ts` (+7/−1): import `executeCharacterLifeCommand` from `@haven/simulation`; the D1 branch. Result blob `cf12e1bcbede1ec74add343728cfedcf1668cab6`, LF SHA-256 `444ae34c571230f890bc57b569aeb65267e07d2895cccf9d68cd8614f5b76727`.
  - new `packages/ui/src/__tests__/r032-report-order-forecast.test.ts` (+35). Blob `668ab5854861a7e4f3003018e354e578570707ed`, LF SHA-256 `dcacb15032a9cdac22581f12b8aacefaea1c450255820fd8c470340d138a8f63`.
  - Result tree `67c76db693e6c0c85d411f626c73d09f6edbc08f`. Committed blobs have 0 CR bytes; the working copy on this machine may be CRLF (`core.autocrlf=true`), so check `git hash-object`, not raw bytes.
- Not allowed: any other file, `orderRows`/`orderFacts`, core or simulation code, existing tests, e2e specs, `.github/`, package files, thresholds, skips.

## RED test (rule A, run by Claude on `73694fd`)

`R-032 report-phase Order targets equal the next Planning forecast and End Week with Curfew`: fresh Character Life session (seed 42), Town Hall built and staffed, Curfew enacted, grace ends W1, End Week → report phase. Asserts: `orderRows(planningOrderCity(reported))` targets equal week 2 End Week targets, equal the week 2 Planning rows, Security target is 20, the rows keep the report's Order values, and the session is unchanged (JSON before/after).

| Step | Result at `73694fd` |
|---|---|
| RED, before the fix | 1 failed: Security target `10`, expected `20` |
| GREEN, after the fix | R-032 test + `mansion-order-forecast.test.ts`: 8 passed |
| lint, typecheck, check:architecture, test:architecture (154), unit | exit 0 each; unit 3,720 / 3,720 (+1) |
| e2e specs that read `trial-order-*` | all in the Planning phase (`order.spec.ts`, `mansion-needs.spec.ts`, `character-life-navigation.spec.ts`); not affected |

Logs in `docs/verification/r032-dryrun/`.

## Review Focus

- The projection must not mutate the session or the report (the test checks JSON before/after).
- A failed `NEXT_WEEK` (any reason) must fall back to today's rows, never throw.
- The report-phase Order *values* (left side) stay the report's values.
- Planning-phase behaviour is unchanged (R3 tests stay green).

## Steps

0. Preflight HOLD: base `73694fd`, clean tree.
1. RED first: apply only the test file from the patch (`git apply --include='packages/ui/src/__tests__/r032-report-order-forecast.test.ts'`), run it, it must fail with Security `10` vs `20` (runner `red:` kind).
2. Apply the rest (`git apply --include='packages/ui/src/society-view.ts'`); `git hash-object` of both files equals the blob ids; `git diff --stat` 2 files, +42/−1; the test passes.
3. Commit from a message file with exactly `fix(ui): forecast report-phase Order targets from next week's planning (R-032)`. Do not change `core.autocrlf` or any line-ending setting. Committed tree `67c76db693e6c0c85d411f626c73d09f6edbc08f`.
4. Quiet-machine record, gates 1–7 in order at the exact head (AGENTS.md §6), full `CI=1 npm run test:smoke` (expected 473).
5. Regular push of the new branch. The orchestrator opens the PR.
6. Claude Tester at the exact head: gates, smoke, laptop sleep check. Astra review limited to this diff. Evidence in `docs/verification/r032-pr<N>/`. G5 to dot once required CI is green; G6 after the merge, including the risk register row R-032 → closed.

Any setup, RED, gate, smoke, CI or review failure, or a tool error, is a HOLD for the owner; no further attempt.

## Lessons applied

- Result checks on blob and tree ids (DEPS-02B HOLD 1); Builder uses plain reads and the runner only (DEPS-02B HOLDs 2–3).
- Claude dry-runs the RED test before G1 (rule A); the dry run here changed the diagnosis, and the owner chose again on the corrected facts.
