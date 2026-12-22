# P7-DESC D2b — HOLD at RED audit

Head: 3e628b3e88464cf55ec9478abfb1e091379ca79b
Tree: e5a63e957b246ab799d275efb9ba880e2c94ac76
Base: 3e628b3e88464cf55ec9478abfb1e091379ca79b (origin/main; unchanged from the brief)
Branch: feat/p7desc-d2b-horny-rule
Remote ref: refs/heads/feat/p7desc-d2b-horny-rule — absent, not pushed (verified with git ls-remote).
Delivery: C:/Users/ADMIN/.t3/local-drafts/p7desc-d2b/delivery
Model: gpt-6.1-sol; effort: xhigh; runtime: T3 Code / Codex harness.

## Status

Step1 of5 complete; step2 halted. No product edit, commit, build, GREEN, gates, smoke, first-download measurement, guard campaign or timing run. No PR opened. The clean D2a worktree was reused; all old branches are retained. Nine changed paths are within the17-path allowlist. No environments were created or removed; storage reclaimed:0B. The main checkout and pre-existing auxiliary environments are retained, including p7e-e4b with the uncommitted RED tests.

## Observed RED

Shared runner red:d2b-red: child exit1; runner exit0 because RED expects failure. Vitest:209 tests,182 passed,27 failed. The RED is not accepted because two new tests fail for fixture errors rather than missing D2b behavior. Full messages and stack locations are in RED-results.json, RED-AUDIT.json and d2b-red-audit.txt.

1. packages/simulation/src/__tests__/npc-bonds-week.test.ts:323 — D2_Y10 Light parity keeping neglect0. Actual neglect1, expected0. Cause: the new fixture uses Light tier2, while npc-bonds.json#lordTraits.light.slowNeglectAtTier is3. The fixture assumption is wrong. A resumed fix would use the established tier3 parity condition, preserving the rule and assertion.
2. packages/simulation/src/__tests__/npc-horny-week.test.ts:245 — D2_Y13 move back to Hall. MOVE_NPC_HOME returns INVALID_COMMAND because the new command fixture passes roomId:null. The existing Hall move uses only npcId and homeTileId (mansion-command.test.ts:83). A resumed fix would omit roomId for a Hall destination, preserving command validation and the assertion.

These fixes were not applied. The release only exempts expected missing-feature RED failures and permits one correction to an evidence/packaging/runner script without HOLD; it excludes fixture corrections. The doubtful assumptions are stated above. Resume requires an Orchestrator/owner release covering those two fixture corrections. HOLD.txt remains in the shared-runner delivery directory.

The remaining25 failures are expected missing D2b behavior: hornyBand/runStray are absent; non-seek requests and priority are absent; no stray draws/outcomes/history; the low-bond route and clearing rule are absent; and affection81 planning is unprotected. The only failing old tests are the released N005 and N019. No unrelated existing test failed in this focused run. No timeout occurred.

## New tests already passing on D2a

- D2_B01/B02: the real harassment/wear path already shipped in D2a; these are regression balance coverage, not missing D2b features.
- D2_Y04 exclusions: old notice/lock/let-go gates, ordinary drifts candidate and Mansion behavior already satisfy these controls.
- D2_Y05 neglect5 and D2_Y06 exclusion controls: D2a opens no stray stream at all, so negative controls pass.
- D2_Y10 no affection raise: D2a skips tier behavior for the low-bond NPC because the strayed route has not opened yet; the positive route test is RED.
- D2_Y12: an earlier planned Encounter resolving at81 is existing behavior that must survive the refactor.
- D2_Y09 replay seeds0,1,42,2026: source ownership, ordering and codecs already remain deterministic when D2a performs no stray. Positive stray outcome tests are RED.

## Draft comparison and unexecuted work

Only the draft's released guard-bot oracle change was applied: strayed gate plus isNpcCondition, retaining the independent oracle. None of the eight product files has changed; the rest of the draft is unapplied. Tests were authored from the approved test plan. The UI case and fixed fixture are authored but unexecuted. Balance gates,500-seed guard campaign and100-NPC timing evidence remain unexecuted; no pass or speed claim is made.

RED.patch and FINAL.patch are identical at HOLD and include new files. Commit message is prepared as UTF-8 LF without BOM but has not been used. No assertion, fixture, timeout or cap was changed after RED. No fix attempt was made.

Next action: relay this REPORT.md and the two fixture failures to the Orchestrator for a release.
