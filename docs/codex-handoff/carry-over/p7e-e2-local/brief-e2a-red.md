**HOLD released.** Owner (Tân), 2026-12-18, verbatim: "Duyệt cả 5 theo A (Recommended)" — your Step 0 Decisions 1–5, all option A.

**Binding:** plan with Corrections 1–11: C:/Users/Admin/.t3/local-drafts/p7e-e2/binding-plan-c11.md, SHA-256 1c3707b38916c672c32b57e7aa4cc5b98e7aca9fd5777efbf3a5028c32a97305 = docs/superpowers/plans/2026-12-17-p7e-ntr-route.md at 08dce55 on docs/p7-npc-design. Read Correction 11: it records your five decisions, the E2a/E2b split and the **13 E2a paths**. Spec v0.9 unchanged (binding-spec-v0.9.md). Your Step 0 DETERMINISM.md is binding for E2a.

**This PR is E2a only** (Task E2.1 + Correction 10 first + the Mansion-move prerequisite). Branch `feat/p7e-e2a-ntr-week` (not feat/p7e-e2-end-week). Update p7e-e2-run.json to that branch and the 13 E2a paths before use; E2b paths are out of scope now.

**This turn: baseline + RED only.** No product code change.
1. Fetch. Confirm origin/main is still e762c9d0 and the worktree is clean. Create the branch from it through C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs only.
2. Capture `p7e-e2-main-baseline.json` once at e762c9d0, before any product edit, as Correction 11 item 3 describes (proof of source commit and once-only write). Also measure the pinned-main End Week time for 100 NPCs (quiet, warmed: median, p95, max, cold) as item 5 requires.
3. Write the RED tests for Task E2.1, Correction 10 (line 278 only) and the Mansion move (successful move clears `planned` and `choice`; failed move changes nothing); exact assertions only. No fixture or golden regeneration.
4. Run RED through the runner (`red:` phase) at the head with no product changes. Each new case must fail at its target assertion, not in setup; the Correction 10 control and every no-route baseline comparison should pass already (say so per test). Any unexpected pass or setup failure is a HOLD. Record times.
5. Do not commit. HOLD with C:/Users/Admin/.t3/local-drafts/p7e-e2/delivery/RED-REPORT.md: each test with expected vs actual and the failing assertion line, the baseline proof, the main timing, `git status` and `git diff --stat`. Update README.md and SHA256SUMS.txt.

Unchanged rules: no git stash/reset/clean, no sed or native text pipes, no new per-test timeout, keep BOM and line endings, no blank EOF line, every NPC record gets its own copy before any write. Anti-loop: two attempts at most; a queued message never overrides a HOLD.
