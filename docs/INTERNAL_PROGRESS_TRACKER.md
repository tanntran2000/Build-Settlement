# Bảng Theo Dõi Tiến Độ Kỹ Thuật Nội Bộ (INTERNAL_PROGRESS_TRACKER.md)

## DEPS-02B (drop the minimatch override) — PR #119 G6 (2026-12-05 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `96e9432`. DEPS-02 approach B is done: the root `overrides.minimatch` is gone; `eslint` 10.16.0 and `@typescript-eslint/parser` 8.74.0 accept `minimatch` 11.0.10 as an ordinary dependency (one installed copy). The game bundle is byte-identical. Still queued, each needing the owner: R-032, the Dependabot proposal.

- **Merge.** PR #119 (`chore(deps): drop the minimatch override (DEPS-02B)`) was merged under G5 at 2026-12-05T13:16:34Z (GitHub account `tanntran2000`).
  - Merge commit: `96e9432ef18ebcdc5f74a0fdb0eb6f0562646be4` (parents `a00a1a0`, `1687631`).
  - Accepted head: `1687631768e9840e8c696a0bd6015447d07ee210`. Base: `a00a1a0` (R-033 P3 #118 merged).
- **Trees.** The merge tree `42107c45ce922aa6494403103b51d64301ace0fe` is identical to the accepted head tree `42107c45ce922aa6494403103b51d64301ace0fe`. Claude checked this locally.
- **Main CI.** Quality Gate run [47524112107](https://github.com/tanntran2000/Build-Settlement/actions/runs/47524112107), job 145686655031 (push, at the merge SHA), SUCCESS at 2026-12-05T13:42:07Z: npm audit pass (attempt 1/3), 3,719/3,719 unit tests (179 files), 473/473 Chromium smoke (23.3 min).
- **Pre-merge, at `1687631`:**
  - Claude Tester: gates 1–7 exit 0 (3,719 unit, 154 architecture), full smoke 473/473 with `CI=1` (2026-12-05T11:56:07Z–12:38:58Z, 39.3 min, quiet mean CPU 11.2 %); bundle byte-identical vs `main`'s lockfile; 0 host power events (11:56Z–12:40Z).
  - PR CI: quality-gate run 47520990537 pass; claude-review run 47520990493 pass.
  - Astra 6.2 high: round 1 PASS, 0 P1/P2, 2 P3 evidence-wording notes (thread `mcp:6f193de8`).
  - Builder (Sol 6.1 xhigh, `mcp:6ac3855c`): 26 runner phases exit 0, audit 0 vulnerabilities, smoke 473/473, remote equals `1687631`. Three HOLDs, each released by the owner (below).
- **Evidence.** [`docs/verification/deps-02b-pr119/`](https://github.com/tanntran2000/Build-Settlement/tree/4a7db80d81efbb8333bb6607e87ce2eb307577f9/docs/verification/deps-02b-pr119) on branch `docs/deps-02b`, at `4a7db80` (101 files, SHA-256 100/100 re-checked from git archive). WP binding `7d540b9` (G1 `c421a2c` + Correction 1); dry-run `docs/verification/deps-02b-dryrun/`.
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`): "DEPS-02 cách B"; "Duyệt G1"; "Ok vậy làm b"; "Duyệt chạy lại"; "Duyệt chạy Tester".
- **Disclosed.** Dev tooling only, 2 files, +55/−52. HOLD 1 was an Orchestrator error: the WP pinned SHA-256 of the CRLF working copy (`core.autocrlf=true` in this machine's system git config) as "LF"; Correction 1 moved the checks to committed blob ids. HOLDs 2 and 3 were Builder tool errors (before any command; after the push) with no repository effect. Smoke runs on Chromium only. Ruleset unchanged, no save upgrade.

## R-033 P3 (first-download test precision) — PR #118 G6 (2026-12-05 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `a00a1a0`. The two P3 notes from Astra's R-033 round 2 review are closed: the chunk-name regex now needs a real dot before `js`, and the failed-load test checks the single `PANEL_LOAD_FAILED` entry for exactly one occurrence. Still queued, each needing the owner: DEPS-02 approach B, R-032.

- **Merge.** PR #118 (`test(e2e): tighten first-download log and chunk checks (R-033 P3)`) was merged under G5 at 2026-12-05T09:01:24Z (GitHub account `tanntran2000`; the owner reported "dot đã merg và xanh").
  - Merge commit: `a00a1a0db5e7d2fb26997731831687e0905a039e` (parents `c3c8b1c`, `edb9af6`).
  - Accepted head: `edb9af6a19a9d19f699362f6964be3a6b6d8f7a7`. Base: `c3c8b1c` (R-033 #117 merged).
- **Trees.** The merge tree `0badc84fc430d7e42a464786d0675fe454a572db` is identical to the accepted head tree `0badc84fc430d7e42a464786d0675fe454a572db`. Claude checked this locally.
- **Main CI.** Quality Gate run [47502059459](https://github.com/tanntran2000/Build-Settlement/actions/runs/47502059459), job 145618067707 (push, at the merge SHA), SUCCESS at 2026-12-05T09:22:44Z: npm audit pass (attempt 1/3), 3,719/3,719 unit tests (179 files), 473/473 Chromium smoke (19.6 min).
- **Pre-merge, at `edb9af6`:**
  - Claude Tester: gates 1–7 exit 0 (3,719 unit), full smoke 473/473 with `CI=1` (2026-12-05T08:13:37Z–08:53:40Z, 39.9 min, quiet mean CPU 3.8 %); 0 host power events (06:40Z–08:53Z).
  - Mutant dry-run (one failure recorded 10 times): the old spec passed, the new spec fails on `Occurrences: 10 ·`; real code 4/4.
  - PR CI: quality-gate run 47497121299 pass; claude-review run 47497121425 pass.
  - Astra 6.2 high: round 1 PASS, 0 findings (thread `mcp:78f1cc06`).
  - Builder (Sol 6.1 xhigh, `mcp:f7cd82ca`): gates 1–7 exit 0, smoke 473/473, remote equals `edb9af6`. No HOLD.
- **Evidence.** [`docs/verification/r033p3-pr118/`](https://github.com/tanntran2000/Build-Settlement/tree/6a2f08c6660b6c8bfae2b7f9b4d6a426dd995132/docs/verification/r033p3-pr118) on branch `docs/r033-p3`, at `6a2f08c` (43 files, SHA-256 42/42 re-checked from git archive). WP binding `9c1f1a7`; dry-run `docs/verification/r033-p3-dryrun/`.
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`): "Sửa P3 ngay"; "Duyệt G1"; "xong phần này tạm Hold để tôi update T3, Codex và claude lên bản mới nhất"; "Làm tiếp P3"; merge report: "dot đã merg và xanh".
- **Disclosed.** Test-only change, one file, +4/−3. The work was held after the Builder run (07:44Z) while the owner updated the tools; on resume the T3 default model and the worktree were re-checked. Smoke runs on Chromium only. Ruleset unchanged, no save upgrade.

## R-033 (first download under the 200 KB budget, lazy panels) — PR #117 G6 (2026-12-05 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `c3c8b1c`. R-033 is closed: the first download (gzip of the JS and CSS that `index.html` loads) is 189,321 B against the 200,000 B budget, down from 205,795 B. Six panels (Mansion, Market, Workshop, NPC sheet, Equipment, Role picker) load when the player opens them. Still queued, each needing the owner: DEPS-02 approach B, R-032, and Astra round 2's two P3 test-precision notes.

- **Merge.** PR #117 (`perf(ui): load six panels on open to keep the first download under 200 KB (R-033)`) was merged under G5 at 2026-12-05T05:44:59Z (GitHub account `tanntran2000`).
  - Merge commit: `c3c8b1c3f2ef0e31e8bb09de2076f154cc4067a2` (parents `c840dd6`, `1b2c5bd`).
  - Accepted head: `1b2c5bda39ae3a4a9bb41be84099e2da90c071e9`. Base: `c840dd6` (R-026 #116 merged).
- **Trees.** The merge tree `7ce69163974a4f6d433620a7a770d301f07d965d` is identical to the accepted head tree `7ce69163974a4f6d433620a7a770d301f07d965d`. Claude checked this locally.
- **Main CI.** Quality Gate run [47485402016](https://github.com/tanntran2000/Build-Settlement/actions/runs/47485402016), job 145565776636 (push, at the merge SHA), SUCCESS at 2026-12-05T06:05:49Z: npm audit pass (attempt 1/3), 3,719/3,719 unit tests (179 files), 473/473 Chromium smoke (19.1 min).
- **Pre-merge, at `1b2c5bd`:**
  - Claude Tester: gates 1–7 exit 0 (3,719 unit), full smoke 473/473 with `CI=1` (2026-12-05T04:13:31Z–04:53:24Z, 39.7 min, quiet mean CPU 1.4 %); 0 host power events (02:44Z–04:55Z).
  - First download 205,795 → 189,321 B (−16,474 B); all JS+CSS 205,795 → 214,627 B (+8,832 B in six chunks loaded only on open).
  - PR CI: quality-gate run 47476819414 SUCCESS; claude-review run 47476819496 pass.
  - Astra 6.2 high: round 1 FAIL at `5ea6aa0` (1 P1, 3 P2) → correction 3; round 2 PASS at `1b2c5bd`, 0 P1/P2 (thread `mcp:5bc60ca6`).
  - Builder (Sol 6.1 xhigh, `mcp:f7cd82ca`): gates 1–7 exit 0, smoke 473/473, remote equals `1b2c5bd`. HOLDs 1–5 each released by the owner.
- **Evidence.** [`docs/verification/r033-pr117/`](https://github.com/tanntran2000/Build-Settlement/tree/61bf996f90171a8b5b80489e542741daa9e09466/docs/verification/r033-pr117) on branch `docs/r033-code-split`, at `61bf996` (151 files, SHA-256 150/150 re-checked from git archive). WP binding `d35f487` (corrections 1–3).
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`):
  - Scope and design: "R-033 code-split"; "Lần tải đầu"; "Cách A" (design approach); "Duyệt thiết kế"; "Duyệt G1";
  - HOLDs and corrections: "Duyệt sửa 1 dòng" (HOLD 1); "Duyệt, làm tiếp" (HOLD 2); "Cách A" (HOLDs 3 and 4, corrections 1 and 2; after Astra round 1); "Cách A1" (correction 3).
- **Disclosed.** Options, Acquisition, the week Report, Character Creation and City Fallen stay in the first download (corrections 1–3), leaving 10,679 B of budget. A failed panel load retries when the player leaves and reopens it; Chromium may reuse a failed import for the same address in one session, so an in-place retry was tried, failed in Claude's dry-run and was withdrawn. `vite.config.ts` embeds the short commit SHA, so bundle sizes move by about 1 B between commits. Astra round 2 P3 notes not changed: the e2e log check "Occurrences: 1" would also match 10 (the unit test checks the exact count), and the chunk-name regex has an unescaped dot. Smoke runs on Chromium only. Ruleset unchanged, no save upgrade. Playwright trace zips (2.3 MB) stay local, listed by SHA-256 in `builder/traces-not-committed-SHA256SUMS.txt`.

## R-026 (End Week performance, one input check per Character Life command) — PR #116 G6 (2026-12-04 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `c840dd6`. R-026 is closed: End Week with 100 NPCs now has a median of about 29 ms against the 50 ms budget, with the same results as before. Still queued, each needing the owner: DEPS-02 approach B, R-033 code-split, R-032.

- **Merge.** PR #116 (`perf(simulation): one input check per Character Life command (R-026)`) was merged under G5 at 2026-12-04T05:32:06Z (GitHub account `tanntran2000`; the owner reported "Dot đã merg và xanh").
  - Merge commit: `c840dd6ac433c7ee9969a8adaa0b061c8beab8c3` (parents `e2f4b78`, `afcfa57`).
  - Accepted head: `afcfa575c063930f110f1a918e04097bd1d7745d`. Base: `e2f4b78` (DEPS-02 #115 merged).
- **Trees.** The merge tree `8a220bcbfdd2a088d12e9ea483dc1fcb6f7454af` is identical to the accepted head tree `8a220bcbfdd2a088d12e9ea483dc1fcb6f7454af`. Claude checked this locally.
- **Main CI.** Quality Gate run [47274575524](https://github.com/tanntran2000/Build-Settlement/actions/runs/47274575524), job 144845107478 (push, at the merge SHA), SUCCESS at 2026-12-04T05:56:11Z: npm audit pass (attempt 1/3), 3,716/3,716 unit tests (178 files), 469/469 Chromium smoke (22.1 min).
- **Pre-merge, at `afcfa57`:**
  - Claude Tester: gates 1–7 exit 0 (154 architecture, 3,716 unit), full smoke 469/469 with `CI=1` (2026-12-04T04:12:56Z–04:55:35Z, 42.5 min, quiet mean CPU 3.6 %); 0 host power events.
  - Predeclared perf rule D7 met (base vs head, 100 NPCs, interleaved pairs): median Normal 44.39 → 29.11 ms, Easy 44.35 → 29.07 ms; result hashes equal for base and head.
  - Bundle JS+CSS gzip 205,723 → 205,794 B (+71 B, within the 1,024 B budget).
  - PR CI: quality-gate run 47270264621 SUCCESS; claude-review run 47270264612 pass.
  - Astra 6.2 high: round 1 FAIL (3 P1) → correction 5; round 2 FAIL (2 P1) → correction 6; round 3 PASS, 0 P1/P2 (thread `mcp:afbcb276`).
  - Builder (Sol 6.1 xhigh, `mcp:f168af14`): gates 1–7 exit 0, smoke 469/469, remote equals `afcfa57`. HOLDs 1–11 each released by the owner.
- **Evidence.** [`docs/verification/r026-pr116/`](https://github.com/tanntran2000/Build-Settlement/tree/cd13b3e6084b2ae5f31cfffcc9b73814a1317f1b/docs/verification/r026-pr116) on branch `docs/r026-perf`, at `cd13b3e` (197 files, SHA-256 193/193 re-checked from git archive). WP binding `4a894cb` (corrections 1–6).
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`):
  - Scope and target: "R-026 tối ưu perf"; "Trung vị dưới 50 ms"; "Duyệt cách A" (design approach); "Duyệt thiết kế"; "Duyệt G1";
  - Corrections and HOLDs: "Duyệt correction 3"; "Duyệt correction 4"; "Duyệt sửa dòng 42"; "Duyệt cách B" (HOLD 2); "Duyệt cách A" (HOLDs 1, 5, 6, 8, 9, 10, 11);
  - Process: "Duyệt A + B";
  - Merge report: "Dot đã merg và xanh".
- **Disclosed.** Correction 6 scoped Astra round 2 finding 2 out: the same-result requirement applies to session data whose answers do not change between reads, so inputs that change on each read (Proxy) are not covered. The base median moved between runs on this laptop (Easy base 67.49 / 59.38 / 44.35 ms); D7 compares base and head inside one run, and all three runs met it. Smoke runs on Chromium only. Ruleset unchanged, no save upgrade.

## DEPS-02 (minimatch override security update) — PR #115 G6, and Mansion R4 — PR #113 G6 (2026-12-02 UTC)

**G6 PASS for both (Claude, Orchestrator/Tester).** `main` CI is green again at `e2f4b78`, whose tree contains all of Mansion R4 plus the DEPS-02 fix. Mansion plan R1–R4 is complete. Queued, each needing the owner: DEPS-02 approach B (drop the override via `eslint` 10.16.0 and `@typescript-eslint/parser` 8.74.0), R-026 perf, R-033 code-split, R-032.

### DEPS-02 — PR #115

- **Merge.** PR #115 (`chore(deps): bump minimatch override to 11.0.10 for GHSA-cf2h-pxjq-68xw`) was merged under G5 at 2026-12-02T11:47:09Z (GitHub account `tanntran2000`; the owner reported "Dot đã merg và xanh").
  - Merge/main commit: `e2f4b781cde09950458cf92067aad5e317656b64` (parents `78b6632`, `a0b8f27`).
  - Accepted head: `a0b8f2729b27fc4df44a9fb9a1c576f60056b07b`. Base: `78b6632` (Mansion R4 #113 merged).
- **Trees.** The merge tree `74af591e4a9567559b543e47b4054546bb145730` is identical to the accepted head tree `74af591e4a9567559b543e47b4054546bb145730`. Claude checked this locally.
- **Main CI.** Quality Gate run [46874629427](https://github.com/tanntran2000/Build-Settlement/actions/runs/46874629427), job 143437456561 (push, at the merge SHA), SUCCESS at 2026-12-02T12:06:59Z: npm audit 0 vulnerabilities (attempt 1/3), 3,701/3,701 unit tests (177 files), 469/469 Chromium smoke (18.1 min).
- **Pre-merge, at `a0b8f27`:**
  - Claude Tester gates 1–7 exit 0 (154 architecture, 3,701 unit), full smoke 469/469 with `CI=1` on the first run (2026-12-02T10:29:20Z–11:13:09Z, 39.7 min, quiet mean CPU 4 %); bundle byte-identical against the same head built with `main`'s `package.json` and lockfile; 0 host power events during the run.
  - PR CI: quality-gate run 46860767325 SUCCESS; claude-review run 46860767243 pass.
  - Astra 6.2 high: round 1 PASS, 0 findings (thread `mcp:8e74a71f`).
  - Builder (Sol 6.1 xhigh, `mcp:51586c48`): diff equals the WP's expected diff, 0 CR bytes, audit 0, gates 1–7 exit 0, smoke 469/469. No HOLD.
- **Evidence.** [`docs/verification/deps-02-pr115/`](https://github.com/tanntran2000/Build-Settlement/tree/d6122dba3c879a87d263a424bf8e70a8dfd69360/docs/verification/deps-02-pr115) on branch `docs/deps-02`, at `d6122db` (45 files, SHA-256 44/44 re-checked from git archive). WP `23bf0c7` on the same branch.
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`):
  - "check lại toàn bộ code và đưa ra hướng giải quyết tốt nhất rồi mới bắt đầu"; "Duyệt cách A";
  - Merge report: "Dot đã merg và xanh".
- **Disclosed.** GHSA-cf2h-pxjq-68xw (high), GHSA-c859-jr93-m5j4 and GHSA-hqmv-qgp3-jx75 (moderate), published 2026-12-01, covered `minimatch` 11.0.3, pinned by the root `overrides` entry from `335e7a7`. `minimatch` is dev-only (lint tools); the game bundle is unchanged. Smoke runs on Chromium only.

### Mansion R4 (furniture, Training Yard, room upkeep) — PR #113

- **Merge.** PR #113 was merged under G5 at 2026-12-02T02:45:50Z (GitHub account `tanntran2000`).
  - Merge commit: `78b663228a977c623943fb7466db5d30ac4ba6a3` (parents `27ea1c9`, `11f6813`).
  - Accepted head: `11f68138d4a0985565c35b30d129e5c272d455c7`. Base: `27ea1c9` (DEPS-01 #114 merged).
- **Trees.** The merge tree `de2ba9e372320c0ace3f4b0b37d728f896da747a` is identical to the accepted head tree `de2ba9e372320c0ace3f4b0b37d728f896da747a`. Claude checked this locally.
- **Main CI.** Run [46797513040](https://github.com/tanntran2000/Build-Settlement/actions/runs/46797513040) at `78b6632` failed only at "Verify dependencies (npm audit)", before any test, on the minimatch advisories published after the PR's own CI passed. DEPS-02 fixed it; run 46874629427 at `e2f4b78` (above) is the first green `main` CI that contains R4 and closes this G6.
- **Pre-merge, at `11f6813`:**
  - Claude Tester run 2: gates 1–7 exit 0 (154 architecture, 3,701 unit), full smoke 469/469 with `CI=1` (2026-12-02T01:25:15Z–02:10:54Z, 41.6 min, quiet mean CPU 11.8 %). Run 1 was cut at 279/469 (0 failures) by a session restart and is kept as a record only.
  - PR CI: quality-gate run 46665199919 SUCCESS; claude-review run 46665200011 pass.
  - Astra 6.2 high: rounds 1–3 FAIL (fixed through corrections 28, 30 and the owner-authorized extra round 33); round 4 at `0163ec5` PASS; round 5 at `11f6813` PASS, 0 findings (thread `mcp:3a364749`).
  - Builder (Sol 6.1 xhigh, `mcp:e542f240`): Step 0 HOLD → correction 20; fixture, keyboard/bundle and perf HOLDs → corrections 21–27; required CI failures → corrections 37 (one test line waiting for the save message) and 38 (merge of `main` after DEPS-01).
- **Evidence.** [`docs/verification/mansion-r4-pr113/`](https://github.com/tanntran2000/Build-Settlement/tree/444a420e078ca67b17b8796bf3dfb8a0542010a4/docs/verification/mansion-r4-pr113) on branch `docs/mansion-design`, at `444a420` (SHA-256 943/943 re-checked from git archive). Plan binding `391796e`.
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`):
  - Step 0: "Duyệt cả 7"; plan corrections 25 "Duyệt cả hai", 26 "Cho tối ưu 1 vòng", 27/29/32 "Chấp nhận, đi tiếp", 28 "Sửa cả 10", 30 "Sửa cả 4", 33 "Sửa thêm 1 vòng", 37 "Duyệt sửa 1 dòng";
  - Re-test and dependency route: "Chạy lại khi máy rảnh"; "Mở PR deps riêng"; "chạy tiếp đi".
- **Disclosed.** Bundle JS+CSS gzip 205,807 B against the 200,000 B budget, accepted for R4 only (correction 25); R-033 tracks the code-split. End Week perf shifts were accepted by the owner without changing a threshold; R-026 stays open. Ruleset stays `tile-society-15`, no save upgrade.

## DEPS-01 (cross-spawn security update, lockfile only) — PR #114 G6 (2026-12-01 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** The required `npm audit` step is green again on `main`. Next: Mansion plan correction 38 — PR #113 (Mansion R4) updates from `main`, then Claude Tester, Astra round 5 and G5.

- **Merge.** PR #114 (`chore(deps): bump cross-spawn to 7.1.2 for GHSA-ghv9-86vm-4v8m`) was merged under G5 at 2026-12-01T13:31:59Z (GitHub account `tanntran2000`; the owner reported "Dot đã merg và xanh").
  - Merge/main commit: `27ea1c99f37add27c1a33168bcf88e32891a7091` (parents `3c956f7`, `34db76e`).
  - Accepted head: `34db76e2e20773d311e8976fbf29a429a62159d4`. Base: `3c956f7` (Mansion R3 #112 merged).
- **Trees.** The merge tree `2445212c0a56a456802535ad4970924eebe7891d` is identical to the accepted head tree `2445212c0a56a456802535ad4970924eebe7891d`. Claude checked this locally.
- **Main CI.** Quality Gate run [46657339183](https://github.com/tanntran2000/Build-Settlement/actions/runs/46657339183), job 142677231818 (push, at the merge SHA), SUCCESS at 2026-12-01T13:51:35Z: npm audit 0 vulnerabilities, 169 unit test files, 459/459 Chromium smoke (17.8 min).
- **Pre-merge, at `34db76e`:**
  - Claude Tester gates 1–7 exit 0 (154 architecture, 3,618 unit), full smoke 459/459 with `CI=1` on the first run (2026-12-01T12:30:59Z–13:18:05Z, 42.0 min); bundle byte-identical against the same head built with `main`'s lockfile.
  - PR CI: quality-gate run 46646697511 SUCCESS; claude-review run 46646697590 pass.
  - Astra 6.2 high: round 1 PASS, 0 findings (thread `mcp:7405157a`).
  - Builder (Sol 6.1 xhigh, `mcp:fda26039`): four HOLDs before any push (CRLF commit, laptop sleep during smoke, event-query failure, baseline-loader failure), each released by the owner.
- **Evidence.** [`docs/verification/deps-01-pr114/`](https://github.com/tanntran2000/Build-Settlement/tree/c70d9b8434eef8bf9f99fa6a56c7325c3dae149c/docs/verification/deps-01-pr114) on branch `docs/deps-01`, at `c70d9b8` (148 files, SHA-256 147/147 re-checked from git archive). WP `9f61335` on the same branch.
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`):
  - "Mở PR deps riêng"; "Cho làm lại"; "Chạy lại smoke"; "Cho so bundle, push"; "Push, Claude so bundle";
  - Merge report: "Dot đã merg và xanh".
- **Disclosed.** GHSA-ghv9-86vm-4v8m (critical, published 2026-12-01T02:58Z) affected `cross-spawn` 7.0.6, a dev-only dependency of `eslint`; the game bundle is unchanged. `cross-spawn` 7.1.2 was published 2026-11-29. Smoke runs on Chromium only.

## Mansion R3 (Player needs, Concubine and Wife, Wife death save) — PR #112 G6 (2026-11-29 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** Mansion PR R3 of 4 is merged; the ruleset stays `tile-society-15` (no save upgrade). Before R4: the owner decides furniture price calibration, then R4 Step 0.

- **Merge.** PR #112 (`Mansion R3: Player needs, Concubine and Wife, the Wife's death save`) was merged under G5 at 2026-11-29T10:54:15Z (GitHub account `tanntran2000`; the owner reported "Dot đã merg và xanh").
  - Merge/main commit: `3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9` (parents `ac47c9c`, `2387124`).
  - Accepted head: `238712456afa98c4cb9aff5925f264162e59ca58`. Base: `ac47c9c` (Mansion R2 #111 merged).
- **Trees.** The merge tree `2809ad0ecab5d01de194ce1ee618cc97c5558f07` is identical to the accepted head tree `2809ad0ecab5d01de194ce1ee618cc97c5558f07`. Claude checked this locally.
- **Main CI.** Quality Gate run [46254577308](https://github.com/tanntran2000/Build-Settlement/actions/runs/46254577308), job 141320182555 (push, checkout at the exact merge SHA), SUCCESS at 2026-11-29T11:13:02Z: 3,618 unit tests (169 files) and 459/459 Chromium smoke (16.5 min); the dependency audit passed on attempt 1/3.
- **Pre-merge, at `2387124`:**
  - Claude Tester gates 1–7 exit 0 (154 architecture, 3,618 unit), full smoke 459/459 with `CI=1` on the first run (2026-11-29T09:50Z–10:36Z, smoke 40.7 min, quiet machine).
  - PR CI: quality-gate run 46249834631 SUCCESS (459 smoke, 18m43s); claude-review run 46249834663 pass.
  - Astra 6.2 high: round 1 at `a47773e` FAIL (3 P2, 1 P3; thread `mcp:cadcd25e`) → correction 16; round 2 at `eda80e7` FAIL (1 P2, Planning forecast at the zero-penalty boundary; thread `mcp:ef4f71fd`) → correction 18; round 3 at `2387124` PASS, 0 findings (thread `mcp:2f4ddbcd`). Both AGENTS.md §4 fix rounds were used.
  - Builder (Sol 6.2 xhigh, `mcp:8f8eb18b`): Step 0 HOLD → correction 11 (seven owner answers); two golden HOLDs → corrections 12–13 (approved golden SHA-256 `2c328369…`); R3.4 perf HOLD → correction 14 CPU profile (same simulation work, R3's own work about 0.03–0.07 ms) → correction 15 owner acceptance; fix round 1 perf re-run → correction 17 acceptance; each finding RED first.
- **Evidence.** [`docs/verification/mansion-r3-pr112/`](https://github.com/tanntran2000/Build-Settlement/tree/38e24c93761c5b0583dc65d6fc36195a3ded2895/docs/verification/mansion-r3-pr112) on branch `docs/mansion-design`, at `38e24c9` (240 files, SHA-256 239/239 verified from git archive).
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`):
  - Step 0: "Giao R3 Step 0"; "Duyệt cả 7 theo A";
  - Plan corrections: 12 "B: lệch mục tiêu"; 13 "Duyệt cả hai"; 14 "Đo nguyên nhân trước"; 15 "Chấp nhận, đi tiếp"; 16 "Duyệt sửa cả 4"; 17 "Chấp nhận, đi tiếp"; 18 "Sửa theo A";
  - G5 handoff: "báo vô T3 cho dot đọc đi"; "Smoke xong thì gửi G5 cho dot luôn";
  - Merge report: "Dot đã merg và xanh".
- **Disclosed.**
  - End Week perf: paired runs against R2's merged head `ac47c9c` show +0.57 ms median / +1.09 ms p95 Normal and +0.23 / +6.02 ms Easy at `eda80e7` (isolated `runMansionWeek` median 0.0046 / 0.0041 ms, owner rule ≤ 0.05 ms). The owner accepted this shift for R3 only; R-026 stays open (R2/R3 addendum `2ddda1a`), no threshold changed, and R4 measures against `3c956f7`.
  - Calibration values are TRIAL. Furniture prices are still TRIAL placeholders until calibration before R4.
  - Open playtest risks R-026, R-028, R-031 and new R-032 (the city-only Planning forecast ignores law terms; pre-existing, out of R3 scope). Smoke runs on Chromium only. 219 large files (CPU and heap profiles, traces, T3 settings backups) stay local, listed by SHA-256 in `builder/LOCAL-ONLY-ARTIFACTS.txt`.

## Mansion R2 (staff roles, Comfort, upkeep, room terms) — PR #111 G6 (2026-11-29 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** Mansion PR R2 of 4 is merged; the ruleset stays `tile-society-15` (no save-shape change). R3 waits for the owner.

- **Merge.** PR #111 (`Mansion R2: staff roles, Comfort, upkeep and room terms`) was merged under G5 at 2026-11-28T17:44:38Z (GitHub account `tanntran2000`; the owner reported "Dot đã merg và xanh").
  - Merge/main commit: `ac47c9cb9957e37a8e0cb2466b54fbf79a8c57fb` (parents `13cf5b1`, `bded79d`).
  - Accepted head: `bded79d6ccd0e4e97c11d3e98f22370485e827fd`. Base: `13cf5b1` (Mansion R1 #110 merged).
- **Trees.** The merge tree `1b9a6b1a892f188400379539a1806c31b90dc0d7` is identical to the accepted head tree `1b9a6b1a892f188400379539a1806c31b90dc0d7`. Claude checked this locally.
- **Main CI.** Quality Gate run [46172103364](https://github.com/tanntran2000/Build-Settlement/actions/runs/46172103364), job 141062597683 (push, checkout at the exact merge SHA), SUCCESS at 2026-11-28T18:02:55Z: 3,554 unit tests (163 files) and 452/452 Chromium smoke (16.2 min); the dependency audit reported 0 vulnerabilities.
- **Pre-merge, at `bded79d`:**
  - Claude Tester gates 1–7 exit 0 (154 architecture, 3,554 unit), full smoke 452/452 with `CI=1` on the first run (2026-11-28T16:25Z–17:08Z, smoke 38.9 min, quiet machine).
  - PR CI: quality-gate run 46169598146 SUCCESS (452 smoke, 19.7 min); claude-review pass.
  - Astra 6.2 high: round 1 at `a601047` FAIL (4 P2, 2 P3; thread `mcp:22f00934`) → correction 8; round 2 at `bded79d` PASS, 0 findings (thread `mcp:16ddc9f8`).
  - Builder (Sol 6.2 xhigh, `mcp:c544949a`): Step 0 HOLD → correction 7 (five owner answers); one fix round, each finding RED first; F3 perf HOLD → correction 9 CPU profile (same simulation work on base and head) → correction 10 owner acceptance.
- **Evidence.** [`docs/verification/mansion-r2-pr111/`](https://github.com/tanntran2000/Build-Settlement/tree/43d8dd602cc953397e2370f7fe95a25d719f77f0/docs/verification/mansion-r2-pr111) on branch `docs/mansion-design`, at `43d8dd6` (177 files, SHA-256 verified from git).
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`):
  - Step 0: "Giao R2 Step 0"; "Luôn hiện (Recommended)"; "Giữ giảm Combat (Recommended)"; "Phòng tự tác dụng (Recommended)"; "Gỡ ngay (Recommended)"; "Đo đủ 8 vai trò (Recommended)";
  - Plan corrections: 8 "Duyệt sửa cả 6"; 9 "Đo nguyên nhân trước"; 10 "Chấp nhận, đi tiếp";
  - Merge report: "Dot đã merg và xanh".
- **Disclosed.**
  - End Week perf: paired runs show +1.46 ms median / +4.98 ms p95 (Normal) against R1; the profile found no avoidable R2 overhead. The owner accepted this shift for R2 only; R-026 stays open, no threshold changed, and later PRs measure against `ac47c9c`.
  - Calibration: one retune (Accountant upkeep 9,500 → 6,400 bps); values are TRIAL. Furniture prices are still TRIAL placeholders until calibration before R4.
  - Open playtest risks R-026, R-028, R-031. Smoke runs on Chromium only. 148 large files (CPU profiles, traces, T3 settings backups) stay local, listed by SHA-256 in `builder/LOCAL-ONLY-ARTIFACTS.txt`.

## Mansion R1 (rooms core, first save upgrade v14 → v15) — PR #110 G6 (2026-11-28 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** Mansion PR R1 of 4 is merged; the ruleset is now `tile-society-15`. R2 waits for the owner.

- **Merge.** PR #110 (`feat: Mansion rooms core and v14 to v15 save upgrade (R1)`) was merged under G5 at 2026-11-28T10:38:43Z (GitHub account `tanntran2000`; the owner reported "Dot đã merg và xanh").
  - Merge/main commit: `13cf5b165c36872d1ac216e4a8a161b79f3fb7c5` (parents `8d37d16`, `02246aa`).
  - Accepted head: `02246aaef51ebe45c5c0508fdd3ef09764ed64ef`. Base: `8d37d16` (IMPORT-ALERT-01 #109 merged).
- **Trees.** The merge tree `7d6ba6d57c74132c2178a6e84b6f0ad8d573efc4` is identical to the accepted head tree `7d6ba6d57c74132c2178a6e84b6f0ad8d573efc4`. Claude checked this locally.
- **Main CI.** Quality Gate run [46136151320](https://github.com/tanntran2000/Build-Settlement/actions/runs/46136151320), job 140951799068 (push, checkout at the exact merge SHA), SUCCESS at 2026-11-28T10:57:39Z: 3,501 unit tests (160 files) and 450/450 Chromium smoke (17.4 min); the dependency audit reported 0 vulnerabilities.
- **Pre-merge, at `02246aa`:**
  - Claude Tester gates 1–7 exit 0 (154 architecture, 3,501 unit), full smoke 450/450 with `CI=1` on the first run (2026-11-28T09:18Z–10:01Z, 39.4 min, quiet machine).
  - PR CI: quality-gate run 46133285188 SUCCESS (450 smoke, 16.3 min); claude-review pass.
  - Astra 6.2 high, thread `mcp:98be5e79`: round 1 at `d306f68` FAIL (10 findings) → correction 4; round 2 at `b3d1278` FAIL (1 P1, 3 P2) → correction 5; round 3 at `b636564` FAIL (1 P2 carried, 1 P3) → AGENTS.md §4 HOLD → owner exception, correction 6; round 4 at `02246aa` PASS, 0 findings.
  - Builder (Sol 6.2 xhigh, `mcp:5934f9e4`): Step 0 HOLD → corrections 1–3 (decisions 1A 2A 4B 5A, hash pins and the standing hash rule); three fix rounds, each RED first; changed existing expectations listed with diffs in the evidence.
- **Evidence.** [`docs/verification/mansion-r1-pr110/`](https://github.com/tanntran2000/Build-Settlement/tree/ba4338530adc0cfbc15bba88d6e47ce14da42efa/docs/verification/mansion-r1-pr110) on branch `docs/mansion-design`, at `ba43385` (215 files, SHA-256 verified).
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`):
  - "Thiết kế phòng Mansion"; "Duyệt hết"; "Chọn A1 + S1"; "Ân hạn 8 tuần"; "Duyệt G1"; "Duyệt, giao R1";
  - Plan corrections: 1 "Duyệt 1A 2A 4B 5A"; 2 "Duyệt A"; 3 "Duyệt A + luật"; 4 "Duyệt sửa cả 10"; 5 "Duyệt sửa vòng 2"; 6 "Sửa thêm 1 vòng nhỏ";
  - Merge report: "Dot đã merg và xanh".
- **Disclosed.**
  - Astra failed three rounds; round 4 ran under the owner's one-round exception to AGENTS.md §4.
  - First save upgrade: v14 checkpoints upgrade on a copy at load; v1–v13 are still refused. Furniture prices are TRIAL placeholders until calibration before R4.
  - Open playtest risks R-026, R-028, R-031. Smoke runs on Chromium only. 74 large or long-path files and the T3 settings backup stay local, listed by SHA-256 in `builder/LOCAL-ONLY-ARTIFACTS.txt`.

## IMPORT-ALERT-01 (in-game import alert) — PR #109 G6 (2026-11-28 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** IMPORT-ALERT-01 is merged; it closes Astra's Money M3 round 2 P3. Nothing new starts until the owner picks the next item.

- **Merge.** PR #109 (`fix(ui): import alert for damaged checkpoints`) was merged under G5 at 2026-11-27T17:38:18Z (GitHub account `tanntran2000`; the owner reported "Dot đã merg và xanh").
  - Merge/main commit: `8d37d16ca24420987e6b1294257da13bcdefb5a2` (parents `bcd643f`, `d1753a4`).
  - Accepted head: `d1753a41e3c9c8ddcb12b651edc861de30290067`. Base: `bcd643f` (Money M3 #108 merged).
- **Trees.** The merge tree `17ba075806d8551634e9c3cea18e85b8f72ef59c` is identical to the accepted head tree `17ba075806d8551634e9c3cea18e85b8f72ef59c`. Claude checked this locally.
- **Main CI.** Quality Gate run [46043409603](https://github.com/tanntran2000/Build-Settlement/actions/runs/46043409603), job 140656555315 (push, checkout at the exact merge SHA), SUCCESS at 2026-11-27T18:01:05Z: 3,419 unit tests (154 files) and 435/435 Chromium smoke (20.8 min); the dependency audit reported 0 vulnerabilities.
- **Pre-merge, at `d1753a4`:**
  - Claude Tester gates 1–7 exit 0 (154 architecture, 3,419 unit), full smoke 435/435 with `CI=1` on the first run (2026-11-27T16:19Z–17:00Z, quiet machine).
  - PR CI: quality-gate run 46038453807 SUCCESS (435 smoke, 21.2 min); claude-review pass.
  - Astra 6.2 high, thread `mcp:95db7f92`: round 1 at `d1753a4` PASS, 0 findings.
  - Builder (Sol 6.2 xhigh, `mcp:82ded759`): Step 0 HOLD accepted within the WP allowlist (four existing lines were in-game imports of damaged files); RED on `bcd643f` failed only the two damaged-file cases; focused GREEN 104; gates 1–7 and full smoke 435/435.
- **Evidence.** [`docs/verification/import-alert-01-pr109/`](https://github.com/tanntran2000/Build-Settlement/tree/3ad239f44326b0786d2e8b0bacba95b009e65a6f/docs/verification/import-alert-01-pr109) on branch `docs/money-difficulty-design`, at `3ad239f`.
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`): "Fix import alert"; "Câu ngắn rõ (Recommended)"; "Duyệt, giao Builder"; merge report: "Dot đã merg và xanh".
- **Disclosed.**
  - Scope is the in-game Import checkpoint only; title-screen import and Continue keep their current alerts.
  - Open playtest risks R-026, R-028, R-031. Smoke runs on Chromium only. Large files and the T3 settings backup stay local, listed by SHA-256 in the evidence.

## Money M3 (home robbery card) — PR #108 G6 (2026-11-27 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** Money PR M3 of 3 is merged; the Money plan (M1–M3) is complete. Nothing new starts until the owner picks the next item.

- **Merge.** PR #108 (`feat: Money M3 home robbery card`) was merged under G5 at 2026-11-27T14:30:04Z (GitHub account `tanntran2000`; the owner reported "Dot đã merge, bạn kiểm tra G6").
  - Merge/main commit: `bcd643fcd66a787904989051b08e85e4304608a2` (parents `0b2b3a6`, `772e983`).
  - Accepted head: `772e98305c0efbe4fe107ca2c5245d7529c47559`. Base: `0b2b3a6` (Money M2 #107 merged).
- **Trees.** The merge tree `0ac0120539e03a9a1ed2e1ab05ce7dbc63428095` is identical to the accepted head tree `0ac0120539e03a9a1ed2e1ab05ce7dbc63428095`. Claude checked this locally.
- **Main CI.** Quality Gate run [46016483284](https://github.com/tanntran2000/Build-Settlement/actions/runs/46016483284), job 140564822807 (push, checkout at the exact merge SHA), SUCCESS at 2026-11-27T14:47:02Z: 3,419 unit tests (154 files) and 430/430 Chromium smoke (15.6 min); the dependency audit reported 0 vulnerabilities.
- **Pre-merge, at `772e983`:**
  - Claude Tester gates 1–7 exit 0 (154 architecture, 3,419 unit), full smoke 430/430 with `CI=1` on the first run (2026-11-27T13:10Z–13:55Z, quiet machine).
  - PR CI: quality-gate run 46011428162 SUCCESS (430 smoke, 17.5 min); claude-review pass.
  - Astra 6.2 high, thread `mcp:1f734c65`: round 1 at `57c0cbe` FAIL (2 P1 lost End Week export check and partial Market matcher; 4 P2 card above Money soft-lock, At risk understated after a donation, End Week timing not shown, gates not quiet) → correction 14; round 2 at `772e983` PASS (1 P3).
  - Builder (Sol 6.2 xhigh, `mcp:ab05d32b`): Step 0 HOLD → correction 12 (robbery values, Easy safe amount doubled, Money above the safe amount held while a card waits); M3.2 HOLD → correction 13 (checkpoint text after autosave); calibration measurement only (Good Normal 5 % first above safe at W15 with 3–4 robberies in 40 weeks); isolated no-draw End Week cost 0.0001 ms, under the 0.05 ms owner rule.
- **Evidence.** [`docs/verification/money-pr108/`](https://github.com/tanntran2000/Build-Settlement/tree/9f743028aa8e5d3e0a9f7625de22f3b3bcb3b73d/docs/verification/money-pr108) on branch `docs/money-difficulty-design`, at `9f74302`.
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`):
  - "Thiết kế Money"; "Duyệt thiết kế"; "Thẻ khủng hoảng có lựa chọn (Recommended)"; "Duyệt, giao M1"; "Start M3 Step 0";
  - Plan corrections: 12 "Duyệt bộ số (Recommended)", "Easy an toàn gấp đôi", "Khóa phần bị đe dọa (Recommended)", "Duyệt tất cả (Recommended)"; 13 "Duyệt sửa 1 dòng (Recommended)"; 14 "Từ chối file lỗi (Recommended)", "Hiện số của thẻ (Recommended)", "Đo riêng rồi chấp nhận (Recommended)", "Duyệt sửa (Recommended)";
  - Merge report: "Dot đã merge, bạn kiểm tra G6".
- **Disclosed.**
  - Astra failed once before the PASS. Correction 14 changed one earlier owner decision: the v14 reader now refuses a robbery card above Money ("keep the reader as it is" in correction 12); no ruleset bump, no existing save affected.
  - Builder smoke at `57c0cbe` and `772e983` first ran 426/427 and 429/430 (fulfillment case `character-life-navigation.spec.ts:225` at its existing 60 s timeout), unchanged retries passed (50.2 s, 57.1 s); Claude's run and both CI runs passed first time. No timeout changed.
  - The evidence branch has an empty commit `12fb40e` before `9f74302` (an index list written with CRLF was ignored); `9f74302` holds all 210 files.
  - Easy still has more robberies than Normal with the doubled safe amount (197 vs 165 per 1,800 closes); measurement only, no retune.
  - Open: Astra R2 P3, a refused current-version import shows the existing old-version alert; playtest risks R-026, R-028 (fulfillment smoke case up to 57.1 s of its 60 s timeout), R-031. Smoke runs on Chromium only. Large files and the T3 settings backup stay local, listed by SHA-256 in the evidence.

## Money M2 (Player Money purse, weekly levy, donations) — PR #107 G6 (2026-11-27 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** Money PR M2 of 3 is merged. Next in queue: M3 (home robbery), only when the owner starts it.

- **Merge.** PR #107 (`Money M2: Player Money purse, weekly levy and donations`) was merged under G5 at 2026-11-27T03:51:54Z (GitHub account `tanntran2000`; the owner reported "Dot đã merge và xanh, bạn kiểm tra G6").
  - Merge/main commit: `0b2b3a6088d003301d48b460202327fb53546ede` (parents `f1fac94`, `f97b5be`).
  - Accepted head: `f97b5be31afbc3de02190a38c6c4075eb56d6194`. Base: `f1fac94` (Money M1 #106 merged).
- **Trees.** The merge tree `75ec12d1a9c537f5e9788ac0ec52d3ff68db620c` is identical to the accepted head tree `75ec12d1a9c537f5e9788ac0ec52d3ff68db620c`. Claude checked this locally.
- **Main CI.** Quality Gate run [45936615604](https://github.com/tanntran2000/Build-Settlement/actions/runs/45936615604), job 140301178644 (push, exact merge SHA), SUCCESS at 2026-11-27T04:13:47Z: 3,383 unit tests (151 files) and 422/422 Chromium smoke (20.0 min); the dependency audit reported 0 vulnerabilities.
- **Pre-merge, at `f97b5be`:**
  - Claude Tester gates 1–7 exit 0 (154 architecture, 3,383 unit), full smoke 422/422 with `CI=1` on the first run (2026-11-27T02:27Z–03:10Z).
  - PR CI: quality-gate run 45932745215 SUCCESS (422 smoke, 15.8 min); claude-review pass.
  - Astra 6.2 high, thread `mcp:d0ae99b3`: round 1 at `546c48b` FAIL (3 P1 loose matchers/freeze copy/placement Gold, 6 P2 incl. panel cost ignoring donations, 1 P3 `levyMoneyBps` 0 divisor) → correction 10; round 2 at `fa66b59` FAIL (1 P1 lost fractional Easy report check) → correction 11; round 3 at `f97b5be` PASS (0 findings).
  - Builder (Sol 6.2 xhigh, `mcp:4cd8ccd3`): Step 0 HOLD → correction 8; retune HOLD → correction 9 (levy penalty 1.2 points per % above 2 %); calibration round 3 met 13/13 targets (Good Normal 10 % below Happiness 30 at W16; 5 % minimum 79; 15 Money at 5 % W12 Normal, W6 Easy).
- **Evidence.** [`docs/verification/money-pr107/`](https://github.com/tanntran2000/Build-Settlement/tree/85f69cca261fc7ecb6ea1680812b417966c67954/docs/verification/money-pr107) on branch `docs/money-difficulty-design`, at `85f69cc`.
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`):
  - "Thiết kế Money"; "Duyệt thiết kế"; "Duyệt, giao M1"; "Start M2 Step 0";
  - Plan corrections: 8 "Chỉ bù phạt levy (Recommended)", "Easy: 2 Money → 1 Gold (Recommended)", "Luôn hoàn vào Money (Recommended)", "Duyệt tất cả (Recommended)"; 9 "1,2 điểm mỗi % (Recommended)", "Happiness dưới 30 (Recommended)", "Duyệt 1 điểm/Gold, tối đa 2 (Recommended)", "Đúng khung thì commit (Recommended)"; 10 "Sửa cả 9 (Recommended)", "Sửa luôn trong M2 (Recommended)"; 11 "tiếp tục đi";
  - Merge report: "Dot đã merge và xanh, bạn kiểm tra G6".
- **Disclosed.**
  - Astra failed twice before the PASS. Correction 11's "tiếp tục đi" came after Tân closed the dialog; it was taken as approval of the recommended test-only fix.
  - Builder smoke at `f97b5be` first ran 421/422 (fulfillment case `character-life-navigation.spec.ts:225` at its existing 60 s timeout), full retry 422/422; Claude's run and both CI runs passed first time. No timeout changed.
  - Bundle 178,080 B gzip and End Week timings carried from earlier heads under corrections 10–11 (later diffs touch only UI, the profile validator and tests).
  - Open playtest risks: R-026, R-028 (fulfillment smoke case near its 60 s timeout), R-031. Smoke runs on Chromium only. Large files and the T3 settings backup stay local, listed by SHA-256 in the evidence.

## Money M1 (difficulty Normal/Easy, purse shape, Gold retune) — PR #106 G6 (2026-11-26 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** Money PR M1 of 3 is merged. Next in queue: M2 (purse, levy, donation, Money spending), only when the owner starts it.

- **Merge.** PR #106 (`Money M1: difficulty Normal/Easy, purse shape and Gold retune`) was merged under G5 at 2026-11-26T11:45:22Z (GitHub account `tanntran2000`; the owner reported "Dot đã merge và xanh, bạn kiểm tra G6").
  - Merge/main commit: `f1fac9498f47fc7be8f6498ee3321800e14f2894` (parents `ab83228`, `21956b6`).
  - Accepted head: `21956b639f0f4a302968008f01bbea0654ed5438`. Base: `ab83228` (P7-B B4 #105 merged).
- **Trees.** The merge tree `7c8f6cb1b85a2193358bbab86d43f3c7d807cd50` is identical to the accepted head tree `7c8f6cb1b85a2193358bbab86d43f3c7d807cd50`. Claude checked this locally.
- **Main CI.** Quality Gate run [45813424193](https://github.com/tanntran2000/Build-Settlement/actions/runs/45813424193), job 139886881731 (push, exact merge SHA), SUCCESS at 2026-11-26T12:03:41Z: 3,319 unit tests (147 files) and 419/419 Chromium smoke (16.8 min); the dependency audit reported 0 vulnerabilities.
- **Pre-merge, at `21956b6`:**
  - Claude Tester gates 1–7 exit 0 (154 architecture, 3,319 unit), full smoke 419/419 with `CI=1` on the first run (2026-11-26T09:18Z–11:02Z).
  - PR CI: quality-gate run 45806946795 SUCCESS (419 smoke, 20.0 min); claude-review pass.
  - Astra 6.2 high, thread `mcp:75a46f91`: round 1 FAIL (2 P1 loose refusal/diagnostic tests, 2 P2 Easy storage/health forecasts) → correction 6; round 2 at `3f1467a` FAIL (P2 Warehouse worker released mid-week, P2 Normal forecast changes, P3 `?` characters in Builder evidence) → correction 7; round 3 at `21956b6` PASS.
  - Builder (Sol 6.2 xhigh, `mcp:23b5599d`): retune HOLDs answered by corrections 1–5; calibration hit all 18 cells (Normal/Easy × Good/Average/Bad × seeds 2026–2028).
- **Evidence.** [`docs/verification/money-pr106/`](https://github.com/tanntran2000/Build-Settlement/tree/43057d3efd98dca747b5da3b338c84ae32df8beb/docs/verification/money-pr106) on branch `docs/money-difficulty-design`, at `43057d3`.
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`):
  - "Thiết kế Money"; "Duyệt thiết kế"; "Duyệt, giao M1";
  - Plan corrections: 1 "Duyệt đề xuất (Recommended)", "Duyệt, giữ chỗ cũ (Recommended)", "Cho phép chỉnh luật nhỏ", "Duyệt 2 bước (Recommended)"; 2 "Duyệt sửa (Recommended)"; 3 "Duyệt cả 4 (Recommended)"; 4 "Duyệt, làm tiếp (Recommended)"; 5 "Duyệt cả 2 (Recommended)"; 6 "Duyệt sửa cả 4 (Recommended)"; 7 "Sửa luôn trong M1", "Chấp nhận (Recommended)";
  - Merge report: "Dot đã merge và xanh, bạn kiểm tra G6".
- **Disclosed.**
  - Astra failed twice before the PASS. Normal storage and Hospital forecasts now match End Week in more saves than before (owner accepted, correction 7); the simulation result on Normal is unchanged.
  - Claude's gate 5 symlink case took 3,535,679 ms (Builder run 94 ms) while a folder walk ran at the same time; it passed 154/154.
  - Open playtest risks: R-028 (fulfillment smoke case near its 60 s timeout), R-029 (scripted calibration routes), R-030 (7.5 Gold upkeep on an idle extractor), R-031 (storage preview runs a full End Week clone per refresh, fold into the R-026 perf WP). Smoke runs on Chromium only. Large files and Playwright artifact folders stay local, listed by SHA-256 in the evidence.

## P7-B PR B4 (servant wages, contracts, obedience, notices) — PR #105 G6 (2026-11-25 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** P7-B PR B4 of 4 is merged; P7-B (B1–B4) is complete. Next in queue: the Player Money purse design (owner idea, 2026-11-25).

- **Merge.** PR #105 (`feat: P7-B B4 servant wages, contracts, obedience and notices`) was merged under G5 at 2026-11-25T14:35:31Z (GitHub account `tanntran2000`; the owner reported "Dot đã merge và xanh, bạn kiểm tra G6").
  - Merge/main commit: `ab83228df9ee1c70f97c634324c3202e2def0ea0` (parents `9582183`, `90519b6`).
  - Accepted head: `90519b682846de9ad336c30db53f4b0b07afb2a2`. Base: `9582183` (B3 #104 merged).
- **Trees.** The merge tree `b138254d44b76e3b2c8c6eb853449608a3bbc094` is identical to the accepted head tree. Claude checked this locally.
- **Main CI.** Quality Gate run [45635752204](https://github.com/tanntran2000/Build-Settlement/actions/runs/45635752204), job 139280589815 (push, exact merge SHA), SUCCESS at 2026-11-25T14:59:34Z: 3,286 unit tests (143 files) and 417/417 Chromium smoke (22.1 min); the dependency audit step passed.
- **Pre-merge, at `90519b6`:**
  - Claude Tester gates 1–7 exit 0 (154 architecture, 3,286 unit), full smoke 417/417 with `CI=1` (2026-11-25T13:13:10Z–13:53:40Z).
  - PR CI: quality-gate run 45628443809 SUCCESS (417 smoke, 20.5 min); claude-review pass.
  - Astra 6.2 high, thread `mcp:f398fe81`: round 1 at `15cfc2c` FAIL (1 P1 loose History matcher, 1 P2 scalar expectation outside correction 24, 1 P3 R-026) → corrections 25–26; round 2 at `90519b6` PASS.
  - Builder (Sol 6.2 xhigh, `mcp:ba0fb2cd`): Step 0 HOLD → correction 21; HOLDs answered by corrections 22, 23, 24 and 26; one smoke run cut by Windows sleep, retried 417/417 on the same head.
  - Measurements at `15cfc2c` (later commits test-only): bundle 173.844 kB gzip (+3.98 kB vs main); largest save 294,186 bytes; no consistent added End Week cost.
  - Road balance (seed 2026, 40 weeks): every road ends near 0 Gold (city about −2.6 Gold a week); servant-first 27 % above build-first.
- **Evidence.** [`docs/verification/p7b-pr105/`](https://github.com/tanntran2000/Build-Settlement/tree/881402f74f46432d5075c089390fc30cde816ef5/docs/verification/p7b-pr105) on branch `docs/p7-npc-design`, at `881402f`.
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`):
  - "Start B4 Step 0";
  - Plan corrections: 21 "Gold của city (Recommended)", "Cô ấy mang đồ đi (Recommended)", "Làm tròn lên 1 Gold (Recommended)", "Duyệt tất cả (Recommended)"; 22 "Duyệt 2 chỗ sửa (Recommended)"; 23 "Duyệt sửa locator (Recommended)"; 24 "Duyệt + cho sửa kỳ vọng nhỏ (Recommended)"; 25 "Duyệt sửa test (Recommended)", "Không, giữ HOLD"; 26 "Duyệt patch P2 (Recommended)";
  - Merge report: "Dot đã merge và xanh, bạn kiểm tra G6".
- **Disclosed.**
  - Astra round 1 failed before the PASS; the owner refused to ratify one Builder test change (correction 25) and approved a stricter replacement (correction 26).
  - R-026 (End Week over 50 ms at 100 NPCs, main and B4) is still open. Smoke runs on Chromium only. Large files, Playwright artifact folders and long paths stay local, listed by SHA-256 in the evidence.

## P7-B PR B3 (buy, hire, live auction, sell, release) — PR #104 G6 (2026-11-25 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** P7-B PR B3 of 4 is merged; B4 (wages, contracts, obedience, notices) waits for the owner to start its Step 0.

- **Merge.** PR #104 (`feat: P7-B B3 buy, hire, live auction, sell and release`) was merged under G5 at 2026-11-25T02:58:53Z (GitHub account `tanntran2000`; the owner reported "Dot đã merge và xanh, bạn kiểm tra G6").
  - Merge/main commit: `95821832a8c95988c3203b4c38f5f9ae665978e9` (parents `b184357`, `15f8c02`).
  - Accepted head: `15f8c0224b4e398df3220c533bee404a08ca5fb3`. Base: `b184357` (B2 #103 merged).
- **Trees.** The merge tree `83c11b3a8362be1c1c69f632808c76a0c101caa8` is identical to the accepted head tree. Claude checked this locally.
- **Main CI.** Quality Gate run [45536735794](https://github.com/tanntran2000/Build-Settlement/actions/runs/45536735794), job 138945072517 (push, exact merge SHA), SUCCESS at 2026-11-25T03:20:33Z: 3,264 unit tests (142 files) and 415/415 Chromium smoke (19.9 min). The dependency audit passed (0 vulnerabilities).
- **Pre-merge, at `15f8c02`:**
  - Claude Tester gates 1–7 exit 0 (3,264 unit), full smoke 415/415 with `CI=1` (2026-11-25T01:47:26Z–02:31:43Z). A first run at the same head had 414/415 ("fulfillment states match strip and report" hit its 60 s timeout); paired main-vs-B3 timing showed the case takes 56–60 s on both, so it is machine load (R-028). No timeout changed.
  - PR CI: quality-gate run 45533678434 SUCCESS (415 smoke, 19.6 min); claude-review run 45533678436 pass.
  - Astra 6.2 high, thread `mcp:fd8900de`: rounds 1–3 FAIL (fixed by corrections 14, 16–20); round 4 at `15f8c02` PASS, no new findings.
  - Builder (Sol 6.2 xhigh, `mcp:20680f03`): Step 0 HOLD → correction 12; HOLDs answered by corrections 13, 17, 18, 19; smoke 414/415 with one timeout during a recorded Windows sleep.
  - Measurements: bundle 169.863 kB gzip (+11.44 kB vs main); largest save 293,842 bytes; full-market End Week about +1 ms, accepted by the owner under R-026 (correction 15).
- **Evidence.** [`docs/verification/p7b-pr104/`](https://github.com/tanntran2000/Build-Settlement/tree/71c67902404944383d252ba8e19db8eebeea2c34/docs/verification/p7b-pr104) on branch `docs/p7-npc-design`, at `71c6790`. Risk register `38a9367` on `docs/playtest-risk-register` (R-026 B3 addendum, R-027, R-028).
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`):
  - "Start B3 Step 0";
  - Plan corrections: 12 "Duyệt v13 (Recommended)", "Duyệt lưu cả 2 (Recommended)", "Duyệt tất cả (Recommended)", "Yêu cầu kiểm replay đầy đủ"; 13 "Duyệt sửa test (Recommended)"; 14 "Sửa cả 11 (Recommended)", "Ghi Rút lui vào dãy trả giá (Recommended)"; 15 "Chấp nhận, ghi vào R-026 (Recommended)"; 16 "Sửa cả 4 (Recommended)", "Ghi sổ rủi ro, không chặn B3 (Recommended)"; 17 "Duyệt sửa kiểu + fixture (Recommended)"; 18 "Duyệt + cho sửa kiểu nhỏ (Recommended)"; 19 "Duyệt sửa 2 fixture (Recommended)"; 20 "Duyệt sửa helper (Recommended)";
  - Merge report: "Dot đã merge và xanh, bạn kiểm tra G6".
- **Disclosed.**
  - Astra rounds 1–3 failed before the PASS; Builder typecheck HOLDs hit the two-attempt rule twice (corrections 17–18).
  - Hand-edited saves that rewrite a whole legal history, or use a custom resident id, still load (R-027, owner stop rule).
  - The fulfillment smoke case is now close to its 60 s timeout on this machine, on main too (R-028).
  - R-026 (End Week over 50 ms at 100 NPCs) is still open. Smoke runs on Chromium only. Large files, Playwright artifact folders and long paths stay local, listed by SHA-256 in the evidence.

## P7-B PR B2 (seeded NPC generator, homes, no starter NPCs) — PR #103 G6 (2026-11-24 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** P7-B PR B2 of 4 is merged; B3 (buy, hire, auction, sell) is next.

- **Merge.** PR #103 (`feat(core): P7-B B2 seeded npc generator, homes and no starter npcs`) was merged under G5 at 2026-11-24T08:14:30Z (GitHub account `tanntran2000`; the owner reported "dot dã merg và xanh").
  - Merge/main commit: `b184357d235d164478584e36b96d063551124e66` (parents `f73595b`, `7ac9ad0`).
  - Accepted head: `7ac9ad0a15d9d0247879b718d464f0813de149dc`. Base: `f73595b` (B1 #102 merged).
- **Trees.** The merge tree `961567de7ef638861a55a42589be203037e123c9` is identical to the accepted head tree. Claude checked this locally.
- **Main CI.** Quality Gate run [45354399138](https://github.com/tanntran2000/Build-Settlement/actions/runs/45354399138), job 138308503462 (push, exact merge SHA), SUCCESS at 2026-11-24T08:35:13Z: 3,204 unit tests and 409/409 Chromium smoke (19.0 min). The dependency audit passed.
- **Pre-merge, at `7ac9ad0`:**
  - Claude Tester gates 1–7 exit 0 (3,204 unit, 137 files), full smoke 409/409 with `CI=1` (2026-11-24T07:05:16Z–07:42:08Z); also 409/409 at `63cbdca`.
  - Astra 6.2 high, thread `mcp:20b35a4a`: round 1 at `63cbdca` FAIL (4 P1, 3 P2, 2 P3; 112/112 paths match the approved bytes); round 2 at `7ac9ad0` PASS, P0–P3 all 0.
  - Builder (Sol 6.2 xhigh, `mcp:e5c3149a`): Step 0 HOLD (457 replacements in 90 files); HOLDs answered by corrections 8–10; 7/7 mutation probes caught in correction 11; smoke 409/409.
  - Performance: 100-NPC End Week misses 50 ms on main and B2 alike; B2's added warm cost is within noise (paired +1.21 ms vs 4.68 ms); recorded under R-026 (risk register `3016302`).
- **Evidence.** [`docs/verification/p7b-pr103/`](https://github.com/tanntran2000/Build-Settlement/tree/5d20146a79dcf2221633ab4e75c19d7d3f11ec11/docs/verification/p7b-pr103) on branch `docs/p7-npc-design`, at `5d20146`.
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`):
  - "Start B2 Step 0";
  - Plan corrections: 7 "Duyệt, đổi Briala (Recommended)", "Tạo lại chỗ cũ (Recommended)", "Cho chạy npm ci (Recommended)"; 8 "Duyệt 3 chỗ sửa (Recommended)"; 9 "Duyệt 23 chỗ (Recommended)"; 10 "Sửa test + đo so sánh (Recommended)"; 11 "Sửa cả 9 (Recommended)";
  - Merge report: "dot dã merg và xanh bạn có thể kiểm tra".
- **Disclosed.**
  - The assigned worktree and four other T3 worktrees were removed externally during Step 0; recreated from main with one `npm ci` (owner-approved).
  - Step 0 missed three packet defects and 23 cross-package/test fixes (corrections 8–9); Astra round 1 failed before the PASS. Smoke runs on Chromium only.
  - Playwright artifact folders stay local (Windows path length), listed by SHA-256 in the evidence.
  - R-026 (End Week over 50 ms at 100 NPCs, cold and some warm ticks) is still open.

## P7-B PR B1 (ring 4, estates and acquisition buildings) — PR #102 G6 (2026-11-24 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** P7-B PR B1 of 4 is merged; B2 (generator, homes, no starter NPCs) is at Step 0.

- **Merge.** PR #102 (`feat(core): P7-B B1 ring 4, estates and acquisition buildings`) was merged under G5 at 2026-11-24T01:06:12Z (GitHub account `tanntran2000`; dot reported the merge in T3 thread `mcp:f972da44`).
  - Merge/main commit: `f73595b449db84b988d44a44cd33620efca9ecad` (parents `27f4dc2`, `7e1aca4`).
  - Accepted head: `7e1aca45e35be17772ff770c3a4595c8213b0d3b`. Base: `27f4dc2` (P7-A complete).
- **Trees.** The merge tree `fd04e1f2d7f6f47270a2e7ac82d18b68729a6372` is identical to the accepted head tree. Claude checked this locally.
- **Main CI.** Quality Gate run [45302456754](https://github.com/tanntran2000/Build-Settlement/actions/runs/45302456754), job 138138070115 (push, exact merge SHA), SUCCESS at 2026-11-24T01:27:46Z: 3,136 unit tests and 407/407 Chromium smoke (19.8 min). The dependency audit passed (0 vulnerabilities).
- **Pre-merge, at `7e1aca4`:**
  - Claude Tester gates 1–7 exit 0 (3,136 unit, 135 files), full smoke 407/407 with `CI=1` (2026-11-19T14:58:43Z–15:36:52Z); also 407/407 at `ced2f88`.
  - PR CI: quality-gate run 44557388223 success; claude-review success (its one comment flagged the evidence-link placeholder, fixed in the PR body before merge).
  - Astra 6.2 high, thread `mcp:52dcab3f`: round 1 at `ced2f88` FAIL (P2 Hall cap literal in code ×3, P3 test name); round 2 at `7e1aca4` PASS, P0–P3 all 0.
  - Builder (Sol 6.2 xhigh, `mcp:81ca277a`): Step 0 HOLD (157 replacements); HOLDs answered by corrections 2–4; first full smoke 351/407 (report helper missed `householdUpkeep`, correction 5); then 407/407 at `ced2f88` and `7e1aca4`.
- **Evidence.** [`docs/verification/p7b-pr102/`](https://github.com/tanntran2000/Build-Settlement/tree/5b6ae7b2e7c2c808d0f5124d3c2ef551b3f6bb96/docs/verification/p7b-pr102) on branch `docs/p7-npc-design`, at `5b6ae7b`.
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`):
  - "Duyệt P7-B"; "Duyệt, giao B1";
  - Plan corrections: 1 "Duyệt, Hall tối đa 2"; 2 "Duyệt 2 chỗ sửa"; 3 "Chi phí riêng"; 4 "Duyệt 9 chỗ"; 5 "Duyệt sửa helper (Recommended)", "Sửa trong B1 (Recommended)"; 6 "Sửa cả 2 (Recommended)";
  - Merge report: "Dot đã merg đang theo doi CI hậu kiểm".
- **Disclosed.**
  - Six plan corrections were needed during B1; Step 0 missed the immigration/liquidity effect of new upkeep and the e2e report helper (lessons carried into the B2 Step 0 brief).
  - Astra round 1 failed before the PASS. Smoke runs on Chromium only.
  - R-026 (cold first END_WEEK tick over 50 ms) is still open.

## P7-A PR C (NPC sheet UI) — PR #101 G6 (2026-11-19 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** P7-A PR C of 3 is merged. **P7-A (NPC core) is complete:** PR A #99, PR B #100, PR C #101.

- **Merge.** PR #101 (`P7-A PR C: NPC sheet UI (Profile, Skills, 18+, History) and NPC life report rows`) was merged under G5 at 2026-11-19T03:47:18Z (GitHub account `tanntran2000`; dot or the owner per AGENTS.md G5).
  - Merge/main commit: `27f4dc2e0ea6ed4f12e79fab6366d11fb555551b` (parents `305d9ea`, `952985c`).
  - Accepted head: `952985c4fafaffeee44a4eb8932c178858659a40`. Base: `305d9ea` (PR B merge).
- **Trees.** The merge tree `a0ea6329441e75df363b356052528f1426233281` is identical to the accepted head tree. Claude checked this locally.
- **Main CI.** Quality Gate run [44453862422](https://github.com/tanntran2000/Build-Settlement/actions/runs/44453862422), job 135324047965 (push, exact merge SHA), SUCCESS at 2026-11-19T04:07:42Z: 3,081 unit tests (132 files) and 403/403 Chromium smoke (18.6 min). The dependency audit passed.
- **Pre-merge, at `952985c`:**
  - Claude Tester gates 1–7 exit 0, and full smoke 403/403 with `CI=1` (2026-11-19T02:07:07Z–02:51:25Z); also 403/403 at `8138051` and `f1dc182`.
  - CI 44441824332: success (audit pass, 3,081 unit, 403 smoke).
  - Astra: round 1 (Astra 6.2 max, `mcp:eae84223`, `8138051`) FAIL, P1 ×2 partial matchers, P3 ×1; round 2 (Astra 6.2 high, `mcp:0ecfac15`, `f1dc182`) PASS; round 3 (same thread, `952985c`) PASS, rebased commits match their originals patch for patch.
  - Builder: Step 0 HOLD (E01–E46, correction 8); C1 HOLD at E46 (correction 9); C2 smoke 399/403, focus ring (correction 10); fix round 1 403/403 (Sol 6.2 max, `mcp:53f8c535`); fix round 2 exact assertions, 14/14 mutation probes caught (Sol 6.2 xhigh, `mcp:a8572ca6`).
  - Rebase onto main (correction 12): `133d1f0`, `8138051`, `f1dc182` became `240b32b`, `1993213`, `952985c`; tree unchanged.
- **Evidence.** [`docs/verification/p7a-pr101/`](https://github.com/tanntran2000/Build-Settlement/tree/8d6c0d9d18b83c107da824cad9d783e12048e1f5/docs/verification/p7a-pr101) on branch `docs/p7-npc-design`, at `8d6c0d9`.
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`):
  - "trong lúc chờ thì bắt đầu chuẩn bị PR C đi";
  - Plan corrections: 7 "As written (Recommended)"; 8 "Approve D1 as listed (Recommended)", "Approve D2 as proposed (Recommended)", "Stack on PR B now (Recommended)"; 9 "Approve E46 fix (Recommended)"; 10 "Panel not a tab stop (Recommended)"; 11 "Open PR C as is (Recommended)" (replaced); 12 "Rebase PR C onto main";
  - Models: "sau đợt này đổi model lại Builder: Sol 6.2 extra high fast Reviewer: Astra 6.2 high fast";
  - Merge report: "đã merg và xanh".
- **Disclosed.**
  - Correction 11 (open without rebase) was Claude's mistake: main's branch protection is strict, so the PR showed BEHIND; replaced by correction 12.
  - Astra round 1 failed before the PASS. Smoke runs on Chromium only.
  - R-026 (cold first END_WEEK tick over 50 ms, also on main) is still open; perf work package not started.

## P7-A PR B (NPC weekly rules) — PR #100 G6 (2026-11-19 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** P7-A PR B of 3 is merged; PR C (NPC sheet UI, built and reviewed on `feat/p7a-npc-sheet`) follows after moving onto this main.

- **Merge.** PR #100 (`P7-A PR B: NPC weekly rules`) was merged under G5 at 2026-11-19T01:32:55Z (GitHub account `tanntran2000`; dot or the owner per AGENTS.md G5).
  - Merge/main commit: `305d9eac53e7843a95c9cea89c6e63d381fc0851` (parents `dac6040`, `b94d308`).
  - Accepted head: `b94d3083dd71722f329b1bf444fa9dec9b0fd309`. Base: `dac6040`.
- **Trees.** The merge tree `947f604e17427d916e1ef0e21083dbc2f72920b6` is identical to the accepted head tree. Claude checked this locally.
- **Main CI.** Quality Gate run [44437730332](https://github.com/tanntran2000/Build-Settlement/actions/runs/44437730332), job 135270687177 (push, exact merge SHA), SUCCESS at 2026-11-19T01:52:19Z: 3,074 unit tests (131 files) and 387/387 Chromium smoke (17.7 min). The dependency audit passed.
- **Pre-merge, at `b94d308`:**
  - Claude Tester gates 1–7 exit 0, and full smoke 387/387 with `CI=1`.
  - CI 44219449060: attempt 1 failed only at npm audit (picomatch GHSA-fc5q-39xc-vjpf, then unpatched); the advisory was withdrawn at 2026-11-18T15:38:56Z; attempt 2 success. No code, lockfile or CI change.
  - Astra: round 1 (`mcp:423260a6`, `cf94804`) FAIL, P2 END_WEEK budget; round 2 (`mcp:eae84223`, Astra 6.2) FAIL, P2 cold first tick; round 3 PASS after correction 6.
  - Builder: Step 0 HOLD (E01–E09, W01; correction 4); perf profile; fix round 1 `b94d308` (correction 5, redundant clone removed); clean cold-start check (Sol 6.2, `mcp:53f8c535`).
- **Evidence.** [`docs/verification/p7a-pr100/`](https://github.com/tanntran2000/Build-Settlement/tree/38e475ece11c7a59686bf71da419b5c7a126e15d/docs/verification/p7a-pr100) on branch `docs/p7-npc-design`, at `38e475e`.
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`):
  - "Giao Builder B";
  - Plan corrections: 4 "Approve D1–D4 as written (Recommended)"; 5 "Remove the extra clone (Recommended)"; 6 "chấp nhận làm tối ưu sau nhưng trước khi đó hãy nên lưu lại thông tin các lỗi và lý do cần tối ưu";
  - Perf: "Profile base vs head (Recommended)"; "Clean cold-start check (Recommended)";
  - CI: "Wait a few days, then decide (Recommended)"; "bạn có thể tự kiểm tra và vá lỗi này ko?".
- **Disclosed.**
  - The cold first END_WEEK tick after a load misses the 50 ms budget on main too (median 57.03 ms main vs 58.16 ms head). Accepted for PR B, not fixed: R-026 in the playtest risk register (`dd382ea`, branch `docs/playtest-risk-register`); separate perf work package after P7-A.
  - Astra rounds 1 and 2 failed before the PASS; CI attempt 1 failed on the since-withdrawn advisory.

## P7-A PR A (NPC life data and state) — PR #99 G6 (2026-11-17 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** P7-A PR A of 3 is merged; PR B (weekly rules) and PR C (NPC sheet UI) follow.

- **Merge.** PR #99 (`P7-A PR A: NPC life data and state`) was merged under G5 at 2026-11-17T13:50:27Z (GitHub account `tanntran2000`; dot or the owner per AGENTS.md G5).
  - Merge/main commit: `dac604054d7cbbf14a0a42209a3ff560380f2956` (parents `753e450`, `5612451`).
  - Accepted head: `56124513aef2d85de128fe76bf3001654290c1c0`. Base: `753e450`.
- **Trees.** The merge tree `d2f31706d77d308a310b61857a8b293a898280e7` is identical to the accepted head tree. Claude checked this locally.
- **Main CI.** Quality Gate run [44096764229](https://github.com/tanntran2000/Build-Settlement/actions/runs/44096764229), job 134085813040 (push, exact merge SHA), SUCCESS at 2026-11-17T14:10:20Z: 3,031 unit tests (130 files) and 387/387 Chromium smoke (18.2 min). The dependency audit reports 0 vulnerabilities.
- **Pre-merge, at `5612451`:**
  - Claude Tester gates 1–7 exit 0, and full smoke 387/387 with `CI=1`.
  - CI 44083910462 success.
  - Astra (thread `mcp:423260a6`): round 1 FAIL (P1 an unapproved final newline in `society.test.ts:107`), owner approved it as E54, round 2 PASS, no P0–P3.
  - Builder (thread `mcp:623b070d`): Step 0 HOLD (E01–E50); A2 HOLD (E51–E53 city hashes); A3 HOLD (first smoke 384/387 during a 43-minute Windows sleep; matched base/head comparison all PASS; approved full rerun 387/387).
- **Evidence.** [`docs/verification/p7a-pr99/`](https://github.com/tanntran2000/Build-Settlement/tree/9fddc48bdb6cd957b9770f21aa27cbc922ee44e9/docs/verification/p7a-pr99) on branch `docs/p7-npc-design`, at `9fddc48`.
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`):
  - "Duyệt P7-A"; "Duyệt, giao Builder A";
  - Plan corrections: 1 "Approve all 4 (Recommended)"; 2 "Approve E51–E53"; 3 "Approve it as E54 (Recommended)";
  - Smoke: "Approve baseline comparison (Recommended)"; "Approve full smoke rerun (Recommended)".
- **Disclosed.**
  - The first full smoke failed 3 cases while the PC slept; the root cause of the two isolated failures was not established, and the matched comparison and full rerun at the same head pass.
  - Astra round 1 failed before the PASS.

## P6-B PR C (crafting UI and shared forecast) — PR #98 G6 (2026-11-17 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** P6-B is complete: PR A #96 (crafting data), PR B #97 (craft orders), PR C #98 (crafting UI and shared workshop forecast).

- **Merge.** PR #98 (`P6-B PR C: crafting UI and shared workshop forecast`) was merged under G5 at 2026-11-17T05:14:51Z (GitHub account `tanntran2000`; dot or the owner per AGENTS.md G5).
  - Merge/main commit: `753e4503673df86830fba2ef2c9ef1e64a843729` (parents `43fcb9b`, `060baa2`).
  - Accepted head: `060baa24d44d6a61c2b184a77ab161ae6f62d610`. Base: `43fcb9b`.
- **Trees.** The merge tree `77cbeae3332cfaf26ba23e08ae67300d49d8c69d` is identical to the accepted head tree. Claude checked this locally.
- **Main CI.** Quality Gate run [44022743286](https://github.com/tanntran2000/Build-Settlement/actions/runs/44022743286), job 133835769733 (push, exact merge SHA), SUCCESS at 2026-11-17T05:30:59Z: 2,935 unit tests and 387/387 Chromium smoke (14.8 min). The dependency audit reports 0 advisories.
- **Pre-merge, at `060baa2`:**
  - Claude Tester gates 1–7 exit 0, and full smoke 387/387 with `CI=1`.
  - CI 44009849333 success.
  - Astra (thread `mcp:30d3cb3c`): round 1 FAIL (P2 the weekly capacity forecast ignored unpaid upkeep and missing Hospital Herbs), round 2 FAIL (P2 the fixed forecast copied End Week's allocation into the UI), round 3 PASS, no P0–P3.
  - Builder (thread `mcp:3f312a3e`): Step 0 HOLD; fix round 1; fix round 2 extracted `resolveWorkshopOperation` into `packages/simulation/src/workshop-operation.ts`, used by End Week and the panel, with End Week byte-identical; a timeout HOLD on `society-renewable-support.test.ts:160` (1.2–1.5 s alone).
- **Evidence.** `docs/verification/p6b-pr98/` on branch `docs/p6b-crafting-design`, at `0f581e4`.
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`):
  - "Giao Builder C";
  - Plan corrections: 5 "Approve P1–P3 and X1–X3 (Recommended)"; 6 "Share it now (Recommended)"; 7 "Set this test to 15 s (Recommended)".
- **Disclosed.**
  - Two review rounds failed before the PASS.
  - Existing-test edits: P1–P3 in the e2e helper and P4, a 15 s timeout for `society-renewable-support.test.ts:160` (the second 60-week test with an owner-approved 15 s limit, after `lord-health.test.ts:73`).
  - Correction 6 widened PR C into `packages/simulation` (`tile-trial-week.ts`, new `workshop-operation.ts`, an `index.ts` export); golden, fixtures, pins and the 9 no-order hashes stay byte-identical.
- **Limits.**
  - Chromium only; Astra's review is read-only.
  - The owner's 18+ recipes stay in the P6-C backlog.

## P6-B PR B (craft orders) — PR #97 G6 (2026-11-15 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** P6-B PR B is complete; PR C (crafting UI) follows.

- **Merge.** PR #97 (`P6-B PR B: craft orders (place, cancel, End Week completion, persistence)`) was merged under G5 at 2026-11-15T11:44:06Z (GitHub account `tanntran2000`; dot or the owner per AGENTS.md G5).
  - Merge/main commit: `43fcb9b856c66606230d6d7ba49140ae94cfaa00` (parents `0de2d1f`, `735e3ff`).
  - Accepted head: `735e3ff4d71c7fad04914913778f8325a86f79a8`. Base: `0de2d1f`.
- **Trees.** The merge tree `bc5965abab73df37f43baeafd9e4f9d847a23826` is identical to the accepted head tree. Claude checked this locally.
- **Main CI.** Quality Gate run [43710349028](https://github.com/tanntran2000/Build-Settlement/actions/runs/43710349028), job 132800334779 (push, exact merge SHA), SUCCESS at 2026-11-15T12:03:14Z: 2,768 unit tests and 370/370 Chromium smoke (17.5 min). The dependency audit reports 3 low advisories, none moderate or higher.
- **Pre-merge, at `735e3ff`:**
  - Claude Tester gates 1–7 exit 0, and full smoke 370/370 with `CI=1`.
  - CI 43702766789 success.
  - Astra (thread `mcp:30d3cb3c` "P6-B Astra review"): round 1 PASS, no P0–P3, 13/13 per-file ledger.
  - Builder (thread `mcp:3f312a3e` "P6-B Builder"): one Step 0 HOLD, then B1–B3 with no further HOLD.
- **Evidence.** `docs/verification/p6b-pr97/` on branch `docs/p6b-crafting-design`, at `19a88c8` (the owner approval record was added there after `6334222` missed it).
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`):
  - "Giao Builder B";
  - Plan correction 4: "Approve P1, X1 and tile-trial.ts (Recommended)", "Accept D1–D4 (Recommended)".
- **Disclosed.**
  - One existing-test edit (P1, post list) and one product line outside the allowlist (X1, `society.ts:66`), both approved.
  - With no orders, 85 protected golden, fixture and pin files are byte-identical; 9 no-order regression hashes were captured at the untouched base.
- **Limits.**
  - Chromium only; Astra's review is read-only (NPC-world routing and city fall checked by source).
  - Reviewed against the 47-recipe catalog. The crafting UI is PR C.

## P6-B PR A (crafting data) — PR #96 G6 (2026-11-15 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** P6-B PR A is complete; PR B (orders and week) and PR C (UI) follow.

- **Merge.** PR #96 (`P6-B PR A: crafting data (families, item ladders, recipes, Smithy, ruleset 09)`) was merged under G5 at 2026-11-15T05:49:16Z (GitHub account `tanntran2000`; dot or the owner per AGENTS.md G5).
  - Merge/main commit: `0de2d1ffa91abadf76ced9696f440a09bf19f8af` (parents `e859177`, `a607111`).
  - Accepted head: `a60711120b8c3d7ff9759a14cbb7a6c09ec396c5`. Base: `e859177`.
- **Trees.** The merge tree `1b26a634536c83699780f1a9479ce64ebb10717d` is identical to the accepted head tree. Claude checked this locally.
- **Main CI.** Quality Gate run [43682706526](https://github.com/tanntran2000/Build-Settlement/actions/runs/43682706526), job 132716571680 (push, exact merge SHA), SUCCESS at 2026-11-15T06:01:51Z: 2,559 unit tests in 123 files, and 370/370 Chromium smoke (11.5 min). The dependency audit reports 3 low advisories, none moderate or higher.
- **Pre-merge, at `a607111`:**
  - Claude Tester gates 1–7 exit 0, and full smoke 370/370 with `CI=1`.
  - CI 43676162532 success.
  - Astra (new thread `mcp:30d3cb3c` "P6-B Astra review"): round 1 FAIL as an incomplete review (no defect found), round 2 PASS with a 61-row ledger and a 35/35 byte-exact reconstruction of the 59 test edits. One nonblocking P3: duplicate raw JSON keys are dropped before `validateRecipes`.
  - Builder: Step 0 by the P6-A thread `mcp:5f929410`, then a new thread `mcp:3f312a3e` "P6-B Builder" (owner: "Sau Step 0"). HOLDs: Step 0; a gate-6 timeout in `lord-health.test.ts:73` (5.4 s in the suite, 1.3–1.5 s alone; owner set that test to 15 s); a smoke HOLD on duplicate Player/NPC item names (fixed with "Lord's" / "Retainer's" prefixes).
- **Evidence.** `docs/verification/p6b-pr96/` on branch `docs/p6b-crafting-design`, at `a00ddb2`.
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`):
  - "bắt đầu đi", "A đi" (crafting as End-Week orders; recipe system now with 18+ recipes in P6-C; full Player/NPC ladders), "nên theo hướng B …", "ok tôi đồng ý theo nhóm để dễ kiểm soát", "Duyệt spec", "Duyệt, giao Builder A", "Sau Step 0";
  - Plan corrections: 1 "Approve the 58 edits (Recommended)", "Allow the 3 lines (Recommended)", "Allow both (Recommended)", "120 Gold, 3× rule (Recommended)"; 2 "Set this test to 15 s (Recommended)"; 3 "Lord's / Retainer's prefix (Recommended)".
- **Disclosed.**
  - Ruleset `tile-society-09`: v8 saves are refused unchanged, as with every ruleset change.
  - Golden regenerated once; path diff only `city.society.rulesetId` and `city.society.items.*`; 53 historical fixtures byte-identical.
  - 59 existing-test edits, including a seed change in the Farm e2e and one 15 s per-test timeout.
- **Limits.**
  - Chromium only; Astra's review is read-only.
  - No crafting behaviour yet: orders, the End Week step and the UI are PR B and PR C.

## P6-A PR C (item UI) — PR #95 G6 (2026-11-14 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** P6-A is complete: PR A #93 (item core), PR B #94 (week rules), PR C #95 (item UI).

- **Merge.** PR #95 (`P6-A PR C: item UI (equipment, Market, potions, item reports, lord health)`) was merged under G5 at 2026-11-14T15:45:16Z (GitHub account `tanntran2000`; dot or the owner per AGENTS.md G5).
  - Merge/main commit: `e85917733e229701830ad7f53dfcfbe2fefab831` (parents `2c04321`, `5e97f04`).
  - Accepted head: `5e97f049330c2e6c4e213b845815afb368d8a7b3`. Base: `2c04321`.
- **Trees.** The merge tree `49f6b676c3ae57f66ef9ce6275eb89a806f52a9a` is identical to the accepted head tree. Claude checked this locally.
- **Main CI.** Quality Gate run [43611865888](https://github.com/tanntran2000/Build-Settlement/actions/runs/43611865888), job 132498442156 (push, exact merge SHA), SUCCESS at 2026-11-14T16:03:43Z: 2,488 unit tests in 120 files, and 370/370 Chromium smoke (16.8 min). Claude read the conclusion, the unit total and the smoke total from the log. The dependency audit reports 3 low advisories, none moderate or higher.
- **Pre-merge, at `5e97f04`:**
  - Claude Tester gates 1–7 exit 0, and full smoke 370/370. The log shows `CI=1` and the CPU load at start.
  - CI 43606493794 success.
  - Astra PASS on round 2 (thread `mcp:94caacb1`). Round 1 (`f046e36`) found a P2 (a confirmed Destroy restored focus to the removed button) and a P3 (the Authority goal label said "Authority 100").
  - Builder HOLDs on the way: Step 0 preflight; two C1 anti-loop HOLDs on one new e2e test; a C3 smoke HOLD (11 failures: accessibility, portrait, 320px report); two gate-6 HOLDs where `lord-health.test.ts:73` and `society-renewable-support.test.ts:160` (PR B) exceeded 5 s on a loaded machine. Limits were kept; quiet runs and CI passed.
- **Evidence.** `docs/verification/p6a-pr95/` on branch `docs/p6a-items-design`, at `058f815`.
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`):
  - "Giao Builder C";
  - Plan corrections, owner's choices in Claude's dialog:
    - 8: "Approve the 10 edits (Recommended)", "Allow these 4 files (Recommended)", "Move the buy e2e to C2 (Recommended)";
    - C1 HOLDs: "Allow the Farm fix (Recommended)", "Allow this Planning fix (Recommended)";
    - 9: "Approve all 4 incl. P11 (Recommended)", "Use option D now (Recommended)"; NPC silhouette: "hợp lý rồi", "Builder traces it";
    - gate 6: "Rerun, no timeout change (Recommended)";
    - 10: "Approve, incl. P7 line (Recommended)".
- **Disclosed.**
  - One review round and five Builder HOLDs before the merge.
  - 11 existing-test edits (P1–P11, one P7 line amended in correction 10). No golden, fixture, catalog or pin change.
  - Bundle 133.46 kB gzip total (+11.13 kB vs main), under 200 kB.
  - Claude ran one gate run in parallel with Astra (CPU 100%); it was not counted. Gates now run with nothing else on the machine.
- **Limits.**
  - Chromium only. Astra's review is source-only plus read-only artifact scripts.
  - `lord-health.test.ts:73` runs close to its 5 s limit in a full parallel suite on a loaded machine.
  - Adult item detail and visuals are P6-C.

## P6-A PR B (week rules) — PR #94 G6 (2026-11-14 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** P6-A PR B is complete; PR C (UI) follows.

- **Merge.** PR #94 (`P6-A PR B: week rules (drops, finds, goals, effects, posts, lord health, Drug Store)`) was merged normally by dot under G5 at 2026-11-14T08:11:43Z, with no bypass.
  - Merge/main commit: `2c04321ba342871e6a858110ea2320a8e4df0d5d` (parents `5e9674e`, `4607790`).
  - Accepted head: `46077908545e9cc43a65eafe00ba889af5e7634e`. Base: `5e9674e`.
- **Trees.** The merge tree `d5597ae4296afc90b41557eb062ca43f7ab85313` is identical to the accepted head tree. Claude checked this locally.
- **Main CI.** Quality Gate run [43574636109](https://github.com/tanntran2000/Build-Settlement/actions/runs/43574636109), job 132386102398 (push, exact merge SHA), SUCCESS at 2026-11-14T08:26:58Z: 2,476 unit tests in 119 files, and 350/350 Chromium smoke (13.9 min). Claude read the conclusion, the unit total and the smoke total from the log. The dependency audit reports 3 low advisories, none moderate or higher.
- **Pre-merge, at `4607790`:**
  - Claude Tester gates 1–7 exit 0, and full smoke 350/350. The log shows `CI=1`.
  - CI 43563726886 success.
  - Astra PASS on round 2 (thread `mcp:94caacb1`). Round 1 (`a391fbb`) found two P2: a reached Legendary goal lost its guaranteed reward when inventory and storage were full, and an exhausted Mine/Quarry lost its material roll for the week it operated.
  - dot held G5 once: the owner decision on the several-Markets rule was missing, and the evidence manifest missed two nested `SHA256SUMS.txt` files. Both were fixed in evidence `3acfafd`; the product head did not change.
- **Evidence.** `docs/verification/p6a-pr94/` on branch `docs/p6a-items-design`, at `3acfafd` (replaces `f00a914`).
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`):
  - "Giao Builder B";
  - Plan corrections, owner's choices in Claude's dialog:
    - 5: "Approve the 22 edits (Recommended)", "Allow validate.ts + 2 pins (Recommended)", "Allow these 2 files (Recommended)", "Change it in PR B (Recommended)";
    - 6: "Wait for space (Recommended)";
    - 7: "Keep strongest, max 10% (Recommended)".
  - dot reports the owner told dot directly "kiểm tra lại nếu đạt tiến hành merg đi" before the merge (dot's report; not seen by Claude).
- **Disclosed.**
  - One review round and one G5 round failed before the merge.
  - The golden and 2 v8 fixtures were regenerated once; the path diff was limited to `city.society.items.*`. Pins changed: `TRIAL_BUILDINGS`, `SOCIETY_BUILDINGS` (Drug Store).
  - 22 existing-test edits (P1–P22), all approved in correction 5.
- **Limits.**
  - Chromium only. Astra's review is source-only plus read-only artifact scripts.
  - The item UI (equipment, Market, potions, Steward copy for waiting Legendaries) is PR C.

## P6-A PR A (item core) — PR #93 G6 (2026-11-14 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** P6-A PR A is complete; PR B (week rules) and PR C (UI) follow.

- **Merge.** PR #93 (`P6-A PR A: item core (catalog, state, commands, persistence)`) was merged normally by dot under G5 at 2026-11-14T02:26:26Z, with no bypass.
  - Merge/main commit: `5e9674e31fb017f730dced4178514ebbfe1dbf24`.
  - Accepted head: `4afe92763856cc3f82445803298beacc7ccedf68`. Base: `c4d3dc4`.
- **Trees.** The merge tree `8e95ed5e017bff02d4ff43d61789244ce2ff6519` is identical to the accepted head tree. Claude checked this locally.
- **Main CI.** Quality Gate run [43546313425](https://github.com/tanntran2000/Build-Settlement/actions/runs/43546313425), job 132298357649 (push, exact merge SHA), SUCCESS at 2026-11-14T02:41:34Z: 2,369 unit tests in 114 files, and 350/350 Chromium smoke (13.8 min). dot read the raw log; Claude confirmed the conclusion, the unit total and the smoke total. The dependency audit reports 3 low advisories, none moderate or higher.
- **Pre-merge, at `4afe927`:**
  - Claude Tester gates 1–7 exit 0, and full smoke 350/350. The log shows `CI=1`.
  - CI 43541797957 success.
  - Astra PASS on round 3 (thread `mcp:94caacb1`).
    - Round 1 (`b31dc02`) found two P2: every game had the seed-2026 week-1 Market, and non-canonical lists broke the byte round trip.
    - Round 2 (`f1944ce`) found two P2: slot, owner and key order still broke the round trip, and imported equipment could name a character that does not exist.
- **Evidence.** `docs/verification/p6a-pr93/` on branch `docs/p6a-items-design`, at `a550e1b`.
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`):
  - "Approve both", "Duyệt v0.2", "Duyệt, giao Builder A";
  - Plan corrections, owner's choices in Claude's dialog:
    - 1: "Add end copy to PR A (Recommended)";
    - 2: "Allow additive shape edits (Recommended)", and "Allow, extend correction 2 (Recommended)" twice;
    - 3: "Allow session.ts in PR A (Recommended)";
    - 4: "Allow validate.ts in PR A (Recommended)".
- **Disclosed.**
  - Two review rounds failed before the PASS.
  - The golden and the v8 fixtures were regenerated twice (Decision 9 and correction 3). Each path diff was limited to `city.society` items paths, plus the `rulesetId` the first time.
- **Limits.**
  - Chromium only. Astra's review is source-only.
  - The Drug Store becomes buildable only in PR B.
  - Week rules, item effects, regen, the death rule, the new posts and the item UI are in PR B and PR C.
- **Next.** P6-A PR B (week rules).

## DATA-01 PR C (dev-only data inspector) — PR #92 G6 (2026-11-13 UTC) — DATA-01 complete

**G6 PASS (Claude, Orchestrator/Tester). With PR C merged, DATA-01 (PRs #90, #91, #92) is complete.**

- **Merge.** PR #92 (`DATA-01 PR C: dev-only data inspector and error-log record refs`) was merged normally by dot under G5 at 2026-11-13T12:28:53Z, with no bypass.
  - Merge/main commit: `c4d3dc4fde78d004292f9038a4285cdd6f8186a7`.
  - Accepted head: `cd000039eb44cd76d8156ae3c2282d3f26b83d89`. Base: `5ff521e`.
- **Trees.** The merge tree `914488a9d93457a98ebd4b4cb2af5b0074bae7fa` is identical to the accepted head tree. Claude checked this locally.
- **Main CI.** Quality Gate run [43425512822](https://github.com/tanntran2000/Build-Settlement/actions/runs/43425512822), job 131885841001 (push, exact merge SHA), SUCCESS at 2026-11-13T12:45:58Z: 2,258 unit tests in 103 files, and 350/350 Chromium smoke (15.5 min). dot read the raw log; Claude confirmed the conclusion and the smoke total.
- **Pre-merge, at `cd00003`:**
  - Claude Tester gates 1–7 exit 0, and full smoke 350/350. The log shows `CI=1`.
  - CI 43417848692 success.
  - Astra PASS on round 2 (thread `mcp:263bb217`). Round 1 had found a P2: the inspector route initialized the error log, which could delete or write localStorage. It was fixed in `cd00003`.
- **Evidence.** `docs/verification/data01-pr92/` on branch `docs/p6a-items-design`, final at `5f5dc9de5644a2089e763337b5d43a74946d98e7`. The measurement scripts and raw bundle artifacts (AGENTS.md §6.2) were added after dot's G5 HOLD, without re-measuring.
- **Owner instructions** (verbatim):
  - "Approve both", "Approve, Builder A", "Giao Builder C";
  - Plan correction 5 (owner's choices in Claude's dialog): "catalog:buildings.json#hospital (Recommended)" and "API + tests only (Recommended)";
  - "A, cho 60s".
- **Disclosed.**
  - The Builder's smoke at `cd00003` could not start: leftover `vite preview` servers held ports 4173/4174. Claude stopped them and ran the smoke.
  - The error-log ref is not wired to call sites yet (correction 5); that is a P6-A/P7 follow-up.
- **Limits.** Chromium only. The startup regression mocks Svelte mounting.
- **Next.** The P6-A plan (items core). The spec is G1-approved.

## DATA-01 PR B (catalogs as validated JSON) — PR #91 G6 (2026-11-13 UTC)

**G6 PASS (Claude, Orchestrator/Tester).**

- **Merge.** PR #91 (`DATA-01 PR B: catalogs as validated JSON data files`) merged at 2026-11-13T08:03:04Z.
  - Merge/main commit: `5ff521e3971739ecde05a22dd96c74827c0ae363`.
  - Accepted head: `7a92d4cab8e87967ec90e8e986d8223de27d6c76`. Base: `5cc2522`.
- **Trees.** The merge tree `9b1082da1a427175e6d7636ac4001017e769dff6` is identical to the accepted head tree. Claude checked this locally.
- **Main CI.** Quality Gate run [43390188544](https://github.com/tanntran2000/Build-Settlement/actions/runs/43390188544), job 131767966848 (push, exact merge SHA), SUCCESS at 2026-11-13T08:19:16Z: 2,234 unit tests and 350/350 Chromium smoke (14.8 min).
- **Pre-merge, at `7a92d4c`:**
  - Claude Tester gates 1–7 exit 0, and full smoke 350/350. The log shows `CI=1`.
  - CI 43381342655 success.
  - Astra PASS on round 2 (thread `mcp:263bb217`). Round 1 had found a mojibake literal type (P2) and a self-referential value test (P3); both were fixed in `7a92d4c`.
- **Golden.** 3 seeds × 60 weeks. Fixture blob `64c18a2` from one commit only, generated before extraction with the empty-diff proof against `ca46d18`. All 16 constants are pinned to SHA-256 hashes of the base `5cc2522` values.
- **Evidence.** `docs/verification/data01-pr91/` on branch `docs/p6a-items-design` at `13e2e664020fee27fee3735de627d9e15b1c7e78`.
- **Owner instructions** (verbatim): "Approve both", "Approve, Builder A", "ok tôi đồng ý", "Giao Builder B", "A, cho 20s".
- **Disclosed.**
  - The Builder's smoke at `3a2759f` was 349/350: `character-life-navigation.spec.ts:225` hit the 60 s timeout. The test is slow on the local machine and passed alone. It passed in the final-head runs.
  - One Vitest overlap was recorded.
  - B1 was amended before push with a type-only fix; the fixture is unchanged.
- **Limits.** Chromium only. The golden protects 3 final outcomes.
- **Next.** DATA-01 PR C (data inspector), waiting for the owner to start it.

## DATA-01 PR A (IndexedDB game storage) — PR #90 G6 (2026-11-13 UTC)

**G6 PASS (Claude, Orchestrator/Tester).**

- **Merge.** PR #90 (`DATA-01 PR A: game data storage (IndexedDB)`) was merged normally by dot under G5 at 2026-11-13T04:05:28Z, with no bypass.
  - Merge/main commit: `5cc2522f27e01b49baaa6e44bba01904edcea5c0`.
  - Accepted head: `1ad295b60a63e33d8e769de32f97a18685a28499`. Base: `ca46d18`.
- **Trees.** The merge tree `bb128a79be7713c7ed3cf1fa9360d035d8127ec4` is identical to the accepted head tree. Claude checked this locally with `git rev-parse <sha>^{tree}`.
- **Main CI.** Quality Gate run [43363208511](https://github.com/tanntran2000/Build-Settlement/actions/runs/43363208511) (push, exact merge SHA), SUCCESS at 2026-11-13T04:22:08Z: 2,192 unit tests in 99 files, and 350/350 Chromium smoke (15.3 min). dot read job 131681336152; Claude confirmed the run conclusion and the smoke total.
- **Pre-merge, at `1ad295b`:**
  - Claude Tester gates 1–7 exit 0, and full smoke `CI=1` 350/350 (46.5 min).
  - CI 43352267286 success (350 smoke).
  - Astra consolidated PASS over `ca46d18..1ad295b` (thread `mcp:899d41d5`).
  - The Builder's own full smoke at this head was 349/350. `title.spec.ts:184` timed out while Playwright was setting up the page, and passed alone. That run is kept in the evidence. Astra found no cause for it in the PR source but did not call it environment-only.
- **Fix rounds.**
  - **3–7b:** the atomic migration, then test-only waits for the asynchronous save.
  - **Round 3:** came after the AGENTS.md §4 anti-loop HOLD.
  - **Rounds 6 and 7:** came from dot's G5 holds: the Continue wait, then the consolidated test-migration audit with findings F1–F3.
- **Evidence.** `docs/verification/data01-pr90/` on branch `docs/p6a-items-design`, final at `7f410dcccd5f27a50762c729a0fef6a47745537b`. It includes the `CI=1` runner (`claude-tester/RUNNER.md`), the raw exact-head log, all Astra rounds, Builder RED/GREEN logs, and `SHA256SUMS.txt` hashed from the git blobs.
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`): "Approve both", "Approve, Builder A", "Fix to 4, continue", "Yes, move to A2", "ok tôi đồng ý", "Sửa vòng 3", "Ok hãy triển khai đi", "Đồng ý", "Sửa trong #90", "CI xanh, gửi dot", "A, sửa trong #90" (twice: round 6 on 2026-11-12, round 7 on 2026-11-13).
- **Limits.** Smoke runs on Chromium only. Firefox and WebKit IndexedDB transaction behaviour has not been run. Astra's reviews are static. Some latent timing risks (rounds 5 and 7) did not reproduce under delay.
- **Next.** DATA-01 PR B (catalogs + golden), then PR C (inspector).

## README rewrite — PR #88 G6 (2026-11-11 UTC)

**G6 PASS (Claude, Orchestrator/Tester).**

- **Merge.** PR #88 (`docs: rewrite the README around the game's vision`, docs-only) merged under G5 at 2026-11-11T12:26:14Z.
  - Merge/main commit: `ca46d18d32cfc5a65adb5395127a80d7faddf195`.
  - Parents: `d2bb71f` and the accepted head `352a5c9623450b17cc75cb35a6633aceb5a4fddd`.
- **Trees.** The merge tree `1486b1ed5dc0caedc63f6e88d01b23dd733d2e04` is identical to the accepted head tree. `main:README.md` is the owner-approved blob `ddf164b2a663c99f5667f98f30ce699be427fc2b`.
- **Main CI.** Quality Gate run 43020319259, job 130521597917 (push, exact merge SHA), SUCCESS: 97 files, 2,099 unit tests, and 326/326 smoke (11.3 min).
- **Pre-merge.**
  - The first head `e8a1fec` had CI 42974959122 green, but dot held G5 twice: once for an independent review and a smoke-N/A note, then because the branch was behind main after #89.
  - The branch was refreshed by a normal merge to `352a5c9`, with no force push and no README edit.
  - At `352a5c9`: gates 1–7 exit 0, CI 43017556046 success (326 smoke), and Astra PASS (thread `mcp:bbd4e530`).
- **Evidence.** `docs/verification/readme-vision-pr88/` on this branch (`533ea8b`). It holds:
  - the gate logs for both heads, each with a timestamped smoke-N/A note;
  - the owner approval record, with original timestamps and message ids;
  - the approved-draft blob match;
  - the Astra verdicts.
- **Owner instructions** (verbatim):
  - "bỏ các yếu từ hoặc yếu tố cảm hứng từ game nào tránh tình trạng bản quyền";
  - "phần \"What you can play today\" nên ghi ngắn gọn về nêu các tính năng lớn";
  - "bản hiện tại tôi đánh giá chưa play được. Phải thiết kế và hoàn thiện xong phần art và UI/UX thì mới gọi là tạm để play";
  - "Phần for development chỉ tôi và bạn được biết ko tiết lộ outsource ra ngoài. Ngoài ra các thông tin về cá nhân thì bỏ hoặc thay thế lại hết ko để lộ trên readme";
  - approval: "ok hợp lý rồi".
- **Public README now:** vision, design pillars, a short "Built so far", the roadmap, and the status "in development, not yet playable". There are no build steps, no personal details and no names of other games.

## UI-TITLE-01 — PR B #89 G6 (2026-11-11 UTC)

**G6 PASS (Claude, Orchestrator/Tester).**

- **Merge.** PR #89 (`feat(ui): in-game Options, Main menu and autosave (UI-TITLE-01 PR B)`) merged under G5 at 2026-11-11T12:01:00Z.
  - Merge/main commit: `d2bb71f987e2dfa894ca2304373fe0741ae6cdca`.
  - Parents: `e9b73b5` and the accepted head `270ad3f1a2269101d340996d0116dad926912949`.
- **Trees.** The merge tree `811aad739b0cb2cc4731b3378b156f535584a6d5` is identical to the accepted head tree.
- **Main CI.** Quality Gate run 43016700356, job 130509452170 (push, exact merge SHA), SUCCESS: 97 files, 2,099 unit tests, and 326/326 smoke (13.1 min).
- **Pre-merge evidence.** CI run 43012217171 was SUCCESS at `270ad3f`. The evidence folder is `docs/verification/ui-title-01-pr89/` on `docs/ui-ledger-redesign`, at `b3a1c06`. It holds:
  - Claude's gates 1–7 and the smoke (326/326);
  - the PC browser pass (create, End Week, autosave, Main menu);
  - the Builder's RED-first logs per task;
  - the Astra PASS (thread `mcp:34b12e6b`);
  - `owner-approval-record.md`.
- **Owner-approved fix outside the plan** (`c38642b`). The End Week double-click guard blocks repeated presses (`detail > 1`) within 500 ms on mousedown and click.
  - Measured cause: the taller bottom zone pushed the Report heading below the fold at 375 px, focus scrolled the page, and the second press hit Help.
  - Two attempts failed, which triggered the AGENTS.md §4 anti-loop HOLD, so the decision went to the owner.
  - The owner decided, verbatim: "trước mắt làm chuẩn bản cho PC hoặc laptop đi còn về việc chơi trên đt tính sau", then "Use the guard", then "Yes, extend the guard".
- **Owner decisions** (verbatim): "Approve G1", "Approve, Builder A", "ok hợp lý rồi … làm tiếp", the three guard decisions above, and "Push and open PR".
- **UI-TITLE-01 is complete** (PR A #87 and PR B #89), apart from the real key art (`title-art.webp`, a later art PR).
- **Direction now in force:** PC and laptop first; phone layouts are deferred by the owner.

## UI-TITLE-01 — PR A #87 G6 (2026-11-11 UTC)

**G6 PASS (Claude, Orchestrator/Tester).**

- **Merge.** PR #87 (`feat(ui): title screen and Options (UI-TITLE-01 PR A)`) was merged by dot under G5 at 2026-11-11T06:24:05Z.
  - Merge/main commit: `e9b73b5ae945ccedf2af3a94addd565023825017`.
  - Parents: `5290120` and the accepted head `3bed77422e349f1226f6444b15d83ad27883a1bc`.
- **Trees.** The merge tree `a870abb05ee16e4949fef8c3da1ffe7cc4e16c27` is identical to the accepted head tree.
- **Main CI.** Quality Gate run 42972159720, job 130362892898 (push, exact merge SHA), SUCCESS: 97 files, 2,099/2,099 unit tests, and 315/315 smoke (10.6 min).
- **Pre-merge evidence.** CI run 42966965142 was SUCCESS at `3bed774`. The evidence folder is `docs/verification/ui-title-01-pr87/` on `docs/ui-ledger-redesign`, at `2e07abe`. It holds:
  - Claude's gates 1–7 and the `CI=1` smoke (315/315) at `3bed774`;
  - the browser pass;
  - the Builder's RED/GREEN logs;
  - both Astra verdicts (thread `mcp:c5b18236`): CHANGES REQUESTED at `6e5bffe`, then PASS at `3bed774`.
- **Fixes before the PR**, each with its regression test RED first, then the fix:
  - `6e5bffe`: re-read the slot after a fallen city;
  - `3bed774`: Quit cancels a pending checkpoint read.
- **Owner-accepted deviation.** Task A2 did not run the complete test list RED before the components were implemented. Compliance with plan lines 175–184 cannot be established, and the later RED runs are not pre-implementation RED. dot held G5 on this point, and the owner (Tân) decided, verbatim: "Accept the deviation". The record is in the evidence README (`dccb32a`).
- **Owner decisions** (verbatim): "Approve G1" (spec v0.2), "Approve, Builder A", "Push and open PR", "Accept the deviation".
- **Still open in UI-TITLE-01:** PR B, covering the in-game Options plaque, Main menu and autosave after Plan next week.

## AGENTS.md — PR #86 G6 (2026-11-10 UTC)

**G6 PASS (Claude, Orchestrator/Tester).**

- **Merge.** PR #86 (`docs: require evidence in git and restrict merges to dot or the owner`) merged under G5 at 2026-11-10T14:13:40Z.
  - Merge/main commit: `5290120868935e902bb02287bc3519ec1f654924`.
  - Parents: `e040476` and the reviewed head `cef1fc554e7093e939774c824b882c4a1fea25aa`.
- **Trees.** The merge tree is `fe466a14a4cd35dde302fb4e7de5310840642602`, equal to the tested head tree.
- **Main CI.** Quality Gate run 42831946469, job 129883999033 (push), SUCCESS: 2,086 unit tests and 286/286 smoke (15.2 min).
- **Evidence.** [`docs/verification/agents-pr86/`](verification/agents-pr86/README.md) on this branch (`636b798`):
  - local gates 1–7 at `cef1fc5`, all exit 0;
  - Astra PASS (thread `mcp:8b69066f`).
- **In force now** (owner, verbatim: "tôi đồng ý việc Dot hoặc tôi sẽ là người merg" / "… Hãy đưa nó lên làm mục bắt buộc để từ sau các agent sẽ làm theo cách này"):
  - AGENTS.md G5: only dot or the owner executes a merge.
  - AGENTS.md §6: exact-head evidence must be committed in git before G5.

## UI-LEDGER-01 — PR B #85 G6 (2026-11-10 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** PR #85 `feat(ui): UI-LEDGER-01 report view and report letters (PR B)` merged by dot under G5 at 2026-11-10T12:17:24Z (merged_by tanntran2000), merge/main `e040476c808b2afa480ca3f3f80588788586582a`, parents `c20ec5e6de96a4dcb8e5ff00a461bdcbb4e83f28` and reviewed head `9905cf56be0f7369d63ab4caeb2884e1766ad344`.

- Trees: merge/main `e0efd06289eb1a4445eb3e21cf1bf02a18b625f7` = tested head tree; `git diff 9905cf5 origin/main` empty.
- Main CI: Quality Gate run 42814479202 / job 129823939420 (push, head e040476) SUCCESS — 94 files / 2,086 unit, 286/286 smoke (11.9 min), no failed or flaky tests.
- Pre-merge: CI run 42804037267 SUCCESS at 9905cf5; Astra (mcp:365bb9e6) whole-PR PASS; Claude gates 1–7 and local smoke 286/286; 375 px scroll trace 0 frames > 50 ms. Evidence: `docs/verification/ui-ledger-01-pr85/` on `docs/ui-ledger-redesign` (10bd061).
- Owner decisions (verbatim): "Yes, Builder B1/B2/B3", "Approve, fix in B3" (spec §10, e6e7006), "Approve the rule" (four-row cap, 8e1cc51), "Push and open PR", "Yes, send to dot".
- UI-LEDGER-01 code is complete except the later art PR (pixel sprites). Next queue item needs the owner's start instruction.

## UI-LEDGER-01 — PR A #83 G6 (2026-11-09 UTC)

[PR #83](https://github.com/tanntran2000/Build-Settlement/pull/83) merged after Tân's specific authorization at actual main `c20ec5e6de96a4dcb8e5ff00a461bdcbb4e83f28`, by `tanntran2000` at `2026-11-09T08:11:26Z`. Ordered parents: previous main `4b31736b53547ec1e3587297862254f9e6c03449` and reviewed/tested head `a0d91d4d3fa665e8df2d51192290ed309bb00206`. Reviewed/tested and actual merge/main trees both equal **`c6a2d3bab33f442383843afa79d8ee58bd20ae35`**; full file comparisons exited 0. Protected expected-head merge exited 0; no admin bypass or pending auto-merge.

[Premerge Quality Gate 42580378568 / job 129037398460](https://github.com/tanntran2000/Build-Settlement/actions/runs/42580378568/job/129037398460) and [exact-main Quality Gate 42584148401 / job 129049821503](https://github.com/tanntran2000/Build-Settlement/actions/runs/42584148401/job/129049821503) completed SUCCESS, attempt 1, each with **93 files / 1,930 unit tests and 275 smoke tests**; smoke 10.7 min premerge / 9.8 min postmerge. The same separate Tester returned G6 PASS; the Orchestrator independently checked actual refs, complete-log rows/counts and downloaded manifest. Successful relevant CI shell steps imply exit 0 under `bash -e`; no new local G6 suite was run. Prior local 154 architecture cases and exact-tree Astra/browser evidence remain separately attributed.

**Technical G6 PASS, no next implementation started.** The [public receipt](verification/UI-LEDGER-01-PR-A-G5-G6-2026-11-09.md) records authorization, actual versus synthetic identities, artifact and retained focus/favicon/audit limits. Approved PR A only; Report remains a dialog, with no behavior/copy/engine/save/dependency/configuration/CI/threshold change. Receipt/tracker publication stays on ongoing `docs/codex-orchestrator-handoff` for the next docs batch, not an additional main merge or logging-only PR. All earlier tracker bodies and historical OPEN/pending statements remain unchanged. Private operational evidence stays T3/local. Existing environments/untracked work preserved; no cleanup, 0 bytes reclaimed. PR B requires a separate start instruction.


## HANDOFF-01 ? documentation PR #84 G6 (2026-11-06 UTC)

[PR #84](https://github.com/tanntran2000/Build-Settlement/pull/84) merged the twelve approved Markdown audit/handoff files at `4b31736b53547ec1e3587297862254f9e6c03449`, by GitHub account `tanntran2000` at `2026-11-06T09:15:22Z`. Its reviewed head `126c3d367d6aeb9333b02375ab11c8d7968b2c63` and actual merge share tree `9027badf918ad7e41cc415cf0575ca241a304691`. The current main ref was independently confirmed at that actual merge SHA.

[Premerge Quality Gate 42188725918](https://github.com/tanntran2000/Build-Settlement/actions/runs/42188725918) and [postmerge main Quality Gate 42193657497](https://github.com/tanntran2000/Build-Settlement/actions/runs/42193657497) completed SUCCESS at the approved head and actual main respectively. Both full logs contain **92 files / 1,921 unit tests and 273 smoke tests**, smoke durations **13.1m** and **12.8m**. Successful command exits are 0 from runner step conclusions under `bash -e`; no local product test execution is claimed. Claude bot review succeeded; the imported native Astra review is PASS with no actionable P0-P3. The same independent T3 Tester (`mcp:96c4e0cb-da55-4078-b4f0-bb00eee2a269`) returned G6 PASS, and the Orchestrator confirmed the Git/GitHub evidence directly.

See the [handoff log](verification/HANDOFF-LOG-2026-11.md) and numbered archives 010-022 for the operational brief, Tester follow-ups/results, review provenance, final PR body and direct evidence. The pre-existing public G6 log commit `5b4df3fba6635eafd22064c32b856b0ae2d0b41a` remains intact. This tracker/archive update remains on `docs/codex-orchestrator-handoff` for the next documentation batch; it is not additional content merged by PR #84. PR #83 stays separate and OPEN; UI-LEDGER PR B was not started. No unresolved PR #84/G6 blocker remains.


## Current release — Goods stock and five-week buffer bounded G6 snapshot (2026-10-30 UTC)

[PR54](https://github.com/tanntran2000/Build-Settlement/pull/54) merged accepted head `167d602fe8275f401f2d00bf08d1e05216f88863` normally into `main` at `51df2f5996a4704b986ac48f45c8ef598fb70a24` on `2026-10-30T04:43:37Z`. Its parents are `c45920f4088ed654e13d681a1948d82c4c4e121a` (PR55 merge) and that head; both head and merge have tree `a82c1dd45b0507b99bfbd4d98c691e19dc6ae8e6`. The accepted head is Goods implementation `0558a3b17d0e356990093b3d279aa795656b9804` plus a merge of `main` that adds only the PR55 Vite change.

**Released scope:** the approved [Goods stock spec](superpowers/specs/2026-10-28-goods-stock-buffer.md) and [plan](superpowers/plans/2026-10-28-goods-stock-buffer.md) add ruleset `tile-population-goods-01` for new population-family games. Workshop turns Wood into stored Goods; funded Markets distribute stored Goods up to demand and capacity, earning Gold only for Goods distributed. New games open with 20 Food, 10 Goods, 45 Gold (15 operating, 30 construction) and one level-1 Market. Old rulesets, old saves and their local checkpoint slots are unchanged; new-rule checkpoints use separate keys. Numeric defaults remain reversible TRIAL choices.

**Dependency fix:** [PR55](https://github.com/tanntran2000/Build-Settlement/pull/55) (`c0f149bb9b540959bea4ea98fd34a9274ce18eb4`, merged at `c45920f`) bumps `vite` 6.4.4 → 6.4.5 for moderate advisory GHSA-8g5g-mxqh-grgj, which had failed the PR54 `npm audit` gate. It changes 2 files / 5 lines, owner-approved as a separate PR outside the Goods scope. Three low findings (deepmerge via `@sveltejs/vite-plugin-svelte`) have no fix, sit below the gate threshold and remain open.

**Release CI:** [premerge Quality Gate CI41000799458](https://github.com/tanntran2000/Build-Settlement/actions/runs/41000799458) completed SUCCESS at `167d602`; its job log records **1,386 unit tests / 47 files and 251 Chromium browser tests**. [Main-push Quality Gate CI41004487395](https://github.com/tanntran2000/Build-Settlement/actions/runs/41004487395) completed SUCCESS at the exact merge `51df2f5` with the same counts in its job log. PR55's own [CI40998988844](https://github.com/tanntran2000/Build-Settlement/actions/runs/40998988844) completed SUCCESS at `c0f149b`. CI does not execute `check:architecture` or `test:architecture`.

**Independent local evidence (Admin-PC, retained, not uploaded):**
- Codex `evidence/goods-167d602-codex-20261030-113401/` at `167d602`: architecture scan exit 0, **154/154 architecture regressions**, and a production build with Vite 6.4.5. The build's `index.html`, JS and CSS are byte-identical to the TUF build (SHA256 `1e43e24f…`, `f405e581…`, `07673090…`), and the loopback preview served the same bytes.
- Claude `evidence/goods-0558a3b-ui-parity/` at `0558a3b` (historical): UI save parity on the original TUF BEFORE, 11,880 bytes, SHA256 `eca8045f6f99276be03d0f09e17ad507df7922fe5e43d820dfa654c3686a0c92`. A start-screen import, a 17-step pass over City, Characters (player + 2 NPCs × 4 tabs), Report, Help and Session without End Week, and an export gave a byte- and JSON-identical AFTER with the same hash.
- **No new browser parity run was made at `167d602`.** Because the complete built artifacts are unchanged, the historical parity applies to the accepted head; the link is artifact identity, not a re-run.
- Importing over an already open session increments `city.revision` by design (stale-command guard); parity must import into a fresh session.

**Independent acceptance (as reported by dot; the Astra threads were not readable by Claude):** Astra `pr54-goods-astra-independent-review-167d602-r1` and `pr54-goods-astra-evidence-review-167d602-r2` under command `cf8abbdf-05e7-4f94-8edf-51498db283a9`. r2 records PASS and closes blocker B1 and the architecture-evidence gap. Eight prior Minor findings remain nonblocking and were not silently fixed.

**Limits and G6 boundary:** the historical parity pass did not open City sub-windows (Information/Population/Player) or use keyboard-only navigation. The full suite was not re-run locally at `167d602`; the counts above are CI counts. This entry supplies the AGENTS G6 tracker record for PR54/PR55 and preserves all earlier snapshot bodies. Independent review of this documentation commit and its required CI remain pending; product acceptance does not approve this documentation candidate.

## Historical City UI — bounded G6 release snapshot (2026-10-28 UTC)

[PR51](https://github.com/tanntran2000/Build-Settlement/pull/51) merged reviewed candidate `0cd823317917d61f6ed205af30a6f83f60108823` normally into `main` at `8645f8859d8c3752eb9ecdbf12d72d4a86472e2a` on `2026-10-28T01:53:58Z`. Its parents are baseline `cb98dafc77a1f92f9df02494c1a5b476bfebf08d` and that candidate; both candidate and merge have tree `01c053b4e290367bc452b84234bcce3249359b3f`. Verified upstream/documentation base `068cc5e321be1ef69014d3528e811a191bb5b9a4` includes PR51 and PR52's worktree/storage policy.

**Released scope:** the approved [city-navigation plan](superpowers/plans/2026-10-27-city-navigation.md), [design](superpowers/specs/2026-10-27-city-navigation-design.md) and [visual addendum](superpowers/plans/2026-10-28-city-navigation-visual-addendum.md) deliver three sidebar blocks; separate Information, Report, Player and Population windows; persistent City/Characters navigation; genuine Session/Help views; truthful Food/Goods requirements; 40-week display years; the no-art character placeholder; and the bounded reference-11 palette/layout. Information exposes Gold/Wheat/Wood/Iron, live Happiness and explicit Not simulated statuses; Food stock remains accessible under Current inventory. Population groups have Unavailable counts. Requirements distinguish No resolved week yet, No demand and Unavailable; incomplete fulfillment never rounds to 100%. End Week opens Report; Close/Escape never advances or acknowledges it, and Plan next week remains explicit. Game mechanics, absolute counters, RNG, economics, saves/schema and existing privacy/load safeguards are preserved; no mock data or future Goods inventory is presented as implemented.

**Release CI:** public GitHub metadata confirms [premerge Quality Gate CI40616122785](https://github.com/tanntran2000/Build-Settlement/actions/runs/40616122785) completed SUCCESS at the candidate and [main-push Quality Gate CI40617747795](https://github.com/tanntran2000/Build-Settlement/actions/runs/40617747795) completed SUCCESS at the exact PR51 merge. CI job logs/counts were not reread for this closeout; the local counts below are not CI counts. [Automatic review40616122703](https://github.com/tanntran2000/Build-Settlement/actions/runs/40616122703) and [ready-trigger review40617171976](https://github.com/tanntran2000/Build-Settlement/actions/runs/40617171976) also succeeded at the candidate; automatic runs do not substitute for independent review.

**Independent local evidence at `0cd8233`:** preserved `visual-command-test-0cd8233-r2.md` and its `visual-command-0cd8233-r2` logs record all eight required command gates with exit 0: diff check, lint, typecheck, architecture scan, architecture regressions, unit tests, build and browser suite. Counts are **1,339 unit tests / 44 files, 154 architecture regressions and 242 Chromium browser tests**. `visual-ui-0cd8233-r1-report.md` and its manifest record six directly inspected City/Information PNGs at **1600x1000, 1280x900 and 375x812**, bounded navigation/modal/focus/weekly checks, and same-session pure-navigation export equality: **905 JSON values, byte-identical 11,748-byte exports**, SHA256 `f0416c5c66718dedeea00a5b387899fcc5b9f80a71410e2545ffecbadcba2d18`. These are retained product results, not tests freshly run by this documentation Builder. Images and exports remain preserved locally, not uploaded to GitHub; evidence names identify retained records without asserting that historical workspace paths remain live.

**Independent acceptance:** Claude's `visual-final-code-evidence-review-0cd8233-r1.md` records full-branch code/spec/evidence PASS, **0 Critical / 0 Important / 8 Minor**. The later `visual-original-pixel-review-0cd8233-r1.md` records actual inspection of the original reference plus all six rendered PNGs: **visual ACCEPT/PASS, 0 Critical / 0 Important / 5 Minor**. Reference 11 is 1600x1000, 218,657 bytes, SHA256 `879c0b8dc734fb81259494f719252e5750b2f36204689b58d441ce08cbdd2da6`. That actual-pixel comparison closed the earlier transfer/comparison blocker; acceptance is not based only on a token contract. External annotation/sample data were excluded and responsive/real-data adaptations retained. Q1's hidden empty live region is fixed; optional minor findings remain recorded/deferred, with no remaining product-release blockers. The two reports' minor counts overlap and are not additive.

**Limits and G6 boundary:** the approved earlier viewport-method substitution remains historical; the newer sizes above were observed from official resize results and PNG headers, not direct viewport JavaScript measurement. No AT speech, full WCAG compliance, non-Chromium coverage, exhaustive overflow coverage or whole-session clean-console claim is made. The bounded new console observations recorded only a favicon 404. This snapshot documents the approved City UI release, not full POP/RES/R3 completion. **No next implementation packet is selected.** customMCP, ClaudeMCP, art, equipment, economics, schema and cleanup remain HOLD; archived HOLD tasks and optional cosmetics are not reopened. All older Current/Next/pending statements below are historical or superseded within their original scope; every prior body and checklist remains preserved. This documentation candidate still requires independent Reviewer/Tester acceptance and required CI at its exact new commit before G6 documentation is closed; product acceptance does not approve these documents. See the [current handoff](../HANDOFF.md#current-handoff--city-navigation-g6-documentation-2026-10-28).

## Historical release — PLAYER-NAV-01 bounded G6 snapshot (2026-10-26 UTC)

[PR49](https://github.com/tanntran2000/Build-Settlement/pull/49) merged frozen head `25869cd739b6d3929b26438772efd4d5b1426db5` into `main` at `085960c4d18b57f7e6bd004fded1a3325fd3c64d`, tree `a120207bb32efd84a39840ec90b6837f648a5691`. GitHub commit data and remote refs confirm that merge, its parents (baseline `facadbb22dded929989357003345a17220ba04db` and frozen head), and the tree shared with the reviewed candidate.

**Released scope:** the approved [PLAYER-NAV-01 v0.3 design](superpowers/specs/2026-10-26-player-first-navigation-design.md) and [plan](superpowers/plans/2026-10-26-player-first-navigation.md) reorganize only a started Character Life session: City, Characters, Reports, Session and Help; one selected Character window with Description, Inventory, Work and Relations; guarded weekly turns and grouped reports. Navigation retains unapplied workforce/post intent without applying it; End Week uses committed settings, resets workforce input and retains post intent. Successful Continue/Import returns to City/You/Description, closes private disclosures and clears drafts/errors/report, including same-id loads. Failed, rejected, stale or superseded loads preserve session and UI intent apart from checkpoint error/notice. Inventory remains an explicit empty area; gameplay, save schema, equipment, other modes and dependencies are not expanded.

**Release CI:** [premerge CI40399970863 / job121842875856](https://github.com/tanntran2000/Build-Settlement/actions/runs/40399970863/job/121842875856) and [main CI40402149268 / job121850500627](https://github.com/tanntran2000/Build-Settlement/actions/runs/40402149268/job/121850500627) completed SUCCESS. Live GitHub metadata/job logs confirm each ran **1,303 unit tests / 43 files and 219 Chromium browser tests, zero skipped/flaky/failed**. Retained Git manifests bind the PR head/base and synthetic checkout `9ecdccba0302e0a87f8e00f3f2775227ed6bf373` to the approved tree; the main checkout is the actual merge above with that same tree. CI does not execute `check:architecture` or `test:architecture`.

**Independent local evidence:** the final Claude Reviewer records whole-branch spec/quality PASS, APPROVE and zero blockers at the frozen head/tree; the final Claude Tester records seven local gate exits 0, including the architecture scan and **154 standalone architecture regressions**. Retained sibling-worktree reports/logs are `qa-player-nav-final-review/logs/player-nav-final-review-25869cd/final-independent-rereview.md` and `qa-player-nav-final-test/logs/final-independent-test/round2-25869cd/`. Their hashes were checked separately as provenance. These are existing product results, not CI architecture execution, fresh product tests or independent approval of this tracker change; local evidence remains retained, not uploaded.

**Accepted nonblocking follow-ups:** M1 — successful Continue/Import confirmation stays hidden until Session is visited; no perceivable-notice claim. N1 — spec wording “Character window” is retained over plan “Character details”. N3 — pre-existing Help `End Week.For immigration` missing-space copy and its pinned exact test assertion require separate scoped work.

**Limits and history:** manual pixels, Narrator/screen readers, true zoom/computed 200%/400% text resize, non-Chromium browsers, OS-rendered open select dropdown, literal dispatcher counts and rejected-load focus position remain unverified; glyph-core pixel probes are antialias-limited. No manual or WCAG PASS is claimed. Historical QOL branches/evidence and manual/setup unknowns remain preserved without waiving their gates. MCP continuation remains separate; this UI release includes no MCP server/SDK/client connection. This entry supplies the plan's Task 4 Step 5 / AGENTS G6 tracker documentation, preserving all prior snapshot bodies and whole-module checklists. Independent Claude docs review/test at the new documentation SHA and any later required CI/protection gates remain pending; product acceptance does not approve this documentation candidate.

## Historical release — MCP Stage0 bounded G6 snapshot (2026-10-26)

[PR47](https://github.com/tanntran2000/Build-Settlement/pull/47) merged reviewed head `c80e22416e36be7f73da85dcf901ec6b34e928b4` into `main` at `e27763380b9235c4efc92db0e1be6620f4d3f425`. GitHub main and the clean starting HEAD were verified at that merge; its tree `4d33344c16623e5c0027f1a2444d5db38b10c86a` is identical to the reviewed candidate.

**Released scope:** the [Stage0 plan](superpowers/plans/2026-10-26-solo-mcp-stage0.md) supplies phase-aware live Planning/Report validation, a shared nine-action full-session executor, detached observations containing explicitly selected Player-visible fields, and Character Life UI dispatch with DOM parity coverage. Strict Planning-only persistence, existing saves and old modes are preserved. Production code grew by net 199 lines; no gameplay, bonus or dependency was added. This is a shared library foundation: no actual MCP server, SDK or client connection is released, and no unmeasured performance improvement is claimed.

**Release evidence:** [premerge CI40302479196](https://github.com/tanntran2000/Build-Settlement/actions/runs/40302479196) and [main CI40303804848 / job121507847080](https://github.com/tanntran2000/Build-Settlement/actions/runs/40303804848/job/121507847080) succeeded; the main job log confirms `e27763380b9235c4efc92db0e1be6620f4d3f425`, 1,303 unit tests and 164 Chromium browser tests. PR47 and the retained Stage0 ledger record independent per-task reviews/tests and Claude whole-branch audit `mcp:9dfdd427-fa8b-4fc4-a1ff-2bd71b701639` (2026-10-26 09:41:14 UTC): SpecCompliance PASS / Quality PASS. The independent Task 4 Tester report and raw logs at `qa-solo-mcp-task4-test/logs/task4-independent-20261026/` record the architecture scan and **154 architecture tests, exit 0, run locally at the reviewed head**. These are prior release results, not fresh product tests or approval of this documentation change. CI does not execute `check:architecture` or `test:architecture`; its PASS must not be credited with those local checks. Local evidence remains retained, not uploaded.

**Pending, outside this closeout:** QOL `feat/solo-city-overview` at `9503bbaca59d7f4adc947cee45d09d9ea117fd18` is unmerged. It needs reconciliation with Stage0's shared UI and observation/DOM parity tests, followed by review/tests/CI on the resulting candidate. Its manual 200% text, 400% zoom and Narrator gates remain OPEN; Stage0 automation does not satisfy or waive them. Stage1 locking and Stage R runtime/client compatibility remain pending under the [staged design](superpowers/specs/2026-10-26-solo-mcp-playtesting-design.md).

**History boundary:** earlier snapshots and their evidence remain unchanged apart from relabeling the previous current snapshot historical. This bounded entry does not reconstruct missing intermediate releases or complete the older whole-module checklists. Separate Claude Reviewer and Tester gates remain required for this tracker-only candidate.

## Historical release — bounded G6 snapshot through PR41 (2026-10-23)

Verified clean base and GitHub `main`: `4cc45b7d00e89fbcdc38d3971c7b766bb17f9a1d`, tree `2c1303ecf0e71e62475dcc8df9e712e760fec767`. Git ancestry confirms all four merges below are included. GitHub PR/Actions metadata confirms each merged PR and completed successful main-push run at its exact merge SHA. These are **prior release results**, not checks newly executed by this documentation Builder.

- [PR36 — optional population trial](https://github.com/tanntran2000/Build-Settlement/pull/36): head `a2049db71ec2337593b08a7d244b02c477ec4ba3`, merge `1d001998c95f597fb23ab1410854bb149e207b44`; [main CI39928225602](https://github.com/tanntran2000/Build-Settlement/actions/runs/39928225602) PASS. `?mode=population` / `tile-population-01` adds bounded passive arrivals after opening-population economics; legacy tile behavior and assigned workforce are preserved. Provisional TRIAL balance, separate ruleset and atomic cross-mode checkpoint rejection do not complete POP.
- [PR38 — Windows test portability](https://github.com/tanntran2000/Build-Settlement/pull/38): head `8abe3fe0d40d691e09d82914eb1a6035062a1607`, merge `260b08d7e16f25c016348fa7ae3aa5f26753802f`; [main CI39915488549](https://github.com/tanntran2000/Build-Settlement/actions/runs/39915488549) PASS. Only the constant regression-build test command's platform-shell launch changed; gameplay did not.
- [PR40 — manual local checkpoint](https://github.com/tanntran2000/Build-Settlement/pull/40): head `48b4ed36d7ceff768d81d1061bf214d5cfea2b63`, merge `6b4d7721acd68a6c14f545f32ed4f5a7c6c3a404`; [main CI39959680630](https://github.com/tanntran2000/Build-Settlement/actions/runs/39959680630) PASS. One legacy-only Planning Save/Continue slot per browser profile/origin; reload starts fresh, errors preserve state/stored bytes atomically, and JSON Export/Import remains the portable backup. Population mode never reads/writes this slot. PR-recorded independent evidence: **792 unit, 92 browser, 14 adversarial checks** on that head, Windows Chromium over HTTP; **no file-protocol test**. Site-data clearing loses the local slot.
- [PR41 — standalone architecture gate](https://github.com/tanntran2000/Build-Settlement/pull/41): head `4571cd799a7c0b329ef1bb3874f01ca85a700005`, merge `4cc45b7d00e89fbcdc38d3971c7b766bb17f9a1d`; [main CI39972699531](https://github.com/tanntran2000/Build-Settlement/actions/runs/39972699531) PASS. PR-recorded independent evidence: **154 architecture regressions, 792 unit, 92 browser**, plus **28 Tester URL probes / 29 Reviewer checks** on the repaired head. Old `88ea7f7` remains **FAIL F01** for omitted file-URL dependencies; repair `4571cd7` closes F01 without retroactively changing that verdict. The old 13 generic probes were not rerun for the repaired head.

**Architecture contract and limits:** the PR41 WP newly approved this internal dependency matrix: core/content import no other internal package; simulation/persistence may import core; UI may import core/content/simulation/persistence. Type-only edges count; cross-package cycles fail, within-package cycles remain legal. This is not a historical LAW-02 matrix or a new DOM/state-mutation/external-library check. Scan recursively only `.ts` (including `.d.ts`) and `.svelte` under `packages/{core,content,simulation,persistence,ui}/src`; exclude directories `__tests__`, `node_modules`, `dist`, `build`, `coverage`, `.git`, and files ending `.test.ts` or `.spec.ts`. TS imports/re-exports/import types, generic/type declarations and both Svelte script bodies are analyzed; markup/CSS are excluded. Per [Scope Clarification 01](../tools/Scope-Clarification-01.md), actual Svelte script-tag `generics` attributes emit located `UNSUPPORTED_SVELTE_GENERICS` errors, yield `INCOMPLETE` / exit 2 and create no attribute edges; proven body violations remain visible. Malformed source is INCOMPLETE. The transitive `svelte-eslint-parser` dependency/API remains a maintenance risk; missing parsers fail setup nonzero. Windows/Node 24 was independently tested; **POSIX checker execution was not locally run**.

`npm run check:architecture` and `npm run test:architecture` remain standalone: existing CI does **not** execute either command, even though its Vitest step name mentions architecture. Main CI PASS above must not be presented as standalone-gate execution evidence.

**Remaining scope:** full POP/RES/R3 are incomplete; Law, Event/buffs and UI overhaul remain deferred. Autosave/cloud save, report/history persistence, migration and New Game+ remain outside this bounded release. No next gameplay WP is selected. Current behavior is bounded by the [population amendment](superpowers/specs/2026-10-20-weekly-tile-buildings-trial.md#pop-passive-arrival-trial-01--separate-bounded-population-mode) and [local-checkpoint amendment](superpowers/specs/2026-10-20-tile-trial-save.md#amendment-2026-10-23--wp-r3-tile-local-checkpoint-01-prospective); no formulas, design decisions or policy are expanded here.

**History boundary:** all older current/next/candidate/NOT IMPLEMENTED statements and maturity/checklist entries below retain their snapshot scope. PR33's no-growth claims are superseded only for PR36's optional trial; old no-local-save claims only for PR40's legacy slot. The original evidence, design decisions and open whole-module checklists are preserved. New Builder checks and review handoff are separate in [HANDOFF](../HANDOFF.md). This docs-only candidate does not claim independent approval, new CI or publication; root assigns independent Claude review and Tester before any later publication decision.

## Historical release — PR33 bounded foundation closeout

**DOC-PR33-FOUNDATION-CLOSEOUT-01** records the released scope and remaining boundaries. It closes documentation for already approved work, not a new gameplay feature or the full POP/RES/R3 modules.

[PR33](https://github.com/tanntran2000/Build-Settlement/pull/33) merged as `5f6f317b0d7005661e31b7648a4f4996ae7b6bbe`, from final head `81825c1ccb3182f2e2caff25c27c6187f478a82d`, with tree `d3f4abd6cb7213795ca76281ed87144d1809ab5c`. [Main CI39579990735](https://github.com/tanntran2000/Build-Settlement/actions/runs/39579990735) completed successfully on the main push for that exact merge SHA. These are existing release facts, not fresh test counts or an independent verdict from this documentation task.

Completed in PR33: [needs helper and immediate End Week integration](superpowers/plans/2026-10-21-tile-needs-foundation.md), [contextual building feedback and exact milli formatting](superpowers/plans/2026-10-21-tile-feedback-precision-fixes.md), clearing stale workforce submission errors on draft edit, and the [separately approved concise README/runtime-reference correction](superpowers/plans/2026-10-21-player-readme-scope.md). The needs extraction is complete within its bounded scope; it must not be selected again from the older checkpoint below. No balance, recipe, save-schema or assignment-lifecycle change is claimed by these fixes.

Current tile runtime also retains the previously released catalog/resource building loop, persistent confirmed workforce, ordered production/input consumption, tax/upkeep/Goods service, Food/Happiness and planning-only JSON checkpoints with atomic load and stale-read guards. See the [tile spec](superpowers/specs/2026-10-20-weekly-tile-buildings-trial.md) and [checkpoint spec](superpowers/specs/2026-10-20-tile-trial-save.md). Goods service is not physical Goods inventory; classic Weekly and R1 have separate contracts. Existing approved versus implementation-TRIAL classifications remain unchanged.

Still open/deferred: full POP/RES/R3 integration; implementation of the historical user-requested passive population growth direction, with weeks as the time unit (no selected rate/formula, cohort-policy contract or resolution phase/order within End Week); Law; Event/buff-debuff and effect integration; UI overhaul; autosave/cloud save, report/history persistence, migration and New Game+. Current management/End Week commands do not implement population growth. This closeout records that user direction, not new approval of an implementation contract. No next implementation packet is selected by this closeout. README, runtime, tests, catalog, schema, dependencies and existing design formulas are unchanged.

**Historical checkpoint reading rule:** snapshots and maturity/checklist entries below preserve their original evidence and scope. Old "current", "next", "pending" and "NOT IMPLEMENTED" wording belongs to those snapshots; it does not reverse the bounded PR33 release or imply that whole modules are complete. Later design decisions remain authoritative only within their expressly stated scope.

## Historical PR32 selection checkpoint — needs foundation, now released in PR33

Verified current main is `a3606f7b9d7ed4fbeecda53dc2a19a96e3d818c8` ([PR32](https://github.com/tanntran2000/Build-Settlement/pull/32)), including [PR31](https://github.com/tanntran2000/Build-Settlement/pull/31) report-transition guards and persistent workforce feedback. Prior [main CI39531399782](https://github.com/tanntran2000/Build-Settlement/actions/runs/39531399782) passed683unit/52browser; these are existing release results.

Next selected packet: [WP-RES02-TILE-NEEDS-FOUNDATION-01](superpowers/plans/2026-10-21-tile-needs-foundation.md), extract existing Food/Goods-Happiness arithmetic into a pure internal simulation module and consume it immediately in End Week. No new UI/gameplay/state/save fields, balance or dependencies. Focused arithmetic characterization and full continuation/checkpoint regressions are required; current gates/evidence belong to its plan, not the historical release counts above. Full Resource/Survival, POP and effect integration checklists stay open.

Faltering/Flourishing runtime remains blocked by the Food rulebook's explicit pending activation/lifetime, reserved-versus-effective WF, exact history/RNG/recovery and effect-state contracts. Do not reopen already implemented TRIAL zero-population/rounding/Gold-loop policies or invent their final balance. Law, Tension/crisis, exploration/combat and UI/UX overhaul are outside this packet. The historical checkpoint sections below are preserved.

**Later user scope:** buff/debuff and Event design are deferred together. No lifecycle/effective-WF question or implementation belongs to this packet; approved formulas remain recorded. After finishing this extraction, choose the next foundation independently of buff/debuff and Event.

## Historical PR30 planning-checkpoint release — bounded R3 subset

PR29 merged at `07dbdd97ae144c28cb13245c0c628dbddd8d4eba`, audited head7d823b9/tree30e61f0. Independent Reviewer+Tester PASS and [main CI39397236232](https://github.com/tanntran2000/Build-Settlement/actions/runs/39397236232) PASS665unit38browser. Mode=tiles has construction/extraction/Goods service/minimal tax-upkeep/Food consumption-Happiness; old no-construction/no-income statements below retain pre-PR29 history. Existing numerical policies remain TRIAL where identified by its spec.

[R3-TILE-SAVE-01](superpowers/specs/2026-10-20-tile-trial-save.md) was merged in [PR30](https://github.com/tanntran2000/Build-Settlement/pull/30) at `039fc82f80d16a5fb7e1bf784d279785b78fd1e4`, from audited head `757570c603bebb7f026413e610a4252b781212b1`; merge tree `e36845acebd7039ac00c738c0b1b9dfb39bba06e` matches the candidate. [Main CI39407997417](https://github.com/tanntran2000/Build-Settlement/actions/runs/39407997417) PASS:683unit/21files,43browser, lint/typecheck/build/audit0. Planning JSON checkpoints, validated codec/atomic load and stale-read protection are released. Full R3/POP/RES remain incomplete: no autosave/cloud save/migration, report-history save, NewGame+, Law or UI overhaul. The separately authorized private PR30 HTML delivery succeeded; this historical receipt is not authorization to upload another build. [QA corrections](superpowers/specs/2026-10-20-qa-report-transition-fixes.md) are a separate bounded follow-up; old candidate/pending notices below retain their checkpoint context.


## Historical PR28 Goods checkpoint — design before tile implementation

Base main đã xác minh: `beb963fcb592d22db5ae430373aca4c6fd70390d` (PR28). [Goods flow và authority](design/TENSION-CRISIS-GOLD-DECISIONS-01.md#goods-requirement-flow--later-approved-clarification): **Goods vẫn là Requirement, không có kho Goods**. Building dùng Wood/Iron một lần mỗi End Week; nhu cầu = tổng dân × định mức chưa chốt, phần phục vụ bị giới hạn bởi công suất Market; Goods % = phục vụ / nhu cầu × 100% khi nhu cầu > 0. Market cấp cao phục vụ nhiều dân hơn, không tăng định mức nhu cầu. Dùng cùng kết quả tuần cho Gold/Happiness, không trừ nguyên liệu lần hai hoặc tự nhân Market thêm vào doanh thu.

Physical inventory hiện hành/đích là 5 loại Wheat/Gold/Wood/Iron/Food. Các target 6 kho có Goods bên dưới là lịch sử đã supersede; catalog tĩnh vẫn snapshot cũ, chưa sửa UI/source. Recipe, định mức, capacity theo LV, hệ số/phase Gold-Happiness, xử lý dư công suất, zero population/demand, rounding, giá và chia 25% chưa duyệt. Food/effect và Tension giữ nguyên; không Law/migration/runtime mới. Gói hiện tại chỉ đồng bộ 8 tài liệu rồi kiểm tra, audit và CI theo gate thường; các checkpoint trước giữ bối cảnh lịch sử.


## Historical PR28 design checkpoint — Tension/crisis/Gold, preserved

Base main đã xác minh: `d89a858c7eb5d29829538423eec8238797801875` (PR27). [Decision Record 01](design/TENSION-CRISIS-GOLD-DECISIONS-01.md) là nguồn đối chiếu quyết định mới: **4 Status chung thành phố Happiness / Security / Corruption / Tension**; Food/Goods vẫn là Requirements, khác kho vật lý. Tension không bằng `100 − Happiness`; miền/clamp Tension 0–100 vừa duyệt cho trial, initial/precision chưa duyệt. Ba nhóm xã hội không đổi, không thêm class bars hoặc migration.

Mốc thiếu Food và H < 30 trong 3 tuần liên tiếp nay mở **yêu sách nghiêm trọng**, không trực tiếp rebellion. Trial đã duyệt: cảnh báo T ≥ 50 hoặc thiếu Food và H < 30; protest T ≥ 75 sau 2 tuần demand chưa giải quyết; rebellion T ≥ 90 sau 2 tuần protest chưa giải quyết; cửa sổ cuối 4 tuần; tối đa một bậc leo thang mỗi End Week. Công thức trial mới duyệt: `pressure = 8s + 6u + 4x`; `recovery = 4 × min(1 − s, 1 − u) × (1 − x)`; `T_next = clamp(T_prior + pressure − recovery − EventRelief, 0, 100)`. `s/u/x` là tỷ lệ thiếu Food/upkeep chưa trả/gánh nặng thuế dư, miền 0–1. Mapping thuế, zero-demand/due, Event relief cụ thể, phục hồi hai tuần/bậc, cooldown, trigger tài chính và semantics xử thua chưa duyệt. Đề xuất cứu nguyên nhân tại hạn cuối phải được xét trước thua vẫn cần chốt.

Ví dụ điều kiện không Food, trả đủ upkeep, thuế trung tính, không Event relief và H 80 / T 0 minh họa: T tăng 8/tuần; demand tuần 7 → protest tuần 10 → rebellion tuần 12 → hết cửa sổ cuối tuần 16. Đây không phải initialization hoặc timeline chung.

Gold: thuế; Goods contribution theo fulfillment từ demand tổng dân và capacity Market như clarification phía trên; explore/combat. Chi: xây dựng một lần, upkeep riêng từng building tăng theo level của chính nó, quân đội và Market purchases. Khoản 1 Gold/mẻ Farm được credit vào upkeep **cùng Farm/cùng tuần**: `extra = max(0, upkeep − batch Gold paid)`, không hoàn chênh lệch hoặc thu trùng. Đây là thiết kế, chưa chạy; hệ số thuế/giá/phí/upkeep/quân đội và Gold âm/nợ vẫn pending.

**NOT IMPLEMENTED:** không đổi source, tests, schema, CI/dependencies hoặc công thức Food/Happiness/Faltering/Flourishing. Runtime vẫn 5 stock PR26, chưa consumption/Status/Gold income/upkeep/crisis. Catalog tĩnh PR25 còn snapshot 3 Status; cập nhật UI cần WP riêng. Đây là checkpoint PR28 đã merge sau audit/CI; gói Goods mới và gates nằm ở mục đầu, không mở rộng runtime/deploy/ZIP. Law vẫn DEFERRED. Các checkpoint bên dưới giữ bối cảnh lịch sử và chỉ được supersede trong phạm vi nêu rõ.

## Historical runtime implementation evidence — PR #26 merge, contract unchanged

Runtime base `02e58b1fe6b9ef42c048cd4fede8bb5bc5aadf4d` đã merge [PR #26](https://github.com/tanntran2000/Build-Settlement/pull/26) từ candidate `ef24fa2ca5505a8b5d59665fc7df5435989f6371`, base `6971a1bbc66bfc3691fe7b804ee6453a7cffc158`. Reviewer và Tester độc lập đã PASS đúng candidate; merge tree `ed93caee537d8df30d1bd23ac49a740d73bf0463` trùng tree đã audit. [Main CI 39364392563 / job 118437735555](https://github.com/tanntran2000/Build-Settlement/actions/runs/39364392563/job/118437735555) SUCCESS trên đúng merge SHA: 650 unit tests / 18 files và 35 browser tests, cùng audit, lint, typecheck và build. Đây là bằng chứng release vào main đã ghi nhận, không phải tuyên bố test vừa chạy trong lượt tài liệu này.

Runtime Weekly hiện có 5 stock Gold/Wheat/Food/Wood/Iron và chuỗi Farm → Wheat → Food Processor → Food. Farm `1 WF + 1 Gold → 2 Wheat`; Processor `1 WF + 2 Wheat → 2 Food`; mỗi công trình tối đa 5 mẻ/tuần, WF nguyên, dùng chung pool từ cohort. World mới có 100 cư dân → 10 WF, Gold 10 / Wheat 0 / Food 4 / Wood 0 / Iron 0; Farm và Processor operational cấp sẵn. Giữ contract tại [WP-WHEAT-FOOD-CHAIN-01 v0.1](work_packages/WP-WHEAT-FOOD-CHAIN-01_v0.1.md). Các checkpoint bốn stock/direct Food bên dưới là lịch sử đã được thay thế trong player loop này.

Chưa triển khai consumption/Requirements, Happiness/Security/Corruption/Tension, ba nhóm xã hội hoạt động, Goods production, Law, construction hoặc migration. Reload vẫn reset world trong RAM; chưa save/load bền vững, chưa L4 cho toàn bộ module, chưa demo/deploy/ZIP. Không đổi bất kỳ source/schema/runtime nào trong gói tài liệu này. Hậu kiểm PR26 đã được ghi vào tài liệu PR27; candidate docs hiện tại và HOLD nằm ở checkpoint đầu. Không xóa các checkpoint cũ.

## Historical approved trial calculations — documentation only, NOT IMPLEMENTED at that checkpoint

[Trial Rules 01](design/FOOD-HAPPINESS-TRIAL-RULES-01.md) lưu công thức Food/Happiness/Faltering/Flourishing và warning/rebellion ban đầu được user xác nhận sau PR26; Decision Record 01 nay thay direct rebellion bằng serious demand, với đơn vị, ví dụ, nguồn approval và supersession chính xác. Đây là **APPROVED TRIAL BALANCE**, không phải runtime hoặc balance cuối. Không nâng trạng thái module lên L2/L3/L4 từ việc ghi công thức; Weekly chưa gọi consumption, resolver, RNG, active-effect lifecycle hoặc event/defeat mới. Existing production và modifier-zero wrapper không đổi.

Starvation Faltering được thiết kế tồn tại tới recovery, riêng nguyên nhân này thay thế negative timer 3 tuần cũ. Flourishing giữ lifecycle 3 tuần và qualification 3 tuần riêng, với chance 20% sau khi đủ chuẩn. Những dữ liệu này chưa có trong state/schema. Numeric precision, initial Happiness, phase `T+1`, opposition/expiry, random-draw và event idempotency, crisis recovery/failure semantics còn cần spec/WP được duyệt; bộ stage threshold/response window mới nằm ở Decision Record 01. Không tự thêm điều kiện thứ tư “không có Faltering” vào eligibility đã xác nhận.

**Implementation blockers:** tổng Food tối đa từ fixture Gold 10 / Food 4 hiện tại là 24, chỉ đủ tối đa 6 tuần cho 100 dân ở demand 4 nếu không có Gold inflow; WF nguyên và cap 5 + 5 làm 10.4 WF không thêm mẻ trong khi 9.95 WF không giao đủ 10. Đã duyệt hướng nguồn/chi Gold và Farm credit, chưa duyệt hệ số hoặc timing tạo loop; chưa duyệt thay recipe/cap hoặc WF lẻ/carry; không triển khai workaround hay điều kiện thua. Giữ tiêu chí nhẹ/mod-friendly; không Law, Goods production hoặc engine mới.

## Historical documentation checkpoint — preserved

> **Đối chiếu cục bộ 2026-10-20 trước PR25/PR26 — documentation only, không đóng G6 tại thời điểm đó**: checkout branch `work`, HEAD và remote `main` cùng `7ca4c2348f11740babd3b4fa4272b4e1e047cd5b` (PR #24); xác minh bằng `git rev-parse HEAD` và `git ls-remote origin refs/heads/main`. Ref `origin/main` cục bộ vẫn cũ tại checkpoint đó, không dùng làm main hiện tại. Trạng thái hiện tại nằm ở mục PR26 phía trên.
>
> [Thiết kế non-Law mới](design/SOCIAL-REQUIREMENTS-STATUS-DRAFT-01.md): đúng 3 nhóm labor/intellectual-scientific/merchants; tên đề xuất The Makers’ Union / The Luminary Circle / The Mercantile League, UI Makers / Luminaries / Merchants. Food/Goods là Requirements toàn thành phố riêng với inventory; chỉ Happiness/Security/Corruption là Status, miền thiết kế 0–100. Cả ba nhóm cùng đóng góp qua điều kiện/công trình/hiệu ứng tương lai, không Merchants = Corruption. Weekly vẫn bốn stock; sáu loại inventory, Requirements và Status mới chưa mô phỏng. **Law / Civic Charter DEFERRED**, không migration hoặc balance mới. [WP đề xuất](work_packages/WP-SOCIAL-CATALOG-PRESENTATION-01_v0.1.md) chờ G1; chưa code, không nâng L1–L4 hoặc công bố bản phát hành.

> **Mục đích**: Bảng đối chiếu tiến độ trung thực giữa Bạn và các AI Agent. Tuyệt đối không đánh giá "Hoàn thành" khi chỉ mới dừng ở mức khai báo Interface/Type.

---

## Historical candidate WP-WEEKLY-PLAYER-ENTRY-01 v0.1 — checkpoint trước merge

Nền `d13b9f9536e0eaeec900099b07be164c3b993212`. Player entry implementation: production `/` và mọi query mở Weekly bằng `src/main.ts` (`lang=en`, logger weekly); R1 dùng `regression/main.ts` (`lang=vi`, logger r1). Hai preview origin4173/4174 tách storage; production giữ khả năng đọc record r1 cũ trên cùng origin. Production artifact chỉ `packages/ui/dist`; regression ở `packages/ui/regression/dist`, không ship/không đưa vào ZIP.

Trạng thái: **candidate implementation, local gates đạt; chờ CI + hai audit độc lập trên exact SHA**. Local:617 unit/17file,29 browser; lint/typecheck/build đạt, audit0 vulnerability; RED entry5fail trước implementation. Không ghi hoàn tất G6, demo hoặc L4. Test entry/import graph/artifact isolation mới cộng với các assertion R1/Weekly/logger giữ lại. Xem [WP, công thức và nghiệm thu](work_packages/WP-WEEKLY-PLAYER-ENTRY-01_v0.1.md).

Cơ chế runtime không đổi: đúng4 stock Weekly Gold/Food/Wood/Iron; 100 Middle →10WF; cap10WF; chi1Gold/WF, tạo2Food/WF theo phần đủ Gold; Food consumption/Gold income chưa có. Hướng thiết kế kế tiếp đã xác định6 stock Wheat/Gold/Wood/Iron/Food/Goods: Goods là hàng hóa vật lý dùng trao đổi, không phải status; Food chỉ được chế biến từ Wheat qua building trong cùng tuần thu hoạch. Recipes, rates, capacity và cost chưa được duyệt. Triển khai6 stock và UI/UX mới **PLANNED** dưới WP riêng; không đưa sáu kho R1 vào player loop hoặc thêm migration. Những dòng route `/` R1 / `?mode=weekly` ở checkpoint bên dưới là mô tả lịch sử trước gói entry này.

## 1. Thang Đo Trạng Thái (4 Cấp Độ Nghiêm Ngặt)

| Cấp Độ | Tên Trạng Thái | Định Nghĩa Kỹ Thuật |
| :---: | :--- | :--- |
| **L1** | **Đã định nghĩa (Defined)** | Mới chỉ có khai báo Type, Interface, Enum hoặc Schema rỗng. |
| **L2** | **Đã triển khai (Implemented)** | Đã có hàm logic thực thi (Business Logic / Calculator / Factory). |
| **L3** | **Đã kiểm thử (Tested)** | Có Unit Test tự động (Vitest) chứng minh hành vi và các trường hợp biên. |
| **L4** | **Đã tích hợp (Integrated)** | Đã kết nối vào vòng chơi (Loop), người chơi thao tác được qua UI và lưu/tải bền vững. |

---

## 2. Ma Trận Trạng Thái Thực Tế Từng Module (Codebase Reality Matrix)

Historical module snapshots below retain their evidence and maturity levels; use the current release section for the later bounded tile/population/checkpoint slices. Old candidate and no-save descriptions do not override those releases or imply full-module completion.

| Package | Đường dẫn File | Chức Năng Cốt Lõi | Trạng Thái Thực Tế | Ghi Chú Kỹ Thuật Chi Tiết |
| :--- | :--- | :--- | :---: | :--- |
| **core** | `src/domain/character.ts` | 3 trục thân phận, Nhu cầu, Cảm xúc | **L3 (Đã kiểm thử)** | Đã có factory `createNamedCharacter` với strict validation (chặn tuổi âm, kiểm tra [0, 100], reject NaN/Infinity) và Deep Clone cô lập object. |
| **core** | `src/domain/relationship.ts` | Ma trận quan hệ 8 chiều | **L2 (Đã triển khai)** | Đã có interface và default factory. Tính toán biến thiên quan hệ chuyên sâu chờ R4/R5. |
| **core** | `src/domain/memory.ts` | Hệ thống Ký ức động | **L1 (Đã định nghĩa)** | Mới chỉ có Interface `Memory`. Chưa có hàm decay hay scheduler. |
| **core** | `src/domain/settlement.ts` | Vòng đời lãnh địa & Handoff | **L3 (Đã kiểm thử)** | Đã có factory `createSettlement` chặn kho âm ban đầu, cô lập object; logic chuyển giao Handoff chờ R4. |
| **core** | `src/domain/population.ts` | Quần thể dân cư Cohort | **L3 (Đã kiểm thử)** | Đã bổ sung trường bắt buộc `socialClass: SocialClass` và factory `createPopulationCohort` có kiểm định biên. |
| **core** | `src/domain/resource.ts` | Kho tài nguyên lãnh địa | **L3 (Đã kiểm thử)** | Đã kiểm thử default inventory. Logic sàn 0 và Cấp phát - Thiếu hụt đã được bảo vệ tại simulation. |
| **core** | `src/domain/gamestate.ts` | Chân lý dữ liệu toàn thể & Invariant | **L3 (Đã kiểm thử)** | Đã có `validateGameState` kiểm tra Invariant 0/1 Active hai chiều, Key-ID matching, kho tài nguyên không âm, đầy đủ dictionary chỉ số, từ chối `NamedCharacter` trùng ID toàn `GameState`, cùng 4 nhóm runtime-validation guard (`WP-VALIDATION-GUARDS-01`): `worldMetadata` (`worldSeed` finite, `gameVersion` string), `authority`/`reputation` ($[0, 100]$), `status` (canonical union), và `facilities` (mảng đối tượng `Facility` hợp lệ). |
| **core** | `src/time/clock.ts` | Đồng hồ thời gian mô phỏng | **L3 (Đã kiểm thử)** | Đã kiểm thử tiến ngày, tuần, năm deterministic. Tích hợp làm clock duy nhất trong `GameState`. |
| **core** | `src/command/command.ts` | Hệ thống Lệnh (Commands) | **L3 (Đã kiểm thử)** | Đã có `Command`, `CommandResult`, `AdvanceDayResultData`, `AuditEntry`. Dispatcher điều phối tại simulation. |
| **core** | `src/command/effect.ts` | Hệ thống Effect & Audit Log | **L3 (Đã kiểm thử)** | Bổ sung `CLOCK_ADVANCE` và trường `allocated`/`deficit` vào `RESOURCE_DELTA`. |
| **core** | `src/social/calculator.ts` | Tính toán năng lực xã hội vĩ mô (POP-01A + Workforce v2) | **L3 (Đã kiểm thử — Module nội bộ)** | Pure snapshot calculator (`calculateSocialResourceBreakdown`, `calculateSocialResources`): tính `headcount`, `populationBlocks`, `laborCapacityMilli` (theo chuẩn Workforce v2 `/ 10` ở PR #5 `699f32c`, `upper = 0`, thay cho công thức `/ 100` và `upper = 500` của POP-01A ban đầu), `purchaseDemandCapacityMilli`, `survivalFoodNeedMilli`, `lifestyleFoodDemandMilli`. **Không export trực tiếp; PR #20 đã dùng qua wrapper Weekly trong simulation/UI thử nghiệm. Chưa có persistence, chưa đạt L4.** |
| **core** | `src/social/satisfaction.ts` | Satisfaction theo từng nhu cầu (slice POP-01B) | **L3 (Đã kiểm thử — Module nội bộ)** | `calculateSatisfaction` là pure function từ demand/allocated, trả tỷ lệ [0, 1], demand = 0 trả 1; kiểm định số nguyên an toàn không âm. Đã merge [PR #14](https://github.com/tanntran2000/Build-Settlement/pull/14), có 27 unit tests. **Chưa export ở `packages/core/src/index.ts`, chưa nối economy/nhịp ngày, Support, health/labor, UI hay persistence; chưa hoàn tất POP-01B, chưa đạt L4.** |
| **core** | `src/social/workforce.ts` | Tổng hợp nhân lực & Ranh giới số học Effective WF | **L3 (Đã kiểm thử — Module nội bộ)** | Cung cấp `calculateWorkforceHeadcount` và `calculateEffectiveWorkforceMilli` (áp dụng `modifierBps` một lần); không tự động tích hợp City Effects; không bao gồm phân bổ công việc. **Không export trực tiếp; PR #20 đã dùng qua wrapper Weekly trong simulation/UI thử nghiệm. Chưa có persistence, chưa đạt L4.** |
| **core** | `src/resource/allocation.ts` | Nguyên tắc phân bổ tài nguyên sàn 0 | **L3 (Đã kiểm thử — Module nội bộ)** | Các hàm nguyên thủy phân bổ tài nguyên vật lý (Demand -> Allocated -> Deficit), bảo toàn tài nguyên sàn 0 và bảo toàn số lượng, kiểm định RangeError. **`resolveResourceFlow` đã export và được dispatcher Weekly dùng ở PR #20; chưa thay phép tính R1 `simulation/src/economy.ts`, chưa có persistence/L4.** |
| **core** | `src/status/effects.ts` | Vòng đời hiệu ứng đô thị (City Effects) | **L3 (Đã kiểm thử — Module nội bộ)** | Kiểm định candidate (`assertCandidate`), vòng đời timed City Effect 3 tuần dùng chung, thay thế bậc và chống làm mới chu kỳ (anti-refresh). Chưa chứa bộ giải mã Status -> City Effect. **Chưa export ở `packages/core/src/index.ts`, chưa nối vào `simulation`/UI/persistence (chưa đạt L4).** |
| **core** | `src/medal/*` (`types.ts`, `validation.ts`, `loadout.ts`, `projection.ts`, `index.ts`) | Nền tảng Huân chương (Medal Core Loadout & Modifier Projection) | **L3 (Đã kiểm thử — Module nội bộ)** | Triển khai tại `WP-HAVEN-MEDAL-CORE-FOUNDATION-01` (PR #9, merge commit `0d1fa4eb1cbfb81fa66bae7482918bf9d0d09675`): kiểm định `MedalDefinition` & `PlayerMedalState` (`validateMedalDefinition`, `validateMedalRegistry`, `validatePlayerMedalState`), điều kiện trang bị & chuyển đổi nguyên tử 3-slot (`getMedalSlotOptions`, `assignMedalToSlot`, `unequipMedalFromSlot`), chiếu danh sách `ModifierContribution` bảo toàn thứ tự (`projectEquippedMedalModifiers`), barrel nội bộ `src/medal/index.ts`. **Chưa export ở `packages/core/src/index.ts`, chưa gắn vào `GameState`/`Settlement`, chưa kết nối `simulation`/UI/persistence (chưa đạt L4).** |
| **simulation** | `src/dispatcher.ts` | Command Dispatcher & Authority Gate | **L3 (Đã kiểm thử)** | Pipeline 4 bước (state -> command -> authority -> handler); phân biệt rõ lỗi `FORBIDDEN` (Legacy) và `COMMAND_NOT_YET_IMPLEMENTED` (Active); đưa `structuredClone` vào trong error boundary `try/catch` để trả `EXECUTION_ERROR` và bảo toàn state gốc khi gặp trường không clone được như function (`WP-FOUNDATION-STATE-BOUNDARIES-01`). |
| **simulation** | `src/economy.ts` | Tính toán sản xuất & Tiêu thụ (Prototype R1) | **L3 (Đã kiểm thử)** | Đã sửa lỗi ngày báo cáo (truyền ngày hiện tại); thực thi cơ chế Nhu cầu -> Cấp phát -> Thiếu hụt (Sàn 0) trên công thức prototype R1 (`0.5` food/water mỗi đầu người từ `cohorts` + `namedCharacters`). Chưa tích hợp calculator của `POP-01A`/Foundation v2. |
| **content** | `src/buildings.json` | Danh mục bản vẽ công trình | **L2 (Đã triển khai)** | Có 3 bản vẽ mẫu. Sẽ kết nối vào Foundation II / future production integration. |
| **persistence** | `src/schema.ts` | Lược đồ lưu trữ Save Game | **L1 (Đã định nghĩa)** | Đã cấu trúc `WorldSaveData` đồng bộ với `GameState` R1. **Chưa có logic đọc/ghi save, chưa đạt L2–L4.** |
| **ui** | `src/App.svelte` | Giao diện Dashboard Svelte 5 (Prototype R1) | **L3 (Đã kiểm thử — Prototype chạy trong RAM, chưa có save/load bền vững)** | Đã xóa bỏ toàn bộ state mutation trực tiếp; UI dispatch `ADVANCE_DAY` tới `simulation` và render state mới trong RAM; đã pass Playwright smoke test. **Chưa đạt L4** vì mới là prototype chạy trong RAM, hoàn toàn chưa có lưu/tải bền vững (`persistence` còn ở L1) và chưa tích hợp UI cho `social`, `status/effects`, hay `medal`. |
| **Weekly** | `core/src/weekly.ts`, `simulation/src/weekly.ts`, `ui/src/WeeklyManagement.svelte` | Farm Field: phân công → END_WEEK → report WHY | **L3 tại PR #20, chưa L4** | Fixture 100 Middle/10 WF, Gold 10/Food 4/Wood 0/Iron 0; 1 Gold/WF → 2 Food, cap 10 WF/tuần, partial funding. R1 `/` giữ nguyên; route Weekly `/?mode=weekly`, reset khi reload, chưa save/load. |
| **core** | `src/domain/canonical-state.ts` | Root canonical tuần, ownership & runtime validation | **Candidate — chờ audit độc lập** | WP-CANONICAL-WEEKLY-STATE-01: root sở hữu week/metadata/settlements/active pointer; inventory/cohort thuộc settlement. Factory, dispatcher và UI Weekly dùng root này; không đổi contract R1 hoặc migration. |

### Weekly — PR #20 closeout và vị trí sửa cơ chế

[PR #20](https://github.com/tanntran2000/Build-Settlement/pull/20) đã merge: audited HEAD `93f899660177f3f3fed2ba489756c360cd74d025`, merge `dcc0a6ae6a042264e0a920d9a718ca5f2914aa5a`. [PR CI 39212072840](https://github.com/tanntran2000/Build-Settlement/actions/runs/39212072840) và [main CI 39212268531](https://github.com/tanntran2000/Build-Settlement/actions/runs/39212268531) mỗi run **438 unit + 7 smoke PASS**; lint/typecheck/build/audit đạt. Đây là Weekly **L3**, không phải L4 hoặc full balance. PR #20 đã dùng `resolveResourceFlow` và workforce helpers qua wrapper; không coi toàn bộ Resource Core/POP/persistence đã tích hợp.

**WP-CANONICAL-WEEKLY-STATE-01 hiện là candidate chờ hai audit độc lập, chưa đóng PASS.** Vị trí thay đổi và test bảo vệ:

| Cần sửa | Module sở hữu | Test liên quan |
| --- | --- | --- |
| Root/ownership/active pointer, validation toàn world | `core/src/domain/canonical-state.ts`; settlement dùng cohort R1, không alias `GameState` R1 | `core/src/domain/__tests__/canonical-state.test.ts` |
| Fixture world mới; WF từ cohort thật qua shared helpers chính xác | `core/src/weekly.ts`: `createWeeklyState`, `weeklyWorkforceMilli` | `core/src/__tests__/weekly.test.ts` |
| Số học social/Effective WF: nhân/chia nguyên chính xác, tổng trong miền safe; multiplier integer milli không âm | `core/src/social/calculator.ts`, `core/src/social/workforce.ts`; BigInt chỉ nội bộ, API vẫn Number | `foundation_v2_social.test.ts`, `effective_workforce.test.ts` |
| Luật Farm Field: cap/rates và giao dịch nguyên tử | `simulation/src/weekly.ts`: `FARM_FIELD_CAPACITY_MILLI`, `FARM_GOLD_PER_WF`, `FARM_FOOD_PER_WF`, `executeWeeklyCommand` | `simulation/src/__tests__/weekly.test.ts` |
| Hiển thị root, draft/report và khóa submit | `ui/src/WeeklyManagement.svelte`; UI đọc hệ số của simulation, không tự tính kinh tế; formatter milli tách chuỗi nguyên để giữ chính xác cả biên safe | `tests/e2e/weekly-management.spec.ts`; giữ `smoke.spec.ts` R1 |

Week là clock duy nhất của world Weekly. `END_WEEK` không active settlement bị từ chối, không tiến week; chỉ inventory của active hiện tại thay đổi. `expectedWeek` chống stale/replay trên state đã tiến tuần, **không phải idempotency token đa-client**; replay trên state cũ vẫn deterministic. Không thêm switching command. ID cohort nằm trong phạm vi từng settlement. Farm cap chỉ giới hạn assignment, không cap WF dẫn xuất (200 Middle → 20 WF, giao 10 còn 10).

Correction round 1 của candidate sửa nhân/chia và cộng tổng ở shared social/Effective WF bằng số nguyên chính xác: giữ API Number, floor từng cohort và kiểm overflow kết quả thật; bỏ guard Weekly bảo thủ theo tích trung gian. Multiplier được chốt là integer milli không âm; `populationBlocks` vẫn là giá trị hiển thị dẫn xuất có thể phân số. Error boundary bao toàn dispatcher, kể cả clone failure, trả structured failure giữ input/clock và không có success report. Các sửa này vẫn chờ audit độc lập, chưa đóng WP PASS. Canonical world mới vẫn chỉ RAM/reset khi reload; `WorldSaveData`/`Settlement`/`GameState` R1 giữ nguyên, không serializer/importer, migration hay schema version mới. Food consumption, Gold income, Support/Medal/CityEffects và persistence vẫn ngoài slice; thay cơ chế cần cập nhật test, không thêm config/plugin framework.

---

## 3. Trạng Thái Kiểm Thử Thật Sự (Audit Verification)

### R1-ACCEPTANCE-RECORD-01 — CURRENT technical acceptance

Historical R1 acceptance at the SHA below: “CURRENT” and pending-candidate wording refer to that record, not to current release identity or a newly selected WP. Its technical acceptance and provenance limitations remain preserved.

**Kết luận hiện tại: scoped technical R1 PASS tại `92882ba6a2389b93fa5813faf142d56146fad90b` (S). Demo: NOT APPROVED.** Planner đã chấp nhận ma trận WP-derived dưới đây làm **CURRENT technical acceptance basis**, từ [WP-R1-r2 §§1–3](work_packages/WP-R1-r2.md) và [WP-VALIDATION-GUARDS-01 §§2–5](work_packages/WP-VALIDATION-GUARDS-01.md). Đây là bản dựng lại từ hợp đồng WP được duyệt, **không phải checklist gốc được phục hồi hoặc bằng chứng phê duyệt lịch sử**. Independent Tester và Reviewer xác nhận 01–35 trong phạm vi ghi rõ; 36 là documentary reference FAIL, 37 UNVERIFIED. Khoảng trống nguồn gốc tài liệu không phải lỗi production mới được tái hiện. Candidate tài liệu này chờ audit độc lập; không tuyên bố đã merge/đóng G6 hay được duyệt demo.

**Nguồn bằng chứng, tách lượt chạy:**

- **C — CI main tái sử dụng:** [run 39194419748 / job 117873967902](https://github.com/tanntran2000/Build-Settlement/actions/runs/39194419748/job/117873967902), checkout đúng S. **P — CI PR #18 tái sử dụng:** [run 39194311232 / job 117873633309](https://github.com/tanntran2000/Build-Settlement/actions/runs/39194311232/job/117873633309), synthetic checkout `ed446af1bc11ff542f082be34fc43877583fcb23`, PR HEAD `5c8793dce69c49eac206b56d4ce14cbc105fb837`. Tester đọc raw logs/API; Reviewer độc lập đọc lại raw CI logs. C/P đều SUCCESS: **12 unit files / 368 unit tests + 1 Chromium smoke mỗi run**; install/audit/lint/typecheck/build/smoke đều thành công, audit main 0 vulnerabilities. Không cộng hai run hoặc subset/probe vào tổng distinct tests. C-backed PASS nghĩa là source/assertions được đọc tại S và suite chạy thành công trên C, không phải từng unit vừa được chạy độc lập.
- **F-L — fresh LAW-06 probes tại S:** `law06-positive.ts` kiểm sáu type equalities bằng compiler/source thật, exit **0**; negative control chỉ đổi expected Clock thành string, exit **2**, duy nhất `TS2344: Type 'false' does not satisfy the constraint 'true'` tại dòng 5, không lỗi import/setup. Reviewer độc lập tái hiện positive/negative này. Không emit output, không triển khai persistence.
- **F-U — fresh instrumented browser probe tại S:** `ui-probe.mjs`, exit **0**, 8 UI commands = **7 success + 1 actual INVALID_COMMAND** qua dispatcher thật. Stock theo các ngày thành công 1–8: `100→77→54→31→8→0→0→0`; mỗi success thêm đúng hai audit rows một lần; failure giữ nguyên state reference và toàn bộ day/resources/log, có console error được mong đợi; lệnh hợp lệ kế tiếp phục hồi day3/stock54. Day8 hiển thị WHY thiếu hụt ngày7; không uncaught page error. Observer chỉ thay cách serve dispatcher để quan sát input/output, thay command một lần bằng invalid command và đổi returned RESOURCE_DELTA thành `-9999` một lần: UI vẫn hiển thị nextState stock31, không áp effects lại. Không đổi UI/nextState/source trên đĩa. Đây là gap probe có instrumentation, **không phải production smoke nguyên trạng**; production smoke là C/P. Reviewer độc lập tái hiện hành vi này.
- **Nguồn external:** các probe reports/logs/screenshots do independent review/testing cung cấp, **không được commit hoặc upload thành artifact repo trong bản ghi này**. Tên chứng cứ: `law06-positive.log`, `law06-negative.log`, `law06-commands.json`; `ui-probe.log`, `ui-results.json`, `served-dispatcher.ts`, `ui-failure-unchanged.png` và ảnh day8; `source-test-catalog.txt`, `before.json`, `after.json`, `checklist-search.json`, Git identity log. Tester báo 92 tracked SHA256 trước/sau giống nhau, worktree sạch; Reviewer độc lập xác minh 92 hashes không đổi. Builder ghi nhận evidence được cung cấp, **không tuyên bố đã tải đầy đủ manifest Tester gốc** (transport bị truncated). Candidate chỉ sửa hai tài liệu, nên runtime evidence tại S vẫn liên quan khi source/test/config/lock giữ nguyên; candidate gates theo AGENTS phải được kiểm riêng, không gọi chúng là CI mới tại S.

**Khóa đường dẫn tại S:** G=`packages/core/src/domain/gamestate.ts`; K=`packages/core/src/time/clock.ts`; CMD=`packages/core/src/command/command.ts`; D=`packages/simulation/src/dispatcher.ts`; H=`packages/simulation/src/handlers/advanceDay.ts`; E=`packages/simulation/src/economy.ts`; U=`packages/ui/src/App.svelte`; SC=`packages/persistence/src/schema.ts`; DT=`packages/core/src/domain/__tests__/domain.test.ts`; T=`packages/simulation/src/__tests__/dispatcher.test.ts`; A=`packages/core/src/__tests__/architecture.test.ts`; B=`tests/e2e/smoke.spec.ts`. `character.ts`, `population.ts`, `settlement.ts` nằm trong `packages/core/src/domain/`. Số sau `:` là dòng bắt đầu tại S. **Mọi dòng 01–37 cùng identity S**, kể cả kết quả thiếu tài liệu; § mặc định thuộc WP-R1-r2, “validation” thuộc WP-VALIDATION-GUARDS-01.

| ID / hợp đồng được duyệt | Source tại S | Test / quan sát tại S | Evidence | Trạng thái |
| --- | --- | --- | --- | --- |
| 01 Unified GameState sở hữu date, metadata, settlements, active pointer (§1.1.1) | G:5,10; U:61 | DT:337,350; T:734 | C unit/typecheck; source | PASS |
| 02 Invariant hai chiều 0/1 active; pointer khớp, từ chối mọi trường hợp khác (§2.1.1–3) | G:482 | DT:337,350,364,378,392,407; T:94 | C unit | PASS |
| 03 Dictionary key = settlement.id (§2.1.4) | G:213 | DT:422 | C unit | PASS |
| 04 Một clock deterministic; tuần/năm nhất quán và rollover (§1.1.3, LAW-03) | K:7; G:143; H:65 | DT:508,1384,1394; T:1322 | C unit | PASS |
| 05 Cùng state/seed + 3 command steps → full state/effects/audit/data giống nhau; input nguyên vẹn | G:5; D:10; H:21 | T:1285, replay trên hai clones độc lập | C unit | PASS |
| 06 UI→simulation→core; core/simulation không DOM/UI imports (LAW-02) | U:2,10; D:1; core exports | A:59,86,113 scanner + synthetic detection controls; đọc UI | C unit/typecheck; source | PASS |
| 07 State gate trước syntax/authority/handler; INVALID_STATE, giữ input (§2.3.1) | D:12 | T:94,320,354,392,422,547,1207,1526 | C unit | PASS |
| 08 Malformed/unknown command → INVALID_COMMAND (§2.3.1) | CMD:52; D:26 | T:608,619,635; browser real invalid-command failure | C unit; F-U | PASS |
| 09 Management command hợp lệ: active → COMMAND_NOT_YET_IMPLEMENTED; Legacy/nonexistent → FORBIDDEN (§2.3.1) | D:41,50,100 | T:682,699,716 | C unit | PASS |
| 10 Discriminated success nextState/effects/audit/data; failure giữ original reference (§2.3.2) | CMD:38; D:13,74,85,92 | T:828,858,883,905,931,966; browser sameFailureReference | C unit/typecheck; F-U | PASS |
| 11 ADVANCE_DAY đọc T, report.day/fromDay=T, nextState/toDay=T+1 (§2.2.1) | H:22,30,65,76; E:3 | T:734,1285,1322; B:4; result vs DOM trên 7 successes | C unit/smoke; F-U | PASS |
| 12 Zero active: clock tiến, report null, không direct consumption, system audit giải thích (§2.2.2) | H:49,65 | T:789, toàn bộ original/Legacy bằng nhau | C unit | PASS |
| 13 Legacy không đổi 100% với một/zero active (§2.2.3) | H:27 active pointer only; D:68 clone | T:734,789,1322,1351,1378,1401,1424,1447 deep Legacy comparison | C unit | PASS |
| 14 Demand→allocated=min(stock,demand)→deficit; closing≥0, integers (§2.4) | E:45,50,66; H:34 | T:764,1351 zero pop,1378 0/0,1401 23/23,1424 8/100,1447 100/5; precision T:1726 | C unit/smoke | PASS |
| 15 Shortage không chặn clock; WHY có demand/available, ngày T (§2.4) | H:40,44,65 | T:764; B:4 shortage progression; browser day6/day8 shortage + WHY | C unit/smoke; F-U | PASS |
| 16 Success không mutate input; isolated draft (§2.3.3) | D:68 | T:815,1285,1322,1351–1447 deep originals; inputUnchanged mỗi browser call | C unit; F-U | PASS |
| 17 Invalid draft → INVARIANT_VIOLATION; original reference/deep state; không leak success effects/audit (§2.3.3) | D:72 | T:828,905,931,966,1001,1027,1061,1238,1745–1828 | C unit | PASS |
| 18 Handler/structuredClone failure → EXECUTION_ERROR + rollback (§2.3.3) | D:66,90 | T:858,883; overflow T:1658,1688 | C unit | PASS |
| 19 Factories reject invalid IDs/age/nonfinite/out-of-range metrics; deep clone inventory/NPC/cohort/memory tags (LAW-04) | character.ts:88; population.ts:27; settlement.ts:47 | DT:31,41,73,110,248,267,303 | C unit | PASS |
| 20 State boundary dictionaries/metrics, finite [0,100], duplicate NPC rejection, current safe-integer contract | G:97,132,310,343,400 | DT:436,451,479,527,541,553,581,613,1456–1593; T:112–297,1526–1631 | C unit | PASS |
| 21 Metadata finite seed/string version; seed 0/âm/phân số và empty version vẫn hợp lệ (validation §2) | G:171 | DT:662,681,699; T:320,905 | C unit | PASS |
| 22 Authority/reputation finite [0,100], decimals được phép; pre/post gates (validation §2) | G:238,245; settlement.ts:54 | DT:715,733,751; T:354,931,966 | C unit | PASS |
| 23 Canonical status, required facilities/finite numerics/optional manager; không tự thêm integer/capacity rules (validation §2) | G:229,254; settlement.ts:19 | DT:771,789,810,850,948,987,1032; T:392,422,1001,1027 | C unit | PASS |
| 24 Tested malformed plain payloads/noncoercible diagnostics không throw; unknown extensions tới clone boundary | G:132 + diagnostics; D:68 | DT:884,1249–1375; T:497,1185,1238,883; không bao quát arbitrary getters/Proxy | C unit | PASS trong tested contract |
| 25 UI nhận nextState một lần, dùng GameState date, không local business mutation/reapply effects (§1.1.4,2.3.3) | U:61,83–96 | B:4; day2 food/water77; sentinel RESOURCE_DELTA -9999 bị bỏ qua, nextState31 hiển thị đúng | C smoke; F-U | PASS |
| 26 UI rejection giữ day/resources/audit; next valid command phục hồi | U:83–96 | Sau day2 stock77: real INVALID_COMMAND giữ toàn bộ displayed snapshot, expected console error; recovery day3 stock54 | F-U, ui-results + failure screenshot | PASS |
| 27 LAW-06 currentDate = GameState.currentDate chính xác | SC:8; G:11 | Positive Clock; negative chỉ đổi expected Clock→string | F-L positive0 / negative2 TS2344 dòng5 | PASS |
| 28 LAW-06 settlements = GameState.settlements chính xác | SC:9; G:13 | Positive Settlements | F-L positive0 | PASS |
| 29 LAW-06 activeSettlementId = GameState.activeSettlementId chính xác | SC:10; G:14 | Positive Active | F-L positive0 | PASS |
| 30 LAW-06 worldSeed = GameState.worldMetadata.worldSeed chính xác | SC:7; G:6 | Positive Seed | F-L positive0 | PASS |
| 31 LAW-06 gameVersion = GameState.worldMetadata.gameVersion chính xác | SC:6; G:7 | Positive Version | F-L positive0 | PASS |
| 32 LAW-06 schemaVersion vẫn number; equality check hoạt động | SC:5 | Positive Schema; single changed-clock negative control | F-L commands positive0 / negative2, chỉ expected TS2344 | PASS |
| 33 Vitest packages-only, Chromium smoke riêng; built preview, CI không reuse server (§2.5) | vitest.config.ts:3; playwright.config.ts:4,26; .github/workflows/ci.yml | Mỗi run 12 files/368 unit + 1 production smoke riêng | C/P raw logs + step JSON | PASS |
| 34 Install/audit/lint/typecheck/build/smoke gắn commit hiện tại (LAW-07) | .github/workflows/ci.yml:29 | Exact-main SHA; mọi required step success, audit0; audit không lặp full local gates | C raw log + run/jobs JSON | PASS |
| 35 Branch/PR governance, audit integrity (LAW-08) | WP-R1-r2 §3; Git main PR18 merge | Audit tại S không edit/commit/push/merge; 92 before/after hashes bằng nhau | before/after + Git identity | PASS cho audit hiện tại; không tái audit lịch sử human approvals |
| 36 Reference R1-CLOSURE-CHECKLIST.md có original artifact (validation §5) | WP-VALIDATION-GUARDS-01.md:5,62 | Thiếu trong tree và reachable non-shallow --all filename history; reference xuất hiện tại 535128c | checklist-search.json, commands exit0, path history rỗng | FAIL — preexisting documentary reference gap |
| 37 Mọi dòng checklist gốc / historical RED controls / external Windows evidence có thể phục hồi | Checklist gốc thiếu; historical verification report dẫn Windows | Không xác định được contents/approval của artifact vắng mặt hoặc RED chronology gốc từ code hiện tại | checklist-search.json; historical report only | UNVERIFIED — không bịa checklist gốc |

**Lệnh fresh probes do Tester/Reviewer cung cấp (ngoài repo, không phải lệnh Builder vừa chạy):** đặt `PROBE_DIR` là thư mục external probe, `BROWSER_DIR` là browser cache, `REPO` là checkout S. Chạy trong `$REPO`: `node node_modules/typescript/bin/tsc --noEmit --strict --target ES2022 --module ESNext --moduleResolution bundler --skipLibCheck "$PROBE_DIR/law06-positive.ts"` → **0**; cùng flags với `law06-negative.ts` → **2**, duy nhất TS2344 Clock. Browser: `PLAYWRIGHT_BROWSERS_PATH="$BROWSER_DIR" node "$PROBE_DIR/ui-probe.mjs"` → **0**; Vite cache nằm ngoài repo. Các fixture/script external không có trong repo, nên đây là command identity/expected exits, không phải bộ probe có thể tải lại từ link repo. Các lỗi exception/postgate khác được C unit assertions kiểm; không tuyên bố browser đã thử mọi runtime exception.

**DOC-01 / provenance:** reference gốc vào lịch sử tại `535128c850c174e90d19d9a269caae40706c1a3f`; nguyên nhân “checklist cung cấp external nhưng chưa commit” chỉ là giả thuyết. Planner adoption ở trên giải quyết cơ sở nghiệm thu kỹ thuật hiện tại, không phục hồi artifact gốc hay xác nhận checkbox “đối chiếu từng dòng” trong báo cáo lịch sử. Giữ **HOLD** đối với tuyên bố đã kiểm checklist gốc từng dòng / historical completeness; có thể bổ sung provenance nếu tìm được artifact được duyệt. Không sửa hồi tố WP hoặc historical evidence.

**Giới hạn đóng:** không có in-scope production defect được tái hiện trong audit được cung cấp. Production, workforce integration, Support/health dynamics, save/load, Handoff và Legacy AI ngoài R1; không tính chúng thành R1 failures, không cấp quyền gameplay scope mới. UI vẫn prototype RAM L3, persistence L1; technical PASS không nâng chúng lên L4, không duyệt demo hoặc toàn Vertical Slice. Các checkpoint bên dưới là **lịch sử tại thời điểm ghi**, kể cả trạng thái “R1 tổng thể chưa duyệt”, số test cũ, đường dẫn Windows và approvals chưa được xác thực lại; trạng thái hiện tại nằm riêng ở bản ghi này.

* **Đóng trạng thái kỹ thuật G4–G6 — PR #16 validation no-throw & PR #17 numeric safety (2026-10-19)**:
  * **PR #16 — validation no-throw**: [PR #16](https://github.com/tanntran2000/Build-Settlement/pull/16), HEAD `03876a3ba8769b41e37b4f33dd7fac4d67729b20`, merge `06b6756d88e0f7584e02ed76e068c1d64ce36f66`. Chỉ sửa `gamestate.ts` và hai test files domain/dispatcher: bỏ coercion giá trị lỗi trong diagnostic để các payload không chuyển được thành chuỗi vẫn trả mã validation; dispatcher pre-gate giữ state gốc và post-gate rollback. Đây là hợp đồng cho các payload đã kiểm thử, không bảo đảm no-throw cho mọi getter/Proxy tùy ý. CI [PR `39186639918`](https://github.com/tanntran2000/Build-Settlement/actions/runs/39186639918) / [main `39186851738`](https://github.com/tanntran2000/Build-Settlement/actions/runs/39186851738) SUCCESS, mỗi run **332 unit + 1 smoke**.
  * **PR #17 — numeric safety**: [PR #17](https://github.com/tanntran2000/Build-Settlement/pull/17), HEAD `be4923bbe0c5548a8a2487f6559402aab0f52b9c`, merge/base hiện tại `e50e5cc7f9ddc47f943230d53f70e97a2a73d7b1`. Phạm vi năm file: `gamestate.ts`, `clock.ts`, `economy.ts` và hai test files domain/dispatcher. Validator kiểm safe integer cho clock, inventory (kể cả extension keys), cohort count và tổng cohort + Named NPC theo settlement; helper chặn overflow, dispatcher giữ nguyên input và rollback nguyên tử với `INVALID_STATE` / `INVARIANT_VIOLATION` / `EXECUTION_ERROR` theo giai đoạn lỗi. Không đổi hợp đồng tuổi NPC, worldSeed hay facility fields thành safe integer. CI [PR `39192263953`](https://github.com/tanntran2000/Build-Settlement/actions/runs/39192263953) / [main `39192397391`](https://github.com/tanntran2000/Build-Settlement/actions/runs/39192397391) SUCCESS, mỗi run **368 unit + 1 smoke**; không cộng hai lượt CI thành số ca distinct.
  * **Bằng chứng độc lập do điều phối cung cấp**: Reviewer numeric PASS với 174 targeted (subset), 84 numeric, 161 no-throw, 17 compatibility; Tester PASS 368 full unit, 183 probes, 1 smoke. Cloud acceptance riêng PASS 368 unit + 1 smoke, lint/typecheck/build/audit, 92 tracked files giữ nguyên. Không cộng probe/subset vào tổng unit; các báo cáo và log gốc của những lượt độc lập này không có trong checkout cloud để Builder tự xác minh, không coi là artifact trong repo hay lượt chạy mới của WP tài liệu.
  * **Nguồn và điều kiện đóng**: Builder đối chiếu code/lịch sử Git, PR metadata và trạng thái/SHA CI GitHub cho hai PR; đã đọc log PR #17 xác nhận 368 unit + 1 smoke mỗi run. Log PR #16 không tải được trong lượt này (job-log HTTP 403); số 332 unit + 1 smoke mỗi run lấy từ bằng chứng điều phối cung cấp, chưa tự xác minh lại raw log. Không viện dẫn đường dẫn máy Windows như tài liệu trên cloud. Hậu kiểm code/CI của hai slice đã đạt; phần ghi nhận G6 này đóng khi bản cập nhật hai tài liệu được review và merge vào `main`, candidate chưa đóng G6 tài liệu. Không cần vòng PR tài liệu tiếp theo chỉ để ghi nhận chính bản cập nhật này.
  * **Giới hạn sản phẩm**: **R1 tổng thể và demo chưa được duyệt**. Chỉ đóng hai slice validation/numeric, không suy ra production, save/load, AI hoặc các tích hợp UI đã hoàn tất; UI vẫn prototype trong RAM, persistence L1, các module nền tảng nội bộ chưa đạt L4.
* **Nghiệm Thu G4–G6 — slice `POP-01B-SATISFACTION-01` / PR #14 (2026-10-17)**:
  * **Phạm vi hẹp**: [PR #14](https://github.com/tanntran2000/Build-Settlement/pull/14) chỉ thêm `packages/core/src/social/satisfaction.ts` và `packages/core/src/social/__tests__/satisfaction.test.ts`; đường dẫn test cũ `social/tests/satisfaction.test.ts` không còn. Đây là hàm pure tính Satisfaction cho từng nhu cầu từ demand/allocated, không phải hoàn tất toàn bộ POP-01B.
  * **Định danh hợp nhất**: feature HEAD `f14170ecfa23c255f037c032c70626311905eef4`; merge/main tại hậu kiểm `307c4c8d537d1202aa25dbc60f08d3ee609e07f3`, merge lúc `2026-10-17T02:55:43Z`; audited/merge tree `cd99e5fdbcd4782a273c995aef20c929b8975e2b`. Hậu kiểm xác nhận đúng hai file mới và 90 file cũ giữ nguyên.
  * **Hash nội dung đã audit**: source SHA256 `c9585520da96222a56be6b0e37ad92b09e6f8520cf17fbe8422fa961aec6dd34`; test SHA256 `0a31e904ffc73364a7be0a121c570cdefef8f024473a6fcd751552faf0017fab`; raw blob trên GitHub khớp đúng hai hash này.
  * **CI GitHub — SUCCESS**: [PR run `38996707179` / job `117290751933`](https://github.com/tanntran2000/Build-Settlement/actions/runs/38996707179/job/117290751933) gắn feature HEAD qua synthetic merge `925b3a0634287442ed1c20685675675e828af6a0`; [main run `38996817294` / job `117291086612`](https://github.com/tanntran2000/Build-Settlement/actions/runs/38996817294/job/117291086612) checkout đúng merge SHA. Mỗi run có **287 unit + 1 smoke = 288 ca PASS**; install/audit/lint/typecheck/build cũng đạt. **27 test Satisfaction là subset của 287**, không cộng lại hoặc cộng hai lượt CI thành số ca distinct.
  * **Bằng chứng local và tái sử dụng**: relocation đã chạy lại 287 unit với test mới được khám phá đúng một lần; **99 kiểm độc lập, 7 mutant bị bắt** cùng install/audit/lint/typecheck/build/1 smoke là kết quả trước trên cùng byte source/test, được tái sử dụng có đối chiếu config/import sau relocation, không phải lần chạy mới. Mutant là đối chứng, không cộng vào số ca nghiệm thu; thời điểm TDD RED lịch sử chưa được xác thực.
  * **Nguồn đối chiếu**: `C:/Users/Admin/Documents/Codex/2026-10-16/task-4/pop01b-release/outcome.json`, `delivery-manifest.json` và `local-evidence.json` cùng thư mục lưu raw API/log, hash và command records trên Admin-PC; đây là bằng chứng local, không tuyên bố các file đã upload GitHub. Lượt soạn bản ghi chỉ kiểm lại 11 artifact release và các log gốc, không chạy lại runtime/CI.
  * **Điều kiện G6**: hậu kiểm code/CI PR #14 đã đạt; phần hồ sơ G6 của slice này chỉ đóng khi chính bản ghi đã qua review và được đưa vào `main`, chưa đóng khi còn là candidate. Không tạo thêm bản ghi/vòng PR để ghi nhận PR tài liệu này; mọi lịch sử phía dưới được giữ nguyên.
  * **Giới hạn**: module per-need thuần túy, chưa nối root export/economy/nhịp ngày, không đổi health/labor/UI hoặc persistence và chưa phát hành demo/tag; không suy ra hoàn tất toàn bộ POP-01B hay toàn game.
* **Bản Ghi Nghiệm Thu G4–G6 — `R1-COHORT-SOCIALCLASS-GUARD-01` / PR #12 (merge ngày 2026-10-16)**:
  * **Phạm vi đã hợp nhất**: [PR #12: fix(core): validate cohort social class at state boundaries](https://github.com/tanntran2000/Build-Settlement/pull/12), nhánh `fix/r1-cohort-socialclass-guard-01`; chỉ bốn file `packages/core/src/domain/population.ts`, `packages/core/src/domain/gamestate.ts`, `packages/core/src/domain/__tests__/domain.test.ts` và `packages/simulation/src/__tests__/dispatcher.test.ts`.
  * **Hợp đồng được bảo vệ**: factory cohort và `validateGameState` từ chối `socialClass` thiếu, sai kiểu hoặc ngoài năm giá trị hiện có (`lower`, `common`, `skilled`, `administrative`, `elite`). State lỗi trả `INVALID_POPULATION`; dispatcher pre-gate trả `INVALID_STATE`, không gọi handler, giữ input reference/toàn bộ state và không rò effects/audit. Draft sai invariant trả `INVARIANT_VIOLATION` và rollback nguyên tử; các giá trị hợp lệ, kể cả cohort enslaved, vẫn được chấp nhận.
  * **Định danh lifecycle**: base `main` `1ae315a0b8314550a81cb962bae50552c8a842f9`; feature HEAD `0f32566b3a81919d5a2977aef9f41c77a46ad352`; merge/main tại hậu kiểm `f9c025b6f475187986b1dab1ce7d84cb5ac61a69`, merge lúc `2026-10-16T23:41:33Z` bởi `tanntran2000`; audited/merge tree `d322419c5004d77930ad8f9b12d6977d39470b7c`.
  * **CI PR — SUCCESS**: Run [`38982625102`](https://github.com/tanntran2000/Build-Settlement/actions/runs/38982625102), [Job `117246751325`](https://github.com/tanntran2000/Build-Settlement/actions/runs/38982625102/job/117246751325); checkout synthetic merge `e72588f496693ac4dca287b428588116be781257`, log gắn đúng feature HEAD và base nêu trên. Raw log SHA256 `76fcf8398ee81863e305e971eff0b857d3a9ca630b2ae8800a8b6820dc13af02`.
  * **CI main — SUCCESS**: Run [`38982759581`](https://github.com/tanntran2000/Build-Settlement/actions/runs/38982759581), [Job `117247176006`](https://github.com/tanntran2000/Build-Settlement/actions/runs/38982759581/job/117247176006); log checkout đúng merge/main `f9c025b6f475187986b1dab1ce7d84cb5ac61a69`. Raw log SHA256 `31078be4a4b4eb8848ad99de9315725f1c2a5bd583299897a53c6a37aa1bcf88`.
  * **Số ca CI thực chạy**: mỗi run PR và main có **260 repo unit tests** (11 files) + **1 browser smoke test** = **261 ca PASS**; các bước install/audit/lint/typecheck/build cũng SUCCESS. Đây là hai lượt thực thi riêng, không cộng dồn thành số ca distinct.
  * **Bằng chứng local riêng biệt**: **327 ca distinct PASS = 260 unit + 66 probe độc lập + 1 smoke**. Targeted 93 là subset; năm mutation controls bị bắt là đối chứng, không cộng vào 327. Không gọi 66 probe local là đã chạy trên GitHub CI. Manifest Tester correction `C:/Users/Admin/Documents/Codex/2026-10-16/task-2/cohort-socialclass-correction-tester-evidence/manifest.json`, SHA256 `095f4211ad981fa1c4fecd10194a84b40a18efae2d4706f275a9631d53ef032c`.
  * **Hậu kiểm kỹ thuật và nguồn bằng chứng**: raw GitHub API/log đã lưu xác nhận PR merged, main/tree khớp candidate đã audit, đúng bốn file thay đổi và 86 file còn lại giữ nguyên; checkout sạch, không bypass protection. Báo cáo `C:/Users/Admin/Documents/Codex/2026-10-16/task-4/cohort-release/outcome.json` và `delivery-manifest.json` cùng thư mục là bằng chứng local Admin-PC, không phải artifact đã upload lên GitHub. Bản ghi này đối chiếu lại hash của 11 artifact đã lưu, không tuyên bố chạy lại runtime hoặc CI trong lượt soạn tài liệu.
  * **Điều kiện đóng G6**: hậu kiểm code/CI của PR #12 đã đạt; phần ghi nhận G6 của WP/PR #12 chỉ đóng khi chính bản cập nhật tracker này đã qua review và được đưa vào `main`. Khi còn là candidate chưa commit, chưa nhận G6 hoàn tất. Không tạo vòng cập nhật tracker tiếp theo chỉ để ghi nhận PR tài liệu này; giữ nguyên lịch sử PR #10/#11.
  * **Giới hạn nghiệm thu R1**: chỉ bổ sung guard/atomic-regression trong phạm vi trên; không xác nhận toàn bộ game hoàn thành, không mở thêm gameplay/API công khai/dependency/persistence. Các module nền tảng vẫn L3/module nội bộ, UI chạy trong RAM, persistence L1, POP tiếp theo DESIGN ONLY; chưa phát hành demo, tag hoặc release.
* **Checkpoint Tích Hợp & Đóng Gói G4–G6 (Pull Request #10 — `WP-FOUNDATION-STATE-BOUNDARIES-01`, `WP-FOUNDATION-PREPUBLICATION-01`, `WP-SUPPORTED-LINT-HISTORICAL-FORMAT-01`, `WP-VALIDATION-GUARDS-01`, 2026-10-16)**:
  * **Pull Request**: [PR #10: fix(foundation): enforce state boundaries and validation guards](https://github.com/tanntran2000/Build-Settlement/pull/10) (nhánh `fix/foundation-state-boundaries-01` hợp nhất vào `main`).
  * **Feature HEAD Commit**: `535128c850c174e90d19d9a269caae40706c1a3f` (commit trên branch tích hợp đầy đủ: patch state boundaries, nâng cấp ESLint 10, định dạng 4 docs lịch sử, validation guards, và xử lý precommit whitespace `PRECOMMIT-WHITESPACE-01`).
  * **Merge Execution**: Merge vào `main` lúc `2026-10-16T13:35:10Z` bởi `tanntran2000`; Merge / `main` SHA: `39be04b55ac237fbfb2dcc457babd1b5b898f481`.
  * **Audited Git Tree**: `0f5fc104ae3082847a69971cc406a57b3dfaab52`.
  * **CI PR (Quality Gate — SUCCESS)**: GitHub Actions Run [`38908679830`](https://github.com/tanntran2000/Build-Settlement/actions/runs/38908679830) (Job `116998679800`, raw log SHA256 `f17175a7f1e3927da11649bb27478566019330fdcd9843960baad59a0c8cf63a`). CI PR thực hiện checkout synthetic merge commit `117b1db98206c3e0487cf485f92cd56b2968ee15`, gắn kết với feature HEAD `535128c850c174e90d19d9a269caae40706c1a3f`.
  * **CI Main (Quality Gate — SUCCESS)**: GitHub Actions Run [`38908987554`](https://github.com/tanntran2000/Build-Settlement/actions/runs/38908987554) (Job `116999720598`, raw log SHA256 `4bedf78d410c3304c43ee3cd5ff8b062fc6b328207e16740a1dbc3c146b7feb3`). CI main chạy trực tiếp trên merge SHA `39be04b55ac237fbfb2dcc457babd1b5b898f481`.
  * **Số lượng ca kiểm thử trên CI GitHub**: Mỗi lượt CI (PR và main) chạy đúng **252 repo unit tests passed** (11 test files) + **1 browser smoke test passed** (Playwright Chromium) = **253 ca kiểm thử**.
  * **Phân biệt rạch ròi với kiểm thử local**: Kiểm thử local riêng biệt đạt **334 ca được chấp nhận** (252 repo unit + 52 kiểm độc lập + 28 boundary + 1 error-contract + 1 smoke); tuyệt đối không gọi các kiểm tra bổ sung local là đã chạy trên GitHub Actions.
  * **Bằng chứng đối chiếu nội bộ**: Lưu tại `C:\Users\Admin\Documents\Codex\2026-10-16\task-4\release-outcome.json` và `delivery-manifest.json` (ghi nhận bằng chứng thực nghiệm cục bộ trên máy Admin, không ghi rằng các file local này đã được upload lên GitHub).
  * **Đóng nhận G6**: Bản cập nhật tracker này đóng phần ghi nhận G6 (Post-Merge Verification) của PR #10 khi được đưa vào `main`. Không yêu cầu một vòng cập nhật tracker nữa chỉ để ghi nhận PR tài liệu này. Vẫn duy trì nghiêm ngặt các giới hạn sản phẩm: L3/module nội bộ, UI chạy trong RAM, persistence L1, POP DESIGN ONLY; chưa phát hành bản demo ra công chúng.
* **Kết Quả Kiểm Thử Lịch Sử Trên Working Tree Nhánh `fix/foundation-state-boundaries-01` Trước PR #10 (`WP-FOUNDATION-STATE-BOUNDARIES-01` & `WP-FOUNDATION-PREPUBLICATION-01`, Base `0d1fa4eb1cbfb81fa66bae7482918bf9d0d09675` — Trạng Thái Lịch Sử Snapshot Trước Khi Merge, Không Phải Hiện Trạng)**:
  * **Checkpoint Codex trước nâng tooling**: Vitest 2.1.9; snapshot thực chạy `d581c11edd4c18dd1621e3c344e480ed80b31fa1a11f0af3ec0f499127cd45e9`; 220 unit + 1 smoke, exit 0. Log và exit: `C:/Users/Admin/Documents/Codex/2026-10-16/task/foundation-review-evidence/manifest.json`. Không coi đây là test trên lock mới.
  * **Checkpoint Tester prepublication lần trước — FAIL**: snapshot `f1999835b9b558f85660fb93aab693b6af20cd6ff7aaf9b7b488664eb096fe2b`; YAML peer lỗi (npm ls exit 1), hai filter cũ chạy 0 test, clean npm ci chưa chạy. Giữ bằng chứng tại `C:/Users/Admin/Documents/Codex/2026-10-16/task-2/prepublication-tester-evidence/TESTER_REPORT.md`.
  * **Checkpoint Tester correction — PASS local T1–T3, 2026-10-16**: Node 24.19.0, npm 11.17.0, Vitest 4.1.11; HEAD `0d1fa4eb1cbfb81fa66bae7482918bf9d0d09675`, snapshot `dc9f2a89c0d03ce94b7b5e0d8a6ba00e7b53ecc08b1586cfeaf7d808bd09e3c8`. Reviewer dùng thuật toán aggregate khác (`a29dd247e761e86523ee5a7b7e70d9e3bb9b7a3c81f63ecc626d83f73281209c`); đã đối chiếu đủ 86 file/hash trùng nhau.
    * Bằng chứng: [TESTER_REPORT.md](C:/Users/Admin/Documents/Codex/2026-10-16/task-2/correction-tester-evidence/TESTER_REPORT.md), [manifest.json](C:/Users/Admin/Documents/Codex/2026-10-16/task-2/correction-tester-evidence/manifest.json); từng LABEL.json ghi argv/cwd/UTC/exit, LABEL.log ghi output. Đây là đường dẫn bằng chứng local Admin-PC, chưa phải CI hay artifact public.
    * Clean npm ci, npm ls --all --json, audit gồm dev, lint, typecheck và build: exit 0; tree không invalid/missing; audit total 0. Xem clean-ci/tree/audit/lint/typecheck/build.json và .log.
    * 250 test case khác nhau đạt: 220 unit + 28 boundary + 1 smoke + 1 error-contract (exit 0); 6 lint fixtures đúng kỳ vọng. Không cộng 2 GREEN chạy lặp vào 250.
    * Hai filter hiện tại: mỗi filter GREEN 1 passed (exit 0) và trên base source cũ RED 1 failed (exit 1 dự kiến). Xem doc-domain/doc-dispatcher/red-domain/red-dispatcher.json và .log, red-provenance.json; không gọi RED dự kiến là lỗi candidate.
    * Bản sao Tester sạch, không sửa shared checkout. PASS chỉ áp dụng snapshot trên; correction tài liệu sau đó tạo snapshot mới và phải đối chiếu code/lock không đổi. (Ghi chú lịch sử: Trạng thái chờ CI trên commit cuối là trước khi tạo và merge PR #10; CI cuối đã đạt 100% SUCCESS theo checkpoint PR #10 ở trên).
  * **Checkpoint Nâng cấp Tooling Lint & Định dạng Markdown (`WP-SUPPORTED-LINT-HISTORICAL-FORMAT-01`, 2026-10-16)**:
    * Nâng cấp `eslint` lên `10.12.0` (thay thế bản EOL `9.39.5`), ghim cố định `@typescript-eslint/parser` `8.71.2`, `eslint-plugin-svelte` `3.23.1`; không đổi `eslint.config.mjs` (giữ nguyên SHA256 `29a843a7`).
    * Kiểm chứng registry chính thức: `version: "10.12.0"`, không deprecated, tương thích Node `>=24`.
    * Clean isolated `npm ci` exit code `0`, `npm ls --all --json` exit code `0`, `npm audit` exit code `0` (0 vulnerabilities).
    * 6 stdin fixtures đạt chuẩn: clean exit 0, `debugger` variants exit 1 với `no-debugger`; `--print-config` xác nhận 6 quy tắc an toàn cốt lõi ở mức error `[2]`.
    * Xóa sạch 372 diagnostics trên 4 tài liệu lịch sử/đóng băng (`ENCYCLOPEDIA_MECHANICS.md`, `POP-01A_Implementation_Plan.md`, `WP-HAVEN-02_Unified_v1.0.md`, `2026-10-02-medal-core-loadout-foundation.md`) mà không thay đổi code/spec/công thức/link; lưu giữ nguồn gốc canonical blob `bbb17416` của Plan Medal.
    * Chi tiết kiểm chứng tại [SUPPORTED-LINT-HISTORICAL-FORMAT-01.md](verification/SUPPORTED-LINT-HISTORICAL-FORMAT-01.md) và kế hoạch [WP-SUPPORTED-LINT-HISTORICAL-FORMAT-01.md](work_packages/WP-SUPPORTED-LINT-HISTORICAL-FORMAT-01.md).
  * **Checkpoint Nghiệm thu Runtime Validation Guards & Đóng Gói R1 (`WP-VALIDATION-GUARDS-01`, `R1-VALIDATION-CORRECTION-01` & `R1-EVIDENCE-DOCS-CORRECTION-02`, 2026-10-16)**:
    * Bổ sung 4 nhóm runtime-validation guard thuần túy trong `validateGameState` (`packages/core/src/domain/gamestate.ts`): `worldMetadata` (`worldSeed` finite, `gameVersion` string), `authority`/`reputation` ($[0, 100]$), `status` (canonical union), `facilities` (array của valid `Facility` objects).
    * Sửa lỗi tạo thông báo nội suy giá trị chưa tin cậy (`{ "toString": null, "valueOf": null }`) tại `worldSeed`, `authority`, `reputation`, `status`, `facility.stage`; validator trả `INVALID_STATE` bình thường không throw TypeError; dispatcher trả `INVALID_STATE` và bảo toàn input reference/data.
    * Bổ sung test kiểm thử: `domain.test.ts` đạt **42 tests** (baseline: 28 $\rightarrow$ candidate: 42, **tăng 14 tests**; riêng correction: 38 $\rightarrow$ 42, **tăng 4 tests**); `dispatcher.test.ts` đạt **43 tests** (baseline: 25 $\rightarrow$ candidate: 43, **tăng 18 tests**; riêng correction: 41 $\rightarrow$ 43, **tăng 2 tests**). Mức tăng repo unit test là 32 tests so với baseline 220 của snapshot trước.
    * Phân loại đầy đủ **334 ca kiểm thử được chấp nhận (accepted main cases)**: 252 repo unit tests + 52 kiểm độc lập + 28 boundary + 1 error-contract + 1 browser smoke test (Playwright headless: 5.1s cho test, 10.7s tổng lượt chạy). Tuyệt đối không gọi tất cả 334 ca là unit tests; không cộng dồn các lượt targeted 85 tests hay đối chứng sensitivity 10 GREEN / 10 expected RED.
    * Bằng chứng biên dịch type equality ngoài repo (LAW-06): fixture thật `tester-law06/positive.ts` exit code 0 (`tsc --noEmit --strict --target ES2022 --module ESNext --moduleResolution bundler --skipLibCheck`); `tester-law06/negative.ts` exit code **2** với compiler error `TS2344: Type 'false' does not satisfy the constraint 'true'` (mã thoát thực tế của compiler tsc; không ép thành exit 1).
    * Candidate snapshot trước chỉnh tài liệu: `0a63c37f177e1efca44a781a02ea7cbbabb489bf1247ec982fedb64752ae2633` (90 files); manifest Tester tại `C:\Users\Admin\Documents\Codex\2026-10-16\task-2\r1-correction-tester-evidence\manifest.json` (SHA256: `42e1f8581bd9e5fa27a7643ff18ee8227c21d278a9c1176795de9ad553f3f6d8`); danh mục `artifacts-sha256.json`. (Ghi chú lịch sử: Hash candidate này chứng nhận snapshot trước khi sửa docs; toàn bộ thay đổi sau đó đã được chốt và thay thế bởi feature HEAD `535128c850c174e90d19d9a269caae40706c1a3f` trong PR #10).
    * Đạt toàn bộ kiểm tra chất lượng: `npm run lint` (exit 0), `npm run typecheck` (exit 0), `npm test -- --no-cache` (exit 0, 252 passed), `npm run build` (exit 0), `npm run test:smoke` (exit 0), `npm audit` (exit 0, 0 vulnerabilities), `git diff --check` (exit 0).
    * Chi tiết tại [VALIDATION-GUARDS-01.md](verification/VALIDATION-GUARDS-01.md) và kế hoạch [WP-VALIDATION-GUARDS-01.md](work_packages/WP-VALIDATION-GUARDS-01.md).

* **Phân Biệt Với Số Liệu Kiểm Thử Baseline & Lịch Sử (Historical vs. Baseline Test Counts)**:
  * **Baseline trên `main` sau Merge PR #9 (`0d1fa4eb1cbfb81fa66bae7482918bf9d0d09675`, Feature HEAD `2eca6cc25898d5263dc195a319c2bbfc0d079c79`)**:
    * **11 test files / 215 unit tests passed** + **1 browser smoke test passed** (gồm 173 tests trước đó + 42 Medal tests trong 3 files `medal/__tests__/*`; khi đó `domain.test.ts` có 26 tests và `dispatcher.test.ts` có 22 tests).
    * Đối chiếu bằng chứng audit và hướng dẫn tái hiện tại [FOUNDATION-STATE-BOUNDARIES-01.md](verification/FOUNDATION-STATE-BOUNDARIES-01.md) và [DEPENDENCY-TRIAGE-2026-10-16.md](verification/DEPENDENCY-TRIAGE-2026-10-16.md).
  * **Lịch sử PR #7 (`c7beed21a27896d12796d008bfd5248630410a22`, merge vào `main` tại `a5b6baec17e5ab086af39d0f64dd45d795fba0db`)**:
    * **8 test files / 173 unit tests passed** + **1 browser smoke test passed** (trước khi có 3 files / 42 tests của gói Medal).
  * **Lịch sử Gói R1 (`375b60e`)**:
    * **51 unit tests passed** (trước khi triển khai `POP-01A` và `Foundation v2`).

* **Quy Trình CI (GitHub Actions) & Trạng Thái Bảo Mật Cập Nhật (2026-10-16)**:
  * `.github/workflows/ci.yml` chuẩn hóa job `quality-gate`: checkout -> log SHA/PR -> setup Node 24 -> `npm ci` -> `npm audit --audit-level=moderate` -> `npm run lint` -> `npm run typecheck` -> `npm test` -> `npm run build` (Core, Simulation, UI) -> `playwright install chromium` -> `npm run test:smoke`.
  * **Bằng Chứng CI Đã Xác Thực Qua Điều Phối**:
    * **Merge/main `39be04b55ac237fbfb2dcc457babd1b5b898f481` (PR #10)**: GitHub Quality Gate Run [`38908987554`](https://github.com/tanntran2000/Build-Settlement/actions/runs/38908987554) SUCCESS (252 unit tests + 1 browser smoke test).
    * **PR #10 Run [`38908679830`](https://github.com/tanntran2000/Build-Settlement/actions/runs/38908679830)**: SUCCESS trên synthetic merge commit `117b1db98206c3e0487cf485f92cd56b2968ee15` (feature HEAD `535128c850c174e90d19d9a269caae40706c1a3f`).
    * **Merge/main `0d1fa4eb1cbfb81fa66bae7482918bf9d0d09675` (PR #9)**: GitHub Quality Gate Run [`37588093308`](https://github.com/tanntran2000/Build-Settlement/actions/runs/37588093308/job/112682826378) SUCCESS (215 unit tests + 1 browser smoke test).
    * **PR #9 Run [`36988198913`](https://github.com/tanntran2000/Build-Settlement/actions/runs/36988198913/job/110777976731)**: SUCCESS trên synthetic merge commit `085c62f8af88290394b8a46a3918d0538667624b` (PR #9 feature HEAD là `2eca6cc25898d5263dc195a319c2bbfc0d079c79`).
    * **Lịch sử PR #7 HEAD (`c7beed21a27896d12796d008bfd5248630410a22`, merge tại `a5b6baec17e5ab086af39d0f64dd45d795fba0db`)**: GitHub Quality Gate Run [`36965142356`](https://github.com/tanntran2000/Build-Settlement/actions/runs/36965142356) SUCCESS (173 unit tests + 1 smoke test).
  * **Checkpoint Quản Trị & Bảo Mật Thực Tế (2026-10-16)**:
    * **Đã giải quyết 9/9 cảnh báo phụ thuộc & xung đột peer YAML (`WP-FOUNDATION-PREPUBLICATION-01`)**: Chi tiết tại [DEPENDENCY-TRIAGE-2026-10-16.md](verification/DEPENDENCY-TRIAGE-2026-10-16.md). `npm audit` đạt 0 vulnerabilities; `npm ls` đạt 0 errors; `npm ci` độc lập thành công.
    * **Nhánh main đã bật Branch Protection**: PR required, approval count 0 theo Human, required Actions check quality-gate app 15368 cho mọi người, strict up-to-date và admin enforcement, force-push/deletion disabled. Không bật dismiss-stale-approvals. Bằng chứng UI/API đã lưu tại `C:/Users/Admin/Documents/Codex/2026-10-16/task/foundation-review-evidence/github-final-readback.json`; full protection API trả 403 nên không dùng endpoint đó chứng minh mọi field.
    * **Trạng thái sản phẩm**: **Chưa Release Ready** (Vertical Slice mới dừng ở vòng lặp prototype R1 và các module lõi L3 chưa nối vào loop/persistence).

---

## 4. Các Lỗi Đã Tái Hiện & Nợ Kỹ Thuật Đã Xử Lý Trong R1 & WP-FOUNDATION-STATE-BOUNDARIES-01

1. **Lỗi Kho Âm (Negative Inventory)**:
   * *Đã giải quyết*: Tách 3 đại lượng: **Nhu cầu (Demand) - Cấp phát thực tế (Allocated) - Lượng thiếu hụt (Deficit)**. Kho chạm sàn 0 tuyệt đối không âm; lượng thiếu hụt được ghi nhận vào Audit Trail (WHY) và không làm gián đoạn tiến ngày.
2. **Lỗi Ngày Báo Cáo Kinh Tế**:
   * *Đã giải quyết*: Báo cáo ngày $T$ nhận đúng ngày mô phỏng $T$, clock tiến sang $T + 1$.
3. **Kiến Trúc Lệnh Bị Đứt Gãy (Command -> Effect)**:
   * *Đã giải quyết*: Đã xây dựng `executeCommand` trong `simulation`; UI xóa bỏ 100% các phép tính cộng/trừ tài nguyên và biến `day` cục bộ; UI dispatch command và render kết quả.
4. **Invariant 0 hoặc 1 Lãnh Địa Trực Trị (LAW-05)**:
   * *Đã giải quyết*: Cưỡng chế hai chiều: 0 active $\iff$ pointer null; 1 active $\iff$ pointer trỏ đúng ID; cấm lệnh quản trị trực tiếp tới Legacy (`FORBIDDEN`).
5. **Bộ 4 Finding Review R1-F01 → R1-F04**:
   * *R1-F01 (Miền số & Cấu trúc)*: Khắc phục triệt để lỗ hổng cohort âm tạo lương thực; kiểm tra tính nhất quán toán học của clock; kiểm tra container trước khi đọc; bắt buộc đủ 9 tài nguyên kho, đủ 6 needs, 8 emotions, 5 skills, 8 trục quan hệ, chặn object rỗng `{}`.
   * *R1-F02 (Object Isolation)*: Deep clone toàn bộ mảng `memories.tags` và các nhân vật/cohort lồng nhau trong factory.
   * *R1-F03 (Command Syntax Gate)*: `validateCommandSyntax` kiểm tra loại lệnh và trường bắt buộc trước khi thẩm định quyền hạn.
   * *R1-F04 (Transactional Error & Atomicity)*: Bọc try/catch chuẩn hóa runtime exception thành `EXECUTION_ERROR`, hậu kiểm draft vi phạm trả `INVARIANT_VIOLATION`, đảm bảo tính nguyên tử all-or-nothing.
6. **Chặn Đứng Nhân Đôi NPC ID & Đưa `structuredClone` Vào Error Boundary (`WP-FOUNDATION-STATE-BOUNDARIES-01`)**:
   * *Từ chối NPC trùng ID trong `validateGameState`*: Ngăn chặn trạng thái chứa nhiều `NamedCharacter` có cùng `id` (trong cùng một settlement hoặc xuyên qua các settlement trong `GameState`), trả mã `INVALID_CHARACTER` ở validator và `INVALID_STATE` ở `executeCommand` mà không làm thay đổi input state, clock hay kho tài nguyên (không âm thầm bỏ qua NPC trùng trong `economy.ts`).
   * *Đưa `structuredClone` vào trong khối `try/catch` của `executeCommand`*: Khi `GameState` chứa trường không thể clone (như function được gắn thêm mà validator hiện chấp nhận), `executeCommand` bắt gọn `DataCloneError` và trả về `CommandResult` lỗi `EXECUTION_ERROR` kèm nguyên trạng `state` gốc, tuyệt đối không làm văng uncaught exception ra caller.
7. **Bổ Sung 4 Nhóm Runtime Validation Guards & Hoàn Tất Regression Acceptance R1 (`WP-VALIDATION-GUARDS-01`)**:
   * *4 Nhóm Pure Guards trong `validateGameState`*: Khắc phục triệt để các khoảng trống runtime validation với `worldMetadata`, `authority`/`reputation`, `status`, và `facilities`; bảo toàn unknown extension keys cho `structuredClone` error boundary.
   * *Bảo Vệ Đa Tầng Pre-gate & Post-gate trong Dispatcher*: Ngăn chặn state lỗi ngay trước khi phân tích cú pháp command (`INVALID_STATE`), bảo toàn input state reference và snapshot; chặn draft lỗi hậu xử lý (`INVARIANT_VIOLATION`) và rollback trạng thái ban đầu.
   * *Bảo Chứng Replay Determinism & Ranh Giới Năm*: Chứng minh tính tất định qua 3 ngày liên tiếp trên các bản sao trạng thái độc lập; xử lý chính xác rollover từ ngày 365, tuần 53, năm 1 sang ngày 366, tuần 53, năm 2.
   * *Bảo Chứng Ranh Giới Kinh Tế & Cô Lập Lãnh Địa Di Sản (Legacy)*: Kiểm định đầy đủ các trường hợp biên 0 dân số, tồn kho (0,0), (23,23), (8,100), (100,5), bảo toàn sâu 100% dữ liệu của Legacy settlement.
   * *Bổ Sung Assertion Nước Sạch & Ngày 8*: Đồng bộ Playwright smoke test phản ánh tiêu thụ nước sạch và tiến sang ngày 8.

---

## 5. Lộ Trình Tái Cơ Cấu Thực Tế (Hạ Tầng Nền Tảng Cho Vertical Slice)

* [x] **R0: Đối chiếu tiến độ + Sửa CI**:
  * Dọn sạch unused imports (`settlement.ts`, `command.ts`).
  * Thay thế CI bằng Node/npm workflow chuẩn.
  * Cập nhật Tracker trung thực với 4 cấp độ L1-L4.
* [ ] **R1: Lõi Thực Thi & Luật Bất Biến (Execution Core & Invariants) — tổng thể chưa được duyệt**:
  * Prototype lịch sử đã merge tại `375b60e`, CI `36527428842` đạt; các slice validation no-throw/numeric đã hậu kiểm ở PR #16–17 (mục 3). Không suy ra R1 tổng thể/demo đã được duyệt; production, save/load, AI và các tích hợp UI chưa hoàn tất.
  * Đồng hồ thời gian duy nhất trong `GameState`.
  * Khởi tạo Command Dispatcher trung tâm (`executeCommand`).
  * Validation Invariants (chặn số âm, kiểm tra container, kiểm tra đủ khóa bắt buộc, cô lập object graph).
  * Tách biệt kiểm tra kiến trúc và browser smoke test.

---

### FOUNDATION I — POPULATION (Trọng Tâm Kỹ Thuật Lịch Sử)

Full POP stays incomplete. The original checklist below is historical; PR36 supplies only the optional arrivals trial in the current snapshot, not a selected next gameplay WP.

> **Quy tắc phân tách ranh giới**:
>
> * **Named NPC $\rightarrow$ `NPC-01 Future`**: Decouple hoàn toàn khỏi Population Core. Không mô phỏng tâm lý, quan hệ cá nhân hay kỹ năng Named NPC trong Population Core.
> * **Resource Core $\rightarrow$ Foundation II**: Chỉ triển khai sau khi Population Core cung cấp đủ input Demand và Capacity ổn định.

* [x] **POP-01A: Class Resource Core**: **L3 (ĐÃ KIỂM THỬ — MODULE NỘI BỘ)** *(Merged PR #4 tại commit `b5c72e9`; cập nhật công thức lao động sang Workforce v2 ở PR #5 tại commit `699f32c`)*:
  * Khóa hằng số `SOCIAL_RESOURCE_SCALE = 1000` (integer milli-units, `Math.floor`).
  * Bộ giải mã chuẩn tắc `resolveEconomicProfile` với tiền lệ nô lệ (enslaved precedence) và ánh xạ toàn diện `SocialClass` (exhaustive SocialClass mapping).
  * Pure snapshot calculator `calculateSocialResources` & `calculateSocialResourceBreakdown` (`headcount`, `populationBlocks`, `laborCapacityMilli`, `purchaseDemandCapacityMilli`, `survivalFoodNeedMilli`, `lifestyleFoodDemandMilli`; chưa bao gồm Military/Tax capacity hay Assigned WF).
  * *(Ghi chú thay thế công thức)*: Công thức `laborCapacityMilli` ban đầu của POP-01A (chia `/ 100`, `upper.laborMultiplierMilli = 500`, Fixture A = `202500`, Fixture B = `199500`, edge cases 1/99/101 = `15/1485/1515`) **đã được thay thế bởi Workforce v2 ở PR #5 (`699f32c`)** (`10 cư dân = 1 base WF` chia `/ 10`, `upper.laborMultiplierMilli = 0`, Fixture A = `2000000`, Fixture B = `1955000`, edge cases 1/99/101 = `150/14850/15150`). Đã đánh dấu rõ trong `WP-HAVEN-02_Unified_v1.0.md` và `POP-01A_Implementation_Plan.md`.
  * **Mức tích hợp thực tế**: Dừng ở **L3** (chưa export ở `packages/core/src/index.ts`, chưa tích hợp `simulation`, UI hay lưu trữ; chưa đạt L4).
* [ ] **POP-01B: Needs & Effective Capacity**: **ĐÃ LÀM MỘT PHẦN — Satisfaction L3**
  * Pure function `calculateSatisfaction` đã merge ở PR #14 (xem mục 2–3); chưa export/tích hợp economy, nhịp ngày, UI hay persistence. Tác động thiếu hụt, Support và Effective Capacity sang nhịp $T \rightarrow T+1$ còn mở; toàn bộ POP-01B chưa hoàn tất.
* [ ] **POP-01C: Labor Allocation**: **DESIGN ONLY** *(Chưa mở triển khai)*
  * Phân bổ năng lực lao động (Effective $\rightarrow$ Allocated Labor), không phân bổ từng đầu người.
* [ ] **POP-02: Population Dynamics**: **DESIGN ONLY** *(Chưa mở triển khai)*
  * Di cư, xuất cư, dịch chuyển giai cấp, ngưỡng sức chứa bền vững, dòng người nộp đơn nhập cư (Immigration, Emigration, Class Mobility, Sustainable Capacity, Outside Applicants, Headcount flows - chưa bao gồm Sinh/Tử, Tháp tuổi hay mô phỏng thế hệ).
* [ ] **POP-03: Law & Social Conflict**: **DEFERRED** *(chờ quyết định Human)*
  * Chỉ giữ ranh giới tích hợp tương lai; không triển khai Law, voting, privilege formulas hoặc Civic Charter.

---

### FOUNDATION V2, MEDAL CORE & STATE BOUNDARIES — QUẢN TRỊ & HỢP NHẤT NỀN TẢNG (GOVERNANCE STATUS)

* **PR #5 (Canonical Foundation v2)**: Đã merge vào `main` tại commit `699f32c` (Workforce v2, Resource primitives sàn 0, City Effect lifecycle 3 tuần dùng chung, Effective Workforce arithmetic). Tất cả ở mức **L3 (module nội bộ)**.
* **PR #7 (City Effect Contract Correction)**: Đã merge vào `main` tại commit `a5b6bae` (HEAD PR #7: `c7beed2`, CI Quality Gate run `36965142356` SUCCESS, 173 unit tests). Chốt chặn RangeError cho input không phải object tại duy nhất một ranh giới `assertCandidate`.
* **PR #6 (Independent Comparison)**: Nhánh `feat/foundation-v2-antigravity-01` đã đóng (superseded/closed), không phải bản canonical.
* **PR #9 (`WP-HAVEN-MEDAL-CORE-FOUNDATION-01` — Medal Core Loadout & Modifier Projection)**: Đã merge vào `main` tại commit `0d1fa4eb1cbfb81fa66bae7482918bf9d0d09675` (feature HEAD `2eca6cc25898d5263dc195a319c2bbfc0d079c79`; PR CI run [`36988198913`](https://github.com/tanntran2000/Build-Settlement/actions/runs/36988198913/job/110777976731) trên synthetic merge `085c62f8af88290394b8a46a3918d0538667624b` SUCCESS; post-merge `main` CI run [`37588093308`](https://github.com/tanntran2000/Build-Settlement/actions/runs/37588093308/job/112682826378) SUCCESS với 215 unit tests + 1 smoke test). Cung cấp validation (`validateMedalDefinition`, `validateMedalRegistry`, `validatePlayerMedalState` cho `MedalDefinition` & `PlayerMedalState`), loadout 3-slot nguyên tử (`getMedalSlotOptions`, `assignMedalToSlot`, `unequipMedalFromSlot`) và modifier projection trả `ModifierContribution[]` (`projectEquippedMedalModifiers`) trong `packages/core/src/medal/`. **Mức tích hợp thực tế**: **L3 (module nội bộ)** — chưa export ra `packages/core/src/index.ts`, chưa nối vào `GameState`, `simulation`, `persistence` hay `ui`.
* **Nhánh fix/foundation-state-boundaries-01 (`WP-FOUNDATION-STATE-BOUNDARIES-01`)**: Đã hoàn tất tích hợp vào `main` thông qua [PR #10](https://github.com/tanntran2000/Build-Settlement/pull/10) tại merge commit `39be04b55ac237fbfb2dcc457babd1b5b898f481` (feature HEAD `535128c850c174e90d19d9a269caae40706c1a3f`, audited tree `0f5fc104ae3082847a69971cc406a57b3dfaab52`). Toàn bộ 4 file source/test về error boundary `structuredClone` và chống nhân đôi NPC ID đã được bảo đảm trên `main`. Bằng chứng đối chiếu tại `C:\Users\Admin\Documents\Codex\2026-10-16\task-4\release-outcome.json` và `delivery-manifest.json` (bằng chứng nội bộ local, không ghi là đã upload lên GitHub). Chi tiết xem checkpoint PR #10 ở mục 3.
* **WP-FOUNDATION-PREPUBLICATION-01**: Đã hoàn tất tích hợp vào `main` thông qua [PR #10](https://github.com/tanntran2000/Build-Settlement/pull/10). Phạm vi tại [WP](work_packages/WP-FOUNDATION-PREPUBLICATION-01.md); Plan Medal lịch sử [đã phục hồi đúng blob canonical](superpowers/plans/2026-10-02-medal-core-loadout-foundation.md). Nâng cấp tooling, xử lý 9/9 phụ thuộc, và toàn bộ kiểm tra prepublication đã được xác nhận độc lập. Bằng chứng đối chiếu tại `C:\Users\Admin\Documents\Codex\2026-10-16\task-4\release-outcome.json` và `delivery-manifest.json` (bằng chứng nội bộ local, không ghi là đã upload lên GitHub). Chi tiết xem checkpoint PR #10 ở mục 3.
* **WP-SUPPORTED-LINT-HISTORICAL-FORMAT-01**: Đã tích hợp vào `main` thông qua PR #10. Nâng cấp ESLint lên 10.12.0 (thay thế bản EOL 9.39.5) với cùng flat config; hoàn tất định dạng trình bày 4 tài liệu lịch sử/đóng băng sạch 372 diagnostics mà không thay đổi logic/code/công thức/spec. Chi tiết tại [WP](work_packages/WP-SUPPORTED-LINT-HISTORICAL-FORMAT-01.md) và [báo cáo kiểm chứng](verification/SUPPORTED-LINT-HISTORICAL-FORMAT-01.md).
* **WP-VALIDATION-GUARDS-01 (kèm correction R1-VALIDATION-CORRECTION-01 & R1-EVIDENCE-DOCS-CORRECTION-02)**: Đã tích hợp vào `main` thông qua PR #10. Bổ sung 4 nhóm runtime-validation guard trong `validateGameState`, sửa lỗi nội suy unconvertible objects không throw TypeError, hoàn tất bộ test hồi quy R1 acceptance closure với 252 repo unit tests (tổng 334 ca kiểm thử được chấp nhận: 252 unit + 52 independent + 28 boundary + 1 error-contract + 1 smoke). Bằng chứng type equality biên dịch ngoài repo (LAW-06) đạt positive exit 0 và negative exit 2 với TS2344. Chi tiết gắn manifest Tester và raw logs tại [WP](work_packages/WP-VALIDATION-GUARDS-01.md) và [báo cáo kiểm chứng](verification/VALIDATION-GUARDS-01.md).

---

### FOUNDATION II — RESOURCE CORE & SURVIVAL LOOP

* **Hiện trạng**: Foundation v2 đã thiết lập các hàm nguyên thủy phân bổ/dòng chảy sàn 0 (`packages/core/src/resource/allocation.ts`) ở mức **L3 (module nội bộ)**, nhưng việc tích hợp toàn diện Resource Core (RES-01..04) vào `simulation` và `GameState` vẫn đang mở.
* [ ] **RES-01: Resource Model, Stock & Invariants**:
  * Mô hình kho và biến thiên vật lý, bảo toàn sàn 0, tách biệt Physical Resources vs Social Capacities.
* [ ] **RES-02: Demand $\rightarrow$ Allocation $\rightarrow$ Deficit / Surplus**:
  * Động cơ cấp phát lương thực và nhu yếu phẩm từ đầu vào của Population Core.
* [ ] **RES-03: Production, Conversion & Inflow-Outflow**:
  * Chuyển hóa nguyên liệu thô, sản lượng, hao hụt tự nhiên.
* [ ] **RES-04: Building & Physical Activity Integration**:
  * Xây dựng công trình (`BUILD_FACILITY`), bố trí địa điểm, tích hợp hạ tầng vật lý sau khi Resource Core đã đứng vững độc lập.

---

### FOUNDATION III — PERSISTENCE & SESSION LIFECYCLE (R3 Cũ)

* [ ] Logic đọc/ghi Save game thực tế (`serialize` / `deserialize`).
* [ ] Xuất/nhập file save (`.json`), xử lý save lỗi trên file tạm.
* [ ] Cơ chế New Game, Continue, và nền móng New Game+.

---

### FOUNDATION IV — ATOMIC HANDOFF (R4 Cũ)

* [ ] Giao dịch bàn giao nguyên tử: Bổ nhiệm Governor, chuyển giao tài sản, tước quyền điều khiển trực tiếp của Player.
* [ ] Lãnh địa cũ trở thành Legacy Settlement tự cập nhật trong nền.

---

### FOUNDATION V — EVENT LOOP & REPLAYABILITY (R5 Cũ)

* [ ] Event scheduler có điều kiện kích hoạt, cooldown, lịch sử lựa chọn.
* [ ] Giới hạn độ dài nhật ký log để chống phình bộ nhớ.

## DEPS-03 (Dependabot version updates) — PR #120 G6 (2026-12-06 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `73694fd`. `.github/dependabot.yml` is live: weekly grouped npm minor + patch updates (majors ignored, 7-day cooldown, at most 1 open) and one grouped GitHub Actions PR (at most 1 open). Dependabot alerts and security updates are on (owner, before the merge). Dependabot has opened #121 (Actions group) and #122 (npm group); per D5 each goes to the owner first. Still queued: R-032 (Builder running).

- **Merge.** PR #120 (`ci: add Dependabot version updates (DEPS-03)`) was merged under G5 at 2026-12-05T16:56:23Z (GitHub account `tanntran2000`).
  - Merge commit: `73694fdae8c08db7e19f4148131d658c7b248ebb` (parents `96e9432`, `55b1985`).
  - Accepted head: `55b1985c09a33e5c7fbbd19202f88b6987b9f187`. Base: `96e9432` (DEPS-02B #119 merged).
- **Trees.** The merge tree `c21a22858274a0c57945e209d23f0ff1652fa6e0` is identical to the accepted head tree `c21a22858274a0c57945e209d23f0ff1652fa6e0`. Claude checked this locally.
- **Main CI.** Quality Gate run [47544897226](https://github.com/tanntran2000/Build-Settlement/actions/runs/47544897226), job 145751217104 (push, at the merge SHA), SUCCESS at 2026-12-05T17:19:42Z: npm audit pass (attempt 1/3), 3,719/3,719 unit tests, 473/473 Chromium smoke (21.4 min).
- **Pre-merge, at `55b1985`:**
  - Claude Tester: gates 1–7 exit 0 (3,719 unit, 154 architecture), full smoke 473/473 with `CI=1` (15:57:13Z–16:41:29Z, 40.4 min, quiet mean CPU 5.2 %); 0 host power events; repository settings checked read-only (alerts on, security updates on, 0 open alerts). No bundle comparison: a CI config file no code, test or build reads.
  - PR CI: quality-gate run 47538845039 pass; claude-review run 47538844949 pass.
  - Astra 6.2 high: round 1 PASS, 0 P1/P2, 3 P3 notes (thread `mcp:1bf220c6`).
  - Builder (Sol 6.1 xhigh, `mcp:89d679f7`): 19 runner phases exit 0, smoke 473/473, remote equals `55b1985`. No HOLD.
- **Evidence.** [`docs/verification/deps-03-pr120/`](https://github.com/tanntran2000/Build-Settlement/tree/f38ce8b/docs/verification/deps-03-pr120) on branch `docs/deps-03`, at `f38ce8b` (42 files, SHA-256 41/41 re-checked from git archive). WP `1bc55d6`; dry run `docs/verification/deps-03-dryrun/`.
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`): "Dependabot trước rồi tới R-032"; "b đi"; "Duyệt G1"; "trong lúc chờ kiểm tra xem bot tôi đã bật đúng chưa".
- **Disclosed.** CI config only, 1 file, +35. Astra P3: D4 (settings) happened before the merge, not after G6; the Builder's standalone `git diff --stat` ran after the commit; `claude-review` cannot read its secret on Dependabot-triggered runs and fails there (confirmed on #121/#122; non-required; fix is a separate owner decision). Ruleset unchanged, no save upgrade.

## Dependabot PR #122 (npm minor + patch group) — G6 (2026-12-06 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `8d01c9e`. Six dev-tool updates are live (@playwright/test 1.65.1, @types/node 26.6.11, eslint-plugin-svelte 3.24.1, svelte-check 4.7.8, svelte 5.59.2, vite 6.4.6 security fix). First download is now 193,638 B gzip (6,362 B under the 200,000 B budget). Next: R-032 PR #123, branch updated to this main and re-tested before its G5 (owner: "Duyệt test lại").

- **Merge.** PR #122 (`chore(deps): bump the npm-minor-patch group with 6 updates`, author Dependabot) was merged under G5 at 2026-12-06T04:37:20Z (GitHub account `tanntran2000`).
  - Merge commit: `8d01c9ebd4ab79d2790e84f4bf201185f1e6cff9` (parents `73694fd`, `3ea7050`).
  - Accepted head: `3ea70509d04bb6b667bf7a6f7c5905cb1d368deb`. Base: `73694fd` (DEPS-03 #120 merged).
- **Trees.** The merge tree `9a08fac85df3c9399a074b491e25e03476c66f2e` is identical to the accepted head tree `9a08fac85df3c9399a074b491e25e03476c66f2e`. Claude checked this locally.
- **Main CI.** Quality Gate run [47609119150](https://github.com/tanntran2000/Build-Settlement/actions/runs/47609119150), job 145954466233 (push, at the merge SHA, attempt 1), SUCCESS at 2026-12-06T04:55:27Z: npm audit pass (attempt 1/3, 0 vulnerabilities), 3,719/3,719 unit tests, 473/473 Chromium smoke (16.5 min).
- **Pre-merge, at `3ea7050`:**
  - Claude Tester run 1 (2026-12-05) and re-run 2 (2026-12-06, per-command UTC times): gates 1–7 exit 0 (154 architecture, 3,719 unit), full `CI=1` smoke 473/473 (re-run 40.1 min), 0 host power events; bundle comparison vs main 189,320 → 193,638 B first download (+4,318, Svelte runtime).
  - PR CI: quality-gate run 47545018362 pass; claude-review run 47545018415 fail (the action refuses the Dependabot bot actor; non-required; HOLD 1).
  - Astra 6.2 high: round 1 FAIL (claude-review cause, HOLD 1), round 2 FAIL (bundle script not committed, no per-command UTC times, HOLD 2), round 3 FAIL (stale PR body, HOLD 3), round 4 FAIL (PR body copy with third-party contributor credits, HOLD 4), round 5 PASS, 0 P1/P2 (thread `mcp:64ce409f`). Rounds 2–5 concerned evidence and the PR body only; dependencies and tests passed throughout.
  - G5: dot held the first request (Astra verdict still FAIL); renewed after round 5.
- **Evidence.** [`docs/verification/dependabot-pr122/`](https://github.com/tanntran2000/Build-Settlement/tree/1bfa472fd5b490088aae06e21b076dc1134d2aa6/docs/verification/dependabot-pr122) on branch `docs/dependabot-pr122`, at `1bfa472` (44 files, SHA-256 43/43 re-checked from git archive). Rule: DEPS-03 WP `1bc55d6` decision D5. Docs-branch commit `494e1df` is empty (path error in Claude's commit script).
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`): "Dependabot trước rồi tới R-032"; "b đi"; "Duyệt G1"; "Duyệt #122"; "Ghi nhận, đi tiếp"; "A: test lại có giờ"; "Duyệt sửa body"; "Duyệt sửa bản sao".
- **Disclosed.** Dev dependencies and lockfile only, 3 files; no app code or save change. `claude-review` still cannot run on Dependabot PRs (fix needs a `.github/` change, separate owner decision). Lessons kept for later PRs: commit measurement scripts, log a UTC time per command, refresh the PR body and owner quotes before each review round, and never commit full Dependabot PR bodies. Open: Dependabot #121 (GitHub Actions group) waits for the owner.

## R-032 (report-phase Order forecast) — PR #123 G6 (2026-12-06 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `0917508`. In the report phase (after End Week, before "Plan next week") the Information window's Security, Crime and Authority targets now come from a projected `NEXT_WEEK` on a copy of the session, so with Curfew it shows Security 20 (it showed 10), the same as next week's Planning forecast and End Week. Risk register R-032 → fixed.

- **Merge.** PR #123 (`fix(ui): forecast report-phase Order targets from next week's planning (R-032)`) was merged under G5 at 2026-12-06T06:14:38Z (GitHub account `tanntran2000`).
  - Merge commit: `091750849c986650548a43d12299bedd58baaae5` (parents `8d01c9e`, `9cb99e2`).
  - Accepted head: `9cb99e2ca5a72f3eb702042d6cc39c4100ac1650` (GitHub's merge of main `8d01c9e` into the Builder head `c33984b`, owner: "Duyệt test lại"). Base: `8d01c9e` (Dependabot #122 merged).
- **Trees.** The merge tree `ca0fb670d702804c1e37d5e95a61f22c1c41706a` is identical to the accepted head tree `ca0fb670d702804c1e37d5e95a61f22c1c41706a`. Claude checked this locally.
- **Main CI.** Quality Gate run [47616931949](https://github.com/tanntran2000/Build-Settlement/actions/runs/47616931949), job 145979091416 (push, at the merge SHA, attempt 1), SUCCESS at 2026-12-06T06:38:17Z: npm audit pass (attempt 1/3, 0 vulnerabilities), 3,720/3,720 unit tests, 473/473 Chromium smoke (21.7 min).
- **Pre-merge:**
  - Builder (Sol 6.1 xhigh, `mcp:795a148e`) at `c33984b`: RED 1 failed (Security 10, expected 20), GREEN 8/8, 20 runner phases exit 0, smoke 473/473. HOLD 1 (runner called without a phase) released by the owner.
  - Claude Tester at `c33984b` and, after the branch update, at `9cb99e2` (per-command UTC times): gates 1–7 exit 0 (154 architecture, 3,720 unit), full `CI=1` smoke 473/473 (40.6 min), 0 host power events. The update kept the PR patch identical (same `git patch-id`) and its tree equals the `git merge-tree` prediction.
  - PR CI at `9cb99e2`: quality-gate run 47609298402 pass; claude-review run 47609298468 pass.
  - Astra 6.2 high: round 1 PASS at `c33984b`; round 2 FAIL at `9cb99e2` on the evidence manifest only (left out the Builder's nested `SHA256SUMS.txt`; HOLD 2, released); round 3 PASS, 0 P1/P2 (thread `mcp:3ba8fa47`).
- **Evidence.** [`docs/verification/r032-pr123/`](https://github.com/tanntran2000/Build-Settlement/tree/4403969ea7a4737bfc492cd1ee3660d8e84e259f/docs/verification/r032-pr123) on branch `docs/r032`, at `4403969` (67 files, SHA-256 66/66 re-checked from git archive, path sets equal). WP `8cbf8fd`; dry run `docs/verification/r032-dryrun/`.
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`): "Dependabot trước rồi tới R-032"; "b đi"; "B"; "Duyệt G1"; "Duyệt chạy lại"; "Duyệt test lại"; "Duyệt sửa manifest".
- **Disclosed.** UI only, 2 files, +42/−1; no core, simulation, save format, ruleset or copy change. Astra P3 notes: the failed-`NEXT_WEEK` fallback and the pending-crisis-card case are checked by source reading only (no direct test); opening the Information window in the report phase adds one session copy and one projected `NEXT_WEEK` (latency on a large save not measured). Risk register updated on `docs/playtest-risk-register`.

## Dependabot PR #121 (GitHub Actions group) — G6 (2026-12-07 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `1bfab41`. The workflows now use `actions/checkout`, `actions/setup-node` and `actions/upload-artifact` v7 (from v4); the main run resolved all three v7 actions by SHA, ran Node 24 and uploaded the `git-evidence` artifact with v7. This was the last maintenance item before P7-C.

- **Merge.** PR #121 (`ci(deps): bump the github-actions group across 1 directory with 3 updates`, author Dependabot) was merged under G5 at 2026-12-07T03:33:55Z (GitHub account `tanntran2000`).
  - Merge commit: `1bfab4188f90bc538bab8fab77e1cf8af8d6731e` (parents `0917508`, `d9ad0c7`).
  - Accepted head: `d9ad0c7b6f9fa27e9c70d905863cb9624c7012e3`. Base: `0917508` (R-032 #123 merged).
- **Trees.** The merge tree `407e970690bf5da9f22638570ec9497795114f9f` is identical to the accepted head tree `407e970690bf5da9f22638570ec9497795114f9f`. Claude checked this locally.
- **Main CI.** Quality Gate run [47743249998](https://github.com/tanntran2000/Build-Settlement/actions/runs/47743249998), job 146379115256 (push, at the merge SHA), SUCCESS at 2026-12-07T03:53:00Z: checkout, setup-node and upload-artifact v7 downloaded by SHA; npm audit pass (attempt 1/3); 3,720/3,720 unit tests (180 files); 473/473 Chromium smoke (17.1 min).
- **Pre-merge, at `d9ad0c7`:**
  - Scope (DEPS-03 D5): exactly six `uses:` lines in three workflow files changed; triggers and runners unchanged.
  - Claude Tester (per-command UTC times): gates 1–7 exit 0 (154 architecture, 3,720 unit), full `CI=1` smoke 473/473 (56.8 min); first download 193,700 → 193,696 B gzip (budget < 200,000 B); 0 host power events.
  - PR CI: quality-gate run 47695646377 pass. `claude-review` run 47695646397 reported pass but skipped itself (a PR that edits a workflow file cannot run the review action).
  - Astra 6.2 high: round 1 PASS, no P1, one P2 on README wording (fixed), two P3 notes (thread `mcp:f85c82ee`).
- **Evidence.** [`docs/verification/dependabot-pr121/`](https://github.com/tanntran2000/Build-Settlement/tree/31ecff9464c306004899649f0469e62164f59d54/docs/verification/dependabot-pr121) on branch `docs/dependabot-pr121`, at `31ecff9` (23 files, SHA-256 22/22 re-checked from git archive). Rule: DEPS-03 WP `1bc55d6` (D2, D5).
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`): "b đi"; "Duyệt G1"; "Ghi nhận, đi tiếp"; "Duyệt #121".
- **Disclosed.** CI only, 3 files, +6/−6; no app, test, save or ruleset change. To check on the next human PR (Astra P3): `claude-review` actually runs a review with checkout v7. The `playwright-failure` upload runs only when the smoke fails, so v7 is not yet exercised there. The bot-actor refusal of `claude-review` on Dependabot PRs (#122 HOLD 1) stays a separate owner decision.

## ROADMAP-01 (current roadmap and tracker on main) — PR #124 G6 (2026-12-07 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `4f31c51`. `docs/MASTER_ROADMAP.md` on `main` now opens with "Current roadmap (2026-12-07)" (done phases #56 → #123; next, in the approved order: P7-C → P7-D → P7-E → P7-F → P7-G → P6-C; the unordered queue), and `docs/INTERNAL_PROGRESS_TRACKER.md` on `main` holds the G6 entries through R-032 #123, newest first. Entries after #123 (#121, this one) are on this branch only, for the next tracker update on `main`.

- **Merge.** PR #124 (`docs: current roadmap (2026-12-07) and tracker brought up to date`) was merged under G5 at 2026-12-07T04:28:19Z (GitHub account `tanntran2000`).
  - Merge commit: `4f31c51572b889b0630cf0df0eef57ce7ff08d65` (parents `1bfab41`, `33b7fb3`).
  - Accepted head: `33b7fb3cf022a25b7ebb0a60a6c2b294682eed90`. Base: `1bfab41` (Dependabot #121 merged).
- **Trees.** The merge tree `be983c000db1429967ddd187a25c2629ff3b284b` is identical to the accepted head tree `be983c000db1429967ddd187a25c2629ff3b284b`. Claude checked this locally.
- **Main CI.** Quality Gate run [47749507414](https://github.com/tanntran2000/Build-Settlement/actions/runs/47749507414), job 146398861095 (push, at the merge SHA), SUCCESS at 2026-12-07T04:47:31Z: npm audit pass (attempt 1/3), 3,720/3,720 unit tests (180 files), 473/473 Chromium smoke (17.1 min).
- **Pre-merge:**
  - Round 1 at `8e36b6d`: Claude Tester gates 1–7 exit 0; local full smoke 471/473 (two timeouts on a slow machine, HOLD 1, released as N/A under AGENTS.md §6); PR CI quality-gate run 47726623520 pass (473/473). Astra 6.2 high round 1 FAIL (thread `mcp:9b4e60b8`): #121 still shown in progress, P7-G's Expedition prerequisite missing, a CI timing range (HOLD 2).
  - Branch updated from `main` after #121 merged (merge `43ce2a0`, same `git patch-id` as main's change), then fix commit `33b7fb3` (roadmap only).
  - Round 2 at `33b7fb3`: Claude Tester gates 1–7 exit 0 (154 architecture, 3,720 unit); local smoke N/A under §6; PR CI quality-gate run 47744108202 pass (473/473, 22.3 min); claude-review run 47744108217 pass. Astra 6.2 high round 2 PASS, 0 P1/P2 (thread `mcp:b3942002`).
- **Evidence.** [`docs/verification/roadmap-01-pr124/`](https://github.com/tanntran2000/Build-Settlement/tree/675b921ada452afa15a8f0007cffe1658ead8582/docs/verification/roadmap-01-pr124) on branch `docs/roadmap-01`, at `675b921` (35 files, SHA-256 34/34 re-checked from git archive). Risk entry R-034 on `docs/playtest-risk-register` at `8abbe47`.
- **Owner instructions** (verbatim; full table in `owner-approval-record.md`): "Cập nhật roadmap trước"; "duyệt Roadmap trên để tiện cho các bên theo dõi ngoài ra kiểm tra luôn mục tracker để cập nhật theo hướng mới nhất"; "B: ghi N/A theo §6"; "Duyệt test lại #124"; "Duyệt sửa cả 4".
- **Disclosed.** Docs only, 2 files, +957/−3; no code, test, CI, save or ruleset change. Astra round 2 P3: the tracker on `main` is cut at #123, so its #122 entry still says #121 was waiting for the owner; #121's G6 is above on this branch. Risk R-034: the 60 s smoke test `character-life-navigation.spec.ts:225` uses about 80 % of its budget on the Tester's laptop.

## P7-C C1 (action points, simple NPC actions, ruleset 16) — PR #125 G6 (2026-12-08 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `95b4a54`. C1 of P7-C is on `main`: NPC interaction data and state, save upgrade v15 → v16 (`tile-society-16`), a 5-point weekly action budget and the simple NPC actions with seeded rolls. C2 (consent/force/requests) and C3 (UI) are next.

- **Merge.** PR #125 (`feat/p7c-c1-action-points`, five commits) was merged under G5 at 2026-12-08T15:29:16Z (GitHub account `tanntran2000`).
  - Merge commit: `95b4a544a229e2608cf0c3ddf414f57d860bd068` (parents `4f31c51`, `00e8edb`).
  - Accepted head: `00e8edb0d5f0e84c6b043b4a942591ae782cd33f`. Base: `4f31c51` (ROADMAP-01 #124 merged).
- **Trees.** The merge tree `9b163c847ceaf14fd832550e6858b7b15d60b3ee` is identical to the accepted head tree `9b163c847ceaf14fd832550e6858b7b15d60b3ee`. Claude checked this locally.
- **Main CI.** Quality Gate run [48094151746](https://github.com/tanntran2000/Build-Settlement/actions/runs/48094151746), job 147575557647 (push, at the merge SHA), SUCCESS at 2026-12-08T15:54:03Z: npm audit pass (attempt 1/3), 3,765/3,765 unit tests (185 files), 474/474 Chromium smoke (21.8 min).
- **Pre-merge:**
  - Builder (Codex gpt-6.1-sol xhigh, thread `mcp:98133222`): Step 0 → Correction 1 `98d268a`; Correction 2 `71af311`; commits `3648acd`, `cd41a38`, `f82ad74`; gates 1–7 and smoke 474/474 at `f82ad74`.
  - Astra 6.2 high round 1 FAIL at `f82ad74` (thread `mcp:40bda456`): P1 Order rest left a recovered NPC unable to work; P2 fractional relationship stats on an accepted save → Correction 3 `00d0a4a` → `d283e53` (HOLD 9 patch guard, HOLD 10 import-test timeout 60 s).
  - Astra round 2 PASS at `d283e53` (thread `mcp:8d7e8039`). HOLD 11: smoke 473/474 (one test hit its 60 s budget on a slow run) → `00e8edb` gives that test 180 s; Builder gates and smoke 474/474.
  - Claude Tester at `00e8edb`: gates 1–7 exit 0 (154 architecture, 3,765 unit), `CI=1` smoke 474/474 (45.8 min). PR CI quality-gate run 48080459648 success at the same head.
- **Evidence.** [`docs/verification/p7c-c1-pr125/`](https://github.com/tanntran2000/Build-Settlement/tree/c8e04bcffb6710a9e8ce8b1666ac604deaabf4ce/docs/verification/p7c-c1-pr125) on branch `docs/p7-npc-design`, at `c8e04bc` (155 files, `SHA256SUMS.txt` covers all but itself).
- **Owner instructions** (verbatim; full table of 21 in `owner-approval-record.md`): "Duyệt P7-C"; "Duyệt, giao C1"; "Builder sửa cả 2 (Recommended)"; "Tăng timeout test đó rồi chạy lại"; "giữ gói miễn phí, kiểm tra tay khi G5".
- **Disclosed.** End Week tick at 100 NPCs: C1 adds about 2 ms to the median (base 37–38 ms); max and cold-first ticks exceed 50 ms on base and head alike (R-026), accepted and deferred to the performance pass with the three load-related test timeouts. Repo is private on the free plan, so branch protection is not enforced; CI and up-to-date were checked by hand. Open for C2 (owner to rule): Order "rest" then unassigning the NPC in the same week still applies −15 Stress.

## P7-C C2 (consent, refusal, force, requests, jealousy) — PR #126 G6 (2026-12-10 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `b4f9e6e`. C2 of P7-C is on `main`: seeded consent for Date and Intimacy, refusals the player accepts or answers by force (slaves and servants only), the weekly interaction step (attention, jealousy, neglect, NPC requests and expiry), pending-refusal guards (including acquisitions) and a lazy AcquisitionPanel that keeps the first download under budget. C3 (UI) is next.

- **Merge.** PR #126 (`feat/p7c-c2-consent`, six commits) was merged under G5 at 2026-12-10T07:28:10Z (GitHub account `tanntran2000`).
  - Merge commit: `b4f9e6e5b5c7d46f6d765125cc9c9dd0325e2de0` (parents `95b4a54`, `df56612`).
  - Accepted head: `df56612e630f5e49e1471806ba42562b7d160c40`. Base: `95b4a54` (C1 #125 merged).
- **Trees.** The merge tree `aeabeef4fca59dca8658ced730deaa58feffe3e8` is identical to the accepted head tree `aeabeef4fca59dca8658ced730deaa58feffe3e8`. Claude checked this locally.
- **Main CI.** Quality Gate run [48495903405](https://github.com/tanntran2000/Build-Settlement/actions/runs/48495903405), job 148977997504 (push, at the merge SHA), SUCCESS at 2026-12-10T07:50:58Z: npm audit pass (attempt 1/3), 3,843/3,843 unit tests (187 files), 475/475 Chromium smoke (20.3 min).
- **Pre-merge:**
  - Builder (Codex gpt-6.1-sol xhigh, thread `mcp:98133222`): Step 0 → Correction 5 `ba47fc7`; GREEN → Correction 6 `cfa9a4e`; commits `ad4ca99`, `7ed2d1d`; smoke 470/474 (first download 200,876 B) → C2.4 `dc4cc29` lazy AcquisitionPanel (198,037 B); HOLD 8 keyboard focus lost behind the lazy load → C2.5 `0db894d` → Correction 7 `eb0b6d6`.
  - Astra 6.2 high round 1 FAIL at `0db894d` (thread `mcp:621b1877`): P1 an imported pending refusal could attach to a newly bought NPC; P1 BOM removed outside the approved line; three P2 → Correction 8 `8421a64` → C2.6 `0fd54ab`.
  - Astra round 2 FAIL at `0fd54ab` (thread `mcp:12479d2f`): one P2, focus treated `body` as unchanged (from Claude's brief) → owner decision on the second iteration → Correction 9 `4659e89` → C2.7 `df56612` (+1 e2e case).
  - Astra round 3 PASS at `df56612` (thread `mcp:b845b522`).
  - Claude Tester at `df56612`: gates 1–7 exit 0 (154 architecture, 3,843 unit); `CI=1` smoke run 1 471/475 (four 60 s timeouts, 1.3 h on a loaded machine), owner-ordered re-run 475/475 (47.7 min). PR CI quality-gate run 48471482745 success at the same head.
- **Evidence.** [`docs/verification/p7c-c2-pr126/`](https://github.com/tanntran2000/Build-Settlement/tree/b63fb4a69f62e9adce7325ac9ec808517c1c6c44/docs/verification/p7c-c2-pr126) on branch `docs/p7-npc-design`, at `b63fb4a` (210 files, `SHA256SUMS.txt` covers all but itself; five files over 200 KiB listed in `builder/LOCAL-ONLY-ARTIFACTS.txt`).
- **Owner instructions** (verbatim; full table of 22 in `owner-approval-record.md`): "Duyệt cả 5 theo A (Recommended)"; "Thêm vào C2 (Recommended)"; "Chờ panel tải rồi focus (Recommended)"; "Builder sửa cả 2 P1 + 3 P2 (Recommended)"; "Builder sửa 2 dòng + 1 test (Recommended)"; "Hãy thử lại"; "giữ gói miễn phí, kiểm tra tay khi G5".
- **Disclosed.** First-download headroom is about 1.9 KB (198,141 B of 200,000 B); C3 Step 0 measures it first. Long multi-week smoke flows sit near the 60 s test budget on a loaded machine; logged for the deferred performance pass. Repo is private on the free plan, so branch protection is not enforced; CI and up-to-date were checked by hand.

## P7-C C3 (NPC actions panel, refusal and request cards, household report) — PR #127 G6 (2026-12-11 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `70f7fa9`. C3 of P7-C is on `main`: an Actions section in the NPC sheet (seven actions, Gift by stored item, Intimacy by part), refusal and request cards in the roster, the sheet and Homes, an "Actions n/5" counter, jealousy bands and weeks without attention in the profile, and a "With your household" section in the week report. The UI dispatches commands only; availability comes from read-only guards the dispatchers share. P7-C (C1–C3) is complete. Next: the first-download headroom WP, then P7-D.

- **Merge.** PR #127 (`feat/p7c-c3-ui`, three commits) was merged under G5 at 2026-12-11T06:57:40Z (GitHub account `tanntran2000`).
  - Merge commit: `70f7fa974a0e2c7056db964f14cdead5b0ba21cb` (parents `b4f9e6e`, `e0cfcd5`).
  - Accepted head: `e0cfcd5f9de16131b82af63aa49c3ba90d79da8e`. Base: `b4f9e6e` (C2 #126 merged).
- **Trees.** The merge tree `d24bf286f024008872f03b86c1832f5139171f2e` is identical to the accepted head tree `d24bf286f024008872f03b86c1832f5139171f2e`. Claude checked this locally.
- **Main CI.** Quality Gate run [48732406382](https://github.com/tanntran2000/Build-Settlement/actions/runs/48732406382), job 149804660870 (push, at the merge SHA), SUCCESS at 2026-12-11T07:27:38Z: npm audit pass (attempt 1/3), 188/188 unit test files, 499/499 Chromium smoke (26.6 min).
- **Pre-merge:**
  - Builder (Codex gpt-6.1-sol xhigh, thread `mcp:98133222`): Step 0 → Correction 10 `addc2c6`; RED dry-run by Claude at `b4f9e6e`; A016 fixture, E06/E07 oracles, counter contrast and two stale copy pins → Correction 11 `ba03ad8`; commits `61ea18c`, `749ee1b`.
  - Astra 6.2 high round 1 FAIL at `749ee1b` (thread `mcp:dcae2e51`): P1 both dispatchers re-read raw command fields after the guard; four P2 (Date venue, blocked Part select left keyboard navigation, E07 count from the DOM, E12 skipped the open pickers) → fix with HOLDs 4–6 (20th file for the regression block, first-download cap, E08 contradiction) → Correction 12 `b440b2f` → `e0cfcd5`.
  - Astra round 2 PASS at `e0cfcd5` (thread `mcp:ebbae5da`), two P3 notes.
  - Claude Tester at `e0cfcd5`: gates 1–7 exit 0 (154 architecture, 3,876 unit); `CI=1` smoke 499/499 (42.9 min), no re-run. PR CI quality-gate run 48725013250 success at the same head.
- **Evidence.** [`docs/verification/p7c-c3-pr127/`](https://github.com/tanntran2000/Build-Settlement/tree/b84f1a76b208823fdbdc023f7f21633f555ff587/docs/verification/p7c-c3-pr127) on branch `docs/p7-npc-design`, at `b84f1a7` (227 files, `SHA256SUMS.txt` covers all but itself; screenshots, traces and files over 200 KiB listed in `builder/LOCAL-ONLY-ARTIFACTS.txt`).
- **Owner instructions** (verbatim; full table of 14 in `owner-approval-record.md`): "Ok bắt đầu C3 đi"; "Duyệt cả 5 theo A (Recommended)"; "Giữ C3, xử lý trước P7-D (Recommended)"; "nghiên cứu nếu vượt thì xem điều kiện nó mang lại. Nếu tốt cho gameplay thì có thể cho phép vượt"; "Builder sửa P1 + 4 P2 (Recommended)"; "Cho vượt: mức mới 200.250 B (Recommended)"; "giữ gói miễn phí, kiểm tra tay khi G5".
- **Disclosed.** The first-download cap is now 200,250 B (owner decision); C3 measures 200,126 B, 124 B of headroom, so the headroom WP comes before P7-D (risk R-036). Astra round 2 P3: Renew/Lifelong buttons can look available for an NPC with a pending refusal while the simulation rejects the answer (risk R-035); some denied UI rows assert the message alone. Risk register `2caf0fb`. Repo is private on the free plan, so branch protection is not enforced; CI and up-to-date were checked by hand.

## ROADMAP-02 (direction A, target dates, P7-C done; tracker G6 entries on main) — PR #128 G6 (2026-12-11 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `ca6afd9`. `docs/MASTER_ROADMAP.md` on `main` now records the owner's order A (P7 and P6-C, then ART and UI/UX), the headroom WP first, P7-DESC and P7-H in place, and Claude's estimated finish date per phase (estimates, not commitments; a March playtest with finished art is not confirmed). The tracker on `main` now carries the G6 entries for #121 and #124–#127.

- **Merge.** PR #128 (`docs/roadmap-02`, one commit, docs only) was merged under G5 at 2026-12-11T08:31:12Z (GitHub account `tanntran2000`).
  - Merge commit: `ca6afd9410df451b68a6904d62a14ff9e5c6b85d` (parents `70f7fa9`, `4b7d1fd`).
  - Accepted head: `4b7d1fd77f89f210e48f4f61e2526bff77bebbc0`. Base: `70f7fa9` (P7-C C3 #127 merged).
- **Trees.** The merge tree `5ee600386e3f92b593e396980b17987d97cb63dc` is identical to the accepted head tree `5ee600386e3f92b593e396980b17987d97cb63dc`. Claude checked this locally.
- **Main CI.** Quality Gate run [48745562670](https://github.com/tanntran2000/Build-Settlement/actions/runs/48745562670), job 149848174022 (push, at the merge SHA), SUCCESS at 2026-12-11T09:04:10Z: npm audit pass (attempt 1/3), 188/188 unit test files, 499/499 Chromium smoke (29.1 min).
- **Pre-merge:** Claude wrote the change. Claude Tester at `4b7d1fd`: gates 1–7 exit 0 (154 architecture, 3,876 unit); `CI=1` smoke 499/499 (42.6 min), run although the PR is docs only. PR CI quality-gate run 48737836035 success. Astra 6.2 high round 1 PASS (thread `mcp:8a5c48f6`), one P3: the old-plan row "R3 persistence … save v15" predates the PR (save is v16 since C1); left for the next roadmap update.
- **Evidence.** [`docs/verification/roadmap-02-pr128/`](https://github.com/tanntran2000/Build-Settlement/tree/2c455863cb6c22608f49451120b02d5c946dba28/docs/verification/roadmap-02-pr128) on branch `docs/roadmap-02-evidence`, at `2c45586` (8 files, `SHA256SUMS.txt` covers all but itself).
- **Owner instructions** (verbatim): "tôi chọn A"; "Cứ làm theo hướng cũ miễn thật kỹ và chắc"; "Ok"; "Sau P7-E (Recommended)"; "Ngay sau P7-DESC (Recommended)"; "Giữ C3, xử lý trước P7-D (Recommended)".
- **Disclosed.** Open for the owner: HTML or EXE for the playtest, and where Expedition goes before P7-G. This #128 entry lives on `docs/codex-orchestrator-handoff` until the next roadmap docs PR brings it to `main`.

## HEADROOM-01 (week report loads on first open) — PR #129 G6 (2026-12-12 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `3de5dac`. The week report body (`SoloWeekReport`) is now a lazy panel: it loads the first time the player opens the Report destination and then stays mounted. "Plan next week" stays in the eager shell with the same label, enabled rule, double-click guard and focus target, so End Week, Plan next week and saving keep working if the report file fails to load. The first download falls from 200,126 B to 189,023 B gzip, and the cap returns to 200,000 B. No simulation, core, persistence or content change; no new dependency. Next: P7-D.

- **Merge.** PR #129 (`feat/headroom-01-report-on-demand`, three commits) was merged under G5 at 2026-12-12T05:54:42Z (GitHub account `tanntran2000`).
  - Merge commit: `3de5dac125679599514bb741231efd5e9a8f2763` (parents `ca6afd9`, `83b409a`).
  - Accepted head: `83b409a0aec21b1e4501a2ff71b5e33678da5e3a`. Base: `ca6afd9` (ROADMAP-02 #128 merged).
- **Trees.** The merge tree `fc7fa60deca3c1dcf247f3d8cda1bbb4e4319a69` is identical to the accepted head tree `fc7fa60deca3c1dcf247f3d8cda1bbb4e4319a69`. Claude checked this locally.
- **Main CI.** Quality Gate run [48938726686](https://github.com/tanntran2000/Build-Settlement/actions/runs/48938726686), job 150518254600 (push, at the merge SHA), SUCCESS at 2026-12-12T06:18:50Z: npm audit pass (attempt 1/3), 188/188 unit test files, 504/504 Chromium smoke (21.2 min).
- **Pre-merge:**
  - Builder (Codex gpt-6.1-sol xhigh, thread `mcp:98133222`): WP G1 `b45a9ff`; Step 0 → Correction 1 `88d19e9`; RED contract → Corrections 2 `15b2e33` and 3 `a17d396`; RED dry-run by Claude at `ca6afd9` (7 failed / 2 passed, as predicted); GREEN HOLDs 3–5 (H005 counted modulepreload plus import; home-robbery focus; Open Report from the hidden City destination lost focus) → Corrections 4 `c6435e6`, 5 `17e0fcb`, 6 `b7e9701`; commits `380834d`, `637e91d`.
  - Astra 6.2 high round 1 PASS at `637e91d` (thread `mcp:76f82b4a`).
  - Required PR CI run 48919582911 at `637e91d` FAILED: smoke 502/504, `household.spec.ts:23` read the report before the lazy chunk mounted → Correction 7 `4a40db9` (12th path, tests wait for the report) → `83b409a` (three waits, no assertion changed).
  - Astra round 2 PASS at `83b409a` (thread `mcp:04ebfd41`).
  - Claude Tester at `83b409a`: gates 1–7 exit 0 (154 architecture, 3,876 unit); `CI=1` smoke 504/504 (46.0 min), no re-run. PR CI quality-gate run 48930873517 success at the same head.
- **Evidence.** [`docs/verification/headroom-01-pr129/`](https://github.com/tanntran2000/Build-Settlement/tree/037ea4792e55cb32ee8a9ff9f8958150311e2d29/docs/verification/headroom-01-pr129) on branch `docs/headroom-01`, at `037ea47` (348 files, `SHA256SUMS.txt` covers all but itself; files over 200 KiB, source maps and one runner log holding a git author email listed in `builder/LOCAL-ONLY-ARTIFACTS.txt`).
- **Owner instructions** (verbatim; full table of 20 in `owner-approval-record.md`): "Tải sau màn báo cáo (Recommended)"; "Trả về 200.000 B (Recommended)"; "Tải sau + giữ nút ở ngoài (Recommended)"; "Ok duyệt"; "A2: focusLifeReport về đúng code cũ (Recommended)"; "Thêm file 12, chờ báo cáo hiện (Recommended)"; "Giờ tôi đi ngủ hãy cứ làm đi".
- **Disclosed.** Risk R-036 (first-download headroom) is closed: 10,977 B under the 200,000 B cap. Astra notes left open as a test follow-up outside the 12 approved paths (risk R-037): two accessibility audits and one ledger layout check can sample before the lazy report mounts; no test opens a modal or advances a week while the report load is held. Repo is private on the free plan, so branch protection is not enforced; CI and up-to-date were checked by hand.

## R-037 (tests wait for the lazy week report) — PR #130 G6 (2026-12-12 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `c0061fe`. Two accessibility audits and the urgent-letter ledger check now wait for the mounted week report before they read or measure it. Two new 1280 px cases hold the report load: opening Information keeps focus in the dialog, and End Week still resolves to the expected revision with the report heading focused; each sees exactly one report request. Test files only: no product, simulation, core, persistence or content change; no new dependency. Smoke rises from 504 to 506. Next: P7-D.

- **Merge.** PR #130 (`test/r037-lazy-report-waits`, one commit) was merged under G5 at 2026-12-12T09:30:09Z (GitHub account `tanntran2000`).
  - Merge commit: `c0061fe55cccb49171a696103fa358d15d30fe69` (parents `3de5dac`, `bc6d1e3`).
  - Accepted head: `bc6d1e324bdc537e65184795d948f2b841503972`. Base: `3de5dac` (HEADROOM-01 #129 merged).
- **Trees.** The merge tree `5eff3390c73319153171d5cdcb286860e9c56944` is identical to the accepted head tree `5eff3390c73319153171d5cdcb286860e9c56944`. Claude checked this locally.
- **Main CI.** Quality Gate run [48958005698](https://github.com/tanntran2000/Build-Settlement/actions/runs/48958005698), job 150580436299 (push, at the merge SHA), SUCCESS at 2026-12-12T10:02:31Z: npm audit pass (attempt 1/3), 188/188 unit test files, 506/506 Chromium smoke (28.7 min).
- **Pre-merge:**
  - Builder (Codex gpt-6.1-sol xhigh, thread `mcp:98133222`): WP draft `2a09af7`, G1 `cd558f6`; Step 0 HOLD (ledger line pin 133 was 135) → Correction 1 `ec32626` (also first-download loop end 256 → 257); commit `bc6d1e3`; gates 1–7 exit 0, smoke 506/506.
  - Astra 6.2 high round 1 PASS at `bc6d1e3` (thread `mcp:418a2052`): no P1/P2; one P3 (C.2 checks focus only after the load is released; within the WP).
  - Claude Tester at `bc6d1e3`: gates 1–7 exit 0 (154 architecture, 3,876 unit); `CI=1` smoke 506/506 (43.1 min), no re-run. PR CI quality-gate run 48952407510 success at the same head (smoke 506).
- **Evidence.** [`docs/verification/r037-test-waits-pr130/`](https://github.com/tanntran2000/Build-Settlement/tree/4e2f6883a4e657d4bbbc5025a2307b3dcc924cd6/docs/verification/r037-test-waits-pr130) on branch `docs/r037-test-waits`, at `4e2f688` (56 files, `SHA256SUMS.txt` covers all but itself; the 265 KB PR CI watch log is listed in `LOCAL-ONLY-ARTIFACTS.txt`).
- **Owner instructions** (verbatim): "WP test nhỏ cho R-037"; "Duyệt WP R-037 (Recommended)"; "Sửa 133→135, làm tiếp (Recommended)"; "Gộp cả 2 vào Correction 1 (Recommended)".
- **Disclosed.** Risk R-037 is closed. Repo is private on the free plan, so branch protection is not enforced; CI and up-to-date were checked by hand.

## P7-D D1 (NPC bonds data, state, secrets and ruleset 17) — PR #131 G6 (2026-12-13 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `e74dc8f`. D1 adds the data and state layer for NPC bonds, with no new UI: the `npc-bonds.json` content file and its validator; the `bonds` world state with its invariants, saved as its own `world:bonds` record; ruleset 16 → 17 with the v16 upgrade chain (Player `road`, interaction `lastRefusedWeek`); and deterministic secret assignment for generated NPCs. `TileManagement.svelte` now carries `bonds` on every command, save, export and load. A historical v14–v16 slot that holds a stray `world:bonds` row is rejected without changing stored data. Unit tests rise to 3,929; smoke stays at 506. Next: P7-D D2.

- **Merge.** PR #131 (`feat/p7d-d1-bonds-state`, six commits) was merged under G5 at 2026-12-13T07:14:48Z (GitHub account `tanntran2000`).
  - Merge commit: `e74dc8f7f7536ffe18bacd183664d4e6b359028c` (parents `c0061fe`, `74dc666`).
  - Accepted head: `74dc666888f7eb9bc3a11a1429eadef0ec72db9d`. Base: `c0061fe` (R-037 #130 merged).
- **Trees.** The merge tree `eb22728923ca732157586b8293f89ea8c009100a` is identical to the accepted head tree `eb22728923ca732157586b8293f89ea8c009100a`. Claude checked this locally.
- **Main CI.** Quality Gate run [49080782637](https://github.com/tanntran2000/Build-Settlement/actions/runs/49080782637), job 150975098388 (push, at the merge SHA), SUCCESS at 2026-12-13T07:39:35Z: npm audit pass (attempt 1/3), 193/193 unit test files, 506/506 Chromium smoke (22.0 min).
- **Pre-merge:**
  - Builder (Codex gpt-6.1-sol xhigh, thread `mcp:98133222`): plan G1 `dab4006`; Step 0 HOLD → Correction 1; RED → Correction 2; 13 runner HOLDs and two Astra fix rounds → Corrections 3–16 (latest `88c88e1`); 97 files, +1,674/−228; gates 1–7 exit 0, smoke 506/506 at `74dc666`.
  - Astra 6.2 high: round 1 FAIL at `92b91f9` (P1 stray bonds row lost in historical slots, P2 ×2, P3) → Corrections 14–15; round 2 FAIL at `41f8d75` (P2 ×2 in the `world:bonds` reader) → Correction 16; round 3 PASS at `74dc666` (thread `mcp:6d9e092f`): no open P1/P2.
  - Claude Tester at `74dc666`: gates 1–7 exit 0 (154 architecture, 3,929 unit); `CI=1` smoke 506/506 (47.3 min), no re-run. PR CI quality-gate run 49074373519 success at the same head.
- **Evidence.** [`docs/verification/p7d-d1-pr131/`](https://github.com/tanntran2000/Build-Settlement/tree/a7b60d879c32f768f502c5916dc32d191d4505f2/docs/verification/p7d-d1-pr131) on branch `docs/p7-npc-design`, at `a7b60d8` (416 files, `SHA256SUMS.txt` covers all but itself; one 200 KiB+ generator baseline listed in `builder/LOCAL-ONLY-ARTIFACTS.txt`).
- **Owner instructions** (verbatim; full table of 22 in `owner-approval-record.md`): "Duyệt P7-D, NPC-VOICE làm ngay sau P7-D"; "Duyệt plan, giao D1"; "Duyệt cả 5 theo A (Recommended)"; "Thêm file, mang bonds theo (Recommended)"; "Builder sửa P1 + 2 P2 + P3 (Recommended)"; "Sửa 2 P2 rồi review vòng 3 (Recommended)".
- **Disclosed.** Step 0 missed several existing tests and one `.svelte` session holder that needed `bonds`; each was a HOLD to the owner (lesson carried to D2–D4 Step 0). Repo is private on the free plan, so branch protection is not enforced; CI and up-to-date were checked by hand.

## P7-D D2 (NPC weekly intents and bonds) — PR #132 G6 (2026-12-14 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `5e9c776`. D2 makes NPC bonds move each week: End Week resolves NPC weekly intents and bond changes from the `npc-bonds.json` rules, and each NPC record is now cloned on its own at End Week and in both notice answers, so a week can no longer write into a shared record. Unit tests rise to 3,995; smoke stays at 506. End Week with 100 NPCs: median 41.82 / 43.59 ms (budget 50 ms). Next: P7-D D3 Step 0.

- **Merge.** PR #132 (`feat/p7d-d2-intents-bonds`, four commits) was merged under G5 at 2026-12-13T22:41:34Z (GitHub account `tanntran2000`).
  - Merge commit: `5e9c7760ddf411750584b7699532cba99f72f7ea` (parents `e74dc8f`, `1b89374`).
  - Accepted head: `1b8937452382ab28d7166ec3144a0761be33b111`. Base: `e74dc8f` (D1 #131 merged). 25 files, +808/−58.
- **Trees.** The merge tree `b7ae273b11eb712e7f8d77ce9c0eb75276fdf00f` is identical to the accepted head tree `b7ae273b11eb712e7f8d77ce9c0eb75276fdf00f`. Claude checked this locally.
- **Main CI.** Quality Gate run [49174016235](https://github.com/tanntran2000/Build-Settlement/actions/runs/49174016235), job 151271205153 (push, at the merge SHA), SUCCESS at 2026-12-13T23:15:49Z: 195/195 unit test files (3,995 tests), 506/506 Chromium smoke (30.1 min).
- **Pre-merge:**
  - Builder (Codex gpt-6.1-sol xhigh, thread `mcp:98133222`): Step 0 HOLD → Correction 17; RED HOLD → Correction 18; GREEN HOLD → Correction 19; Astra fix rounds → Corrections 20–22 (latest `e8cb3f1`); gates 1–7 exit 0, smoke 506/506 at `1b89374`.
  - Astra 6.2 high: round 1 FAIL (P1, P2 ×3, P3) → Correction 20; round 2 FAIL at `e3766f9` (second shared-record path, thread `mcp:b98d66ad`) → Corrections 21–22; round 3 PASS at `1b89374` (thread `mcp:af3c8abf`): no open P1/P2.
  - Claude Tester at `1b89374`: gates 1–7 exit 0 (154 architecture, 3,995 unit); `CI=1` smoke 506/506 (46.5 min), no re-run. PR CI quality-gate run 49126730730 success at the same head.
- **Evidence.** [`docs/verification/p7d-d2-pr132/`](https://github.com/tanntran2000/Build-Settlement/tree/503ec2a666a9bd0d7f03bdab8e0920e9549bc376/docs/verification/p7d-d2-pr132) on branch `docs/p7-npc-design`, at `503ec2a` (183 files, `SHA256SUMS.txt`; one stopped 303 KB Tester log at `e3766f9` kept local, hash listed in `builder/LOCAL-ONLY-ARTIFACTS.txt`).
- **Owner instructions** (verbatim; full table of 9 in `owner-approval-record.md`): "Giao Step 0 D2 đi"; "Duyệt cả 9 theo A (Recommended)"; "Sửa dòng mock, chạy lại B (Recommended)"; "Thêm file, Stress 10→20 (Recommended)"; "Sửa P1 + P2 (1)(3) (Recommended)"; "Sửa tận gốc (Recommended)"; "Đổi ghim thành 15 + số NPC (Recommended)".
- **Disclosed.** Step 0 missed the End Week clone-count pin; it became a HOLD to the owner (Correction 22). Five older clone sites with the same shared-record pattern are logged as risk R-038 (`88b1473` on `docs/playtest-risk-register`) for a later WP. Astra P2 (2) (meeting pairs) and P3 were not fixed, per the owner's decision. The per-NPC clone cuts End Week headroom to about 6 ms; no perf work mid-WP, per the owner's standing rule. Repo is private on the free plan, so branch protection is not enforced; CI and up-to-date were checked by hand.

## P7-D D3 (NPC bond arcs, lord road trait, hidden truths) — PR #134 G6 (2026-12-14 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `f38a75e`. D3 adds weekly bond arcs, the lord road trait, and hidden truths that can be revealed and answered; the answer counter and the Light bystander gate now read their own copies, so no answer can write into a shared record. Unit tests rise to 4,054; smoke stays at 506. End Week with 100 NPCs on a quiet machine: median 45.04 / 47.39 ms (budget 50 ms). Next: P7-D D4 (UI) Step 0.

- **Merge.** PR #134 (`feat/p7d-d3-arcs-secrets`, three commits) was merged under G5 at 2026-12-14T08:56:14Z (GitHub account `tanntran2000`).
  - Merge commit: `f38a75ec7919ad41f7e4a8f1ee72dfe904dc123c` (parents `5e9c776`, `79fca36`).
  - Accepted head: `79fca36ea2cfe7266427bc8f782d59cbc6be96c9`. Base: `5e9c776` (D2 #132 merged). 15 files, +875/−15.
- **Trees.** The merge tree `2bc2d4834c56fd369a5402456f89d902ffe454fd` is identical to the accepted head tree `2bc2d4834c56fd369a5402456f89d902ffe454fd`. Claude checked this locally.
- **Main CI.** Quality Gate run [49248974453](https://github.com/tanntran2000/Build-Settlement/actions/runs/49248974453), job 151513931118 (push, at the merge SHA), SUCCESS at 2026-12-14T09:28:40Z: 197/197 unit test files (4,054 tests), 506/506 Chromium smoke (28.1 min).
- **Pre-merge:**
  - Builder (Codex gpt-6.1-sol xhigh, thread `mcp:98133222`): Step 0 HOLD → Correction 23; RED HOLD → Correction 24; GREEN HOLDs 1–3 → Corrections 25–27; Astra fix → Correction 28 (`e0b4fcc`); gates 1–7 exit 0, smoke 506/506 at `79fca36`.
  - Astra 6.2 high: round 1 FAIL at `fa660ca` (P1 ×2: within-NPC shared records; thread `mcp:029f0317`) → Correction 28; round 2 PASS at `79fca36` (thread `mcp:eb7a5f99`): no open P1/P2.
  - Claude Tester at `79fca36`: gates 1–7 exit 0 (154 architecture, 4,054 unit); `CI=1` smoke 506/506 (49.8 min), no re-run. PR CI quality-gate run 49226731365 success at the same head.
- **Evidence.** [`docs/verification/p7d-d3-pr134/`](https://github.com/tanntran2000/Build-Settlement/tree/6beebb925f3d65e15d9f64bacd0665dfdecfda5f/docs/verification/p7d-d3-pr134) on branch `docs/p7-npc-design`, at `6beebb9` (128 files, `SHA256SUMS.txt`; one stopped 301 KB Tester log at `fa660ca` kept local, hash listed in `builder/LOCAL-ONLY-ARTIFACTS.txt`).
- **Owner instructions** (verbatim; full table of 9 in `owner-approval-record.md`): "Giao Step 0 D3 đi"; "Duyệt cả 6 theo A (Recommended)"; "Sửa 3 test, làm tiếp (Recommended)"; "Đưa bước lộ bí mật vào D3.1 (Recommended)"; "Sửa setup A014, làm tiếp (Recommended)"; "Thêm file, sửa C033 (Recommended)"; "Sửa cả 2 P1 (Recommended)".
- **Disclosed.** Step 0 missed the A014 room fixture, the C033 whole-report oracle and the consent test; each became a HOLD to the owner (Corrections 26–27). Two tick runs on a loaded machine (another desktop app, the Astra thread) gave 59–63 ms and are kept as context; the quiet run met the budget, but headroom is about 3 ms. Astra P3 (two extra roster sorts in `npc-arcs-week.ts`) and the R-038 legacy clone sites are left for the later performance pass, per the owner's standing rule. Repo is private on the free plan, so branch protection is not enforced; CI and up-to-date were checked by hand.

## P7-D D4 (NPC intents, bonds, arc and secret in the UI) — PR #135 G6 (2026-12-14 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `2878e4d`. D4 shows what D1–D3 store: the NPC sheet gains weekly intent reasons, bonds, arc stage and gates, and a secret card whose answer goes through the existing command dispatcher; Homes gains a secret marker; the Player profile gains the lord-road line; household report letters keep the names of departed NPCs, including those sold or released during Planning. UI only: no rule, data or save change. Unit tests rise to 4,090; smoke rises to 554. First download 198,817 B gzip (cap 200,000 B unchanged). **P7-D (D1–D4) is complete.** Next: guard-bot spec (A1), then P7-E.

- **Merge.** PR #135 (`feat/p7d-d4-ui`, three commits) was merged under G5 at 2026-12-14T22:11:57Z (GitHub account `tanntran2000`).
  - Merge commit: `2878e4d486afef1f4e3367dc7b40839ae58ce6e6` (parents `f38a75e`, `b992e1b`).
  - Accepted head: `b992e1b3630fe3a45c537469210d536daa4740cc`. Base: `f38a75e` (D3 #134 merged). 13 files, +800/−11.
- **Trees.** The merge tree `bf8c0b47798228eb9ed49ed9ca0f6a7acf77ac8b` is identical to the accepted head tree `bf8c0b47798228eb9ed49ed9ca0f6a7acf77ac8b`. Claude checked this locally.
- **Main CI.** Quality Gate run [49405792632](https://github.com/tanntran2000/Build-Settlement/actions/runs/49405792632), job 152067509109 (push, at the merge SHA), SUCCESS at 2026-12-14T22:48:38Z: 198/198 unit test files, 554/554 Chromium smoke (28.1 min).
- **Pre-merge:**
  - Builder (Codex gpt-6.1-sol xhigh, thread `mcp:98133222`): Step 0 HOLDs → Correction 29; RED HOLDs → Corrections 30–32; Astra fix → Correction 33 (fix-1 HOLD: E08c buys its two NPCs at the Slave Market); Tester timeout → Correction 34 (`e81c259`); gates 1–7 exit 0, smoke 554/554 at `b992e1b`.
  - Astra 6.2 high: round 1 FAIL at `d54da92` (P1: departed NPC names in the report; thread `mcp:22613556`) → Correction 33; round 2 PASS at `85b049f` (thread `mcp:c715835e`); round 3 PASS at `b992e1b` (thread `mcp:1bf73852`): no open P1/P2.
  - Claude Tester at `b992e1b`: gates 1–7 exit 0 (154 architecture, 4,090 unit); `CI=1` smoke 554/554 (49.7 min), no re-run. PR CI quality-gate run 49380769214 success at the same head.
- **Evidence.** [`docs/verification/p7d-d4-pr135/`](https://github.com/tanntran2000/Build-Settlement/tree/db9e776c08c2c661a20a668a9f4bf4b7d0c4c551/docs/verification/p7d-d4-pr135) on branch `docs/p7-npc-design`, at `db9e776` (169 files, `SHA256SUMS.txt`; one stopped 322 KB Tester log at `d54da92` kept local, hash listed in `builder/LOCAL-ONLY-ARTIFACTS.txt`).
- **Owner instructions** (verbatim; full table of 11 in `owner-approval-record.md`): "Giao Step 0 D4 đi"; "Dùng git show + git grep, làm tiếp (Recommended)"; "Duyệt cả 5 theo A (Recommended)"; "Sửa setup 3 test, làm tiếp (Recommended)"; "Nô lệ mua thật từ Chợ nô lệ (Recommended)"; "Đổi npcId null → 'a', làm tiếp (Recommended)"; "Fix it + add 1 test, C33 (Recommended)"; "Buy 2 at Slave Market (Recommended)"; "Give V035 a 20 s limit, C34 (Recommended)"; merge confirmed by the owner: "đã merg và xanh".
- **Disclosed.** Claude Tester's first gate 6 at `85b049f` failed once: V035 timed out at 5,372 ms against vitest's 5,000 ms default under full-suite load (1,003 ms alone); it went to the owner (Correction 34), and V035 now has an explicit 20 s limit. Astra P3 left open for a later cleanup: `SoloWeekReport.svelte` types its prop as full NPC records while it can now receive name-only departed entries (safe today); the focus test does not measure the outer focus outline. First-download headroom is 1,183 B. Repo is private on the free plan, so branch protection is not enforced; CI and up-to-date were checked by hand.

## DEPS-04 (semver 7.8.6, lockfile only) — PR #137 G6 (2026-12-16 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `0669f74`.

- **Why.** Advisory GHSA-rfgr-cjwv-66j6 (moderate ReDoS in `semver` `>=7.0.0 <7.8.6`) was published 2026-12-15T21:16:58Z. After that, `quality-gate` failed at npm audit for every PR, starting with A1 PR #136 run 49696842718. `semver` is a dev-only lint dependency.
- **What changed.** `package-lock.json` only, +4/−4: `semver` 7.8.5 → 7.8.6, plus the lockfile's copy of the `packages/ui` vite range, which now matches its `package.json`. The game bundle is byte-identical.
- **Merge.** PR #137 (`chore/deps-04-semver`, one commit) was merged under G5 at 2026-12-16T05:26:15Z (GitHub account `tanntran2000`).
  - Merge commit: `0669f7447851b7bc4cee6ba4d5601c0effdf42a9`, parents `2878e4d` and `004cd4a`.
  - Accepted head: `004cd4a6bc83751d5c6fc198a4a495e35390f0af`.
- **Trees.** The merge tree `016613f2af868eab3a50bf03121bdfb9fac943e1` is identical to the accepted head tree `016613f2af868eab3a50bf03121bdfb9fac943e1`. Claude checked this locally.
- **Main CI.** Quality Gate run [49726433109](https://github.com/tanntran2000/Build-Settlement/actions/runs/49726433109), job 153181955922, triggered by the push at the merge SHA. Result: SUCCESS at 2026-12-16T05:58:24Z.
  - npm audit: pass.
  - Unit tests: 198/198 test files.
  - Chromium smoke: 554/554 (28.2 min).
- **Pre-merge checks:**
  - **Builder** (Codex gpt-6.1-sol xhigh, thread `mcp:6d266f63`): two HOLDs, both caused by errors in Claude's brief and corrected by Claude (the `gh` null check and the CRLF working-file check). At `004cd4a`: npm audit found 0 vulnerabilities, gates 1–7 exited 0, smoke 554/554.
  - **Astra round 1** (thread `mcp:f821e8bb`): PASS, three P3 notes.
  - **Claude Tester** at `004cd4a`: gates 1–7 exited 0 (154 architecture, 4,090 unit); `CI=1` smoke 554/554; `dist` byte-identical (22 files) between main's lockfile and this one. PR CI run 49716616826 succeeded.
- **Evidence.** [`docs/verification/deps-04-pr137/`](https://github.com/tanntran2000/Build-Settlement/tree/8eac83fdfae05d49dcf70a567f9bd0daee01d04a/docs/verification/deps-04-pr137) on branch `docs/deps-04`, at `8eac83f`. The WP is `9a3c00d`.
- **Owner instructions** (verbatim):
  - "Mở DEPS-04 nhỏ: chỉ nâng semver lên 7.8.6 trong lockfile (Recommended)".
  - "Merge main vào nhánh A1, chạy lại kiểm tra (Recommended)".
  - Merge confirmed by the owner as "136 đã merg và xanh". On 2026-12-16 the merged PR was #137; #136 was still open.
- **Next.** A1 PR #136 merges `main` into its branch and gets fresh CI and a full re-test before its own G5.

## A1 guard bot (test-only invariant bot) — PR #136 G6 (2026-12-16 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `d154400`.

- **What the bot is.** A1 adds a seeded, test-only guard bot. It plays Haven only through the real command dispatcher and checks invariants after every step:
  - determinism (P1);
  - no negative stocks or partial writes (P2);
  - refusals well-formed (P3);
  - replay equality (P4);
  - save/load round trip (P5);
  - forced progress (P6);
  - population headcount.
  Any failure becomes a replay file.
- **Where it runs.**
  - A small fixed set runs in `npm test` (median about 20.6 s).
  - A deep mode is run by hand.
- **Deep run result.** 500 seeds × both difficulties × 104 weeks: 1,000 runs, 1,103,092 commands, **no game failure**. 47/48 command types accepted. BUILD_DEEP_SHAFT has 0 accepted in 10,253 attempts and is logged as playtest risk R-039.
- **Scope.** No product behaviour changes, apart from two core re-exports. Unit tests rise to 4,131 (201 files). Next: P7-E per the roadmap, after the queued items.
- **Merge.** PR #136 (`feat/a1-guard-bot`) was merged under G5 at 2026-12-16T12:06:20Z (GitHub account `tanntran2000`).
  - The branch has seven A1 commits plus the merge of `main` (`32472f7`).
  - Merge commit: `d1544004f3c0fdeececcd13d30cfdfde11100f9d`, with parents `0669f74` and `32472f7`.
  - Accepted head: `32472f79965eb969d0637e22821e7e745ca4879c`. Last code head: `d642dda`.
  - Diff against main: 8 files, +1,981/−0.
- **Trees.** The merge tree `de93e430de37eef9e2bc276fcbd0b057e087cf0d` is identical to the accepted head tree `de93e430de37eef9e2bc276fcbd0b057e087cf0d`. Claude checked this locally.
- **Main CI.** Quality Gate run [49792627288](https://github.com/tanntran2000/Build-Settlement/actions/runs/49792627288), job 153403835186 (triggered by the push, at the merge SHA). SUCCESS at 2026-12-16T12:41:40Z:
  - npm audit: pass;
  - unit test files: 201/201;
  - Chromium smoke: 554/554 (30.8 min).
- **Pre-merge:**
  - **Builder** (Codex gpt-6.1-sol xhigh, thread `mcp:7a9c9925`):
    - Corrections 1–8 (latest `b4e3542`).
    - At `d642dda`: gates exit 0. Smoke was 553/1 (Start-screen import timeout); after a ×5 targeted repeat it passed 554/554 on rerun.
    - At `32472f7`: npm audit 0. Gates exit 0. Smoke was 552/2 at two laptop wake-ups; it passed 554/554 on rerun.
  - **Astra 6.2 high:**
    - FAIL r1 at `9482eab` (`mcp:784bb18a`) → C6.
    - FAIL r2 at `f9f086a` (`mcp:c4ace1a8`) → C7.
    - FAIL r3 at `bcf31a7` (`mcp:fa9013b2`; one P2, the second R2 failure) → C8.
    - PASS r4 at `d642dda` (`mcp:5a00b254`).
    - PASS r5 at `32472f7`, merge only (`mcp:2adeeada`).
    - No open P1, P2 or P3.
  - **Claude Tester:**
    - At `d642dda`: gates 1–7 exit 0, smoke 554/554.
    - At `32472f7`: gates 1–7 exit 0 (154 architecture, 4,131 unit). Smoke was 553/1 during a laptop sleep; it passed 554/554 on rerun.
    - PR CI run 49750536572 succeeded at the same head.
- **Evidence.** [`docs/verification/a1-guard-bot-pr136/`](https://github.com/tanntran2000/Build-Settlement/tree/25431d909942a2d9c02aca9961933a159fffb209/docs/verification/a1-guard-bot-pr136) on branch `docs/a1-guard-bot`, at `25431d9`. It has `SHA256SUMS.txt`; large traces stay local, with their hashes listed in `LOCAL-ONLY-ARTIFACTS.txt`. Playtest risks R-039 (Deep Shaft never built, craft orders rare) and R-040 (Start-screen import timeout, seen twice) are on `docs/playtest-risk-register` (`6435b5d`).
- **Owner instructions.** The full table of 20 verbatim quotes is in `owner-approval-record.md`. Latest:
  - "Sửa nhỏ R2, Astra xem lại riêng R2 (Recommended)";
  - "Chạy riêng test 5 lần, rồi chạy lại smoke 1 lần (Recommended)";
  - "Mở DEPS-04 nhỏ: chỉ nâng semver lên 7.8.6 trong lockfile (Recommended)";
  - "Merge main vào nhánh A1, chạy lại kiểm tra (Recommended)";
  - "Chạy lại smoke 1 lần, giữ máy thức (Recommended)";
  - "Chạy lại smoke 1 lần, anh giữ máy mở nắp (Recommended)".
  - Merge confirmed by the owner: "136 đã merg và xanh".
- **Disclosed.**
  - Four smoke runs failed across A1 heads, with five failed test cases in total, none in a test A1 touches:
    - two Start-screen `Import checkpoint` timeouts under load (R-040);
    - three failures caused by laptop sleep (Windows Kernel-Power 42/107; `ERR_NETWORK_IO_SUSPENDED`).
    - Each was cleared by a single owner-approved rerun.
  - Claude's first targeted rerun at `9482eab` deleted the original trace. That trace cannot be recovered; the lesson is applied (copy first, or use `--output`).
  - Three of Claude's brief errors were corrected by Claude and recorded: the C7 R1 wording, the DEPS-04 `gh` null check, and the DEPS-04 CRLF check.
  - Repo is private on the free plan, so branch protection is not enforced. CI and up-to-date status were checked by hand.

## ROADMAP-03 (order after A1, revised dates; tracker G6 #128–#137 on main) — PR #139 G6 (2026-12-16 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `1cdf323`.

- **What changed.** `docs/MASTER_ROADMAP.md` on `main` now records:
  - the owner's order after A1: ROADMAP-03, then MAINT-01, then P7-E, with NPC-VOICE back in the unordered queue;
  - Done rows 15–17;
  - revised target dates (estimates).

  The tracker on `main` now holds the nine G6 entries #128–#137.
- **Merge.** PR #139 (`docs/roadmap-03`, two commits, docs only) was merged under G5 at 2026-12-16T13:38:45Z (GitHub account `tanntran2000`).
  - Merge commit: `1cdf323b44b96e466fe0a67c073a6b791a46f0b1`, with parents `d154400` and `049f96e`.
  - Accepted head: `049f96e55c7ebd44022f12bbc84a897c5e97255a`. Base: `d154400` (A1 #136 merged).
- **Trees.** The merge tree `04e68e3ad1d91b64b61806fbf0f93da8b506e590` is identical to the accepted head tree `04e68e3ad1d91b64b61806fbf0f93da8b506e590`. Claude checked this locally.
- **Main CI.** Quality Gate run [49809890000](https://github.com/tanntran2000/Build-Settlement/actions/runs/49809890000), job 153463835844 (push, at the merge SHA). SUCCESS at 2026-12-16T14:19:18Z:
  - npm audit: pass;
  - unit test files: 201/201;
  - smoke: 554/554 (35.8 min).
- **Pre-merge.** Claude wrote the change.
  - **Astra 6.2 high** (thread `mcp:b4110573`):
    - round 1 at `a597dbb`: FAIL, with one P2 (row 16 put the lord road trait on the wrong screen) and one P3 (the A1 entry mixed failed runs with failed test cases);
    - both fixed in `049f96e`; the handoff source was fixed first, at `3d0005a`;
    - round 2: PASS.
  - **Claude Tester at `049f96e`:** gates 1–7 exit 0 (4,131 unit). The local smoke is N/A under §6, because the PR is docs only. PR CI run 49801535884 succeeded at the same head, with smoke 554/554.
- **Evidence.** [`docs/verification/roadmap-03-pr139/`](https://github.com/tanntran2000/Build-Settlement/tree/42e8bfc41ea0457dca7ce9c26508ecd0a468e8b6/docs/verification/roadmap-03-pr139) on `docs/roadmap-03-evidence` (`42e8bfc`).
- **Owner instructions** (verbatim): "road-map -> gói dọn -> P7-E còn voice từ từ tính".
- **Disclosed.** The #139 entry itself lives on this branch until the next roadmap PR brings it to `main`. Repo is private on the free plan, so branch protection is not enforced; CI and up-to-date status were checked by hand.

## MAINT-01 (R-038 per-NPC copies, week report NPC type, focus ring test) — PR #140 G6 (2026-12-17 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `d363679`.

- **What changed.** Every simulation command that copies the session now gives each NPC record its own copy (R-038, nine sites; End Week keeps 18 copies). The week report NPC list has one exported `WeekReportNpcContext` type. The E09 audit checks the focus ring against the viewport and every scrolling ancestor at 1280 and 1600 px.
- **Merge.** PR #140 (`feat/maint-01`, three commits plus Correction 3, 13 files) was merged under G5 at 2026-12-17T02:43:45Z (GitHub account `tanntran2000`).
  - Merge commit: `d363679afe914a08464c1214e66b434e7e607432`, with parents `1cdf323` and `ae7576a`.
  - Accepted head: `ae7576a783e3ffd71c91983acf4a1b8d163d6e6e`. Base: `1cdf323` (ROADMAP-03 #139 merged).
- **Trees.** The merge tree `32cb9b5330c434df29af9e98528f11f306daaa7e` is identical to the accepted head tree `32cb9b5330c434df29af9e98528f11f306daaa7e`. Claude checked this locally.
- **Main CI.** Quality Gate run [49961705048](https://github.com/tanntran2000/Build-Settlement/actions/runs/49961705048) (push, at the merge SHA). SUCCESS:
  - unit test files: 202/202;
  - smoke: 554/554 (28.9 min).
- **Pre-merge.**
  - **Builder** gpt-6.1-sol xhigh (thread `mcp:d4ecf481`): Step 0 HOLD → Correction 1; gate 6 HOLD (21 copies vs 18) → Correction 2; two tooling HOLDs released by Claude (size script, partial edit).
  - **Astra 6.2 high:** round 1 at `8764957` FAIL with one P2 test gap (thread `mcp:9be39276`) → Correction 3 (test only) → round 2 at `ae7576a` PASS (thread `mcp:81d52916`).
  - **Claude Tester at `ae7576a`:** gates 1–7 exit 0 (154 architecture, 4,182 unit), smoke 554/554. PR CI run 49944401356 succeeded at the same head. First download +66 B gzip (limit +100 B).
- **Evidence.** [`docs/verification/maint-01-pr140/`](https://github.com/tanntran2000/Build-Settlement/tree/67e5893da6fa58236644300d2498b2293b7aecbc/docs/verification/maint-01-pr140) on `docs/maint-01` (`67e5893`).
- **Owner instructions** (verbatim): "road-map -> gói dọn -> P7-E còn voice từ từ tính"; "Duyệt WP, sửa cả 9 chỗ (Recommended)"; "A: NPC thường giữ nguyên; NPC dùng chung thì tách ra (Recommended)"; "Sửa lại chỗ 8 và 9, giữ 18 lần copy (Recommended)"; "Sửa test, chạy lại, Astra xem lại (Recommended)"; merge report "140 đã merge và xanh".
- **Disclosed.** This entry lives on this branch until the next roadmap PR brings it to `main`. Repo is private on the free plan, so branch protection is not enforced; CI and up-to-date status were checked by hand.

## P7-E E1 (NTR data, state, body record, Brothel, ruleset 18) — PR #141 G6 (2026-12-18 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `e762c9d`.

- **What changed.** The NTR catalog (`npc-ntr.json`) and its validator; per-NPC NTR state (lanes, plans, confrontations, `caught`, `lastView`) and a body record per part with act counts and how buckets (together / cheating / shared) under an exact-sum invariant; the Brothel building in the Slum; ruleset `tile-society-18` with the v17 save upgrade and the v14–v16 chain. No End Week, command or UI behaviour yet (E2–E4).
- **Merge.** PR #141 (`feat/p7e-e1-ntr-state`, five commits, 88 files) was merged under G5 at 2026-12-17T15:36:43Z (GitHub account `tanntran2000`).
  - Merge commit: `e762c9d0ca3025347f17b38caba02ae9addec0d8`, with parents `d363679` and `0b47ce4`.
  - Accepted head: `0b47ce4481e83d96a7af7a8eb988fb042a55e136`. Base: `d363679` (MAINT-01 #140 merged).
- **Trees.** The merge tree `3a986f020969da8e5793260ae29d3a55758a3dbc` is identical to the accepted head tree `3a986f020969da8e5793260ae29d3a55758a3dbc`. Claude checked this locally.
- **Main CI.** Quality Gate run [50090535967](https://github.com/tanntran2000/Build-Settlement/actions/runs/50090535967) (push, at the merge SHA). SUCCESS:
  - unit: 207/207 files, 4,418/4,418 tests;
  - smoke: 554/554 (23.4 min).
- **Pre-merge.**
  - **Builder** gpt-6.1-sol xhigh (thread `mcp:1e9ae442`): Step 0 HOLD → Correction 3; size HOLD → Correction 6 (first download cap 250,000 B); two missed pins → Corrections 7 and 8; timeouts at `3ef56c3` → owner-ordered isolation (25/25 pass) and full reruns.
  - **Astra 6.2 high:** round 1 at `3ef56c3` FAIL, four P2 + one P3 (thread `mcp:b47e9e2c`) → Correction 9 → round 2 at `0b47ce4` PASS (thread `mcp:c0c22aa4`); its nonblocking P3 (`upgrade-v17.test.ts:278`) is fixed at the start of E2 (Correction 10).
  - **Claude Tester at `0b47ce4`:** gates 1–7 exit 0 (154 architecture, 4,418 unit), smoke 554/554. PR CI run 50072613484 succeeded at the same head. First download 203,469 B gzip (+4,588 B vs `d363679`, cap 250,000 B).
- **Evidence.** [`docs/verification/p7e-e1-pr141/`](https://github.com/tanntran2000/Build-Settlement/tree/2ce76a90d93e76806acd8233b3a0b531057b003d/docs/verification/p7e-e1-pr141) on `docs/p7-npc-design` (`2ce76a9`).
- **Owner instructions** (verbatim): "Duyệt P7-E"; "Duyệt plan, giao E1 (Recommended)"; "Duyệt v0.6 (Recommended)"; "Duyệt v0.7 (Recommended)"; "Dùng withPlayer (Recommended)"; "Duyệt 86 file, sang RED (Recommended)"; "thêm vào cùng tính năng tính số lần quan hệ đối với từng bộ phận"; "Nâng giới hạn", "250 KB"; "Cho sửa, thêm vào E1 (Recommended)"; "Cho sửa, chạy tiếp (Recommended)"; "Chạy riêng rồi chạy lại (Recommended)"; "Sửa cả 5, Astra lần 2 (Recommended)"; "Sửa ở đầu E2, E1 gửi merge (Recommended)".
- **Disclosed.** This entry lives on this branch until the next roadmap PR brings it to `main`, together with the AGENTS.md §2.3 change to 250 KB (Correction 6). Repo is private on the free plan, so branch protection is not enforced; CI and up-to-date status were checked by hand.

## P7-E E2a (NTR gate, lanes, regulars, planning, warnings, outcomes, body record) — PR #142 G6 (2026-12-19 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `d1265ed`.

- **What changed.** The End Week NTR step (Task E2.1): route gate (bond 40, Retainers' Hall or outside, never the Mansion), Live/Core lanes with tiers, regulars, plan chance and one plan per NPC, warnings, Leave outcomes, settling and the body record. Also: a successful move into the Mansion clears the plan (C11); resolve-then-plan in two passes, skip-only absence, plan part matches event kind and the legacy RNG pin (C14); the route gate is cleared on a forced refusal and stored v18 slots recover through the same narrow recovery as JSON import (C15). Tier behaviour, style, discovery, gossip, confrontations, absences and long contact are E2b.
- **Merge.** PR #142 (`feat/p7e-e2a-ntr-week`, five commits, 21 files, +1,314/−20) was merged under G5 at 2026-12-19T00:46:20Z (GitHub account `tanntran2000`).
  - Merge commit: `d1265edd102df4185ddf4a36d9517952ca05f367`, with parents `e762c9d` and `8975226`.
  - Accepted head: `8975226fd3f960b596375a576acec263fcd46045`. Base: `e762c9d` (E1 #141 merged).
- **Trees.** The merge tree `f837c758c9c4b284ebe63e7e1d438ab4d3a4336f` is identical to the accepted head tree `f837c758c9c4b284ebe63e7e1d438ab4d3a4336f`. Claude checked this locally.
- **Main CI.** Quality Gate run [50420520260](https://github.com/tanntran2000/Build-Settlement/actions/runs/50420520260) (push, at the merge SHA). SUCCESS:
  - unit: 209/209 files, 4,532/4,532 tests;
  - smoke: 554/554 (28.7 min).
- **Pre-merge.**
  - **Builder** gpt-6.1-sol xhigh (Admin-PC thread `mcp:1e9ae442`, then TUF thread `14376e81-6f27-458e-85c1-09244c745991`): Step 0 HOLD → split E2a/E2b (Correction 11); missed report pin → Correction 13; C15 timing HOLD on Admin-PC (S12 60.1 ms) → rerun on the TUF PC: CRLF oracle (r2), Chromium 1255 (r3), owner stop for a busy machine (r4); run 6 passed and pushed `8975226`.
  - **Timing on TUF (cap 50 ms, warmed median, 100 NPCs):** S1 22.674 ms (p95 25.512), S12 29.208 ms (p95 31.684); result hashes equal the cloud values.
  - **Review:** Astra r1 at `1018fdf` FAIL (`mcp:b74c21c1-aa8a-494d-bc0c-2ad6d8c5d3ee`) → Correction 14; Astra r2 at `c193d31` FAIL (`mcp:f17ad0c4-d7d9-4c34-9e73-76047c5e508c`) → Correction 15; Codex Cloud TASK-01 cross-check at `c193d31`; Codex Cloud TASK-05 at `8975226` **PASS** (`docs/codex-handoff/reports/TASK-05.md` at `bfb864a5`, Claude review `629884ba`). Nonblocking P3 carried forward: `prepareCharacterLifeLoad` and `prepareNpcWorldSessionLoad` called directly with an unrecovered v18 snapshot still validate strictly; product reaches them only through decoder results. Left for a future UI scope.
  - **Claude Tester at `8975226`:** gates 1–7 exit 0 (154 architecture, 4,532 unit, 209 files). PR CI run 50348077409 succeeded at the same head (smoke 554/554). TUF smoke 554/554. First download 206,426 B gzip (cap 250,000 B).
- **Evidence.** [`docs/verification/p7e-e2a-pr142/`](https://github.com/tanntran2000/Build-Settlement/tree/310f79a804655d1de52ecb7910181878dcabacdf/docs/verification/p7e-e2a-pr142) on `docs/p7-npc-design` (`310f79a`); Builder raw logs on `evidence/p7e-e2a-c15-tuf` (`8c213b0`).
- **Owner instructions** (verbatim): "Duyệt cả 5 theo A (Recommended)"; "Thêm file 14, sửa 2 kỳ vọng (Recommended)"; "Sửa cả 5, Astra lần 2 (Recommended)"; "Sửa cả 2, Astra lần 3 (Recommended)"; "Để tôi chuyển T3 qua máy TUF để làm mạnh hơn"; "bỏ astra ở T3 đi cho thay vào đó giao trực tiếp trên cloud"; "Cho cài và chạy tiếp"; "Dừng lượt kiểm tra"; "hiện tại đã để máy trống giờ bắt đầu làm tiếp đi"; "Để Cloud tự chạy"; "Cho ghi G6 lên docs/codex-orchestrator-handoff".
- **Disclosed.** This entry lives on this branch until the next roadmap PR brings it to `main`. Repo is private on the free plan, so branch protection is not enforced; CI and up-to-date status were checked by hand (PR head was 0 behind `main` before the merge).

## AGENTS.md G5 amendment (Codex Cloud merge exception) — PR #143 G6 (2026-12-19 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `76c5435`.

- **What changed.** Docs only, `AGENTS.md` (+3/−2).
  - G5 names Codex Cloud as a delegated merger, under a mailbox `merge` task with four exact-head conditions (its own `VERDICT: PASS`, the Tester pass and committed §6 evidence, green required CI with the PR not behind `main`, and the head SHA sent as the GitHub merge `sha`).
  - §6.2 accepts a Codex Cloud report path and commit SHA in place of a T3 thread id.
  - In practice no merge task goes to Codex Cloud yet. Mailbox protocol v1.4 (`dfed3002`) requires an executor capability check first, and Codex Cloud has no GitHub API, so G5 stays with dot or Tân.
- **Merge.** PR #143 (`docs/agents-g5-cloud-merge`, 3 commits) was merged under G5 at 2026-12-19T02:16:58Z (GitHub account `tanntran2000`).
  - Merge commit: `76c5435a219c9c5e749d5a44d72e3acd5c797745`, with parents `d1265ed` and `ed2050e`.
  - Accepted head: `ed2050e0504fcd780b86b2958170675f4f40b7e8`. It merges `main` `d1265ed` into `d08d773` with no conflict. Base: `d1265ed`.
- **Trees.** The merge tree `7fabbd1f532c5612ea38431a484adf2cc82e4807` is identical to the accepted head tree `7fabbd1f532c5612ea38431a484adf2cc82e4807`. Claude checked this locally.
- **Main CI.** Quality Gate run [50430615887](https://github.com/tanntran2000/Build-Settlement/actions/runs/50430615887) (push, at the merge SHA). SUCCESS:
  - unit: 209/209 files, 4,532/4,532 tests;
  - smoke: 554/554 (32.2 min).
- **Pre-merge.**
  - **Review (Codex Cloud):**
    - TASK-03 at `ce8ac0f` FAIL, fixed at `d08d773`.
    - TASK-04 at `d08d773` FAIL: Codex Cloud has no GitHub API. This led to the §4 HOLD and owner option 2 (protocol v1.4).
    - TASK-06 at `d08d773` PASS (report `79f581dc`, Claude review `0b9ad0eb`).
    - TASK-07 at `ed2050e` PASS (report `1edd4b43`, Claude review `31e294cb`).
  - **Claude Tester at `ed2050e`:** gates 1–7 exit 0 (154 architecture, 4,532 unit, 209 files). Local smoke N/A (docs-only, §6.2). PR CI run 50427230005 succeeded at the same head (smoke 554/554).
- **Evidence.** [`docs/verification/agents-g5-cloud-merge-pr143/`](https://github.com/tanntran2000/Build-Settlement/tree/85209c8cef1609f9fb1b8c45ee390908947ef715/docs/verification/agents-g5-cloud-merge-pr143) on `docs/agents-g5-cloud-merge-evidence` (`85209c8`).
- **Owner instructions** (verbatim): "Sau đó khi đã đạt thì kêu Codex clound merg và theo dõi CI và báo với bạn khi hoàn thành bằng việc bàn giao"; "Sửa AGENTS cho Cloud"; "bỏ astra ở T3 đi cho thay vào đó giao trực tiếp trên cloud"; "Ok chọn phương án 2 nhé, bạn báo lại cho Claude qua file bàn giao rồi tiếp tục theo dõi và đánh giá sau 3 PR như đã thống nhất."; "Cập nhật rồi kiểm lại"; "Cho ghi G6 lên docs/codex-orchestrator-handoff".
- **Disclosed.** This entry lives on this branch until the next roadmap PR brings it to `main`. Repo is private on the free plan, so branch protection is not enforced; CI and up-to-date status were checked by hand (PR head was 0 behind `main` before the merge).

## P7-E E2b.1 (NTR long contact for regulars) — PR #144 G6 (2026-12-19 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `000cf97`.

- **What changed.** Correction 16 item 2 (spec v0.10 §5.1.1):
  - The familiar-face chance for named regulars is `min(60, 10 + Strangers Live / 4 + 15 at her own manager-building post) %`, read before this event's gain.
  - A new `postClassWeights` map covers the 16 manager buildings; Drug Store uses the Slum weights. These weights are multiplied by the class populations.
  - Validator rules for the new fields.
  - Venue weights, the unposted Slum fallback and draws 1–3 of `ntr-regular` are unchanged.
  - 7 paths.
- **Merge.** PR #144 (`feat/p7e-e2b1-long-contact`) was merged under G5 at 2026-12-19T04:42:13Z (GitHub account `tanntran2000`).
  - Merge commit: `000cf9744f44da28df01acddae0e29151889d37e`, with parents `76c5435` and `055042c`.
  - Accepted head: `055042c113aaed3fa5ed33a409dda91c1851e0d3`, the GitHub "update branch" merge of `main` `76c5435` into `bbcdcf3e` (owner "Cập nhật từ main").
  - Commits: `5024b40` (GREEN), `bbcdcf3` (D001 typecheck line), `055042c` (update from main).
- **Trees.** The merge tree `3874891e8cffe9586fbbb1c42a69490280edc64f` is identical to the accepted head tree `3874891e8cffe9586fbbb1c42a69490280edc64f`. Claude checked this locally.
- **Main CI.** Quality Gate run [50444721346](https://github.com/tanntran2000/Build-Settlement/actions/runs/50444721346) (push, at the merge SHA). SUCCESS:
  - unit: 209/209 files, 4,561/4,561 tests;
  - smoke: 554/554 (24.9 min).
- **Pre-merge.**
  - **Builder** gpt-6.1-sol xhigh on TUF:
    - Step 0 HOLD (`8c25605`) → Correction 16 (split into E2b.1 and E2b.2).
    - RED: 37 intended failures and 160 controls.
    - GREEN releases:
      - r1: editor anchor;
      - r2: CRLF oracle;
      - r3: blocked `.ps1`;
      - r4: TS2352 typecheck on an accepted RED line;
      - r5: one-line test fix, which passed.
    - The quiet thresholds were relaxed to 30/50 (owner).
  - **Timing on TUF (cap 50 ms, warmed median, 100 NPCs):** S1 26.122 ms (p95 29.232), S12 31.041 ms (p95 34.730); result hashes equal to E2a.
  - **Review (Codex Cloud, PR #144 thread `6b25ff51-b1d0-83ec-9e66-0bd3b409f133`):**
    - TASK-08 at `bbcdcf3` PASS, 0 findings (report `30413a97`, Claude review `aed99113`).
    - TASK-09 at `055042c` PASS, 0 findings (report `77056601`, Claude review `76bc49f1`).
  - **Claude Tester at `055042c`:** gates 1–7 exit 0 (154 architecture, 4,561 unit, 209 files); local full smoke 554/554 (cloud, Chromium override). PR CI run 50440942173 succeeded (smoke 554/554). First download 206,873 B gzip (cap 250,000 B), measured by the Builder at `bbcdcf3`.
- **Evidence.** [`docs/verification/p7e-e2b1-pr144/`](https://github.com/tanntran2000/Build-Settlement/tree/bdb2668bbf6f720ebfce0ef7bdd39ebc26176a47/docs/verification/p7e-e2b1-pr144) on `docs/p7-npc-design` (`bdb2668`). Builder raw logs: `docs/codex-handoff` `9fa8e026`, `carry-over/p7e-e2b1-local/`.
- **Owner instructions** (verbatim): "Duyệt cả 5 theo A"; "Duyệt gửi E2b Step 0"; "Duyệt gửi E2b.1"; "Duyệt gửi GREEN"; "Duyệt gửi r2"; "Duyệt gửi r4"; "Duyệt gửi r5"; "Duyệt ngưỡng 30/50"; "Duyệt gửi TASK-08"; "Duyệt gửi TASK-09"; "Cập nhật từ main"; "Cho ghi G6 lên docs/codex-orchestrator-handoff".
- **Disclosed.**
  - This entry lives on this branch until the next roadmap PR brings it to `main`.
  - Repo is private on the free plan, so branch protection is not enforced; CI and up-to-date status were checked by hand (PR head was 0 behind `main` before the merge).
  - Pre-existing issue seen by the Tester: some e2e specs hard-code a Windows evidence path, so a Linux smoke run writes an untracked `C:/` folder.

## Test hygiene: e2e evidence paths — PR #145 G6 (2026-12-19 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `6183641`.

- **What changed.** `tests/e2e/crafting.spec.ts:139` and `tests/e2e/items.spec.ts:45` now write the P6 accessibility JSON and screenshots under `test-results/evidence/` (git-ignored), not `C:/Users/Admin/.t3/local-drafts/...`. On Linux the old paths were relative, so every smoke run left an untracked `C:/` folder of 43 files. Two lines, test-only; no assertion change.
- **Merge.** PR #145 (`claude/admiring-maxwell-3xkr2h`) was merged under G5 at 2026-12-19T06:48:56Z (GitHub account `tanntran2000`).
  - Merge commit: `6183641ebbb7b2d5ee1e166b462cf6eda01eba44`, with parents `000cf97` and `bb99d39`.
  - Accepted head: `bb99d39295b22c4b4567b782bb62c4eec229dffa` (one commit, 0 behind `main`).
- **Trees.** The merge tree `53697555a71fbee63e81f5f9d6998ab7069f8235` is identical to the accepted head tree `53697555a71fbee63e81f5f9d6998ab7069f8235`. Claude checked this locally.
- **Main CI.** Quality Gate run [50456371918](https://github.com/tanntran2000/Build-Settlement/actions/runs/50456371918) (push, at the merge SHA). SUCCESS:
  - unit: 209/209 files, 4,561/4,561 tests;
  - smoke: 554/554 (22.5 min).
- **Pre-merge.**
  - Tester (cloud) at `bb99d39`: gates 1–7 exit 0; full `CI=1` smoke 554/554 with an empty `git status --porcelain` afterwards.
  - PR CI: Quality Gate run 50452810225 success (unit 4,561/4,561, smoke 554/554); claude-review success.
  - Review: Codex Cloud TASK-10, new PR #145 thread `6b262295-2d98-83ec-bca5-c3d9c8f8113e`, **VERDICT: PASS**, 0 findings (report `6d40332`, Claude review `97e7b7b`).
- **Evidence.** [`docs/verification/e2e-winpath-pr145/`](https://github.com/tanntran2000/Build-Settlement/tree/50fa6c1f38ab2459545a168c2146cc6d05058585/docs/verification/e2e-winpath-pr145) on `docs/codex-orchestrator-handoff` (`50fa6c1`).
- **Owner instructions** (verbatim): "Thực hiện tác vụ này tại đây: “Remove hard-coded Windows evidence paths in e2e”"; "Mở PR cho bản sửa đường dẫn Windows"; "Duyệt gửi TASK-10"; "Duyệt gửi r2 và TASK-10".
- **Out of scope, unchanged.** `packages/simulation/src/__tests__/fixtures/catalog-golden-path-diff.txt` (historical text) and `fixtures/p7c-path-diff.ts:106` (manual script) still mention `C:/` paths; the smoke never runs them.
- **Disclosed.** This entry lives on this branch until the next roadmap PR brings it to `main`. Branch protection is not enforced on this private free-plan repo; CI and up-to-date status were checked by hand.

## P7-E E2b.2 NTR tier behaviour — PR #146 G6 (2026-12-21 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `618a0e9`. The first push run failed after 7 s without starting a job, because of a GitHub account billing block: "The job was not started because recent account payments have failed or your spending limit needs to be increased." The owner then made the repository public ("Chuyển Public ngay"), and Claude re-ran the failed job once (attempt 2).

- **What changed.** E2b.2, per plan `2026-12-17-p7e-ntr-route.md` at `e54faba1` (Correction 16 items 1, 3 and 4; Correction 17) and spec v0.10:
  - tier loss; style; Peek cover, catch and views;
  - gossip from resident friends; confrontation cards with unique ids;
  - Hidden Leave excuses; let-go and approved paths; Willing jealousy scaling;
  - the shared absent/distracted post rule;
  - test-only guard-bot invariants.
- **Merge.** PR #146 (`feat/p7e-e2b2-ntr-behaviour`) was merged under G5 at 2026-12-21T01:23:11Z (GitHub account `tanntran2000`), as a merge commit.
  - Merge commit: `618a0e9372e9496bcb6b5d7858adf40031d12794`, with parents `6183641` and `cba2b67`.
  - Accepted head: `cba2b674e709cfb26cd7ca76d80d25b40fe41375` (0 behind `main`).
- **Trees.** The merge tree `a1132ace5cf36de7ed63fcad214ec5ec3c6b8628` is identical to the accepted head tree. It is also identical to the tree of the PR CI merge ref `8fd72ed1`, whose Quality Gate run passed. Claude checked this locally and through the GitHub API.
- **Main CI.** Quality Gate run [50707123483](https://github.com/tanntran2000/Build-Settlement/actions/runs/50707123483), attempt 2 (push, at the merge SHA): SUCCESS.
  - unit: 210/210 files, 4,635/4,635 tests;
  - smoke: 554/554 (21.8 min).
- **Repository settings** (owner, 2026-12-21). The repository is now public. A ruleset "Protect Main" is active on the default branch:
  - deletion and force-push are blocked;
  - a pull request is required, with 0 approvals, and Merge is the only allowed method;
  - `quality-gate` is a required check, with "up to date before merging";
  - the repository admin may bypass, for pull requests only.
- **Pre-merge.**
  - Tester (cloud) at `cba2b674`: gates 1–7 exit 0, with unit 4,635 / 4,635 and architecture 154; full `CI=1` smoke 554 / 554; empty `git status` afterwards.
  - Builder (TUF) at `cba2b674`: focused 342 / 342; gates 7 / 7; smoke 554; first download 208,218 B gzip; timing warmed medians S1 20.116, S12 26.043, B 24.844 ms (cap 50; base `000cf974`).
  - PR CI: Quality Gate run 50699936435 success (unit 4,635, smoke 554); claude-review success.
  - Review, Codex Cloud, PR #146 thread `6b2642a4-2420-83ec-8cd9-8334f1d0612b`:
    - TASK-11 at `ff34a58d`: FAIL, 1 P2 (an older card id suppressed a new confrontation), confirmed by Claude and fixed by `cba2b674`;
    - TASK-12: fallback HOLD, superseded;
    - TASK-13 at `cba2b674`: **VERDICT: PASS**, P2 closed (report `368856cc`, Claude review `d19cefb6`).
- **Evidence.** [`docs/verification/p7e-e2b2-pr146/`](https://github.com/tanntran2000/Build-Settlement/tree/5cca35ee368e2c07e4f332c949a071eb03db21a5/docs/verification/p7e-e2b2-pr146) on `docs/p7-npc-design` (`5cca35e`).
- **Owner instructions** (verbatim, selection; the full list is in the evidence README):
  - "Duyệt gửi GREEN E2b.2"; "Duyệt gửi GREEN r1";
  - the standing approval "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy";
  - "Xong Phần này tạm Hold chờ tôi"; "tiep tuc di";
  - "Tôi mở rồi mà ko connect đc. Tạo phiên mới đi".
- **Disclosed.**
  - This entry lives on this branch until the next roadmap PR brings it to `main`.
  - The TUF launcher session was replaced by "T3 Claude trên TUF (2)" after the PC lost its connection.

## P7-E E3a NTR player commands and let go — PR #148 G6 (2026-12-21 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `2fdff22`.

- **What changed.** E3a, per plan `2026-12-17-p7e-ntr-route.md` at `50ff8de5` (Decision 8, Correction 1, Correction 18):
  - the four NTR commands: Intervene or Peek (one action point, recorded as `ntrChoose`), Plead or Allow on confrontation cards, the boundaries grid, and Let her go (at Corrupted only);
  - the complete let-go behaviour: weekly attention, request, neglect, jealousy and arc filters, plus the imported Force and request guards;
  - routes R01–R04, R07 and R08;
  - guard-bot command generation (48 → 52 types).
- **Merge.** PR #148 (`feat/p7e-e3a-ntr-commands`) was merged under G5 at 2026-12-21T05:27:38Z (GitHub account `tanntran2000`), as a merge commit.
  - Merge commit: `2fdff2207835a671d79148fab1f1e50530054825`, with parents `618a0e9` and `3294697`.
  - Accepted head: `32946978d08775abaab7c7f78ecbf21d258c4e71` (0 behind `main`).
- **Trees.** The merge tree `94f8968bf71bfd3d7ce5ca95e748078d98d964fa` is identical to the accepted head tree. Claude checked this locally.
- **Main CI.** Quality Gate run [50735377976](https://github.com/tanntran2000/Build-Settlement/actions/runs/50735377976) (push, at the merge SHA). SUCCESS:
  - unit: 212/212 files, 4,724/4,724 tests;
  - smoke: 554/554 (21.1 min).
- **Pre-merge.**
  - Tester (cloud) at `32946978`: gates 1–7 exit 0, unit 4,724, architecture 154; full `CI=1` smoke 554/554.
  - Builder (TUF): focused 137/137; gates 7/7; smoke 554; first download 209,134 B gzip; timing warmed medians S1 20.231, S12 26.197, B 24.460 ms (cap 50, base `618a0e93`).
  - PR CI: Quality Gate run 50731955344 success; claude-review success.
  - Review: Codex Cloud TASK-14, new PR #148 thread `6b28b285-c568-83ec-987a-79e3f56ee0b2`, **VERDICT: PASS**, 0 P1/P2 (report `aebe38d`, Claude review `b0beeed`). One P3 (reload test leaves `pleas` at 0) is carried to E3b, where its RED adds `E3B_RELOAD_PLEAS`.
- **Evidence.** [`docs/verification/p7e-e3a-pr148/`](https://github.com/tanntran2000/Build-Settlement/tree/54a192fb85e48d8ec70a188929e162564d86a508/docs/verification/p7e-e3a-pr148) on `docs/p7-npc-design` (`54a192f`).
- **Owner instructions** (verbatim): "tiếp tục làm và xây đi"; "Duyệt theo A"; "Duyệt gửi r3"; standing approval "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".
- **Disclosed.**
  - One RED test input fix (SELL fixture needed a Slave Market), with no assertion change.
  - Two tooling HOLDs (EOL-only status, then a non-idempotent transition re-run asked for by the Orchestrator's r2 brief). The second was an AGENTS §4 HOLD, released by the owner.
  - This entry lives on this branch until the next roadmap PR brings it to `main`.

## P7-E E3b NTR consent terms, refusal, body record, Brothel date — PR #149 G6 (2026-12-21 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `f2f0227`.

- **What changed.** E3b, per plan at `50ff8de5` (Correction 18 item 4):
  - tier consent terms −5 / −10 / −20 on date and intimacy;
  - the Corrupted 25 % refusal through the P7-C refusal path (`ntr-refuse` draw 1, saved seq);
  - one shared Player body append for voluntary, forced and request intimacy, with extras at `ntr-extra` draw 2 (R06);
  - the Brothel date (`NO_VENUE`, no hobby match, optional pending `venue`, old record = Tavern; R05);
  - the `history.date` venue template;
  - guard date-venue generation;
  - the TASK-14 P3 case `E3B_RELOAD_PLEAS`.
- **Merge.** PR #149 (`feat/p7e-e3b-ntr-consent-body`) was merged under G5 at 2026-12-21T07:07:55Z (GitHub account `tanntran2000`), as a merge commit.
  - Merge commit: `f2f0227d15939bf5ff252e469b48282f17339d89`, with parents `2fdff22` and `349a776`.
  - Accepted head: `349a776e90b6136dc47260a60622b38cb4d74518`.
- **Trees.** The merge tree `df062e6d5118213d96fb3c999c4e23c7f9d64862` is identical to the accepted head tree.
- **Main CI.** Quality Gate run [50748596332](https://github.com/tanntran2000/Build-Settlement/actions/runs/50748596332) (push, at the merge SHA). SUCCESS:
  - unit: 212/212 files, 4,794/4,794 tests;
  - smoke: 554/554 (19.6 min).
- **Pre-merge.**
  - Tester (cloud) at `349a776e`: gates 1–7 exit 0, unit 4,794, architecture 154; full `CI=1` smoke 554/554. Eight test files are identical to the frozen RED.
  - Builder (TUF): focused 306/306; gates 7/7; smoke 554; first download 209,620 B gzip; timing warmed medians S1 21.545, S12 28.862, B 25.740 ms (cap 50, base `2fdff220`), result hashes identical to base.
  - PR CI: run 50745596440 success; claude-review success.
  - Review: Codex Cloud TASK-15, **VERDICT: PASS**, no findings (report `bdde127`, Claude review `a7a6e65`).
    - The committed report came from a Codex run the owner started directly. Owner, verbatim: "Đúng là tôi".
    - The TUF (2) launch in the PR #149 thread `6b28cb47-1d04-83ec-9096-e027154930a3` also passed and did not overwrite it.
- **Evidence.** [`docs/verification/p7e-e3b-pr149/`](https://github.com/tanntran2000/Build-Settlement/tree/35cee258ec89092834bf9ab50789ecfb2c4ffddf/docs/verification/p7e-e3b-pr149) on `docs/p7-npc-design` (`35cee25`).
- **Owner instructions** (verbatim): "Duyệt theo A"; "tiếp tục làm và xây đi"; standing approval "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".
- **Disclosed.** One setup HOLD (the oracle EOL repair was missing its first command; released by r1); no test edit after RED. This entry lives on this branch until the next roadmap PR brings it to `main`.

## P7-E E4a NTR Relationship tab and Boundaries grid (UI) — PR #150 G6 (2026-12-21 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `a098d4d`.

- **What changed.** E4a, per plan at `865ae9a1` (Correction 19). UI only:
  - a Relationship tab: bond, lane, Sharing and style cards, with text tiers and Core marks;
  - disclosure-gated labels ("a man" until discovered);
  - Intervene/Peek with disabled reasons, and the Peek scene from valid report context;
  - confrontation Plead/Allow;
  - a Boundaries grid;
  - Let her go behind a focus-trapped confirm, after which Date and Intimacy are hidden and the actions panel resets.
- **Merge.** PR #150 (`feat/p7e-e4a-ntr-relationship`) merged under G5 at 2026-12-21T11:24:23Z (GitHub account `tanntran2000`), as a merge commit.
  - Merge commit: `a098d4d962e27c52c590fdae30a208ff6441e96b`, with parents `f2f0227` and `23e22cd`.
  - Accepted head: `23e22cd02dc0015c4944e10e80686a2933f8fd60`.
- **Trees.** The merge tree `919ead50e5ced1819d3164f688499e1176b1efc4` is identical to the accepted head tree.
- **Main CI.** Quality Gate run [50789961021](https://github.com/tanntran2000/Build-Settlement/actions/runs/50789961021) (push, at the merge SHA). SUCCESS:
  - unit: 4,826/4,826 tests;
  - smoke: 576/576 (20.5 min).
- **Pre-merge.**
  - Tester (cloud) at `23e22cd0`: gates 1–7 exit 0, unit 4,826, architecture 154; full `CI=1` smoke 576/576.
  - Builder (TUF): focused unit 39/39, browser 110/110; gates 7/7; smoke 576; first download 209,716 B gzip.
  - PR CI: run 50782820799 success; claude-review success.
  - Review: Codex Cloud TASK-16 **FAIL** at `f10b82d5` with 3 P2 and 1 P3, all confirmed (obscured card label, open Intimacy form after Let go, vacuous E06 checks, E09 coverage). Fix-1 `23e22cd0`. TASK-17 **PASS** (report `3065f9f`, Claude reviews `84966f7`), in thread `6b28f5cf-aa84-83ec-aa01-6c4331973091`.
- **Evidence.** [`docs/verification/p7e-e4a-pr150/`](https://github.com/tanntran2000/Build-Settlement/tree/9c7241841c628db8d74f0c344c64a94354e367e5/docs/verification/p7e-e4a-pr150) on `docs/p7-npc-design` (`9c72418`), with 1280 screenshots.
- **Owner instructions** (verbatim):
  - "Duyệt và dọn";
  - "tiếp tục làm và xây đi";
  - standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".
- **Disclosed.**
  - GREEN r1 fixed a test precondition (`ntrReturn()` after `exportLife()`) and added the dialog focus trap.
  - Fix-1 added regression tests first.
  - No assertion was weakened.
  - This entry lives on this branch until the next roadmap PR brings it to `main`.

## P7-E E4b NTR Body history, report lines, Brothel date (UI) — PR #151 G6 (2026-12-22 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `2d9baa3`. This was the last P7-E PR: **P7-E is complete** (#141, #142, #144, #146, #148, #149, #150, #151).

- **What changed.** E4b, per plan Corrections 19 and 20 (`6c8a5be5`). UI and tests only:
  - a Body history tab: five part cards, and a details page with how it happened, acts and partners ("a man" until discovered);
  - the per-part counters leave the History tab;
  - NTR report lines grouped under each NPC;
  - a Date venue choice, Tavern or Brothel, with the reason shown when no Brothel is built.
- **Merge.** PR #151 (`feat/p7e-e4b-ntr-body-history`) merged under G5 at 2026-12-22T02:24:19Z (GitHub account `tanntran2000`), as a merge commit.
  - Merge commit: `2d9baa377966e9c58cd86803076b909b25f4686d`, with parents `a098d4d` and `0121cd4`.
  - Accepted head: `0121cd446496a01f951627108728a29890161e1d`.
- **Trees.** The merge tree `7c3e2345fe551ff73133d1595e79b4342507a4c8` is identical to the accepted head tree `7c3e2345fe551ff73133d1595e79b4342507a4c8`.
- **Main CI.** Quality Gate run [50953616934](https://github.com/tanntran2000/Build-Settlement/actions/runs/50953616934) (push, at the merge SHA). SUCCESS:
  - unit: 4,843/4,843 tests;
  - smoke: 610/610 (21.3 min).
- **Pre-merge.**
  - Tester (cloud) at `0121cd44`: gates 1–7 exit 0, unit 4,843, architecture 154; full `CI=1` smoke 610/610 (Chromium override, 3 workers).
  - Builder (TUF): focused unit 56/56, browser 144/144; gates 7/7; smoke 610; first download 209,862 B gzip.
  - PR CI: run 50948844407 success; claude-review success.
  - Review: Codex Cloud, thread `6b29bd5a-45bc-83ec-ad78-42aeb189a0a0`. TASK-18 **FAIL** at `fd2034bb` (P2 stale action selections, P3 vacuous empty-bar check) → fix-1 `cf39bd46`. TASK-19 **FAIL** (P3 long counts overlap the partner text) → fix-2 `0121cd44`. TASK-20 **PASS** (report `10915cb`, Claude review `7b4c13c`).
- **Evidence.** [`docs/verification/p7e-e4b-pr151/`](https://github.com/tanntran2000/Build-Settlement/tree/22a61389dd62cd8c9203c34eb76b550ba39655b9/docs/verification/p7e-e4b-pr151) on `docs/p7-npc-design` (`22a6138`), with 1280 screenshots.
- **Owner instructions** (verbatim):
  - "Duyệt và dọn" (Correction 19);
  - "Duyệt thêm file" (Correction 20);
  - standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy";
  - "CI xanh thì ghi G6 rồi qua P7-DESC luôn".
- **Disclosed.**
  - The TASK-19 finding came from the Orchestrator's fix-1 brief, which did not limit `nowrap` to the header.
  - Correction 20 made one selector exact in `household.spec.ts`. No assertion was weakened.
  - This entry lives on this branch until the next roadmap PR brings it to `main`.
- **Next.** P7-DESC, at G0: the owner wants to brainstorm the frame before any spec or code (verbatim: "về tính năng tiếp theo cần brainstorming với tôi để lên khung ý tưởng trước rồi mới bắt đầu triển khai").

## P7-DESC D1a NPC condition data and validator — PR #152 G6 (2026-12-22 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `118ab4f`. First P7-DESC PR.

- **What changed.** D1a, per plan Task D1.1 and Correction 1 (`17de581a`). 6 paths in `packages/core/src`: `npc-condition.json`, its closed validator, the frozen `NPC_CONDITION` catalog, the condition types and tests D101–D111. No saved state, ruleset, generator, simulation or UI change.
- **Merge.** PR #152 (`feat/p7desc-d1a-condition-data`) merged under G5 at 2026-12-22T06:32:52Z (GitHub account `tanntran2000`), as a merge commit.
  - Merge commit: `118ab4ff6ac91b7fc6c10ddea3069debed41632e`, with parents `2d9baa3` and `f2d7ef3`.
  - Accepted head: `f2d7ef36a29942bbd0e8bc7ee30486216addb443`.
- **Trees.** The merge tree `20de3b763215721c27fd126a8cc599f8f7492331` is identical to the accepted head tree `20de3b763215721c27fd126a8cc599f8f7492331`.
- **Main CI.** Quality Gate run [50991288966](https://github.com/tanntran2000/Build-Settlement/actions/runs/50991288966) (push, at the merge SHA). SUCCESS:
  - unit: 4,891/4,891 tests;
  - smoke: 610/610 (29.1 min).
- **Pre-merge.**
  - Tester (cloud) at `f2d7ef36`: gates 1–7 exit 0, unit 4,891, architecture 154; full `CI=1` smoke 610/610 (Chromium override, 3 workers).
  - Builder (TUF): focused 48/48; gates 7/7; smoke 610; first download 211,874 B gzip.
  - PR CI: run 50987068512 success; claude-review success.
  - Review: Codex Cloud, thread `6b2a0925-4f14-83ec-86e7-03a43385711c`. TASK-21 **FAIL** at `59f64f51` (two P2 in the validator) → fix-1 `f2d7ef36`. TASK-22 **PASS** (report `fec06273`, Claude review `d43f22d8`).
- **Evidence.** [`docs/verification/p7desc-d1a-pr152/`](https://github.com/tanntran2000/Build-Settlement/tree/76a509019724e0b2f8c1d1c36d1903121221bbcc/docs/verification/p7desc-d1a-pr152) on `docs/p7-npc-design` (`76a5090`).
- **Owner instructions** (verbatim): "Duyệt khung P7-DESC"; "Duyệt spec v0.2"; "Duyệt plan, giao D1"; "Duyệt cả 4 theo A" (Correction 1); and the standing approval quoted in the PR #151 entry.
- **Disclosed.** No assertion was weakened. This entry lives on this branch until the next roadmap PR brings it to `main`.
- **Next.** D1b (condition state, wider looks, ruleset 19 and the v18 upgrade) is with the Builder.

## P7-DESC D1b NPC condition state, wider looks and ruleset 19 — PR #153 G6 (2026-12-22 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `3bd5b84`.

- **What changed.** D1b, per plan Tasks D1.2 and D1.3 and Correction 1 (`17de581a`). 91 paths, +1,560 / −201. Each NPC gets `condition` and `ntr.strayed`; new NPCs draw from every look in the catalog; saves move from ruleset 18 to 19, and v14 to v17 chain through. No weekly wear, command, price or screen yet.
- **Merge.** PR #153 (`feat/p7desc-d1b-condition-state`) merged under G5 at 2026-12-22T08:40:47Z (GitHub account `tanntran2000`), as a merge commit.
  - Merge commit: `3bd5b84cf37014a1f41f80f71c6d64d154655430`, with parents `118ab4f` and `3fe7ee8`.
  - Accepted head: `3fe7ee8a1a94ecb0e46cdee592a14f91dd9d7691`.
- **Trees.** The merge tree `455fef910370de68e9612f73026b12c4bc672b6a` is identical to the accepted head tree `455fef910370de68e9612f73026b12c4bc672b6a`.
- **Main CI.** Quality Gate run [51013193534](https://github.com/tanntran2000/Build-Settlement/actions/runs/51013193534) (push, at the merge SHA). SUCCESS:
  - unit: 4,986/4,986 tests;
  - smoke: 610/610 (23.3 min).
- **Pre-merge.**
  - Tester (cloud) at `3fe7ee8a`: gates 1–7 exit 0, unit 4,986, architecture 154; full `CI=1` smoke 610/610 (Chromium override, 3 workers).
  - Builder (TUF): gates 7/7; smoke 610; first download 212,760 B gzip; save with 100 NPCs 615,157 B.
  - PR CI: run 51008325761 success; claude-review success.
  - Review: Codex Cloud, thread `6b2a317e-f70c-83ec-8ee0-2fb3aad1d028`. TASK-23 **PASS**, no findings (report `60ca5e55`, Claude review `df67829b`).
- **Evidence.** [`docs/verification/p7desc-d1b-pr153/`](https://github.com/tanntran2000/Build-Settlement/tree/b2c998e3e6bd9b09b30ee115ba06431dda26de22/docs/verification/p7desc-d1b-pr153) on `docs/p7-npc-design` (`b2c998e`).
- **Owner instructions** (verbatim): "Duyệt khung P7-DESC"; "Duyệt spec v0.2"; "Duyệt plan, giao D1"; "Duyệt cả 4 theo A" (Correction 1); and the standing approval quoted in the PR #151 entry.
- **Disclosed.** Three Builder HOLDs (unlisted UI shape pins, evidence script buffer, slow provenance test), each released after a cloud trial. No threshold or time limit was loosened. This entry lives on this branch until the next roadmap PR brings it to `main`.
- **Next.** D1c (figure follows build, plan Correction 2; "Thêm PR vóc dáng", "Duyệt số vóc dáng") is with the Builder. D2 follows.

## P7-DESC D1c an NPC's figure fits her build — PR #154 G6 (2026-12-22 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `0f302a9`.

- **What changed.** D1c, per plan Correction 2 (`b5529139`). 6 paths in `packages/core/src`. Height, weight and measurements of a new NPC follow her build; every NPC has measurements; the generator catalog accepts plain data only. No save key, ruleset or screen change. An unsold offer in an older save is generated again and can show new numbers.
- **Merge.** PR #154 (`feat/p7desc-d1c-figure`) merged under G5 at 2026-12-22T10:43:14Z (GitHub account `tanntran2000`), as a merge commit.
  - Merge commit: `0f302a91df67a86387c4622d06b5c8dcf6055d7c`, with parents `3bd5b84` and `2d606fa`.
  - Accepted head: `2d606fadaad33a3de147bddddb2e682a2e7ff289`.
- **Trees.** The merge tree `a0bd194524911a4f59c968ebda958ca21c7bade8` is identical to the accepted head tree `a0bd194524911a4f59c968ebda958ca21c7bade8`.
- **Main CI.** Quality Gate run [51037119559](https://github.com/tanntran2000/Build-Settlement/actions/runs/51037119559) (push, at the merge SHA). SUCCESS:
  - unit: 5,052/5,052 tests;
  - smoke: 610/610 (25.1 min).
- **Pre-merge.**
  - Tester (cloud) at `2d606fad`: gates 1–7 exit 0, unit 5,052, architecture 154; full `CI=1` smoke 610/610 (Chromium override, 3 workers).
  - Builder (TUF): gates 7/7; smoke 610; first download 213,487 B gzip.
  - PR CI: run 51030408441 success; claude-review success.
  - Review: Codex Cloud, thread `6b2a417d-c3cc-83ec-aad6-64c519e9a09a`. TASK-24 **FAIL** at `3d6e0329` (two P2 in the catalog validator, fixed in `2d606fad`); TASK-25 **PASS**, no findings (report `d5d86bb3`, Claude review `78f859f1`).
- **Evidence.** [`docs/verification/p7desc-d1c-pr154/`](https://github.com/tanntran2000/Build-Settlement/tree/57f031dcade623d30716024fb0e04e8c287e19f0/docs/verification/p7desc-d1c-pr154) on `docs/p7-npc-design` (`57f031d`).
- **Owner instructions** (verbatim): "Thêm PR vóc dáng"; "Duyệt số vóc dáng"; and the standing approval quoted in the PR #151 entry.
- **Disclosed.** Claude wrote the trial patches for both commits; Codex Cloud was the independent check. This entry lives on this branch until the next roadmap PR brings it to `main`.
- **Next.** D2 is split into D2a (wear, marks, everyday harassment) and D2b (horny rule, straying), plan Correction 3 (`995e5622`), owner: "Ok theo A đi". D2a is with the Builder.

## P7-DESC D2a weekly body wear, marks and everyday harassment — PR #155 G6 (2026-12-22 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `3e628b3`.

- **What changed.** Plan Tasks D2.1 and D2.2 with Correction 3 (`995e5622`). 14 paths (8 product, 6 tests). Body parts of an NPC wear and recover each week; an NPC who worked an active city post can be bothered by men (10 % plus city Corruption / 10); forced actions and some harassments leave marks. Letters show one Household row and the wear warning. No data, save key, ruleset, command or screen change.
- **Merge.** PR #155 (`feat/p7desc-d2a-body-week`) merged under G5 at 2026-12-22T12:52:28Z (GitHub account `tanntran2000`), as a merge commit.
  - Merge commit: `3e628b3e88464cf55ec9478abfb1e091379ca79b`, with parents `0f302a9` and `27186bc`.
  - Accepted head: `27186bccb1d64e316f77042e32812d4b7ce4a89d`.
- **Trees.** The merge tree `e5a63e957b246ab799d275efb9ba880e2c94ac76` is identical to the accepted head tree `e5a63e957b246ab799d275efb9ba880e2c94ac76`.
- **Main CI.** Quality Gate run [51062255206](https://github.com/tanntran2000/Build-Settlement/actions/runs/51062255206) (push, at the merge SHA). SUCCESS:
  - unit: 5,111/5,111 tests;
  - smoke: 612/612 (21.2 min).
- **Pre-merge.**
  - Tester (cloud) at `27186bcc`: gates 1–7 exit 0, unit 5,111, architecture 154; full `CI=1` smoke 612/612 (Chromium override, 3 workers).
  - Builder (TUF): gates 7/7; smoke 612; first download 214,663 B gzip.
  - PR CI: run 51050494738 success; claude-review success.
  - Review: Codex Cloud, thread `6b2a64a1-19f4-83ec-9645-174bd5bfe099`. TASK-26 **PASS**, no P1 or P2, two nonblocking P3 (report `5bd637a2`, Claude review `80f79b95`).
- **Evidence.** [`docs/verification/p7desc-d2a-pr155/`](https://github.com/tanntran2000/Build-Settlement/tree/a8d4ac535bd5b5b75563c20bace499ef1153dd30/docs/verification/p7desc-d2a-pr155) on `docs/p7-npc-design` (`a8d4ac5`).
- **Owner instructions** (verbatim): "Duyệt spec v0.2"; "Duyệt plan, giao D1"; "Ok theo A đi" (Correction 3); and the standing approval quoted in the PR #151 entry.
- **Disclosed.** Claude wrote the product draft and repaired eight test fixtures after one Builder HOLD; Codex Cloud was the independent check. The Builder's checksum list was broken and was rebuilt by Claude. This entry lives on this branch until the next roadmap PR brings it to `main`.
- **Open.** TASK-26 P3-1 (test D2_W06) goes into D2b. P3-2 (show the Stress amount in Letters) is an owner question for D5.
- **Next.** D2b (horny rule, silent straying, balance and speed evidence) is with the Builder, release r1 `0be91bda`.

## P7-DESC D2b horny rule, silent straying, balance and speed — PR #156 G6 (2026-12-22 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `9b821f2`.

- **What changed.** Plan Tasks D2.3 and D2.4 with Correction 3 (`995e5622`). An NPC with Arousal 80 or more asks for the Player, relieves herself above 80 affection, or, after six neglected weeks, looks for a man outside without a warning. Straying shows only in her History and opens the outside-ties route until the Player's attention closes it. No data, save key, ruleset, command or screen change.
- **Merge.** PR #156 (`feat/p7desc-d2b-horny-rule`) merged under G5 at 2026-12-22T15:40:37Z (GitHub account `tanntran2000`), as a merge commit.
  - Merge commit: `9b821f2b10ff5bc981df5609d19ffb99906e62fa`, with parents `3e628b3` and `e9be267`.
  - Accepted head: `e9be2678ff0b19583b7d41624100e419aa991ba5`.
- **Trees.** The merge tree `d416b77031a0d9967ad5642798bb8e6cf267e396` is identical to the accepted head tree `d416b77031a0d9967ad5642798bb8e6cf267e396`.
- **Main CI.** Quality Gate run [51098806609](https://github.com/tanntran2000/Build-Settlement/actions/runs/51098806609) (push, at the merge SHA). SUCCESS:
  - unit: 5,149/5,149 tests;
  - smoke: 613/613 (28.4 min).
- **Pre-merge.**
  - Tester (cloud) at `e9be2678`: gates 1–7 exit 0, unit 5,149, architecture 154; full `CI=1` smoke 613/613 (Chromium override, 3 workers); guard bot 500 seeds, 1,000 runs, 1,103,936 steps, 0 failures.
  - Builder (TUF): gates 7/7; smoke 613; first download 215,323 B gzip; End Week medians with 100 NPCs 28.34 and 29.27 ms; balance means 1.0475 and 45.265.
  - PR CI: run 51092820521 success; claude-review success.
  - Review: Codex Cloud, thread `6b2a87b2-61e8-83ec-b595-39f9d9b79111`. TASK-27 **FAIL** (two P2: a cancelled event kept its warning, fixed in fix-1; End Week speed, withdrawn after paired runs against `main`). TASK-28 **PASS**, no P1 or P2 (reports `ca536ddb`, `6ffb39f7`).
- **Evidence.** [`docs/verification/p7desc-d2b-pr156/`](https://github.com/tanntran2000/Build-Settlement/tree/51ba4d6ae37751ca9a2bb725f9baa15b48475cf6/docs/verification/p7desc-d2b-pr156) on `docs/p7-npc-design` (`51ba4d6`).
- **Owner instructions** (verbatim): "Ok theo A đi" (Correction 3); "Tự đi tìm đàn ông: Ko cần có cảnh báo nhưng sẽ biểu thị trên lịch sử"; and the standing approval quoted in the PR #151 entry.
- **Disclosed.** Claude wrote the product draft, repaired test fixtures after two Builder HOLDs and wrote fix-1; Codex Cloud was the independent check. This entry lives on this branch until the next roadmap PR brings it to `main`.
- **Open.** An NPC neglected for very long can stay `strayed` for good: owner question for D5. Older small defect, not from this PR: the crisis report can keep a Demand card when the Lord dies of wounds in the same End Week; the fallen screen hides it.
- **Next.** D3 (outfits, exposure, scent, basic set) is with the Builder, release `3288b078`.

## P7-DESC D3 outfits, exposure, scent and the basic set — PR #157 G6 (2026-12-23 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `238da0e`.

- **What changed.** Plan Tasks D3.1 to D3.4 (`995e5622`). NPC outfits are now Work, Casual or Lewd, with 18 new sets and 12 new recipes. A work set helps only at a post of its group. The Player can take off or put back the rags, bra and panties (`SET_BASIC`), with weekly effects by Corruption. Exposure and scent change everyday harassment, Dates and Intimacy. No save key and no ruleset change.
- **Merge.** PR #157 (`feat/p7desc-d3`) merged under G5 at 2026-12-23T02:31:10Z (GitHub account `tanntran2000`), as a merge commit.
  - Merge commit: `238da0e74dd0e2854265969c37d5a853b8b60cd7`, with parents `9b821f2` and `eb68fbe`.
  - Accepted head: `eb68fbe756ed7bd150711fddff3d963e2adb5fdf`.
- **Trees.** The merge tree `ff81c5c79ebddecbe87cc125e5d7486ef0f5f124` is identical to the accepted head tree `ff81c5c79ebddecbe87cc125e5d7486ef0f5f124`.
- **Main CI.** Quality Gate run [51228830520](https://github.com/tanntran2000/Build-Settlement/actions/runs/51228830520) (push, at the merge SHA). SUCCESS:
  - unit: 5,289/5,289 tests;
  - smoke: 614/614 (27.6 min).
- **Pre-merge.**
  - Tester (cloud) at `eb68fbe7`: gates 1–7 exit 0, unit 5,289, architecture 154; full `CI=1` smoke 614/614 (Chromium override, 3 workers).
  - At the first head `05352b2b`: guard bot 500 seeds, 1,000 runs, 1,106,075 steps, 0 failures; Builder (TUF) full smoke 614; End Week medians with 100 NPCs 31.82 and 31.59 ms; exhaustion check 4.27 points (limit 5) at Corruption 50.
  - Builder (TUF) at `eb68fbe7`: gates 7/7; first download 217,793 B gzip.
  - PR CI: run 51222915733 success; claude-review success.
  - Review: Codex Cloud, thread `6b2b20d9-acfc-83ec-babc-38d30f7f411c`. TASK-29 **FAIL** (one P2: the validator accepted a secondary skill on common work outfits, fixed in fix-1; three P3). TASK-30 **PASS** (reports `a8c2e3e4`, `c54db551`).
- **Evidence.** [`docs/verification/p7desc-d3-pr157/`](https://github.com/tanntran2000/Build-Settlement/tree/674df0713c6d0a3b96dd472a766d17c6d7570152/docs/verification/p7desc-d3-pr157) on `docs/p7-npc-design` (`674df07`).
- **Owner instructions** (verbatim): "outfit nên chia làm 3 loại"; "bộ cơ bản đc quyền tháo ra / Player đc toàn quyền tháo outfit của NPC"; and the standing approval quoted in the PR #151 entry.
- **Disclosed.** Claude wrote the product code, the tests and fix-1; Codex Cloud was the independent check. The exhaustion check gives 5.10 points at Corruption 100, above the limit that applies to a new game. The Builder once used the PowerShell option `-ExecutionPolicy Bypass` for a read-only script; it is now forbidden. This entry lives on this branch until the next roadmap PR brings it to `main`.
- **Open.** For D5: show the weekly cost beside missing basic pieces. The owner then decided the lewd sets' beauty, verbatim: "Tăng đẹp bộ Lewd" (2 / 5 / 10, plan Correction 4), which ships in D4.
- **Next.** D4 (ointments, perfume, surgery, sale value) is with the Builder, release `b2fedd67`.

## P7-DESC D4 ointments, perfume, surgery and sale value — PR #158 G6 (2026-12-23 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `89fe94f`.

- **What changed.** Plan Tasks D4.1 and D4.2 (`77d30abb`, Corrections 4 to 6). Three ointments and two perfumes, sold at the Hospital and the Drug Store and made from leaves (ointments). New commands `BUY_CARE`, `APPLY_CARE` and `SURGERY`. The sale value of an NPC follows her wear and scent. Lewd sets have beauty 2 / 5 / 10. For surgery the Hospitals share the Herbs in stock. No save key and no ruleset change.
- **Merge.** PR #158 (`feat/p7desc-d4`) merged under G5 at 2026-12-23T05:06:51Z (GitHub account `tanntran2000`), as a merge commit.
  - Merge commit: `89fe94f86ff8a074f2e4f21164c1aca559af3141`, with parents `238da0e` and `ab648d3`.
  - Accepted head: `ab648d3953e1cbbcf6b997746324ae85041751c6`.
- **Trees.** The merge tree `9b4c46b38304236a1f3019ef24b2f31ea28650c5` is identical to the accepted head tree `9b4c46b38304236a1f3019ef24b2f31ea28650c5`.
- **Main CI.** Quality Gate run [51253085111](https://github.com/tanntran2000/Build-Settlement/actions/runs/51253085111) (push, at the merge SHA). SUCCESS:
  - unit: 5,363 tests;
  - smoke: 615 passed (28.7 min).
- **Pre-merge.**
  - Tester (cloud) at `ab648d39`: gates 1–7 exit 0, unit 5,363; full `CI=1` smoke 615/615 (Chromium override, 3 workers); guard bot 500 seeds, 1,000 runs, 1,133,595 steps, 0 failures; Herbs probe 120 plays, 0 failures.
  - Builder (TUF): gates 7/7 at `ab648d39`, first download 219,857 B gzip; at the first head `1178bfef` full smoke 615, End Week medians with 100 NPCs 33.63 and 33.41 ms.
  - PR CI: run 51246596939 success; claude-review success.
  - Review: Codex Cloud, thread `6b2b4627-bd20-83ec-89dd-4d751c10112f`. TASK-31 **FAIL** (two P2 on rules that follow the approved plan), TASK-32 **PASS** (both withdrawn), TASK-33 **PASS** at the final head (reports `59a5f1b2`, `c349a122`, `f8bcce5c`).
- **Evidence.** [`docs/verification/p7desc-d4-pr158/`](https://github.com/tanntran2000/Build-Settlement/tree/3e0167493fe327569c94aff88fe738d3180f163e/docs/verification/p7desc-d4-pr158) on `docs/p7-npc-design` (`3e01674`).
- **Owner instructions** (verbatim): "Tăng đẹp bộ Lewd"; "Khi chỉ đủ 1 nơi thì nên chỉ chọn 1 trong 2 nơi sau đó nơi còn lại ko nhận sẽ đc report là fail do thiếu thuốc"; and the standing approval quoted in the PR #151 entry.
- **Disclosed.** Claude wrote the product code, the tests and fix-1; Codex Cloud was the independent check. The guard bot never had an accepted operation, so two separate probes cover surgery. With very little Gold the Hospital that operates and the one End Week supplies can differ (TASK-33). This entry lives on this branch until the next roadmap PR brings it to `main`.
- **Open.** The treatment and surgery buttons come with D5, with a test row for a level 2 Hospital before a level 1 Hospital at 1000 to 1999 Herbs.
- **Next.** D5 (body map, descriptions, Inventory, shop card, report lines).

## P7-DESC D5 body map, descriptions, badges and shop card — PR #159 G6 (2026-12-23 UTC). P7-DESC COMPLETE

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `e83a151`.

- **What changed.** Plan Tasks D5.1 to D5.3 (`2df5b6fa`, Corrections 7 and 8). The Body tab shows eight dots on an empty frame, with the wear level as a number, shape and colour, one card at a time, and buttons for ointments, perfume and surgery that give the game's own refusal. Texts for figure, face, hair and skin, outfit, scent and eight body regions. The long description names what she really wears. Badges Naked, Braless and Pantieless. The Inventory shows the weekly change of missing clothes; the shop card shows condition and scent. A save from ruleset 18 or older shows the Casual notice once. No rule, number, save key or ruleset change.
- **Merge.** PR #159 (`feat/p7desc-d5`) merged under G5 at 2026-12-23T07:55:17Z (GitHub account `tanntran2000`), as a merge commit.
  - Merge commit: `e83a1512ce24fe08d85aaab5c0a4754d6d46a748`, with parents `89fe94f` and `e3d017a`.
  - Accepted head: `e3d017a3af5f5d190a5c6d30b8f68bcbe6dc3351`.
- **Trees.** The merge tree `f7d81886841cc2d31be973ce89f6d6540f5b6aeb` is identical to the accepted head tree `f7d81886841cc2d31be973ce89f6d6540f5b6aeb`.
- **Main CI.** Quality Gate run [51280820578](https://github.com/tanntran2000/Build-Settlement/actions/runs/51280820578) (push, at the merge SHA). SUCCESS:
  - unit: 5,388 tests;
  - smoke: 635 passed (25.4 min).
- **Pre-merge.**
  - Tester (cloud) at `e3d017a3`: gates 1–7 exit 0, unit 5,388; full `CI=1` smoke 635/635 (Chromium override, 4 workers).
  - Builder (TUF): gates 7/7 at `e3d017a3`, first download 220,631 B gzip; at the first head `bce10e6d` full smoke 632/632.
  - PR CI: run 51274538618 success (unit 5,388, smoke 635); claude-review success.
  - Review: Codex Cloud, thread `6b2b6aa0-ac44-83ec-b661-bdb1e1435113`. TASK-34 **FAIL** (three P2, two P3), TASK-35 **FAIL** (one P2, one P3), TASK-36 **PASS** at the final head (reports `bb6d535f`, `96b2e608`, `9810fd51`).
- **Evidence.** [`docs/verification/p7desc-d5-pr159/`](https://github.com/tanntran2000/Build-Settlement/tree/439b3fcda43f0309a912a7183fba15b9cc702d1d/docs/verification/p7desc-d5-pr159) on `docs/p7-npc-design` (`439b3fc`).
- **Owner instructions** (verbatim): "Duyệt thêm 3 file" (`TileManagement.svelte`, `items-view.ts`, `character-life-observation.ts`); and the standing approval quoted in the PR #151 entry.
- **Disclosed.** Claude wrote the product code, the tests and both fixes; Codex Cloud was the independent check and found six defects that 632 browser tests had not. No End Week timing and no guard bot run, because no rule changed. This entry lives on this branch until the next roadmap PR brings it to `main`.
- **Open, later.** A check of care actions without a copy of the game (a card with five buttons takes 0.1 to 0.2 s with 100 NPCs; `npc-care-command.ts`). One Escape closes the Actions tooltip and the card together. The image frames stay empty until P7-ART.
- **P7-DESC is complete:** D1a #152, D1b #153, D1c #154, D2a #155, D2b #156, D3 #157, D4 #158, D5 #159.
- **Next.** P6-C (special underwear and adult items), starting with a design talk with the owner.

---

## P6-C C1 adult items, npc gear state and ruleset 20 — PR #160 G6 (2026-12-24 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `c19d4a1`.

- **What changed.** Plan Tasks C1.1 and C1.2 (`435c6ba8`, Corrections 1 and 2). 33 new item definitions (toys, piercings, sensual underwear, potions, books, condoms, stones and materials), six NPC slots, storage 10 → 20, worn gear returned to the inventory first, new empty NPC fields, a weekly Drug Store shelf in the state, and ruleset 20 with the upgrade from 19. The player can obtain and use none of the new items yet.
- **Merge.** PR #160 (`feat/p6c-c1`) merged under G5 at 2026-12-24T03:54:21Z (GitHub account `tanntran2000`), as a merge commit.
  - Merge commit: `c19d4a1889cac0bcc6ce1a8e4c21889c3ec77004`, with parents `e83a151` and `6250e51`.
  - Accepted head: `6250e5155c6e822dec4c1ad733cd4b60fa58f44b`.
- **Trees.** The merge tree `c9975d0874be9349ab0720d5241069e3dddad7e5` is identical to the accepted head tree `c9975d0874be9349ab0720d5241069e3dddad7e5`.
- **Main CI.** Quality Gate run [51504407902](https://github.com/tanntran2000/Build-Settlement/actions/runs/51504407902) (push, at the merge SHA). SUCCESS:
  - unit: 5,530 tests;
  - smoke: 635 passed (21.9 min).
- **Pre-merge.**
  - Tester (cloud) at `6250e515`: gates 1–7 exit 0, unit 5,530; full `CI=1` smoke 635/635 (Chromium override, 4 workers).
  - Builder (TUF): gates 7/7 at `6250e515`, first download 225,144 B gzip; at the earlier head `dc59bc2e` three browser files 105/105.
  - PR CI: run 51499319228 success (unit 5,530, smoke 635); claude-review success.
  - Review: Codex Cloud, thread `6b2c89ba-5c44-83ee-972f-f0fd19e1e0ac`. TASK-37 **FAIL** (one P1, four P2, one P3), TASK-38 **FAIL** at the fixed head, TASK-39 **PASS** at the final head.
- **Evidence.** [`docs/verification/p6c-c1-pr160/`](https://github.com/tanntran2000/Build-Settlement/tree/f9108115e3b5f2cf9ab36251119842b9f8cbd183/docs/verification/p6c-c1-pr160) on `docs/p7-npc-design` (`f910811`).
- **Owner instructions** (verbatim): "Duyệt khung và 11 hướng", "Duyệt spec P6-C", "Duyệt plan, làm C1", "Giữ một PR C1", "Duyệt thêm 2 file" (`npc-body-week.ts`, `world/npc.ts`); and the standing approval quoted in the PR #151 entry.
- **Disclosed.** Claude wrote the product code, the tests and both fixes; Codex Cloud was the independent check. No guard bot run of 500 seeds, because no weekly rule that a normal game can reach changed. This entry lives on this branch until the next roadmap PR brings it to `main`.
- **Open, later.** The standalone `executeWorldNpcCityCommand` End Week leaves effects that should have ended (TASK-38); only tests call it.
- **Next.** P6-C C2 (weekly rules of worn items), then C3 (shop, potions, books, condoms) and C4 (screens).

---

## P6-C C2 weekly rules of worn items — PR #161 G6 (2026-12-24 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `560dc75`.

- **What changed.** Plan Tasks C2.1 to C2.3 (Corrections 3 and 4). Worn toys, piercings, sensual underwear and keepsakes now act each week: Arousal, Stress, obedience, long wear, taking off, and the gag rules. Lust moves by itself, and a fast rise makes an NPC Alluring for two weeks. Boredom of a Dark NPC is coded but switched off until C3. The items themselves cannot be obtained yet.
- **Merge.** PR #161 (`feat/p6c-c2`) merged under G5 at 2026-12-24T09:06:32Z (GitHub account `tanntran2000`), as a merge commit.
  - Merge commit: `560dc75337c1ee9612b3f0593b41c92fa31bdf20`, with parents `c19d4a1` and `3eaeeb2`.
  - Accepted head: `3eaeeb2c00ff1d59b58deb992463769be1ec538e`.
- **Trees.** The merge tree `163e55926a16de267816da47984427733f65e896` is identical to the accepted head tree `163e55926a16de267816da47984427733f65e896`.
- **Main CI.** Quality Gate run [51551952221](https://github.com/tanntran2000/Build-Settlement/actions/runs/51551952221) (push, at the merge SHA). SUCCESS:
  - unit: 5,577 tests;
  - smoke: 635 passed (23.8 min).
- **Pre-merge.**
  - Tester (cloud) at `3eaeeb2c`: gates 1–7 exit 0, unit 5,577; full `CI=1` smoke 635/635 (Chromium override, 4 workers).
  - Builder (TUF): gates 7/7 at `3eaeeb2c`, unit 5,577; first download 226,370 B gzip.
  - PR CI: run 51532596157 success (unit 5,577, smoke 635); claude-review success.
  - Guard bot at `3eaeeb2c`, 500 seeds in both difficulties: 1,000 runs, 1,124,970 commands, 0 failures; with worn pieces given every week 1,000 runs, 486,260 commands, 0 failures.
  - Review: Codex Cloud, thread `6b2cb27b-db38-83ee-952b-d311c9db10bc`. TASK-40 **FAIL**, TASK-41 **PASS** at the final head (reports `1b7c0b58`, `7dbbb53c`).
- **Evidence.** [`docs/verification/p6c-c2-pr161/`](https://github.com/tanntran2000/Build-Settlement/tree/4db6fe20bf274afc227268ead5033846463adc1c/docs/verification/p6c-c2-pr161) on `docs/p7-npc-design` (`4db6fe2`).
- **Owner instructions** (verbatim): "Duyệt thêm 1 file" (`household-week.ts`), "Cho T3 làm tiếp C2", "Tăng tốc ở đầu C3", "Duyệt đổi test C2_W08"; and the standing approval quoted in the PR #151 entry.
- **Disclosed.** Claude wrote the product code, the tests and the fix; Codex Cloud was the independent check. End Week with 100 NPCs who each wear 14 pieces was above the limit of 50 ms in some cloud runs of the first head; at the final head it was 48.4 and 47.1 ms in the cloud, 44.3 and 46.6 ms on TUF. The speed-up is the first task of C3. This entry lives on this branch until the next roadmap PR brings it to `main`.
- **Open, later.** The gear of an NPC who leaves gets an extra storage week (separate session).
- **Next.** P6-C C3 (End Week speed-up, shop, potions, books, condoms), then C4 (screens).

---

## P6-C C3 Drug Store, potions, books, condoms — PR #162 G6 (2026-12-25 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `c2611a7`.

- **What changed.** Plan Tasks of PR C3 (Corrections 1 and 4 to 9). The Drug Store, potions, skill books and condoms work as rules and commands, and the items of C1 and C2 can now be obtained. Boredom is on. A command is copied once and every step reads that copy. The screens follow in C4.
- **Merge.** PR #162 (`feat/p6c-c3`) merged under G5 at 2026-12-25T03:08:17Z (GitHub account `tanntran2000`), as a merge commit, after the owner's "Để dot merge".
  - Merge commit: `c2611a75fe41a795b359fbc83963e7454a068d58`, with parents `560dc75` and `2acd4b3`.
  - Accepted head: `2acd4b30f548c72386c65413a8cda2bc9201aa22`.
- **Trees.** The merge tree `cfd0fd1a3561db192dc678c1dc7c854ad5846f9d` is identical to the accepted head tree `cfd0fd1a3561db192dc678c1dc7c854ad5846f9d`.
- **Main CI.** Quality Gate run [51714585097](https://github.com/tanntran2000/Build-Settlement/actions/runs/51714585097) (push, at the merge SHA). SUCCESS:
  - unit: 5,714 tests;
  - smoke: 635 passed (29.1 min).
- **Pre-merge.**
  - Tester (cloud) at `2acd4b30`: gates 1–7 exit 0, unit 5,714; full `CI=1` smoke 635/635 in the second run (Chromium override, 3 workers). The first run had two 60 s timeouts on a slow host.
  - Builder (TUF): gates 7/7 at `2acd4b30`, unit 5,714; first download 229,646 B gzip (cloud build).
  - PR CI: run 51686920053 success (unit 5,714, smoke 635); claude-review success.
  - Guard bot at `2acd4b30`, 500 seeds in both difficulties: 1,000 runs, 1,148,114 commands, 0 failures, in eight shards; a first run in four shards had 0 failures too but passed the 60-minute limit. Gift bot: 240 runs, 118,107 commands, 0 failures.
  - Review: Codex Cloud, thread `6b2cfa4d-b970-83ee-a53d-fe2d303670b8`. TASK-42, TASK-43 and TASK-44 **FAIL**, TASK-45 **PASS** at the final head (reports `7ecd23e3`, `a3ac613c`, `0ecbecad`, `8c087725`).
- **Evidence.** [`docs/verification/p6c-c3-pr162/`](https://github.com/tanntran2000/Build-Settlement/tree/306a0e2ad56e82bc4e3068d6566f7063cd683a12/docs/verification/p6c-c3-pr162) on `docs/p7-npc-design` (`306a0e2`).
- **Owner instructions** (verbatim): "Duyệt file và test C3", "Duyệt thêm 3 file", "ok" (fix-2 under AGENTS §4), "Lấy TUF làm chuẩn", "Sửa tận gốc C3", "Để dot merge"; and the standing approval quoted in the PR #151 entry.
- **Disclosed.** Claude wrote the product code, the tests and the three fixes; Codex Cloud was the independent check. End Week with 100 NPCs who each wear 14 pieces is 42.8 and 42.4 ms on TUF, where the 50 ms limit counts since Correction 8. In the cloud it is above 50 ms, and so is `main`; eight alternating pairs gave `main` 68.2 and the head 64.1 ms on a slow host. That comparison was missing when the PR was first called ready and was added before the merge. This entry lives on this branch until the next roadmap PR brings it to `main`.
- **Next.** P6-C C4 (screens), then a small PR that makes End Week faster, then the lipstick package.

---

## P6-C C4 adult items on the screens — PR #163 G6 (2026-12-25 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `49a2940`. P6-C (C1 to C4) is complete.

- **What changed.** Plan Tasks of PR C4 with Corrections 10 to 12. The screens show and use what C1 to C3 added: gifts and gear, the Drug Store shelf with sold rows, potions, books, condoms and an NPC's condition. Escape closes one layer at a time. No simulation rule changed.
- **Merge.** PR #163 (`feat/p6c-c4`) merged under G5 at 2026-12-25T09:15:20Z (GitHub account `tanntran2000`), as a merge commit, after the owner's "Để dot merge".
  - Merge commit: `49a294090c3bef92bfc2778b3f812ea4ab4c9601`, with parents `c2611a7` and `d3641ba`.
  - Accepted head: `d3641ba290030cecdfddf97a5fba1d52d68b29f4`.
- **Trees.** The merge tree `1d913236875ef593be7821d8c810b280a533e94a` is identical to the accepted head tree `1d913236875ef593be7821d8c810b280a533e94a`.
- **Main CI.** Quality Gate run [51761371235](https://github.com/tanntran2000/Build-Settlement/actions/runs/51761371235) (push, at the merge SHA). SUCCESS:
  - unit: 5,735 tests;
  - smoke: 668 passed (23.0 min).
- **Pre-merge.**
  - Tester (cloud) at `d3641ba2`: gates 1–7 exit 0, unit 5,735; full `CI=1` smoke 668/668, no retry (15.5 min, Chromium override, 3 workers); first download 232,369 B gzip.
  - Builder (TUF): gates 7/7 at `d3641ba2`, unit 5,735.
  - PR CI: run 51753280197 success (unit 5,735, smoke 668); claude-review success.
  - The guard bot and the End Week timing were not run: the PR changes no simulation file.
  - Review: Codex Cloud, thread `6b2df1ea-cfcc-83ee-95cf-bbcfc28210b8`. TASK-46 and TASK-47 **FAIL**, TASK-48 **PASS** at the final head (reports `aef6ca50`, `df699462`, `1c270ceb`).
- **Evidence.** [`docs/verification/p6c-c4-pr163/`](https://github.com/tanntran2000/Build-Settlement/tree/b5b48f3fc7fe3e0f74794e9374b5f1c4713dd64c/docs/verification/p6c-c4-pr163) on `docs/p7-npc-design` (`b5b48f3`).
- **Owner instructions** (verbatim): "Duyệt thêm 1 file", "Duyệt thêm 4 file", "Duyệt sửa 9 file test", "Duyệt sửa 6 lỗi C4", "Duyệt sửa lượt 2 C4" (under AGENTS §4), "Duyệt sửa test C4_E17", "Để dot merge"; and the standing approval quoted in the PR #151 entry.
- **Disclosed.** Claude drafted the product code and tests of parts 1 and 2, and the Builder reviewed and changed them; the Builder wrote the three fixes. Codex Cloud was the independent check. This entry lives on this branch until the next roadmap PR brings it to `main`.
- **Next.** A small PR that makes End Week faster (plan `docs/superpowers/plans/2026-12-25-end-week-speed.md` on `docs/p7-npc-design`, waiting for the owner), then the lipstick package.

---

## Lipstick L1 items, state, the Tsundere trait, ruleset 21 — PR #165 G6 (2026-12-26 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `7348716`.

- **What changed.** Plan Tasks L1.1 and L1.2 of `docs/superpowers/plans/2026-12-25-lipstick.md`. Six lipsticks in the data, the new state for lipstick, prints and clue scenes, the Tsundere trait, and saves of ruleset `tile-society-21` with an upgrade from 20. Nothing can be bought, used or seen yet: the rules are L2 and the screens L3.
- **Merge.** PR #165 (`feat/lipstick-state`) merged under G5 at 2026-12-26T00:46:38Z (GitHub account `tanntran2000`), as a merge commit.
  - Merge commit: `7348716313c78b38fae2b462c83c3c0544944c2e`, with parents `49a2940` and `225725f`.
  - Accepted head: `225725f566c70895d34c0b9946b9d6f06d609c2c`.
- **Trees.** The merge tree `cb5e16ff1369cd556a11811a68cb3cf8c4dbe954` is identical to the accepted head tree `cb5e16ff1369cd556a11811a68cb3cf8c4dbe954`.
- **Main CI.** Quality Gate run [51872956482](https://github.com/tanntran2000/Build-Settlement/actions/runs/51872956482) (push, at the merge SHA). SUCCESS:
  - unit: 6,024 tests;
  - smoke: 668 passed (27.7 min).
- **Pre-merge.**
  - Tester (cloud) at `225725f5`: gates 1–7 exit 0, unit 6,024; full `CI=1` smoke 668/668, no retry (9.1 min, Chromium override, 3 workers); first download 234,879 B gzip; End Week with 100 NPCs not slower than `main`; 42 games equal to `main`; 63 archived saves of v14 to v20 load.
  - Builder (TUF): gates 7/7 at `225725f5`, unit 6,024.
  - PR CI: run 51802451720 success (unit 6,024, smoke 668); claude-review success.
  - The 500-seed guard bot was not run: no rule uses the new state yet. It belongs to L2.
  - Review: Codex Cloud, thread `6b2e7ec9-697c-83ee-b2b4-52ebf2c69082`. TASK-54 **FAIL** (one P2, three P3, all fixed), TASK-55 **PASS** at the final head (reports `4e3eab05`, `f45c08e8`).
- **Evidence.** [`docs/verification/lipstick-l1-pr165/`](https://github.com/tanntran2000/Build-Settlement/tree/3bb30296b5322bc9fd923f0717c8ee7bb7c7ebd6/docs/verification/lipstick-l1-pr165) on `docs/p7-npc-design` (`3bb3029`).
- **Owner instructions** (verbatim): "Duyệt spec son môi v0.2", "Duyệt kế hoạch son môi", "Duyệt file và test L1"; and the standing approval quoted in the PR #151 entry.
- **Disclosed.** The Builder (T3) wrote all code and tests. The missing upper week limit that TASK-54 found had been seen in Claude's Step 0 audit and let pass; it was fixed before the merge. This entry lives on this branch until the next roadmap PR brings it to `main`.
- **PR #164** (End Week speed) was closed without a merge on 2026-12-25 by the owner's decision, verbatim: "Đóng PR 164". The outcome is in `docs/superpowers/plans/2026-12-25-end-week-speed.md` on `docs/p7-npc-design`.
- **Next.** Lipstick L2 (rules). Its Step 0 runs in the Builder thread "Lipstick L2".

---

## Lipstick L2 rules: colours, prints, Tsundere, the bath, clue scenes — PR #166 G6 (2026-12-26 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `f017c90`.

- **What changed.** Plan Tasks L2.1 to L2.4 of `docs/superpowers/plans/2026-12-25-lipstick.md`. Lipstick can be put on an NPC and gives the bonus and cost of its colour, kisses leave prints on her, on the men she meets and on the Lord, a Tsundere reacts to them, the Lord can take a bath, and clue scenes can open and be answered. Rules only: clue scenes stay switched off (`scene.enabled: false`) and nothing is shown until L3.
- **Merge.** PR #166 (`feat/lipstick-rules`) merged under G5 at 2026-12-26T07:12:59Z (GitHub account `tanntran2000`; the owner chose "Để dot merge"), as a merge commit.
  - Merge commit: `f017c90aca4c2feecb12281ba915e36e31eb9482`, with parents `7348716` and `bfaeeb0`.
  - Accepted head: `bfaeeb0358a9911fb5a748533f72b24ea6144e18`.
- **Trees.** The merge tree `dcb70ba5747ff58b506ff67d57416a405cb0e496` is identical to the accepted head tree `dcb70ba5747ff58b506ff67d57416a405cb0e496`.
- **Main CI.** Quality Gate run [51913933649](https://github.com/tanntran2000/Build-Settlement/actions/runs/51913933649) (push, at the merge SHA). SUCCESS:
  - unit: 6,155 tests;
  - smoke: 668 passed (20.2 min);
  - the dependency audit reported 0 vulnerabilities.
- **Pre-merge.**
  - Tester (cloud) at `bfaeeb03`: gates 1–7 exit 0, unit 6,155; full `CI=1` smoke 668/668, no retry (7.3 min, Chromium override, 3 workers); guard bot with scenes on, 500 seeds × 2 difficulties × 104 weeks, 0 violations; 1,477 weeks of lipstick play, 0 violations; 45 games equal to `main`; 72 archived saves of v14 to v21 load; first download 238,603 B gzip.
  - Builder (TUF): gates 7/7, unit 6,155; End Week with 100 NPCs 31.2 ms, `main` 31.8 (limit 50 ms on TUF).
  - PR CI: run 51907363546 success (unit 6,155, smoke 668); claude-review success.
  - Review: Codex Cloud, thread `6b2f5677-b0ec-83ee-b087-2bc28982d12d`. TASK-56 **FAIL** (one P2, one P3, both fixed), TASK-57 **PASS** at the final head (reports `0d39172b`, `f353f44b`).
- **Evidence.** [`docs/verification/lipstick-l2-pr166/`](https://github.com/tanntran2000/Build-Settlement/tree/80d98123372a61c7e79e172c8f6e5d55530a93ca/docs/verification/lipstick-l2-pr166) on `docs/p7-npc-design` (`80d9812`).
- **Owner instructions** (verbatim): "Duyệt spec son môi v0.2", "Duyệt kế hoạch son môi", "Duyệt file và test L2", "Để dot merge"; and the standing approval quoted in the PR #151 entry.
- **Disclosed.** The Builder (T3) wrote all code and tests. Claude's Step 0 audit missed the order of two limits that TASK-56 found (Lychee at full closeness). The Builder's first full unit run failed on the time limit of one new test, which was shortened; its checks stayed. This entry lives on this branch until the next roadmap PR brings it to `main`.
- **Next.** Lipstick L3 (screens). Its Step 0 runs in the Builder thread "Lipstick L3". By the owner's decision of 2026-12-26 ("Cho art chạy song song, lên khung art ngay đi") the art work runs beside it.

## Lipstick L3 screens: shop, prints, clue scenes, the bath — PR #167 G6 (2026-12-27 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `b8a2b5a`.

- **What changed.** PR L3 of `docs/superpowers/plans/2026-12-25-lipstick.md`. The six lipsticks are in the Drug Store and the gift panel, prints show on her body map and on the Lord's page with the Bath button, and clue scenes are switched on (`scene.enabled: true`) with their card, the reminder beside End Week and the reasons on blocked controls. One rule line changed: History names an allowed man only after the Player has discovered him. This closes the lipstick package.
- **Merge.** PR #167 (`feat/lipstick-screens`) merged under G5 at 2026-12-26T23:28:57Z (GitHub account `tanntran2000`), as a merge commit.
  - Merge commit: `b8a2b5a38ed1a0c9625798bfe205a02992ff04a3`, with parents `f017c90` and `522da51`.
  - Accepted head: `522da51df6def2042e86cfcc77a1994439b922b1`.
- **Trees.** The merge tree `95d9a2a3856bd8a6e1a9aee50a099aa5fc2082c9` is identical to the accepted head tree `95d9a2a3856bd8a6e1a9aee50a099aa5fc2082c9`.
- **Main CI.** Quality Gate run [52025019506](https://github.com/tanntran2000/Build-Settlement/actions/runs/52025019506) (push, at the merge SHA). SUCCESS:
  - unit: 6,199 tests in 251 files;
  - smoke: 709 passed (33.2 min);
  - the dependency audit reported 0 vulnerabilities.
- **Pre-merge.**
  - Tester (cloud) at `522da51d`: gates 1–7 exit 0, unit 6,199; full `CI=1` smoke 709/709, no retry (9.6 min, Chromium override, 3 workers); guard bot 40 games, 46,165 steps, 0 violations; first download 239,795 B gzip.
  - Builder (TUF): gates 7/7, unit 6,199; browser set 430/430; first download 240,521 B.
  - PR CI: run 51968065400 success (unit 6,199, smoke 709); claude-review success.
  - Review: Codex Cloud, thread `6b2f9622-7a9c-83ec-9b06-85370dfc1089`. TASK-58 **FAIL** (three P2, all fixed), TASK-59 **PASS** at the final head (reports `3847c3c1`, `bf840f70`).
- **Evidence.** [`docs/verification/lipstick-l3-pr167/`](https://github.com/tanntran2000/Build-Settlement/tree/87b7cc3c17da0d9bf437dadaa00f3f21317314ba/docs/verification/lipstick-l3-pr167) on `docs/p7-npc-design` (`87b7cc3`).
- **Owner instructions** (verbatim): "Duyệt cả 4 điểm L3", "Duyệt sửa 3 lỗi L3", "Ok làm đi"; and the standing approval quoted in the PR #151 entry.
- **Disclosed.** The Builder (T3) wrote all code and tests. Claude's Step 0 audit missed the three findings of TASK-58; one of them came from L2. The new test L3_F02 was on hold once under AGENTS §4 and corrected with the owner's approval. In TASK-59 the reviewer's executor did not start, so it ran no repository test. This entry lives on this branch until the next roadmap PR brings it to `main`.
- **Next.** P7-H, wandering women and netori: spec and plan approved on 2026-12-27 ("Duyệt spec P7-H", "Duyệt kế hoạch P7-H"). Its Step 0 runs in the Builder thread "P7-H H1".

## P7-H H1 wandering women: rules and state, ruleset 22 — PR #168 G6 (2026-12-28 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `e5a11fb`.

- **What changed.** PR H1 of `docs/superpowers/plans/2026-12-27-p7h-wandering-women.md`: going out, meetings, at most three acquaintances, the husband's suspicion and his three answers, Persuade, her 20 weeks as a servant and her return. Rules, state and saves only (ruleset `tile-society-22`); the screens come with PR H2 (#169).
- **Merge.** PR #168 (`feat/wander-rules`) merged under G5 at 2026-12-28T03:37:07Z (GitHub account `tanntran2000`), as a merge commit.
  - Merge commit: `e5a11fbb689f17bc386287d978df66de4a5e9847`, with parents `b8a2b5a` and `c6873f5`.
  - Accepted head: `c6873f5f63068acdc96d996d7b064c246614b292`.
- **Trees.** The merge tree `8c122288ebebd5047184c9a02a8cf867fea599d2` is identical to the accepted head tree `8c122288ebebd5047184c9a02a8cf867fea599d2`.
- **Main CI.** Quality Gate run [52218180834](https://github.com/tanntran2000/Build-Settlement/actions/runs/52218180834) (push, at the merge SHA). SUCCESS:
  - unit: 6,493 tests in 260 files;
  - smoke: 709 passed (24.4 min);
  - the dependency audit reported 0 vulnerabilities.
- **Pre-merge.**
  - Tester (cloud) at `c6873f5f`: gates 1–7 exit 0, unit 6,493; full `CI=1` smoke 709/709, no retry (9.8 min, Chromium override, 3 workers); first download 248,228 B gzip; 52,030 commands on edited saves without an `EXECUTION_ERROR`.
  - Plan H1.5 at `c6873f5f`: 500 seeds × 2 difficulties × 104 weeks, 1,000 games, 92,107 closed weeks, 0 violations; 40 games × 30 weeks without the feature equal to `main`; End Week on TUF 23.462 ms and 26.125 ms (limit 50 ms).
  - Builder (TUF): gates 7/7, unit 6,493.
  - PR CI: run 52075326833 success (unit 6,493, smoke 709); claude-review success.
  - Review: Codex Cloud, thread `6b30864a-6540-83ee-ab7b-4caca7295090`. TASK-60, TASK-61 and TASK-62 **FAIL** (all fixed), TASK-63 **PASS** at the final head (`7bc65986`).
- **Evidence.** [`docs/verification/p7h-h1-pr168/`](https://github.com/tanntran2000/Build-Settlement/tree/bae481638708fc1c93c92cfdcba2861196611242/docs/verification/p7h-h1-pr168) on `docs/p7-npc-design` (`bae4816`).
- **Owner instructions** (verbatim): "Duyệt kế hoạch P7-H", "Duyệt file và test H1", "Cho sửa test, làm tiếp", "Ok làm đi", "Duyệt sửa H1 lượt 3", "Để dot merge"; and the standing approval quoted in the PR #151 entry.
- **Disclosed.** The Builder (T3) wrote all code and tests. The PR was first offered for merge with the H1.5 measurements of earlier heads; the audit before the merge stopped it, and they were repeated at the final head. The random bot never got a husband's card or a Persuade accepted in 500 seeds; those two commands are covered by the unit tests, the courting bot and the pace runs. This entry lives on this branch until the next roadmap PR brings it to `main`.
- **Next.** PR H2, the screens: PR #169, in review.

## P7-H H2 wandering women: the screens — PR #169 G6 (2026-12-28 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `73ec00a`. P7-H is complete.

- **What changed.** PR H2 of `docs/superpowers/plans/2026-12-27-p7h-wandering-women.md`: "Go out" on the City page, the meeting card, the acquaintance cards, the husband at the gate, the line beside End Week and "From the city" in the week report. The game's own JSON tables are now checked at build and in the tests instead of at every start (Task H2.0). No rule, number or save format changes (ruleset stays `tile-society-22`).
- **Merge.** PR #169 (`feat/wander-screens`) merged under G5 at 2026-12-28T06:42:09Z (GitHub account `tanntran2000`), as a merge commit.
  - Merge commit: `73ec00aa3d04655fdc469fd3f9075d0fc82344fc`, with parents `e5a11fb` and `40861c3`.
  - Accepted head: `40861c3d0565299fe75cfef54be2fd712291b49e`.
- **Trees.** The merge tree `8c4a7afd6ff6fa441f2a1bf0fc0b5d1e356ebc87` is identical to the accepted head tree `8c4a7afd6ff6fa441f2a1bf0fc0b5d1e356ebc87`.
- **Main CI.** Quality Gate run [52241569636](https://github.com/tanntran2000/Build-Settlement/actions/runs/52241569636) (push, at the merge SHA). SUCCESS:
  - unit: 6,528 tests in 262 files;
  - smoke: 767 passed (36.0 min);
  - the dependency audit reported 0 vulnerabilities.
- **Pre-merge, all at `40861c3d`.**
  - Tester (cloud): gates 1–7 exit 0, unit 6,528; full `CI=1` smoke 767/767, no retry (9.6 min, Chromium override); a random player on the new screens, 24 games and 1,824 steps, no finding; 10,521 catalog values equal to `main`.
  - Builder (TUF): gates 7/7, unit 6,528, four browser specs 177/177; first download 235,431 B gzip (limit 250,000 B); End Week 25.337 ms and 27.288 ms (limit 50 ms).
  - PR CI: run 52230893509 success (unit 6,528, smoke 767); claude-review success.
  - Review: Codex Cloud, thread `6b31de1e-7bac-83ee-b6e7-1dc63214a0a4`. TASK-64 and TASK-65 **FAIL** (all fixed), TASK-66 **PASS** at the final head (`1d177790`).
- **Evidence.** [`docs/verification/p7h-h2-pr169/`](https://github.com/tanntran2000/Build-Settlement/tree/fc850d3b1784828c5da71e75c2593fd7d902e0dc/docs/verification/p7h-h2-pr169) on `docs/p7-npc-design` (`fc850d3`).
- **Owner instructions** (verbatim): "Duyệt gộp vào H2", "Duyệt file và test H2", "Duyệt sửa H2 lượt 3", "Để dot merge"; and the standing approval quoted in the PR #151 entry.
- **Disclosed.** The Builder (T3) wrote all code and tests. The two findings of TASK-65 were side effects of fix-2, whose brief by Claude did not say how choices should outlive a closed panel; the owner released the third fix under AGENTS §4. This entry lives on this branch until the next roadmap PR brings it to `main`.
- **Next.** The owner plays H2 and decides on the pace (careful play: 13 weeks against 23 in the spec). P7-F, work slots and Barracks, starts with the owner's ideas (G0).

## P7-F F1 teams at work: rules and state — PR #170 G6 (2026-12-29 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `c1b2e54`.

- **What changed.** PR F1 of `docs/superpowers/plans/2026-12-28-p7f-work-slots-barracks.md`: a building takes 2 NPCs at level 1 and 3 from level 2 (a Watch House 1); one leads, the others help at half; friends and rivals at the same post count; the best helper leads when the lead leaves; command `SET_POST_LEAD`; state for the Barracks garrison, not used yet. Ruleset `tile-society-23`, saves of version 14 to 22 are upgraded. With at most one NPC in each building a week plays as before.
- **Merge.** PR #170 (`feat/work-slots-rules`) merged under G5 at 2026-12-29T08:24:05Z (GitHub account `tanntran2000`), as a merge commit.
  - Merge commit: `c1b2e54464e4045b6ee85da7afe7b9322218353f`, with parents `73ec00a` and `1acc80a`.
  - Accepted head: `1acc80addb9ada5a297bd9b2849a9822526fb4c0`.
- **Trees.** The merge tree `9760af0b4b6d5c349aa0d3713093dc6906e1d283` is identical to the accepted head tree `9760af0b4b6d5c349aa0d3713093dc6906e1d283`.
- **Main CI.** Quality Gate run [52481171644](https://github.com/tanntran2000/Build-Settlement/actions/runs/52481171644) (push, at the merge SHA). SUCCESS:
  - unit: 6,642 tests in 267 files;
  - smoke: 767 passed (26.8 min);
  - the dependency audit reported 0 vulnerabilities.
- **Pre-merge, all at `1acc80ad`.**
  - Tester (cloud): gates 1–7 exit 0, unit 6,642; full `CI=1` smoke 767/767, no retry (14.2 min, Chromium override); teams checked against a second calculation in 8 towns; 162 upgrade cases and damaged saves compared with `main`.
  - Builder (TUF): gates 7/7, unit 6,642, full smoke 767/767; guard bot 500 seeds × 2 difficulties × 104 weeks, 0 violations; sameness 40 seeds × 30 weeks with all 16 building types; first download 237,822 B gzip (limit 250,000 B); End Week 29.318 ms with 100 NPCs in full teams (limit 50 ms).
  - PR CI: run 52470197246 success (unit 6,642, smoke 767); claude-review success.
  - Review: Codex Cloud, thread `6b3307a8-e854-83ee-b5bf-32dff19280a2`. TASK-67 and TASK-68 **FAIL** (all fixed), TASK-69 **PASS** at the final head (`d713f8da`).
- **Evidence.** [`docs/verification/p7f-f1-pr170/`](https://github.com/tanntran2000/Build-Settlement/tree/eae47dcff9cb8abbda554b73312e632430d06b51/docs/verification/p7f-f1-pr170) on `docs/p7-npc-design` (`eae47dc`).
- **Owner instructions** (verbatim): "Duyệt kế hoạch P7-F", "Duyệt file và test F1", "Cho sửa tiếp F1", "Cho sửa thêm test F1", "Cho sửa 23 test", "Cho sửa lượt 3 F1", "Cho sửa lượt 3 fix-1", "Cho sửa 2 lỗi bản lưu", "Để dot merge"; and the standing approval quoted in the PR #151 entry.
- **Disclosed.** The Builder (T3) wrote all code and tests. The plan asked for End Week in the cloud not slower than `main`; it is about 0 to 3 % slower on the same towns and about 5 % with full teams, told to the owner with the G5 question. The guard bot tried `SET_POST_LEAD` only 4 times; the Tester's team run covers it. The Builder's balance town showed nothing about teams, so the Tester measured another one. Version 22 records with a few impossible values are refused here and were accepted before. This entry lives on this branch until the next roadmap PR brings it to `main`.
- **Next.** PR F2, the Barracks and all screens: Step 0 is running.

## P7-F F2 the Barracks and all team screens — PR #171 G6 (2026-12-30 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `1c407ef`. P7-F is complete.

- **What changed.** PR F2 of `docs/superpowers/plans/2026-12-28-p7f-work-slots-barracks.md`: a Barracks with an NPC in the lead takes one or two volunteers a week and trains them to soldiers in four weeks, three with Combat 70; soldiers give more Security and save lives in raids; an NPC keeps a Watch House from counting as idle. New screens: free places and what an NPC would add in the Work tab, the building team, Barracks training, one question before training is lost, and the letters. Every forecast starts from the state in which End Week finds the posts. Ruleset stays `tile-society-23`, no new save field.
- **Merge.** PR #171 (`feat/work-slots-screens`) merged under G5 at 2026-12-30T00:52:58Z (GitHub account `tanntran2000`), as a merge commit.
  - Merge commit: `1c407ef5fab1cb376277cdc62371ad4fa2e4dcab`, with parents `c1b2e54` and `90eeca4`.
  - Accepted head: `90eeca4987533ac10a1927a2631072fd5c8755bf`.
- **Trees.** The merge tree `b663f270ddfc650578e0fbfafd20ab5d15965c59` is identical to the accepted head tree `b663f270ddfc650578e0fbfafd20ab5d15965c59`.
- **Main CI.** Quality Gate run [52649672164](https://github.com/tanntran2000/Build-Settlement/actions/runs/52649672164) (push, at the merge SHA). SUCCESS:
  - unit: 6,706 tests in 270 files;
  - smoke: 777 passed (34.3 min);
  - the dependency audit reported 0 vulnerabilities.
- **Pre-merge, all at `90eeca49`.**
  - Tester (cloud): gates 1–7 exit 0, unit 6,706; full `CI=1` smoke 777/777, no retry (13.7 min, Chromium override); Barracks rules against a second calculation, 1,560 weeks; every new card and forecast against End Week, 1,248 weeks; equal to `main` without an NPC in a Barracks or Watch House.
  - Builder (TUF): gates 7/7, unit 6,706; guard bot 500 seeds × 2 difficulties × 104 weeks, 0 violations; sameness 40 seeds × 30 weeks; first download 239,244 B gzip (limit 250,000 B); End Week 26.059 ms with 100 NPCs in full teams and three training Barracks (limit 50 ms).
  - Guard bot with Barracks in training: 500 seeds × 2, 0 violations; seeds 1–250 on TUF, 251–500 in the cloud.
  - PR CI: run 52534160489 success (unit 6,706, smoke 777); claude-review success.
  - Review: Codex Cloud, thread `6b33af24-6f74-83ee-8b72-3c4ac765a0a8`. TASK-70 and TASK-71 **FAIL** (all fixed), TASK-72 **PASS** at the final head (`6edcf335`).
- **Evidence.** [`docs/verification/p7f-f2-pr171/`](https://github.com/tanntran2000/Build-Settlement/tree/9a5230d78da8b156848574ac711018adc6b0c7a0/docs/verification/p7f-f2-pr171) on `docs/p7-npc-design` (`9a5230d`).
- **Owner instructions** (verbatim): "Duyệt kế hoạch P7-F", "Duyệt file và test F2", "Nhận mức 3% cloud"; and the standing approval quoted in the PR #151 entry. The owner relayed the approval text for the merge to dot.
- **Disclosed.** The Builder (T3) wrote all product code. TASK-71 failed on a test by Claude that could not fail. The F2 brief by Claude asked for 250 seeds with Barracks in training where the plan asks for 500, and the first G5 question did not say so; dot found it and the missing seeds were played before the merge. End Week in the cloud is 1.7 to 3.1 % slower than `main` in two of three towns, accepted by the owner for this PR. Security over a year rises much (about 23 to 44 with one NPC in each building), to be watched in play. This entry lives on this branch until the next roadmap PR brings it to `main`.
- **Next.** P7-G, the crime chain, before Expedition (owner, 2026-12-30: "làm P7-G trước nhưng thêm mới các event về NTR giống như cách làm trước vào khi NPC bị bắt. Điều này cần brainstorming"). Notes: `docs/superpowers/specs/2026-12-30-p7g-crime-chain-notes.md` on `docs/p7-npc-design`.

## P7-G G1 the rules of the bandit camp, switched off — PR #172 G6 (2026-12-31 UTC)

**G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `e739191`.

- **What changed.** PR G1 of `docs/superpowers/plans/2026-12-30-p7g-crime-chain.md`: bandits can take an NPC, one announced event a week in their camp, word, scouting, ransom or attack as the Player's answer, joining the gang, coming home worn out and scarred. Nothing sexual happens to a captive. Ruleset `tile-society-24`, upgrade from 23. `NPC_CAMP.enabled` is false and there is no screen, so nothing changes for the Player yet. `"sideEffects": false` in four packages; `minimatch` 11.0.25 in the lockfile.
- **Merge.** PR #172 (`feat/camp-rules`) merged under G5 at 2026-12-31T00:34:13Z (GitHub account `tanntran2000`), as a merge commit.
  - Merge commit: `e7391919c1433bbe0f2f6e55b4f3d56c31b1d022`, with parents `1c407ef` and `206a61d`.
  - Accepted head: `206a61d1d2a629bf2b2d40ef36a1af7093787264`.
- **Trees.** The merge tree `e1d58980af0192a549f66c28a359b6a7f415fbbb` is identical to the accepted head tree `e1d58980af0192a549f66c28a359b6a7f415fbbb`.
- **Main CI.** Quality Gate run [52871470664](https://github.com/tanntran2000/Build-Settlement/actions/runs/52871470664) (push, at the merge SHA). SUCCESS:
  - unit: 6,923 tests in 289 files;
  - smoke: 777 passed (36.8 min);
  - the dependency audit reported 0 vulnerabilities.
- **Pre-merge, all at `206a61d1`.**
  - Tester (cloud): gates 1–7 exit 0, unit 6,923; full `CI=1` smoke 777/777 (20.1 min, Chromium override); random runs of camp commands, returns, grafted and damaged saves, starving towns, and the switched-off game against `main`: 0 failures.
  - Builder (TUF): gates 7/7, unit 6,923; guard bot 500 seeds × 2 difficulties × 104 weeks, ordinary 91,038 weeks and with a camp 101,755 weeks, 0 violations; sameness 3 towns × 40 seeds × 30 weeks; End Week 30.518 ms with a full camp (`main` 28.840, limit 50 ms); 100-NPC save 400,629 B; first download 248,727 B gzip (limit 250,000 B).
  - PR CI: run 52754234216 success (unit 6,923, smoke 777); claude-review success.
  - Review: Codex Cloud, thread `6b34b79a-97dc-83ee-98f5-8a1c103b60b8`. TASK-73 to TASK-76 **FAIL** (all fixed), TASK-77 **PASS** at the final head (`46609b28`).
- **Evidence.** [`docs/verification/p7g-g1-pr172/`](https://github.com/tanntran2000/Build-Settlement/tree/91b95c2aa97b6c154812b801161af22a8675acb0/docs/verification/p7g-g1-pr172) on `docs/p7-npc-design` (`91b95c2`).
- **Owner instructions** (verbatim): "Duyệt kế hoạch P7-G", "A. Đổi sang ngược đãi", "Duyệt cả gói", "Duyệt file và test G1", "Cho cập nhật minimatch trong PR #172", "Cho sửa lượt 3 G1", "Cho sửa lượt 4 G1", "Sửa lượt 5 và đặt mốc", "Nhận và để dot merge"; and the standing approval quoted in the PR #151 entry.
- **Disclosed.** The Builder (T3) wrote all product code. End Week in the cloud is 0.9 to 3.1 % slower than `main` where the plan asked for "not slower"; the owner accepted it for this PR. From TASK-77 on a fault that needs a save edited by hand and loses no original save did not block this PR (plan, point 12); none was named. Known and also on `main` before: a save with an edited `cohorts[].id` loads and stops at End Week. The guard bot never sends an NPC to lead and never sells on return; unit tests and the Tester's runs cover both. The first download has 1,273 B left; G2 starts by making room. This entry lives on this branch until the next roadmap PR brings it to `main`.
- **Next.** P7-G G2 (home again), Step 0: brief `carry-over/briefs/p7g-g2-step0-tuf.md` on `docs/codex-handoff` (`9919ff8b`).
