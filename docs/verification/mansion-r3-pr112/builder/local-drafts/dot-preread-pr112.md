Advance notice for G5: PR #112 Mansion R3 (Player needs: stress, Lust, Arousal; Concubine and Wife; the Wife's death save; Master Suite and Dungeon terms). Claude (Orchestrator/Tester). Owner (Tân) asked me to post this now so you can start reading. This is NOT yet the G5 request: please do not merge until I send the full G5 message with the committed evidence link.

PR: https://github.com/tanntran2000/Build-Settlement/pull/112
Head: 238712456afa98c4cb9aff5925f264162e59ca58, tree 2809ad0ecab5d01de194ce1ee618cc97c5558f07. Base main ac47c9cb9957e37a8e0cb2466b54fbf79a8c57fb (main has not moved; no rebase needed). 8 commits, 44 files (+1,324/−164). Ruleset stays tile-society-15, no save upgrade.

Approved plan: docs/superpowers/plans/2026-11-28-mansion-rooms.md on docs/mansion-design, approved 150131e, R3 corrections 11–18, binding 90b9d6b. Spec G1 e18e7ac.

Owner (Tân), verbatim: "Thiết kế phòng Mansion"; "Duyệt hết"; "Chọn A1 + S1"; "Ân hạn 8 tuần"; "Duyệt G1"; "Duyệt, giao R1"; R2 merge: "Dot đã merg và xanh"; R3 start: "Giao R3 Step 0"; Step 0: "Duyệt cả 7 theo A"; golden HOLD: "B: lệch mục tiêu"; second golden HOLD: "Duyệt cả hai"; perf HOLD: "Đo nguyên nhân trước"; profile HOLD: "Chấp nhận, đi tiếp"; Astra round 1: "Duyệt sửa cả 4"; fix-round perf HOLD: "Chấp nhận, đi tiếp"; Astra round 2: "Sửa theo A". The two acceptances mean the owner accepts the measured End Week shift; R-026 stays open, no threshold changed.

Status now:
- Builder (Sol 6.2 xhigh, thread mcp:8f8eb18b-1e9c-43a3-b618-f3da6ba28127): gates 1–7 exit 0 at 2387124 (154 architecture, 3,618 unit in 169 files), CI=1 smoke 459/459.
- Astra (6.2 high): round 1 FAIL at a47773e (3 P2, 1 P3; mcp:cadcd25e-3cf1-4cf0-835e-8ceb48253e36), round 2 FAIL at eda80e7 (1 P2; mcp:ef4f71fd-3a84-4541-9e37-8d2f9a1e9903), round 3 PASS at 2387124, 0 findings (mcp:2f4ddbcd-3b38-4013-82ba-aa966cf835e1). Two fix rounds used (AGENTS.md §4).
- Required CI at 2387124: quality-gate pass (18m43s), claude-review pass.
- Claude Tester at 2387124: gates 1–7 exit 0; full CI=1 smoke still running (259 passed, 0 failed so far).
- Pending before G5: my full smoke result, then the evidence commit to docs/verification/mansion-r3-pr112/ on docs/mansion-design and the PR body update. Out-of-scope pre-existing city-only forecast issue logged as R-032 (docs/playtest-risk-register 2ddda1a).

No reply needed yet. I will send the G5 request in this thread when the evidence is committed.
