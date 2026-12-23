# P7-DESC D5 Fix-1

Status: COMPLETE
UTC: 2026-12-23T06:58:44.356Z
PR: https://github.com/tanntran2000/Build-Settlement/pull/159
Head: dc11363fbbfd994d4691e1bed2bd714276c48a5b
Tree: 7e6b294bd633d5d71adf9edc7d974d0ebefd22d1
Base: bce10e6dbb77e3893feb7c399ecb62361588b2f3
Base tree: 4795dfc9ebfd1419c7c0d7b9863bf9f67126c92d
Remote ref: refs/heads/feat/p7desc-d5 = dc11363fbbfd994d4691e1bed2bd714276c48a5b
Model: gpt-6.1-sol; effort: xhigh; runtime: T3 Code through Codex harness.

| Check | Result |
|---|---|
| RED descriptions | 4 failed, 8 passed, 12 total; expected exit 1 |
| RED Git tree | bf9d291edecd45e64fa0fc172931c3162a44a7b4 |
| GREEN descriptions | 12/12, exit 0 |
| Gates 1–7 at committed head | all seven exit 0 |
| Full unit at committed head | 5388/5388, 230 files, exit 0 |
| npc-body.spec.ts | 19/19, CI=1, once, exit 0 |
| First download | 220630 B gzip < 250000 B; D5 220476 B; delta 154 B |
| Local full smoke | Not run, explicitly excluded by Fix-1 release; cloud Tester and required CI run it at this head |
| Focus evidence | 1280 px: 24 records, min contrast 3.1935518827914526; 1600 px: 24 records, min contrast 3.1935518827914526 |

Second feature-branch commit; parent is the released D5 head. No amend, force-push, PR creation or merge. Source differences from supplied patches: 0. Added tests beyond supplied patch: 0. Test-fixture repairs: 0. Evidence/packaging-script repairs: 0 for this Fix-1 run. No failed-test retry, no full-smoke retry, no timeout change.

# Fix-1 independent patch check

Basis: Correction 8 at `c838e6736ee5d46cd1d70576ebc202c4eeb5db50`; release, patches and TASK-34 at `16e1560ee7bc3c450396199455ffff6be7597b87`.

Both complete patches, Correction 8, TASK-34 and the Orchestrator's review were read. The five product paths and two test paths are already in PR #159. Fix-1 is 7 paths, +91/−25. No extra test or product edit was needed; both supplied patches produce exactly the expected Git tree.

| Finding / requirement | Fix and acceptance proof |
|---|---|
| Pointer movement erases continuing keyboard focus | Separate hovered/focused regions; the newest source takes precedence and leaving restores the other. D5_E11 exercises both event orders, one card, expanded state and Escape. Existing E01/E03/E07 cover pin, second press, Back and touch. |
| Literal nothing hides remaining basic pieces | wornOutfitPhrase names exposed bra/panties in top/bottom order, keeps basics hidden under rags or covering clothes, and uses nothing only for no pieces. D5_T05 checks bra/panties combinations, shoes, partial top/bottom, rags and full outfits. Bare phrases have their own two templates. Naked rules and badge are unchanged. |
| Marked skin contradicts smooth or evenly coloured wording | Fresh marked parts and the three mark-only regions select neutral templates; stronger wear and permanent text stay. T03 checks variant keys/counts; T07 checks mark suffix and region isolation; new T12 covers seven legal mark regions, every build, five wear values and twelve IDs, plus both fresh-part variants. Genital marks remain invalid. |
| Old-save notice repeats inside later windows | UI-local oldSaveNotice ends when the first window opens; both title and in-game imports seed it. D5_E12 checks sidebar notice then an empty modal status. Existing E08 checks import and re-save paths. No shell, command or save-schema change. |
| Empty frames on all eight map cards | D5_E02 now asserts every named empty frame, including Cover image slot. |
| Slow preview for many care buttons | Explicitly deferred by Correction 8.5 to a later task in npc-care-command.ts. No performance or care-rule change is claimed. |

## Step 0: changed existing tests

1. D5_T03: keys `1,2,3,4,permanent` → `1,2,3,4,marked,permanent`, preserving the minimum two variants. Correction 8.2.
2. D5_T05: the incorrect nothing-after-rags-off pin → the visible basic pieces, with true nothing checked only after all pieces are off. Correction 8.1 applies spec section 12; no mechanics or expected rule number changes.
3. D5_T07: an unmarked leg baseline plus a mark → a mark-compatible baseline plus the same mark sentence. Region isolation remains. Correction 8.2.
4. D5_E02 adds the missing image assertion; no old assertion is removed. New tests are T12, E11 and E12.

All new JSON prose was read. It is English, adult, condition-only, with no act or graphic/youth wording. Text selection remains seeded by NPC ID and section. Hover/focus bookkeeping and the one-time notice are UI-local; clothing phrases change rendering only. No balance, limit, random gameplay draw, ruleset, save key, dependency, timeout or CI edit.

Graph generation `2026-12-22T14:38:43Z` was stale or missing for the seven paths, with tests excluded. The source patches were read directly; graph absence is not used as proof.

## Execution and retention

The existing D4/D5 worktree `C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b` is reused and retained for TASK-35 review. The main checkout `D:/Thong_Tin/Build-Settlement` remains on unrelated docs/worktree-storage-rules work, and `C:/Users/ADMIN/.t3/worktrees/Build-Settlement/feat-city-navigation-windows` retains unrelated feat/goods-stock-buffer work. No environment was created or removed. Reclaimed storage: 0 B.

The focused browser command runs npc-body.spec.ts once with CI=1, one worker, retries 0 and the original timeouts. A companion reporter saves body-only focus attachments during that same run, so no evidence replay is needed. Full smoke is intentionally delegated to the cloud Tester and required CI by the Fix-1 release; no local full-smoke or standalone/500-seed guard-bot run is started. Mandatory npm test remains unchanged, including its existing fixed unit tests.


## Packet

Delivery: C:/Users/ADMIN/.t3/local-drafts/p7desc-d5/fix1/
RED.patch and FINAL.patch are diffs from base to the tests-only and final Git trees. No worktree byte hash decides source identity. SHA256SUMS.txt hashes delivery files only. Each file is under 5,000,000 B; text has no address strings; no trace archive is included. Browser raw artifacts included: 16. Runner logs retain commands, stdout/stderr, exits and UTC times at the committed head.
