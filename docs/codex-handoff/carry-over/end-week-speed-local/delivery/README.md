# End Week speed — Builder delivery

Verdict: **BUILDER_LOCAL_PASS**. Independent Tester and Cloud review remain pending.

Branch: `feat/end-week-speed`

Base: `49a294090c3bef92bfc2778b3f812ea4ab4c9601`

Base tree: `1d913236875ef593be7821d8c810b280a533e94a`

Pushed head: `9bdf30d2d7facc684d7d331793ac87e53e635bd9`

Head tree: `a02bd4b8c48edbc163d4d28e0dd2c0f358639885`

Approved plan: `47946f8edb51cc29dba0f7caaefae5e60c0323a5:docs/superpowers/plans/2026-12-25-end-week-speed.md`

Owner authority, verbatim: “Duyệt tăng tốc End Week” (variant A, 2026-12-25).

## Commits and behavior

1. `d6413e50dacad2979102b841b9ccbf90ff12ddab` — test: one read of the keys and a plain copy. RED: 7 failed / 130 passed (137); isolated evidence exposes 2/3 key reads and 18/52 clones.
2. `9bdf30d2d7facc684d7d331793ac87e53e635bd9` — perf: read the keys once and copy game data directly. Gates tested staged Git tree `a02bd4b8c48edbc163d4d28e0dd2c0f358639885`; the product commit has that identical tree. Pushed immediately after gates, remote head verified.

Only the six authorized paths changed. Existing test edits are C3_F02, the first half of C3_F09, and End Week makes no extra copy. S_C01 uses the simulation fixture as permitted by the plan. S_K01/S_K02 retain wrong-name and sparse-key cases; S_C04 checks every returned object is detached from input.

The key check reads once and compares the captured names. copyData copies validated acyclic data, normalizes null-prototype records, retains own __proto__ as a data key, and makes frozen input writable in the copy. Command validation is complete before and after; no cache or skipped check. character-life-command.ts and tile-trial-apply.ts are unchanged and retain structuredClone. No new dependency, ruleset 20 and save format v20 unchanged.

## Verification

- Focused: 137/137, exit 0.
- Core/simulation: 4121/4121, exit 0.
- Full unit: 5743/5743, exit 0.
- Architecture: 154/154, exit 0.
- structuredClone calls: exactly 7 for both 3 and 20 NPCs (baseline 18 and 52).

| Gate | Command | Exit |
|---|---|---|
| 1 | `git diff --check origin/main...HEAD` | 0 |
| 2 | `npm run lint` | 0 |
| 3 | `npm run typecheck` | 0 |
| 4 | `npm run check:architecture` | 0 |
| 5 | `npm run test:architecture` | 0 |
| 6 | `npm test` | 0 |
| 7 | `npm run build` | 0 |

Gates ran in order before the product commit, per the release. Gate 1 also checked the staged changes and full diff from the base. Header and final tree proof are in gates-1-7.txt, gates-results.json and product-commit.json. Full smoke and browser were not run on TUF, as explicitly instructed; no PR was opened.

## TUF timing

Two serial runs per version, 100 NPCs, 32 warmups and 200 samples per case per run, using the unmodified C3 timing script. Baselines ran before any product/test edit. Head runs used the pushed commit with a clean checkout and no other detected test/build/timing workload.

| Case | Base median run 1 / 2, ms | Head median run 1 / 2, ms | Reduction of pooled 400-sample median |
|---|---|---|---|
| ordinary | 30.927 / 31.533 | 19.242 / 19.396 | 38.1% |
| all-horny-neglected | 31.626 / 32.217 | 20.104 / 19.854 | 37.7% |
| fourteen-worn-pieces | 43.825 / 43.605 | 26.538 / 26.200 | 39.6% |

Every head case is below 50 ms in each run. All three result hashes match the baseline in all four runs:

- ordinary: `e1d9a3d7da33d61b76029005fd37534e54d17f8c718809c5f7ec644f8f516ab3`
- all-horny-neglected: `c661752bdf17093d5adf4773bd36c5a90559dabba11befd1a12e8c6f33759935`
- fourteen-worn-pieces: `8f9d9668b0946df23ccb04314f40fedcafe25c1bbfc8181202e06d0d568dba66`

Raw samples, all per-run hashes, command exits and UTC times are in baseline-1/2.json/txt and head-1/2.json/txt. report.json includes the two complete baseline and head result sets and pooled medians. Result hashes are measurement outputs; repository identity and scope were decided by Git commits and trees. SHA256SUMS.txt protects delivery files only.

## Helper corrections and environment

Two distinct read-command issues were each corrected once: PowerShell split an unquoted ^{tree} argument; rg received literal wildcard path arguments on Windows. Both are recorded in progress.md; neither changed repository content or recurred. All subsequent orchestration uses spawnSync argument arrays, shell:false, and npm-cli.js through process.execPath.

Reused C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1; no worktree or clone created or deleted. The execution checkout is retained clean for Tester, and other existing tracked work was unchanged. The authorized delivery copy is untracked in the main project checkout. Storage reclaimed: 0 bytes. Local evidence is retained in C:/Users/ADMIN/.t3/local-drafts/end-week-speed/.

## Next action

Orchestrator: send the pushed head and this delivery to Tester. Cloud acceptance still requires gates 1–7, full smoke, eight alternating timing pairs (>=20% faster in each case), 400,000 random plain-value comparisons, the 500-seed guard bot in both difficulties, then the Orchestrator opens the PR after Tester passes and arranges Codex Cloud review.
