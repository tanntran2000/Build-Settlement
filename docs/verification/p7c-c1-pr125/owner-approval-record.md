# P7-C PR C1 (#125): owner approvals

Owner: Tân. Every quote is verbatim, in the order given (2026-12-07 to 2026-12-08), as chosen in Claude's question dialogs or typed in chat. No message from dot, Codex, Astra or a bot is treated as owner approval.

| # | Quote | Decision |
|---:|---|---|
| 1 | "Duyệt P7-C" | Spec G1 (`75bee8f`) |
| 2 | "Duyệt, giao C1" | Plan approved (`5b7bae0`), C1 handed to the Builder |
| 3 | "Duyệt cả 8 (Recommended)" | Step 0 decisions → Correction 1 (`98d268a`) |
| 4 | "Làm tiếp + luật patch (Recommended)" | Builder patch rule: one re-read and retry per file, a second failure is a HOLD |
| 5 | "Sửa fixture rồi GREEN (Recommended)" | RED/GREEN fixture HOLD |
| 6 | "Sửa test rồi làm tiếp (Recommended)" | GREEN test HOLD |
| 7 | "Chuyển test đúng package (Recommended)" | Correction 2 (`71af311`) |
| 8 | "Defer forecast until C1.2 (Recommended)" | Forecast parity check deferred to C1.2 |
| 9 | "Builder viết lại setup (Recommended)" | GREEN setup HOLD |
| 10 | "Ở máy, gửi lại Builder" | Builder run resent on this machine |
| 11 | "Cho đo thêm rồi quyết (Recommended)" | More tick measurement before deciding |
| 12 | "Tăng timeout test (Recommended)" | 100-NPC determinism test timeout 120,000 → 600,000 ms (`f82ad74`) |
| 13 | "Bổ sung allowlist, sửa test (Recommended)" | Runner allowlist addition and test fix |
| 14 | "Builder sửa ngay (Recommended)" | NPC action advertised only with NPCs (`f82ad74`) |
| 15 | "mấy phần hiệu năng nên để làm sau sau khi tổng hợp xong và đầy đủ hết thông tin rồi làm 1 lần giờ tiếp tục build mới đi" | Performance work deferred to one later pass |
| 16 | "Chấp nhận, ghi vào đợt hiệu năng (Recommended)" | Tick numbers accepted, logged for the performance pass |
| 17 | "Builder sửa cả 2 (Recommended)" | Astra round 1 P1 + P2 → Correction 3 (`00d0a4a`) |
| 18 | "Làm tiếp theo luật patch (Recommended)" | HOLD 9 released under rule 4 |
| 19 | "Tăng timeout test đó (Recommended)" | HOLD 10: 60,000 ms for the 100-NPC import round-trip test only (`d283e53`) |
| 20 | "Tăng timeout test đó rồi chạy lại" | HOLD 11: 180,000 ms for "fulfillment states match strip and report" only, then full rerun (`00e8edb`) |
| 21 | "giữ gói miễn phí, kiểm tra tay khi G5" | Repo private on the free plan; G5 merger checks CI and up-to-date by hand |
