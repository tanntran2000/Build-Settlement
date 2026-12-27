# P7-H H1 · Step 0 r2

**Local disposable trial complete; full unit suite intentionally RED for six owner-confirmation expectations.** No commit, feature branch, push or PR. The previous step-0 packet is untouched.

Base: `b8a2b5a38ed1a0c9625798bfe205a02992ff04a3`. Trial tree: `5281a6d1c5d6c0bea6f09f1c161178b4e0e63e19`. Plan/clarifications: `67b3edf6ff474d51193755a9f3bce950c784efa5`. Owner approval of this trial's clarifications, files and expectations remains pending.

| Check | Measured result | Evidence |
|---|---|---|
| Full unit | 6254/6260 pass; 6 existing red, 0 skipped; exit 1. All 52 new tests across 9 files pass. | acceptance-unit-bounded.txt; unit-summary-final.json; new-tests-summary.json |
| Typecheck / lint | Both exit 0; Svelte 0 errors / 0 warnings. | acceptance-typecheck-final.txt; acceptance-lint-final.txt |
| Architecture | No violations/cycles/errors, exit 0; 154/154 architecture tests, exit 0. | acceptance-architecture-final.txt; acceptance-architecture-tests.txt |
| Guard | 40 games, target 104 weeks each; 3628 weeks completed, 10 terminal falls, 0 property violations; exit 0. Prepared start accepts all five new commands. | acceptance-guard.txt; guard.json; prepared-coverage.json |
| No outing / markets | Funded three-NPC starts: 40 seeds × 30 complete weeks = 1200; all result digests equal main after removing wander and mapping the version tag. 600 offers + 100 lots byte-identical over 50 seeds; exit 0. | acceptance-digest.txt; digest.json; acceptance-market.txt; market.json |
| End Week · TUF | 100 NPCs + 3 known women in trial; 32 warmups each, 200 alternating AB/BA pairs, timed alone. Main median 24.882 ms / p95 28.059; trial 24.768 / p95 29.098. Trial median < 50 ms. Save 393579 / 1,048,576 B. | end-week.txt; timing.json; measurements.cjs |
| First download | Fresh regression builds: main 240,114 B, trial 248,352 B gzip; trial margin 1,648 B below 250,000. Eager JS/CSS only. | main-build.txt; trial-download-build.txt; download-main.json; download-trial.json |
| Text / restore | All 24 original + 18 supplemental lines exact, none missing. Worktree clean and detached at base; 78 tracked files restored, 29 new trial files removed by name. | text-audit.json; restoration.json |

The frozen product/guard source used by the long checks matches the final tree exactly. The only subsequent change was four roster test cases; the final full suite, typecheck, lint and architecture check ran at the final tree. See patch-verification.json.

**Exact existing changes:** 47 test/support/golden files in [existing-changes.md](existing-changes.md), with added/removed counts and kind. Only ruleset/current-format pins, empty synthetic wander and catalog hashes change expectations. The two guard helper files add the required H1.5 behavior. catalog-golden.json changes only version tags and empty wander. Ten new society-v22 fixtures are listed with hashes in new-fixtures.json; historical inputs have no diff. All new tests and fixtures occur in trial.patch only.

**Outside the clarified product allowlist:** only `packages/simulation/src/index.ts` (+1), to export the new commands/availability APIs through the existing public entry point. Main already exports careAvailability/giftAvailability this way: [scope-proof.md](scope-proof.md). Observation remains unchanged. [reader-audit.md](reader-audit.md) covers all direct household.source readers.

| File-budget slice | Added + removed, excluding all JSON and fixtures |
|---|---:|
| H1.1 | 737 |
| H1.2 | 347 |
| H1.3 | 103 |
| H1.4 | 134 |
| H1.5 | 92 |
| H1.2–H1.5 combined / total | 676 / 1413 |

Shared files are charged once by primary task; size.json includes every file and allocation. **No 2,400-line or approved-rule/number stop.**

**Still red:** four exact Player-key lists need wander appended; two bot command lists need 62 → 67. Their expectations were left unchanged. [red-tests.md](red-tests.md) gives the six exact names, one failure each, reason and recommendation. The final full run has no other failures. Earlier unrestricted-load failures remain in diagnostic logs and were resolved by scheduling, with no assertion/timeout changes.

**Owner bundle:** [choices.md](choices.md), the six red expectations, exact existing-file inventory and one extra product file. Ask through the Orchestrator in one question. The 500-seed, pace and full smoke runs remain for the real PR. [REPRODUCE.md](REPRODUCE.md) describes replay; patch-verification.json proves the binary patch reproduces the tree from base. SHA256SUMS.txt covers shipped files.
