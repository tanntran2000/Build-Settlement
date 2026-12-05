VERDICT: PASS

# R-033 P3 independent review, round 1

Astra reviewed `test/r033-p3-precision` at `edb9af6a19a9d19f699362f6964be3a6b6d8f7a7`, tree `0badc84fc430d7e42a464786d0675fe454a572db`. Its sole parent is the approved base `c3c8b1c3f2ef0e31e8bb09de2076f154cc4067a2`. The binding WP and Claude's dry-run are at `9c1f1a7b9927ede64ec5045ce6c101e72b602b50`. Owner decisions, in order, were “Sửa P3 ngay” and “Duyệt G1”.

## Findings by severity

**P1 (blocks merge)** — None.  
**P2 (should fix)** — None.  
**P3 (note)** — Both R-033 round 2 notes are closed. No new findings.

1. **Chunk filename.** At `tests/e2e/first-download.spec.ts:13`, the anchored pattern requires a literal dot immediately before the terminal `js`. The committed probe shows `assets/RolePicker-abcXjs` changing from true to false and the genuine JS path still matching (`docs/verification/r033-p3-dryrun/regex-check.txt:1–5`). The real build lists RolePicker-D50TM6yw.js, MarketPanel-DU7zy5cm.js, WorkshopPanel-BOMm0Ij6.js, NpcSheet-Bz49lw29.js, EquipmentView-ZcRFSzzy.js and MansionPanel-DN5_bsXK.js (`dryrun.txt:105–111` in that folder). All six satisfy the pattern after the spec constructs their `assets/` paths. The six names come from spec line 10, and lines 53–56 require an emitted match for each.
2. **One occurrence on the correct entry.** The spec aborts the Mansion JS request and observes the failed panel at `tests/e2e/first-download.spec.ts:81–85`. Lines 87–91 open Options, select the exactly named Error log region, filter its list items by `PANEL_LOAD_FAILED`, require exactly one match and assert the bounded count on that same item. The region is the named section at `packages/ui/src/ErrorLog.svelte:5`. Lines 24–32 render one sibling `<li>` per entry, with its code at line 27 and its occurrence count followed by a space and middle dot at line 31. The error messages come from the fixed catalog at `packages/ui/src/error-log.ts:6–22,133`. A missing or duplicated matching item fails line 90. With one matching item showing 10 and a sibling showing 1, line 91 reads only the former. The zero in 10 occupies the position where the pattern requires a space. The sibling case follows from the locator and markup. Claude's mutant directly exercises the count-of-ten case.
3. **Mutation evidence.** In `docs/verification/r033-p3-dryrun/dryrun.sh:11–19`, Claude changes the single record call to ten synchronous calls, runs the v4 case, copies v5 over the spec, runs the same case, then restores the handler. The production call is at `packages/ui/src/lazy-panel.ts:24`. Consecutive identical calls increment the same group's counter at `packages/ui/src/error-log.ts:140–142`. The recorded mutant build exits 0. V4 reports one pass and exit 0 (`dryrun.txt:41–46`). V5 resolves the real list item, reaches spec line 91 and receives `Occurrences: 10 · App version` on the panel-failure entry, then reports one failure and exit 1 (`dryrun.txt:47–64,75–77`). With the handler restored, all four v5 cases pass, exit 0 (`dryrun.txt:141–148`). Git blob comparisons identify the archived v4 and v5 as byte-identical to the base and reviewed head, respectively.
4. **LAW-01 and LAW-08.** The full base-to-head diff changes only `tests/e2e/first-download.spec.ts`, with four insertions and three deletions. The two hunks correct the filename predicate at line 13 and strengthen both previous log checks at lines 88–91. All prior assertion obligations are preserved, with no skip or timeout change. The 200,000 B limit (line 7), D1 file selection and per-file gzip sum (lines 15–26), nonempty check and strict budget comparison (lines 51–52) are byte-identical to base. SHA-256 of the raw head spec blob is `f63e8d679a40cc2ca6980d1d06d58c056b18c09c37d0202c4837d8bc8523d87c`, exactly as required.

## Evidence and commands

The review used committed Git objects. Execution results above are from Claude's archived dry-run. The separate Tester's gate and smoke run is outside this verdict. All Git commands below exited 0. The two blob diffs produced empty output. The spec digest was computed from the raw standard-output byte stream of the listed head-blob `git show` command.

```powershell
git show 9c1f1a7b9927ede64ec5045ce6c101e72b602b50:docs/superpowers/plans/2026-12-05-r033-p3-test-precision.md
git show 9c1f1a7b9927ede64ec5045ce6c101e72b602b50:docs/verification/r033-p3-dryrun/
git show 9c1f1a7b9927ede64ec5045ce6c101e72b602b50:docs/verification/r033-p3-dryrun/dryrun.sh
git show 9c1f1a7b9927ede64ec5045ce6c101e72b602b50:docs/verification/r033-p3-dryrun/dryrun.txt
git show 9c1f1a7b9927ede64ec5045ce6c101e72b602b50:docs/verification/r033-p3-dryrun/make-v5.cjs
git show 9c1f1a7b9927ede64ec5045ce6c101e72b602b50:docs/verification/r033-p3-dryrun/regex-check.cjs
git show 9c1f1a7b9927ede64ec5045ce6c101e72b602b50:docs/verification/r033-p3-dryrun/regex-check.txt
git show 9c1f1a7b9927ede64ec5045ce6c101e72b602b50:docs/verification/r033-p3-dryrun/v5.diff
git show 61bf996f90171a8b5b80489e542741daa9e09466:docs/verification/r033-pr117/review/astra-round2.md
git show -s --format="%H %T %P" edb9af6a19a9d19f699362f6964be3a6b6d8f7a7
git diff --stat c3c8b1c edb9af6
git diff c3c8b1c3f2ef0e31e8bb09de2076f154cc4067a2 edb9af6a19a9d19f699362f6964be3a6b6d8f7a7
git grep -n "^" edb9af6a19a9d19f699362f6964be3a6b6d8f7a7 -- tests/e2e/first-download.spec.ts packages/ui/src/ErrorLog.svelte
git grep -n "PANEL_LOAD_FAILED" edb9af6a19a9d19f699362f6964be3a6b6d8f7a7 -- packages/ui/src
git grep -n -E 'mutant|Occurrences: 10|Occurrences: 1 ·|1 passed|1 failed|4 passed|exit [01]|dist/assets/.*[.]js ' 9c1f1a7b9927ede64ec5045ce6c101e72b602b50 -- docs/verification/r033-p3-dryrun/dryrun.txt
git diff --exit-code 9c1f1a7b9927ede64ec5045ce6c101e72b602b50:docs/verification/r033-p3-dryrun/first-download.v4.spec.ts c3c8b1c3f2ef0e31e8bb09de2076f154cc4067a2:tests/e2e/first-download.spec.ts
git diff --exit-code 9c1f1a7b9927ede64ec5045ce6c101e72b602b50:docs/verification/r033-p3-dryrun/first-download.v5.spec.ts edb9af6a19a9d19f699362f6964be3a6b6d8f7a7:tests/e2e/first-download.spec.ts
git show edb9af6a19a9d19f699362f6964be3a6b6d8f7a7:tests/e2e/first-download.spec.ts
git show edb9af6a19a9d19f699362f6964be3a6b6d8f7a7:packages/ui/src/error-log.ts
git grep -n -A5 "entry.message" edb9af6a19a9d19f699362f6964be3a6b6d8f7a7 -- packages/ui/src/ErrorLog.svelte
git grep -n -E 'const same =|last[.]occurrences|const \[kind, message\]' edb9af6a19a9d19f699362f6964be3a6b6d8f7a7 -- packages/ui/src/error-log.ts
```
