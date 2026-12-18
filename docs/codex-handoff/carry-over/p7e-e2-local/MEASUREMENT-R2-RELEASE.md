# Measurement harness retry release

Orchestrator release, 2026-12-18: option A of the prior RED-REPORT.md, exactly. Repair is limited to fixtures/p7e-e2-path-diff.ts and the measurement branch of npc-interaction-simple.test.ts inside the approved 13 E2a paths. One timing retry only, after a new quiet check. A repeated timing failure for any reason or warmed median >=50 ms is a HOLD with no second repair. The once-only oracle stays byte-identical. Product code, timeouts, thresholds and allowlist stay fixed.

The prior report/status/manifest/audit are archived in pre-measurement-r2/. The original runner HOLD is preserved as runner/HOLD-e2a-main-timing-released.txt. Its archive follows this explicit release; no inferred release is used.

Repair before the retry: resolve pending crisis, robbery and refusal prompts through their actual commands before each Planning checkpoint, including after the S12 advance chain; verify valid Planning state, no blockers, live city, 100 NPCs and 100 route-eligible residents. A failed dispatch now persists its full result, error code, raw command, checkpoint, phase/index, elapsed time and exact input artifact. Partial completed rows and current raw sample arrays are retained in the measurement JSON on any error. Each completed checkpoint is written before proceeding. All diagnostic work stays outside the timed executeCharacterLifeCommand call.

Evidence for the runnable-checkpoint fix: tile-trial-apply.ts:17 refuses End Week with a pending crisis. character-life-command.ts:77–78 refuses a pending robbery. home-robbery.test.ts:175–185 demonstrates NEXT_WEEK carrying these blockers and the required crisis-then-robbery command order. The failed first run did not retain its error, so this identifies a harness precondition defect without attributing that run to an unrecorded error code.

Labels: quiet:e2a-main-quiet-r2; run:e2a-main-timing-r2; only on successful in-budget timing, red:e2a-contracts-r1. The shared runner and its configuration remain unchanged.
