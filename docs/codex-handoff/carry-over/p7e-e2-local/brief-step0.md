P7-E Builder: PR E2 (End Week) Step 0 preflight only. Do not edit product or test files, commit, push, open a PR or merge in this turn.

**Context.**
- E1 is merged: PR #141 → main e762c9d0ca3025347f17b38caba02ae9addec0d8 (merge tree 3a986f02 = your tested head 0b47ce4 tree). Thank you for E1.
- Roles unchanged: you are the Builder; Claude is Orchestrator and Tester; Astra reviews; only dot or the owner merges.
- All NPCs are female adults (18+). Adult content is mechanics only; every text is short and non-graphic. Public text never names other games.

**Owner (Tân), verbatim, 2026-12-17:** "Duyệt plan, giao E1 (Recommended)" (plan G1, all four PRs); "Sửa ở đầu E2, E1 gửi merge (Recommended)" (Correction 10).

**Binding documents (read fully):**
- Plan with Corrections 1–10: C:/Users/Admin/.t3/local-drafts/p7e-e2/binding-plan-c10.md (SHA-256 525883f7f92824874d227bf97f9045d569699333664aad45ce17ad6c8a606757) = docs/superpowers/plans/2026-12-17-p7e-ntr-route.md at 2ce76a9 on docs/p7-npc-design. Your scope is "PR E2 — End Week" (Tasks E2.0–E2.3), Decision 11 (split), Review Focus, Global Constraints, and Correction 10 (first step of E2).
- Spec v0.9: C:/Users/Admin/.t3/local-drafts/p7e-e2/binding-spec-v0.9.md (SHA-256 41587bdb4fe722339035f7acf488858dcb3b150f46aac957d2d133b96b98cd27) = spec at d4be643. E2 implements the End Week parts; the Relationship tab (v0.9) is E4 only.
- AGENTS.md Hard Laws, §4 anti-loop, §6 evidence.

**Worktree:** C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01, clean, on feat/p7e-e1-ntr-state at 0b47ce4 (merged).
- Step 0 is read only. Do not switch or create branches. Do not install, build, run tests or start servers. `git fetch origin` is fine. Read main with `git show origin/main:<file>` and `git grep ... origin/main`.
- Write Step 0 output only to C:/Users/Admin/.t3/local-drafts/p7e-e2/.

**Step 0 (Task E2.0). For each item give file:line and the current text, pinned with `git show origin/main:<file> | sed -n`, and before → after.**
1. Every existing test, fixture, golden, pin and literal E2 changes: END_WEEK step order tests, clone-count pins (`end-week-checks.test.ts` 18 copies), interaction report shape tests, post bonus and workshop tests, the tick budget test, guard-bot invariant list and per-seed counts, golden End Week scenarios and their path diffs.
2. **The E1 lesson:** E1 missed two value pins (first-download budget, building-id list) and found them only at gate 6. Search the whole repo (all packages and tests/e2e) for every assertion whose value changes when an NTR step runs inside End Week, including exact report objects, exact `toEqual` NPC records, counts of report lines, and End Week outputs in saved fixtures. A save with nobody on the route must give main's End Week result byte for byte: show how you will prove it.
3. Correction 10: `packages/persistence/src/__tests__/upgrade-v17.test.ts:278` before → after (positive control with `letGo = false` for both cases).
4. Decision 11: estimate changed lines for E2.1 + E2.2 (product + tests + fixtures, separately). If above about 1,500, propose the E2a/E2b split exactly as Decision 11 lists it. This is an owner decision: put it in the top section with your recommendation.
5. Performance: today's End Week time for 100 NPCs (from the A1 guard bot / R-026 measurements in the repo), and your estimate with the NTR step for 100 NPCs × 60 weeks against the tick budget. Any test whose timeout could be reached. No new per-test timeout without an owner decision.
6. Determinism: the exact seed streams the NTR step draws from, and proof that existing draws for an NPC not on the route do not move.
7. Allowlist: the exact file list E2 will touch; flag anything outside the plan's E2 allowlist.
8. Runner: write C:/Users/Admin/.t3/local-drafts/p7e-e2/p7e-e2-run.json for C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs, modelled on p7e-e1-run.json: branch feat/p7e-e2-end-week from the latest origin/main, the same worktree, delivery folder C:/Users/Admin/.t3/local-drafts/p7e-e2/delivery/runner, plus the allowlist. Do not run it.

**Lessons (unchanged from E1):** exact assertions only; keep BOM and line endings; no blank EOF line; hash committed blobs; later runs only through haven-run.cjs; never edit while the smoke runs; no sed or native text pipes; no git stash/reset/clean; every NPC record gets its own copy before any write (R-038); copy test-results/ before a Playwright rerun.

**Then HOLD once** with C:/Users/Admin/.t3/local-drafts/p7e-e2/STEP0-HOLD.md (UTF-8). Add README.md and SHA256SUMS.txt (LF; every file except itself). Owner decisions go in one numbered section at the top with options and your recommendation. Reply with model and effort, a short summary and the path. Anti-loop: 2 failed attempts on the same issue is a HOLD.
