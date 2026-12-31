# P7-G G1 (the rules of the bandit camp, switched off): PR #172 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/172 (`feat/camp-rules` → `main`)
- **Tested head:** `206a61d1d2a629bf2b2d40ef36a1af7093787264`
- **Tested tree:** `e1d58980af0192a549f66c28a359b6a7f415fbbb`
- **Base:** `main` `1c407ef5fab1cb376277cdc62371ad4fa2e4dcab` (P7-F F2 #171 merged). 175 files, +2,462 / −379.
- **Scope:** the state, data, commands and End Week of the camp, the save upgrade 23 → 24, and the guard bot. `NPC_CAMP.enabled` is false in the shipped data and there is no screen, so nothing changes for the Player yet.
- **Plan:** `docs/superpowers/plans/2026-12-30-p7g-crime-chain.md` at `931143c3`, section "PR G1", points 1 to 12.
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC. The Builder wrote all product code.
- **Date:** 2026-12-30 and 2026-12-31 (UTC)

## Results at the tested head `206a61d1`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-206a61d1.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0 | same |
| 6. `npm test` | exit 0, 6,923 / 6,923 tests in 289 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke | exit 0, 777 / 777, 20.1 min | `tester/cloud-smoke-206a61d1.txt` |
| Required CI (Quality Gate CI) | success, run 52754234216: unit 6,923 / 6,923, smoke 777 / 777 (25.9 min), 0 vulnerabilities | `ci-quality-gate-52754234216.txt` |
| claude-review check | success at this head, run 52754234195 | GitHub Actions |
| Builder on TUF | gates 1–7 exit 0, 6,923 / 6,923 unit and 154 / 154 architecture tests; no smoke on TUF | `builder/packet.md`, `builder/gate-exits.tsv`, `builder/checks.txt` |

The cloud smoke differs from the repo config in a Chromium override (`tester/pw-cloud.config.ts`) and the number of workers. The required CI runs the repo config.

## The gate list of the plan (G1.5), all at `206a61d1`

| Plan | Result | Source |
|---|---|---|
| Ordinary bot, 500 seeds × 2 difficulties × 104 weeks | 1,000 games, 91,038 weeks played (a town that falls ends its game: 294), 0 violations, 0 execution errors | `builder/` |
| Camp bot, 500 seeds × 2 × 104 weeks | 1,000 games, 101,755 weeks played (83 fell), 0 violations, 0 execution errors; 3,969 answers, 369 attacks won, 608 lost, 544 ransoms, 28 new kidnaps, 134 joined the gang. **No sale and no captured leader occurred**, see below | `builder/` |
| Sameness, 40 seeds × 30 weeks against `main` | 3 towns × 40 seeds × 30 weeks = 3,600 weeks, state and report equal, 0 differences | `builder/` |
| End Week on TUF against `main` (median below 50 ms) | median 30.518 ms with a full camp, `main` 28.840 ms (+1.7 ms, one process of 60 weeks each); 95th percentile 35.6 and 34.8 ms | `builder/` |
| End Week in the cloud against `main` (not slower) | **slightly slower: +0.9 to +3.1 %** (0.3 to 1.1 ms), see below | `tester/timing/` |
| Save with 100 NPCs, at most 1,048,576 B | 400,629 B (4 of the 100 are held), loads back equal | `builder/` |
| First download below 250,000 B gzip | 248,727 B in the cloud; TUF the same | `tester/first-download-206a61d1.txt`, `builder/` |

### Notes on the TUF runs

- The PC lost its connection at about 13:30Z on 2026-12-30 and cut the bots off after 609 games. Those games are not counted. Both bots started again from seed 0 at 23:13Z. The sameness run and the download were finished before that, at the same head, and stay.
- The bots sold no returning NPC and had no captured leader: the bot never sends an NPC to lead. Those cases are covered by unit tests (`camp-rescue.test.ts`, `camp-work.test.ts`) and by the Tester's runs of the starving towns: 62 attacks led by an NPC, 19 leaders captured, 6 returning NPCs sold, nobody lost (`tester/random/results/lead-count.txt`).
- End Week was measured after every other run had stopped (`builder/idle-preflight.txt`). At the first head of the PR, `a4d0f556`, the same measurement gave 26.826 ms against 27.267 ms, so one pair of single processes does not settle a difference this small.
- The Tester recomputed the bot totals and the timing medians from the raw rows, and checked every line of `builder/SHA256SUMS.txt`.

### End Week in the cloud

The host was noisy that day. Rule, set after try 1 and before the others: a try counts only when `main` and its own copy differ by at most 1.5 % in all three towns. Every try is kept. From try 2 on each process also gives its 10th percentile, because noise of the host only adds time; this was fixed in the script before try 2.

| Try | Estimate | `main` against its copy (guild, city, full teams) | G1 against `main` | Counts |
|---|---|---|---|---|
| 1, 10 processes | median | +11.9, −8.5, −4.5 % | +6.4, −7.1, +2.1 % | no |
| 2, 40 processes | median | −0.9, +3.4, +1.1 % | +3.0, +5.9, −2.2 % | no |
| 2, 40 processes | 10th percentile | −0.5, +1.1, −1.3 % | **+3.1, +2.0, +1.6 %** | yes |
| 3, 40 processes | median | −0.1, −0.5, −1.5 % (just over) | +1.9, −0.1, +0.7 % | no |
| 3, 40 processes | 10th percentile | +0.4, +0.1, −0.5 % | **+2.0, +1.1, +0.9 %** | yes |

## Random runs of the Tester (`tester/random/`)

The engines are bundled from the product source (`results/engine-hash.txt`). The camp is switched on by one word in the data (`results/camp-on.diff`).

| Check | Result | Source |
|---|---|---|
| Every command in every situation of a camp: scene, refusal, notice, confrontation, robbery, meeting, no action points | 799 states, 56,731 commands, 0 execution errors, every following End Week runs | `results/m*.txt` |
| Played games with a captive, her return, bonds, names, the Master Suite, saved and loaded each week | 2,400 weeks, 679 returns, 0 failures | `results/w*.txt` |
| Records of one played game put into the save of another: whatever loads must play on | 15,616 tried, 4,334 loaded, 34,896 commands, 0 failures | `results/g1*.txt` |
| One damaged value anywhere in a save with a camp: whatever loads must play on | 32,129 tried, 3,874 loaded, 0 failures | `results/r*.txt`, `results/a*.txt` |
| Switched off, the bot's own commands against `main` | 168 weeks, 943 accepted commands, 0 different; 156 saves of `main` upgrade to the same game | `results/p*.txt` |
| Starving towns with soldiers out | 540 weeks, 230 attacks, 2,184 saves loaded back, 0 real failures | `results/s*.txt` |

The run of the starving towns prints `LEADER RESTED` three times and counts it as `fail`. It is a wrong expectation of the script: the week's own plan of that NPC was `rest`, and her ordinary weekly life runs beside the attack (plan, point 5). The method of the third row finds all three faults of TASK-76 on the code before fix-4.

## Earlier heads

| Head | Tester | Then |
|---|---|---|
| `a4d0f556` | gates 7 / 7, unit 6,857, smoke 777 / 777 | TASK-73 FAIL → fix-1, fix-1b |
| `fc744c53` | gates 7 / 7 | TASK-74 FAIL → fix-2 |
| `9b7267f2` | gates 7 / 7, unit 6,909; smoke stopped, no result | TASK-75 FAIL → fix-3 |
| `741ece32` | gates 7 / 7, unit 6,916; smoke stopped, no result | TASK-76 FAIL → fix-4 |

Nothing measured there is counted above.

## Independent review

Codex Cloud, one thread for PR #172: `6b34b79a-97dc-83ee-98f5-8a1c103b60b8`. Reports and answers are on `docs/codex-handoff`.

| Round | Head | Report | Verdict |
|---|---|---|---|
| TASK-73 | `a4d0f556` | `reports/TASK-73.md` at `6773aef4` | FAIL, eight findings; fixed in fix-1 |
| TASK-74 | `fc744c53` | `reports/TASK-74.md` at `ac7c4b66` | FAIL, one new finding and a rest of finding 7; fixed in fix-2 |
| TASK-75 | `9b7267f2` | `reports/TASK-75.md` at `75b9b2ea` | FAIL, two findings; fixed in fix-3 |
| TASK-76 | `741ece32` | `reports/TASK-76.md` at `e167cda3` | FAIL, three findings, all only in edited saves; fixed in fix-4 |
| TASK-77 | `206a61d1` | `reports/TASK-77.md` at `46609b28` | **PASS**, no finding and none written down for later |

**The bar of TASK-77.** For this PR the owner decided that a fault blocks when ordinary play can reach it or when it loses or damages a save. A fault that needs a save edited by hand and loses no original save is written down for later (plan, point 12). TASK-77 named none of that kind.

The reviewer did not run the full unit suite, the browser smoke, the deep bots or the timing. The rows above cover those.

**Known and left as is, also on `main`:** a save whose `cohorts[].id` was edited by hand loads and then stops at End Week.

## Owner decisions (Tân, verbatim)

- "A. Tách làm hai"; "A. Bắt được khi thắng"; "Duyệt khung P7-G"; "Duyệt spec P7-G"; "Duyệt kế hoạch P7-G"
- "A. Đổi sang ngược đãi"; "Duyệt cả gói" (plain mistreatment only, no sexual content in the camp)
- "Duyệt file và test G1" (files, changed existing tests, texts, one PR, points 1 to 7)
- "Cho cập nhật minimatch trong PR #172" (lockfile only, a development dependency)
- "Cho sửa lượt 3 G1"; "Cho sửa lượt 4 G1"; "Sửa lượt 5 và đặt mốc" (each after a HOLD under AGENTS §4)
- "Nhận và để dot merge" (2026-12-31, the answer to: accept End Week 0.9 to 3.1 % slower than `main` in the cloud and let dot merge PR #172)
- Standing approval for routine steps: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định"

## Merge

G5 by dot or Tân, as a merge commit (ruleset "Protect Main"). No merge task goes to Codex Cloud.
