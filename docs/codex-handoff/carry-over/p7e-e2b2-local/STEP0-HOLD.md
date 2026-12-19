# E2b.2 Step 0 — HOLD

## Owner decisions
1. **Timing comparison base — A recommended.** A: compare the identical S1/S12/behaviour checkpoint inputs against E2b.1 merge `000cf9744f44da28df01acddae0e29151889d37e` (tree `3874891e8cffe9586fbbb1c42a69490280edc64f`). This isolates the E2b.2 increment and matches its required product base. B: keep C16.4's literal `d1265edd102df4185ddf4a36d9517952ca05f367` (tree `f837c758c9c4b284ebe63e7e1d438ab4d3a4336f`), measuring E2b.1 + E2b.2 together. Both retain the bounded 100-eligible-NPC behaviour checkpoint, identical input bytes at base/candidate, cold sample, 32 warm-ups, 200 samples, median/p95/max, strict warmed median <50 ms, the existing 600000 ms timeout and unchanged oracle. The runner's product base remains 000cf974 under either option. No timing ran; A is a recommendation, not a substituted owner approval.

## Authority, base and boundaries
Builder: **gpt-6.1-sol / xhigh**, T3 Code, TUF Windows, 2026-12-19. Requested stage: Step 0 only, brief `d9fb3b05ef9baf380d5d6285d41fffa6046dddcd:docs/codex-handoff/carry-over/briefs/e2b2-step0-tuf.md`.

Owner authority carried by the brief, verbatim: **"Duyệt gửi E2b.2 Step 0"**, **"Duyệt cả 5 theo A"**. Quiet settings are already approved, verbatim: **"Duyệt ngưỡng 30/50"**. Correction 16 approved the 19-path union, long-contact contract, two report text keys and split. These settled choices are not requested again.

| Binding | Current committed identity / inspection |
|---|---|
| origin/main, checked before and after fetch | `000cf9744f44da28df01acddae0e29151889d37e`; tree `3874891e8cffe9586fbbb1c42a69490280edc64f`; main did not move |
| Plan, full Git read | `origin/docs/p7-npc-design:docs/superpowers/plans/2026-12-17-p7e-ntr-route.md`; blob `dae6040d5c7e7caa23465c446dda290a9df64e28`, same as 9e870f8b despite tracking branch advancing to bdb2668b |
| Spec v0.10, full Git read | `f4cb4d43:docs/superpowers/specs/2026-12-17-p7e-ntr-route-design.md`; blob `b176fd1d21abcc8dcbbef8cb02850f52f4037e39` |
| Earlier E2b Step 0 | `8c25605:docs/codex-handoff/carry-over/p7e-e2b-local/`; every E2b.2 row carried forward/re-pinned; all 51 earlier source blobs compared, 44 identical and 7 replaced |
| E2b.1 delivery | `9fa8e026:docs/codex-handoff/carry-over/p7e-e2b1-local/`; README, GREEN report/config and current long-contact source/tests read; r4 direct repair brief read |
| Governance | `origin/main:AGENTS.md` blob `d5278f3007b3ee4ea09bc3e3770524fab99e1481`, Hard Laws and §§4–6 read |
| Assigned checkout | `C:/Users/ADMIN/Desktop/Thông tin/Build-Settlement`, canonical `D:/Thong_Tin/Build-Settlement`; HEAD `663446807cbae2acd9fcf41391b8e694f3754beb`, branch `docs/worktree-storage-rules`; not switched |

No product/test edit, branch/worktree creation, install, build, test, server, commit, push, PR or merge occurred. The only Git-checkout mutation was the authorized step 8 removal. Drafts/config are under `C:/Users/ADMIN/.t3/local-drafts/p7e-e2b2/` only. The runner was not executed.

## Nine requested items
| Item | Result |
|---|---|
| 1 Allowlist | Nineteen paths: twelve untouched remaining paths + all seven E2b.1 paths needed again, each reason in BEFORE-AFTER.md. No additional path; frozen oracle excluded. |
| 2 Pins | Current-main changed assertions, whole-catalog literals, post maps, report arrays, long-contact C16_/E2B1_ controls, guard schema/fixed baselines and measurement fixture listed with numbered committed text. |
| 3 No-route proof | Oracle remains `ae891b43371614e912e3f4bac7454bff5266feb3`, 1642610 bytes, SHA-256 `010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834`; same four scenarios/28 full results, never recaptured. |
| 4 Route sweep | Command/load writer and caller searches rerun. Only long-contact post/Live reads changed since old sweep; command gate clears, both raw v18 recovery boundaries and downstream/UI routes remain identical. No extra product path found. |
| 5 Determinism | DETERMINISM.md re-pins every E2b.2 stream, work-week semantics, zero-draw distracted cut, regular 1/2/3 and E2a positions; proof is static, runtime replay deferred. |
| 6 Timing base | Owner decision 1 above. Remaining C16.4 protocol retained. |
| 7 Line estimate | Product305 + tests970 + fixtures100 = **1375** changed lines, range1200–1500. No new split required at this estimate; crossing ~1500 triggers one collected split HOLD. |
| 8 Housekeeping | Authorized git worktree removal and local branch deletion both exit0; detailed result below. |
| 9 Runner | `p7e-e2b2-run.json`: product base000cf974, branch `feat/p7e-e2b2-ntr-behaviour`, future worktree `<T3>/worktrees/Build-Settlement/p7e-e2b2`, delivery `<T3>/local-drafts/p7e-e2b2/delivery/runner`, nineteen paths, quiet mean30/peak50. Unrun; future worktree absent. |

## Housekeeping — observed result
Pre-removal target: `C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b1`, HEAD `bbcdcf3e203af1c5c77bb33fd4280da0b1bc7bb1`. Its commit is an ancestor of origin/main (exit0); `git log origin/main..feat/p7e-e2b1-long-contact` is empty (exit0). Staged, unstaged and untracked status is empty (exit0); no submodule/nested repository; no other process command line references the target. Five npm workspace junctions all pointed inside this same worktree.

Ignored paths were exactly node_modules, core/simulation/UI dist, UI node_modules, UI regression dist and test-results. The installed lock metadata matched package-lock.json. Before removal, 176 package archives from the local npm cache were integrity-verified and all 4734 installed archive files matched, with no custom package edit. Other npm files were 48 generated bin wrappers plus the reproducible Vitest results cache. Build/test outputs were retained evidence's reproducible outputs, not authored work.

Authorized commands, sequentially:
~~~text
git worktree remove C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b1
exit 0; no output

git branch -d feat/p7e-e2b1-long-contact
exit 0
warning: deleting branch 'feat/p7e-e2b1-long-contact' that has been merged to
         'refs/remotes/origin/feat/p7e-e2b1-long-contact', but not yet merged to HEAD
Deleted branch feat/p7e-e2b1-long-contact (was bbcdcf3e).
~~~
The warning compares the assigned docs checkout HEAD, not origin/main; the separate ancestor check above confirmed preservation on main. The tested merge head `055042c113aaed3fa5ed33a409dda91c1851e0d3` and main both have tree `3874891e8cffe9586fbbb1c42a69490280edc64f`.

**Storage removed: 117913781 logical regular-file bytes (6679 files) before → 0 regular-file bytes/files after.** This counts actual removed content, excluding junction targets, not a moved folder or inferred disk-free delta. The worktree is no longer registered and the branch is deleted. Git left five dangling npm workspace junctions under the old directory; no package/source content remains. They were not force-removed. Directory/junction allocation overhead is not included in the reclaimed-byte figure.

Protected staged evidence `C:/Users/ADMIN/.t3/local-drafts/p7e-e2b1-evidence-bbcdcf3e` is retained: **3589443 logical bytes, 148 files**. No edit, move or deletion; the owner decides its later disposition.

Retained environments: assigned main clone (this read-only inspection), unrelated `feat-city-navigation-windows` / `feat/goods-stock-buffer` (protected prior work), and the staged E2b.1 evidence folder. Other checkouts were not changed. No E2b.2 execution worktree exists.

## HOLD boundary
This handback makes Step 0 reviewable. No implementation/test/performance PASS is claimed. Resolve the timing-base choice and release the next stage through the Orchestrator. RED must compile, then GREEN/gates follow only a later authorized brief.

Next action (under two minutes): read owner decision 1 and select timing base A or B.
