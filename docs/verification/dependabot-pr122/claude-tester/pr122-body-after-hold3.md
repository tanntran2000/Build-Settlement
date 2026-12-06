# PR #122 body after the first HOLD 3 update: Haven section only

Read back from GitHub with `gh pr view 122 --json body` on 2026-12-06, after the first body update (it links evidence `3dabeb1`; the body was refreshed again afterwards to the later evidence commit). This copy keeps only the "Haven verification" section added by Claude.

The text above that section is Dependabot's PR description (update list and upstream release notes, including third-party contributor credits). It is left out under AGENTS.md §6.6 (HOLD 4, owner: "Duyệt sửa bản sao"). Omitted bytes, exactly as returned by GitHub: 51,731 bytes, SHA-256 `c548428430df8005b4e3a2461128d85b58ea402ac127ce1632a800ea63f4ad6d`. The full read-back copy committed earlier in `deaad8b` had SHA-256 `4c711c1e0db323acdb6230dd1d0db0c1726eb6cb582677f8cccfb7983f62bf47`.

---

## Haven verification (DEPS-03 D5), added by Claude (Orchestrator/Tester)

- **Owner (Tân), verbatim, in order:** "Dependabot trước rồi tới R-032"; "b đi"; "Duyệt G1" (DEPS-03 WP with D5); "Duyệt #122"; HOLD 1 release: "Ghi nhận, đi tiếp"; HOLD 2 release: "A: test lại có giờ".
- **Evidence (AGENTS.md §6):** [`docs/verification/dependabot-pr122/`](https://github.com/tanntran2000/Build-Settlement/tree/3dabeb13c2335af6001c8481d7de69764ca3a94b/docs/verification/dependabot-pr122) at `3dabeb1` on `docs/dependabot-pr122` (SHA256SUMS 31/31 OK from `git archive`). Its parent `494e1df` is an empty commit (path error in Claude's commit script); `3dabeb1` adds the files.
- **At head `3ea7050` (tree `9a08fac`), Claude Tester re-run 2 (2026-12-06, per-command UTC times):** gates 1–7 exit 0 (154 architecture, 3,719 unit), full `CI=1` smoke 473/473 (40.1 min), 0 host power events. Bundle (script `compare-bundles.mjs` committed): first download 189,320 → 193,638 B gzip (+4,318, budget < 200,000). Run 1 (2026-12-05) gave the same results; its logs are kept. Scope: 3 package files, 6 direct minor/patch updates; lockfile side effects checked (vitest now uses the root vite 6.4.6; devalue 5 → 6 via svelte).
- **Required CI:** quality-gate success (run 47545018362). **claude-review** (not required) fails: the action rejects the Dependabot bot actor before using its secret; recorded as HOLD 1 and released by the owner; a fix is a separate owner decision.
- **Astra 6.2 high:** round 1 FAIL on the `claude-review` cause (HOLD 1, released); round 2 FAIL on two evidence gaps, bundle script not committed and no per-command UTC time (HOLD 2, released, fixed in `3dabeb1`); round 3 confirmed both gaps closed, one P1 left: this PR body still pointed to `187b8f7` and lacked the HOLD 2 quote (fixed by this update).

Claude does not merge; merge is by dot or Tân (G5).

🤖 Generated with [Claude Code](https://claude.com/claude-code)
