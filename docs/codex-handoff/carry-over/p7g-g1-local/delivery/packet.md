# P7-G G1 delivery

**Changed assertions / expected values:** các file test/spec hiện hữu không có assertion hoặc expected chỉnh thêm sau Step 0. Thêm 11 regression cases; oracle P1 thay đúng Clarification7. Toàn bộ old/new đã duyệt vẫn ở [Step 0](../step-0/changed-assertions.md).

| Existing assertion / oracle | Old | New | Authority |
|---|---|---|---|
| Existing test/spec assertions after accepted trial | — | Không đổi | Brief point5 |
| guard-bot/properties.ts, checkNtrInvariants | leader lane được miễn kiểm tra nguồn | leader chỉ được phép khi raiders non-null; nếu không trả P1 | Clarification7; new negative/positive regression tests |

| Data text | Old (accepted trial) | Approved / applied |
|---|---|---|
| sold | There was no place for {name}. She was sold at half her value. | {name} was sold at half her value. |
| nextMen | His men plan another day of hard labour for {name} next week. | His men plan a day of hard labour for {name} next week. |
| guardedMissing | The warned resident had already left; nobody was taken. | She had already left. Nobody was taken. |

Base **1c407ef5fab1cb376277cdc62371ad4fa2e4dcab**. Head **a4d0f55691c0b0b48cb0a9f82e8d44359d90ad2d**, tree **adc0324fcc3d323a202fc4ace5f859dc0d205933**. Branch **feat/camp-rules**; trial branch giữ nguyên tại 4ba877d7. Approval/Clarifications 1–7: plan **cd98444a466f39e80b8bf7890fdef89119718b5f**, Tân: “Duyệt file và test G1”. [Commits](commits.txt) có toàn lịch sử từ base; release thêm c452275f → 1ca24bcb → 752df308 → a4d0f556. Push status ở [push.txt](push.txt); không mở PR.

| Point | RED | GREEN / commit |
|---|---|---|
| isWornOut | 6 cases fail before export exists | 6/6; core GREEN 87/87; 1ca24bcb |
| Exact text | 3 exact strings fail against accepted trial | 3/3; 1ca24bcb |
| leader provenance | null-raiders lane wrongly accepted; positive control passes | 2/2; simulation GREEN 64/64; 752df308 |
| Four package flags | No extra RED required by brief | sole flag verified per file; all gates/browser; a4d0f556 |

RED tổng 10 failed / 1 passed, được chạy trước product edit rồi commit c452275f. [RED/GREEN](red-green.txt). isWornOut là leaf core/camp helper, thay đủ 8 predicate ở core/simulation; import-cycle gate xanh. Chỉ thêm sideEffects:false vào bốn package; [JSON comparison](package-flags.txt) xác nhận không có thay đổi khác trong các file ấy, lockfile và dependency không đổi. Không đổi số hoặc luật gameplay.

| Final-head gate | Result |
|---|---|
| 1–7, tuần tự | diff, lint, typecheck, check:architecture, test:architecture, unit, build: tất cả exit 0 |
| Unit | 284 files, 6857/6857; không skip, không nới timeout |
| Architecture | 154/154 architecture tests; no import cycles/violations |
| Browser | 12 spec được yêu cầu, CI=1, normal UI build, trace off: 162/162, exit 0; không chạy full smoke trên TUF |

[Gate exits](gate-exits.tsv), [short logs](checks.txt), [browser](browser.txt). [Gate lines](gate-lines.md) chép nguyên văn từng dòng G1.1–G1.5 và gắn test chứng minh. OPEN duy nhất ở gate before G5: cloud End Week comparison và full smoke tại exact final head do Tester chạy sau push; kết quả trial cũ không thay thế chúng.

| Bot mode | Games | Actual weeks | Fallen | Violations | Kidnaps | Answers | Attack won/lost | Ransoms | Joined/sold |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ordinary | 1000 | 91038 | 294 | 0 | 0 | 0 | 0/0 | 0 | 0/0 |
| camp | 1000 | 101752 | 84 | 0 | 28 | 3931 | 377/594 | 536 | 134/0 |

Mỗi mode: 500 seeds ×2 difficulties ×104 requested weeks; mọi game không fallen đều đủ104 tuần. [Ranges, per-game rows, shard exits và counts](bots/summary.tsv); [command tried/accepted](bots/commands.tsv), [method](bots/method.txt). Kidnaps không đếm captive dựng sẵn hoặc attack leader captured; leaderCaptured có cột riêng. Không đếm hai lần unfrozen refusal probe. Ordinary dùng enabled:false; camp chỉ bật switch trong fixture bundle. Tất cả bundle footer đúng head/tree.

**People/NPC random:** 200 towns, 24512 tracked commands, 856 forced raids, 1034 deaths, 528 recorded departures, 0 automatic-release activities. Sau từng command/End Week: guards+recruits+soldiers=workers, sent≤present, population=opening+arrivals−deaths; mỗi initial NPC có đúng một nơi live/held/recorded departure. Planning save/load theo từng tracked command. Accepted mix: attacks=177, closures=1201, replacements=1003, workerReleaseCommands=506, workersFreed=1942. [Summary](random-summary.tsv), [run](random-run.txt), [towns](random-towns.tsv). Command release được đếm riêng; force-release/debt policy còn có camp-work unit coverage.

**Switched off:** 40 seeds ×30 weeks cho empty, Mansion và Hall =3600 weeks /7200 commands; toàn bộ old state/report bytes bằng main sau bỏ camp/raiders và ruleset label. [Proof](switch-parity.txt), [final-head run](parity-run.txt).

**Timing chạy một mình:** 100 NPC tổng (96 live +4 held, hai joined/hai chưa joined), full camp, ba Barracks; warm10 rồi60 sample luân phiên; clone đầu vào ngoài timer, dispatcher cloning vẫn trong timer. Main median **27.267 ms**, G1 **26.826 ms**; p95 30.790/29.693 ms. [Raw](end-week-raw.tsv), [budget](budget.tsv), [run](budget-run.txt). Save **400629 B** ≤1048576. First download **247756 B** <248500, margin 744 B; so supplied main baseline239244 B: +8512 B. [Eager JS/CSS gzip files](first-download-files.tsv). Browser first-download spec cũng xanh.

**Scope/size:** 166 files so base; 16 release files +67/−12 lines so accepted trial. [Full files vs approved files.tsv](files.tsv), [release files](release-files.tsv), [seven extra files and authority](additional-files.md), [changed lines](changed-lines.tsv). Base→head không JSON: +1867/−352=2219 lines. Theo Clarification1 giữ một PR. Không tạo fixture/golden mới trong release; current24 fixtures đã duyệt giữ nguyên.

# Gate lines nguyên văn

Nguồn plan cd98444a466f39e80b8bf7890fdef89119718b5f. Các dòng checkbox giữ nguyên văn, không tự đánh dấu điều còn mở.

### Task G1.1: state, data, upgrade

- [ ] RED: a v23 save with 100 NPCs loads with `camp` = `emptyCamp()` and `raiders` null; a v23 save with an own `camp` is refused and its text stays; an NPC in both lists, three held who have not joined, scouting 4, more soldiers sent than the Barracks has, and a held NPC without a profile are each refused; 30 weeks without anyone in a Retainers' Hall equal `main`.

Evidence: packages/persistence/src/__tests__/camp-state.test.ts (100-NPC v23 upgrade, own camp/raiders, malformed duplicate/profile/three-held/scouting/sent); camp-damage.test.ts; camp-v03.test.ts. 30-week equality: switch-parity.txt (40 seeds each empty/Mansion/Hall). GREEN: final 6857 unit tests and commit b96afaff.

- [ ] GREEN, run, commit.

Evidence: packages/persistence/src/__tests__/camp-state.test.ts (100-NPC v23 upgrade, own camp/raiders, malformed duplicate/profile/three-held/scouting/sent); camp-damage.test.ts; camp-v03.test.ts. 30-week equality: switch-parity.txt (40 seeds each empty/Mansion/Hall). GREEN: final 6857 unit tests and commit b96afaff.

### Task G1.2: she is taken

- [ ] RED: `kidnapPercent(20, 40)` is 4, `(0, 100)` is 1, `(100, 0)` is 10; guarded, moved to the Mansion or posted in the Barracks she stays; taken, her post has the best helper as lead, her items are in storage, her bed is counted, her wage is not paid; each open card of Review Focus 1 is closed; nobody is planned while the gang is quiet, before week 12, or while `enabled` is false.

Evidence: packages/simulation/src/__tests__/camp-taken.test.ts (chance table, zero draw gates, guard/safety, all open cards, helper/items/bed/wages, cap/proof); camp-reservations.test.ts. GREEN: final unit gate and commit 2df8dfdd.

- [ ] GREEN, run, commit.

Evidence: packages/simulation/src/__tests__/camp-taken.test.ts (chance table, zero draw gates, guard/safety, all open cards, helper/items/bed/wages, cap/proof); camp-reservations.test.ts. GREEN: final unit gate and commit 2df8dfdd.

### Task G1.3: a week in the camp

- [ ] RED: `holdRise(39)` is 8, `(40)` is 6, `(70)` is 4; word takes 6 from the hold and 2 from the lane, never below Core; a week of `men` gives hold 12, Stress 20 and one bruise and one scar, the fourth adds no scar; no camp event changes Lust, Arousal, Sex-exp, any body part or its record; three scars take 15 from Beauty in her price and on her sheet; `slip` only from a relationship of 60; the event that runs is the one announced a week before; at hold 100 she has joined and her bed is free; with one joined the chance of a crime event is 5 points higher.

Evidence: packages/simulation/src/__tests__/camp-held.test.ts (rise, word/Core, men/scars, protected stats, slip, announced court, joined bed, crime); packages/ui/src/__tests__/camp-beauty.test.ts (price/sheet). GREEN: final unit gate and commit 0a596b62.

- [ ] GREEN, run, commit.

Evidence: packages/simulation/src/__tests__/camp-held.test.ts (rise, word/Core, men/scars, protected stats, slip, announced court, joined bed, crime); packages/ui/src/__tests__/camp-beauty.test.ts (price/sheet). GREEN: final unit gate and commit 0a596b62.

### Task G1.4: the rescue and the ransom

- [ ] RED: at Crime 20, 4 guards give 26 %, 4 trained 42 %, 8 trained 74 %, at Crime 60 with three scoutings 40, 56 and 88 %; combat 80 adds 15; won at 74 % costs 1 less the lives saved; lost with 8 sent costs 4 less 2; the workers, garrison, workforce and population add up after both; soldiers who are out do not count in Security or in a raid of that week; a lost attack sets scouting to 0; the NPC who led comes home with Stress 100 or is held; after a ransom she is home with her hold and strength is 3 higher, 4 weeks later 2; who had joined comes back with Trust 5, hold 70 and a relationship from the start; without a bed she is sold for half; mistreated once, she works again in her third week at home and not before; `SOLDIERS_OUT` for the three city commands.

Evidence: packages/simulation/src/__tests__/camp-rescue.test.ts (six rescue rows, combat/losses, population, away upkeep/Security/raid, scout reset, ransom fade, joined return, no-bed sale, recovery, SOLDIERS_OUT); camp-work.test.ts (leader outcomes, absent work); camp-sale-markets.test.ts; camp-reservations.test.ts. GREEN: final unit gate and commit 0350b6e0.

- [ ] GREEN, run, commit.

Evidence: packages/simulation/src/__tests__/camp-rescue.test.ts (six rescue rows, combat/losses, population, away upkeep/Security/raid, scout reset, ransom fade, joined return, no-bed sale, recovery, SOLDIERS_OUT); camp-work.test.ts (leader outcomes, absent work); camp-sale-markets.test.ts; camp-reservations.test.ts. GREEN: final unit gate and commit 0350b6e0.

### Task G1.5: bot and proof

- [ ] The guard bot knows `CAMP_GUARD` and `CAMP_ANSWER`; `GUARD_BOT_CAMP=1` starts with a held NPC, a Barracks and `enabled` true. The ordinary bot keeps every draw.

Evidence: packages/simulation/src/__tests__/camp-guard-bot.test.ts (prepared start, ordinary command pool, 20-week property run, report losses); camp-guard-provenance.test.ts; guard-bot.test.ts; bots/*.tsv, switch-parity.txt and budget.tsv at final head. OPEN: cloud End Week comparison at this exact final head is assigned to the cloud Tester after push; earlier cloud trial is not final-head evidence.

- [ ] **Before G5, at the exact final head:** ordinary bot 500 seeds × 2 difficulties × 104 weeks; camp bot 500 seeds × 2 × 104 weeks; sameness 40 seeds × 30 weeks against `main`; End Week on TUF and in the cloud against `main`; save size; first download.

Evidence: packages/simulation/src/__tests__/camp-guard-bot.test.ts (prepared start, ordinary command pool, 20-week property run, report losses); camp-guard-provenance.test.ts; guard-bot.test.ts; bots/*.tsv, switch-parity.txt and budget.tsv at final head. OPEN: cloud End Week comparison at this exact final head is assigned to the cloud Tester after push; earlier cloud trial is not final-head evidence.


**Choices / helper errors:** không có choice gameplay mới hoặc câu hỏi owner còn chặn G1. Inspection gặp literal wildcard PowerShell ở hai lệnh rg và hai lần đọc log/state tùy chọn chưa tồn tại; sửa cách tìm bằng rg -g, đọc log đúng nguồn và tạo file checkpoint. Bot tạm dừng ở1292 completed games vì helper rename checkpoint bị EPERM trên Windows, không có game/property failure. Dùng đúng ngoại lệ sửa script một lần của brief: append-only journal, giữ1292 completed games/counters đã đối chiếu và chạy lại các game dở từ seed; [recovery evidence](helper-recovery.txt). Bản chạy gốc giữ nguyên; tổng cuối chỉ đếm mỗi whole game một lần, không gồm partial attempt bị ngắt. Không sửa product/test để vượt lỗi. Nội dung G1 không có hành vi tình dục với captive; men's line chỉ nói hard labour/hunger. Mọi tuning còn TRIAL; Money/pace và audit Step0 đã được chấp nhận, không đoán lại kết quả ấy từ release này.

**Preservation:** [hashes](preservation.txt) xác nhận hold-1, hold-2 và step-0 giữ nguyên. Worktree p6c-c1 giữ vì branch delivery; không thêm/xóa worktree, storage reclaimed0 B. Không merge hoặc mở PR. Packet không chứa email, machine path, secret, trace, full JSON test report hoặc file>5MB; SHA256SUMS LF không BOM.

Next action (1 phút): Orchestrator nhận packet và chạy Tester cloud trên pushed head trước khi mở PR.
