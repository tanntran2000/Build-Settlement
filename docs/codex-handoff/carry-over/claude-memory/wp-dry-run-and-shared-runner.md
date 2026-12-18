---
name: wp-dry-run-and-shared-runner
description: "Tân 2026-12-03 \"Duyệt A + B\" — Claude dry-runs WP test specs before handoff; Builder uses one tested shared runner, no ad-hoc wrappers"
metadata:
  node_type: memory
  type: feedback
  originSessionId: e7d04773-dfa7-4a71-9bc5-09bb6a13d94b
  modified: 2026-12-03T02:36:19.271Z
---

Owner Tân, 2026-12-03, verbatim: "Duyệt A + B" (after asking why R-026 kept looping fix → check: 5 HOLDs, 3 from Builder throwaway scripts, 2 from Claude WP errors, 0 from game code).

- **A — Claude dry-runs every WP before sending it to the Builder:** run each specified RED test against `main` (via a scratch file or Claude's git-sourced loader) and confirm the expected pass/fail split; grep existing tests that spy on, mock or import any function whose call route the WP changes, and put those files in the allowlist up front; every GREEN step in a WP runs `npm run typecheck` as well as the tests (R-026 HOLD 7).
- **B — one shared, self-tested runner** at `C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs` (config JSON per WP: worktree, delivery, base, branch, allowlist). Builder briefs say: use it for commit / quiet / gates / smoke / push; do not write new wrapper scripts. Any runner change is Claude's, with its self-test re-run.
- **C rejected (not approved):** Builder may NOT self-fix tooling HOLDs; every HOLD still goes to Tân.

**Why:** R-026 HOLD 1, 2, 5 came from new Builder wrappers each release; HOLD 3, 4 from Claude writing test specs and an allowlist without running/grepping. Earlier WPs showed the same (4 of 6 HOLDs from wrappers).
**How to apply:** every new WP from R-026's successor on; add a "Step 0 dry-run by Claude" line and the runner path to each brief. Related: [[r026-perf-status]], [[plan-deviations-need-owner]], [[evidence-in-git-mandatory]].
- 2026-12-18, Tân, verbatim: "Đưa runner lên git" (so the TUF Builder can run E2a C15). Runner + E2a config now in `docs/codex-handoff/carry-over/shared-runner/` (0c56572); on another machine only `worktree` and `delivery` change in the config; a head committed elsewhere needs `tested-head.json` written by hand and checked with `git rev-parse`. TUF release brief: `carry-over/briefs/release-c15-tuf.md`.
