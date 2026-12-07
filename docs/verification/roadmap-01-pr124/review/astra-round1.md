VERDICT: FAIL

# ROADMAP-01 · PR #124 · independent review, round 1

Astra, 2026-12-07 UTC. Reviewed head `8e36b6dcedb519025c2816f64aed190ef1488c50`, tree `2e19dc80a8016541ee3c8fea02fef417dbb405d4`, tested base `091750849c986650548a43d12299bedd58baaae5`. Git evidence at `12dec929fd543a55f72c10e3f48f7a390aa6ccc5`. All test results below are from committed Tester logs and GitHub. This review used read-only inspection.

## Findings by severity

1. **P1 — The current roadmap would publish an obsolete maintenance status, and the branch is behind protected main.** At `docs/MASTER_ROADMAP.md` lines 26–28, #121 is still “In progress” and the maintenance row ends on December 6. This was accurate when the head and evidence were written. GitHub subsequently merged #121 into main at **2026-12-07 03:33:55 UTC**, merge `1bfab4188f90bc538bab8fab77e1cf8af8d6731e`. The live #124 body still calls #121 open. During this review GitHub changed the displayed merge state from `CLEAN` to `BEHIND`. Main protection reports `strict: true` and requires `quality-gate`. Update the branch against main, correct the roadmap and live PR body, and distinguish #121's merge from its G6 closeout. Main CI for #121 was still in progress when checked. Record G6 evidence when available, then refresh the §6 evidence, CI and independent review for #124's resulting head before G5. [PR #121](https://github.com/tanntran2000/Build-Settlement/pull/121) · [#121 main CI](https://github.com/tanntran2000/Build-Settlement/actions/runs/47743249998) · [PR #124](https://github.com/tanntran2000/Build-Settlement/pull/124)

2. **P2 — The roadmap omits Expedition as a prerequisite for P7-G.** The roadmap places P7-G at step 5 (line 38) and Expedition in the unordered queue (line 45). The approved P7 split explicitly lists B, E, F **and Expedition** in the P7-G “Needs” cell. Retain the owner's C → D → E → F → G → P6-C priority and mark that P7-G delivery depends on Expedition. The existing “NPC ↔ city residents” label for P7-E is broad. The source specifically describes the relationship route involving a resident rival. [Approved P7 split, §9](https://github.com/tanntran2000/Build-Settlement/blob/881402f74f46432d5075c089390fc30cde816ef5/docs/superpowers/specs/2026-11-17-p7-npc-direction.md#L203-L214)

3. **P3 — Bound the timing diagnosis to the observations.** HOLD-1 gives a CI range of 20.8–27.8 s for the navigation test. The #123 quality-gate log records **28.0 s**, so the observed range across the checked runs is **20.8–28.0 s**. R-034's rounded 21–28 s is supported. Two power-source events, the timeout messages and the slower local runs support a timing explanation. The supplied raw logs do not establish which concurrent workload or power change caused the timeouts. These details do not affect the §6 exception. [#121 CI](https://github.com/tanntran2000/Build-Settlement/actions/runs/47695646377) · [#123 CI](https://github.com/tanntran2000/Build-Settlement/actions/runs/47609298402)

## Roadmap and tracker verification

The PR diff is exactly two Markdown files under `docs/` (+959/−3). The tracker contributes +895/−0. Outside the new roadmap section, the only edits are renaming the historical release heading and removing the two parenthetical references from the old Stage 2 list. The archived new-section text matches the PR.

| Done row | PRs checked | Finish date in roadmap | Result |
|---|---|---|---|
| Foundation | through #56 | Oct 30 | Matches the Goods G6 closeout |
| P2 | #58–65 | Oct 31 | Matches the phase span. #63 was an intervening dependency fix |
| P3 | #66–68 | Nov 3 | Matches |
| P8-A/B/C | #69–80 | Nov 5 | Matches |
| SOLDIER-01 | #81–82 | Nov 6 | Matches |
| UI-LEDGER-01 / UI-TITLE-01 | #83, #85, #87, #89 | Nov 11 | Matches |
| DATA-01 | #90–92 | Nov 13 | Matches |
| P6-A/B | #93–98 | Nov 17 | Matches |
| P7-A/B | #99–105 | Nov 25 | Matches |
| Money / IMPORT-ALERT-01 | #106–109 | Nov 28 | Matches #109's tracker G6 date. GitHub merge was Nov 27 at 17:38 UTC |
| Mansion R1–R4 | #110–113 | Dec 2 | Matches |
| Maintenance | #114–120, #122–123 | Dec 6 | Matches the tested base. See P1 for #121 |

The P7 letter order matches §9. The P7 overview supports the P7-F Barracks volunteers detail. The P6-A v0.3 spec records the owner's 2026-11-13 choice verbatim, “P6-C after P7 (Recommended)”. The historical R0–R5 mapping is explicitly labeled as Claude's reading. It distinguishes completed CI and execution-core work, the POP/RES succession, delivered persistence through save v15 with New Game+ open, open Handoff, and partial event delivery. [P6-A authority](https://github.com/tanntran2000/Build-Settlement/blob/058f8150848dadf44d532e4e4b89b1d45fe8c6e3/docs/superpowers/specs/2026-11-12-p6a-items-core-design.md#L76) · [P7 overview](https://github.com/tanntran2000/Build-Settlement/blob/881402f74f46432d5075c089390fc30cde816ef5/docs/superpowers/specs/2026-11-17-p7-npc-overview.md#L22)

Against handoff `1430a0a`, nonempty line counts including duplicates differ by three removed and four added. They account for one roadmap pointer, the repaired #84 heading and two branch-link repairs. After reversing those edits, every level-two section preserves its original nonempty lines in their original internal order. The first four entries are #123, #122, #120, #119. All 488 lines of the previous main tracker survive in order. The #86 permalink targets a directory containing the original README at `636b798`. The #83 receipt is a blob at `23d0d52`. The archived content check accurately describes the tested snapshot. [#86 evidence](https://github.com/tanntran2000/Build-Settlement/tree/636b798de8915297f682fb677c3d8ab5f7e14f88/docs/verification/agents-pr86) · [#83 receipt](https://github.com/tanntran2000/Build-Settlement/blob/23d0d52ae74ba8053da1b2ab5844c146b2a76535/docs/verification/UI-LEDGER-01-PR-A-G5-G6-2026-11-09.md)

## Tester evidence, HOLD 1 and risk register

The gate log starts with the reviewed head and tree. Each gate records its command, output, UTC start/end and exit. Times below are UTC on 2026-12-07.

| Gate | Start → end | Recorded exit and result |
|---|---|---|
| 1 · diff check | 02:03:42 → 02:03:42 | 0 |
| 2 · lint | 02:03:42 → 02:03:57 | 0 |
| 3 · typecheck | 02:03:58 → 02:05:33 | 0 |
| 4 · check:architecture | 02:05:33 → 02:05:55 | 0 |
| 5 · test:architecture | 02:05:55 → 02:07:36 | 0, 154 passed |
| 6 · unit | 02:07:36 → 02:09:36 | 0, 3,720 passed across 180 files |
| 7 · build | 02:09:36 → 02:10:54 | 0 |
| Local full smoke, CI=1 | 02:10:54 → 03:12:29 | 1, 471 passed and 2 timed out |
| Diagnostic rerun | 03:13:25 → 03:19:08 | 1, boundary passed in 2.6 min and navigation timed out again |

**The local full smoke qualifies for N/A at this head.** Both changed paths meet §6, and required `quality-gate` run 47726623520 succeeded on the exact PR head with **473 passed in 21.9 min**. The README cites the run and count, `smoke-na-reason.txt` states both conditions and the owner's release, and the failed local run remains visible. The live PR body quotes “Cập nhật roadmap trước”, “duyệt Roadmap trên để tiện cho các bên theo dõi ngoài ra kiểm tra luôn mục tracker để cập nhật theo hướng mới nhất”, and “B: ghi N/A theo §6” verbatim. Its evidence link points to `12dec92` and its totals match the README. The evidence and PR body still described independent review as pending at inspection. §6 requires the verdict and thread ID in Git before G5. [CI run](https://github.com/tanntran2000/Build-Settlement/actions/runs/47726623520) · [Evidence folder](https://github.com/tanntran2000/Build-Settlement/tree/12dec929fd543a55f72c10e3f48f7a390aa6ccc5/docs/verification/roadmap-01-pr124)

The full local run hit the 240 s boundary timeout and the 60 s navigation timeout while waiting for `#life-nav-session`. The navigation rerun stopped later, in the details-panel close at helper line 496. Historical local navigation times were #121 48.3 s, #122 47.7/47.4 s and #123 47.3/47.4 s. The corresponding boundary times were 3.0, 1.9/1.9 and 1.9/1.8 min. CI navigation durations checked for #121–124 were 20.8, 24.6, 28.0 and 27.8 s. The committed power log records event 105 at 02:17:38 and 02:41:56 UTC. Relative to parent `10f89c0`, commit `8abbe47` adds exactly one row, R-034, to the risk register. Its timing budget, rounded figures and report of the two timeouts agree with the logs. [R-034 commit](https://github.com/tanntran2000/Build-Settlement/commit/8abbe476238d095298d0384c4067a620ccb5a258)

**Integrity and hygiene.** The evidence tree contains 18 regular blobs, including the manifest. The 17 distinct manifest paths exactly match the other 17 files, and every raw-blob SHA-256 matches. Strict UTF-8 decoding succeeded for all 18 files. Vietnamese quotes, em dashes and arrows survived. Inspection found no exposed credential, personal contact information or prohibited game name in the evidence. Both changed documents passed the game-name check. The local-only inventory records the build script, its digest and the reason for excluding it.

## Commands used

The following are the read commands used for the findings, grouped where the same command was applied to multiple objects. Output comparison, strict UTF-8 validation and SHA-256 calculation were performed in memory. The only file written was this requested local verdict.

```text
git fetch origin
git show -s --format='%H %T %P' 8e36b6d 12dec92 origin/docs/codex-orchestrator-handoff origin/docs/p7-npc-design
git show -s --format='%H %T %P %s' origin/main origin/docs/roadmap-01 origin/docs/playtest-risk-register origin/docs/dependabot-pr121
git diff --stat 0917508 8e36b6d
git diff --numstat 0917508 8e36b6d
git diff --check 0917508 8e36b6d
git diff 0917508 8e36b6d -- docs/MASTER_ROADMAP.md
git diff --name-only 0917508 1bfab41
git show <commit>:docs/INTERNAL_PROGRESS_TRACKER.md       [0917508, 1430a0a, 8e36b6d]
git show 0917508:AGENTS.md
git show 8e36b6d:docs/MASTER_ROADMAP.md
git show origin/docs/p7-npc-design:docs/superpowers/specs/2026-11-17-p7-npc-direction.md
git show origin/docs/p6a-items-design:docs/superpowers/specs/2026-11-12-p6a-items-core-design.md
git grep -in -E 'volunteers|tình nguyện' origin/docs/p7-npc-design -- docs/superpowers
git grep -in -E 'sau P7|after P7|P7.*rồi|P7.*xong' origin/docs/p6a-items-design origin/docs/p6b-crafting-design -- docs/superpowers
git ls-tree -r 636b798 -- docs/verification/agents-pr86/README.md
git ls-tree -r 23d0d52 -- docs/verification/UI-LEDGER-01-PR-A-G5-G6-2026-11-09.md
git ls-tree -r 12dec92:docs/verification/roadmap-01-pr124
git cat-file blob <object-id>                             [all 18 evidence blobs, raw byte streams]
git show 12dec92:docs/verification/roadmap-01-pr124/<file>
git ls-tree -r --name-only <commit> -- <earlier-evidence-directory>
git grep -n -e 'same-session UI projection through assignment and full week (' -e 'fulfillment states match strip and report (' <commit> -- <gate-log>
                                                           [31ecff9 for #121, 1bfa472 for #122, 4403969 for #123]
git diff --unified=0 10f89c0 8abbe47
gh api 'repos/tanntran2000/Build-Settlement/pulls?state=all&per_page=100&sort=created&direction=desc' --jq '.[] | select(.number >= 50) | [.number,.merged_at,.state,.title] | @tsv'
gh pr view 121 --json state,mergedAt,mergeCommit,baseRefName,title
gh pr view 124 --json headRefOid,mergeStateStatus,baseRefOid,body
gh pr view 124 --json state,headRefOid,isDraft,mergeStateStatus
gh pr checks 124
gh api repos/tanntran2000/Build-Settlement/branches/main/protection/required_status_checks
gh api repos/tanntran2000/Build-Settlement/compare/8e36b6d...main
gh api repos/tanntran2000/Build-Settlement/commits/1bfab4188f90bc538bab8fab77e1cf8af8d6731e/check-runs
gh run view 47726623520 --json event,headSha,conclusion,jobs
gh run view <run> --log                                   [47726623520, 47695646377, 47545018362, 47609298402; selected timings and totals]
```
