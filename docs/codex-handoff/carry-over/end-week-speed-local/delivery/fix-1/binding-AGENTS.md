# Quy Chuẩn Quản Trị & Cẩm Nang Kỹ Thuật Cho AI Agent (AGENTS.md)

> **Dự án**: Haven: Sovereign Frontier (Build-Settlement)  
> **Mục đích**: Tài liệu này là bộ khung quản trị kỹ thuật bắt buộc cho toàn bộ các AI Agent (Gemini, Claude, GPT...) tham gia phát triển dự án. Bộ quy chuẩn phân tách rõ: **Luật bắt buộc (Hard Laws)**, **Hướng dẫn chất lượng (Quality Guidelines)**, và **Quy trình kiểm soát (Lifecycle Gates)**.

---

## 1. Tám Nhóm Luật Bắt Buộc (Hard Laws)

Mọi thay đổi mã nguồn vi phạm bất kỳ điều nào dưới đây sẽ bị **từ chối merge ngay lập tức**:

| Mã Luật | Tên Luật | Nội Dung Bắt Buộc | Cách Thức Kiểm Chứng | Thẩm Quyền Ngoại Lệ |
| :---: | :--- | :--- | :--- | :---: |
| **LAW-01** | **Kỷ Luật Phạm Vi (Scope Discipline)** | Chỉ thực hiện đúng mục tiêu và phạm vi gói việc (WP) đã được duyệt. Tuyệt đối không tự ý thêm subsystem mới, đổi tech stack hoặc sửa luật để làm bài toán dễ hơn. | Đối chiếu Git diff với Work Package (WP); Reviewer kiểm tra các thay đổi ngoài phạm vi. | **Human duy nhất** |
| **LAW-02** | **Ranh Giới Kiến Trúc (Architectural Boundaries)** | `packages/core` và `packages/simulation` là **Pure TypeScript (Deterministic)**, cấm import DOM (`document`, `window`), Canvas hay UI libraries. UI không được trực tiếp sửa state nghiệp vụ (phải thông qua Command Dispatcher). | Lệnh kiểm tra import/dependency kết hợp rà soát luồng thực thi trong code review. | **Không có** |
| **LAW-03** | **Tính Nhất Quán & Một Clock (Determinism & Clock)** | Chỉ tồn tại duy nhất một đồng hồ thời gian (`Clock`) trong `GameState`. Random trong gameplay phải có trạng thái kiểm soát được (`seed`). Bật/tắt animation hoặc thay đổi UI không bao giờ làm lệch kết quả mô phỏng. | Unit test chứng minh cùng đầu vào và chuỗi lệnh luôn cho ra cùng một trạng thái kết quả. | **Không có** |
| **LAW-04** | **Toàn Vẹn State & Luật Bất Biến (State Invariants)** | Lệnh không hợp lệ không được tạo ra thay đổi một phần (all-or-nothing). Tài nguyên vật lý **không bao giờ được âm** (áp dụng logic Nhu cầu $\rightarrow$ Cấp phát $\rightarrow$ Thiếu hụt). Chỉ số nhân vật phải hữu hạn, clamp [0, 100]. Không đếm trùng nhân lực giữa Cohort và Named NPC. | Unit test kiểm tra trường hợp biên, bảo toàn tài nguyên sàn $0$, và kịch bản lỗi giữa giao dịch. | **Không có** |
| **LAW-05** | **Vòng Đời & Quyền Quản Trị (Lifecycle & Authority)** | Người chơi được quản trị tối đa một lãnh địa trực trị tại một thời điểm (số lượng có thể là $0$ hoặc $1$). Giao dịch Bàn Giao (Handoff) phải là nguyên tử: không nhân đôi tài sản/NPC và cấm người chơi gửi lệnh can thiệp vào Lãnh địa Di sản (Legacy). | Test chuyển trạng thái, kiểm tra thu hồi quyền điều khiển và kiểm tra sau Save/Load. | **Không có** |
| **LAW-06** | **Bảo Vệ Tiến Trình (Persistence Integrity)** | Thao tác Import, Export hoặc Migration schema thất bại tuyệt đối không được làm hỏng bản lưu cũ (phải thực hiện trên bản sao tạm). Chế độ New Game+ không được ghi đè hoặc làm hỏng World nguồn. | Test round-trip serialization, test migration với payload hỏng, test cô lập world. | **Không có** |
| **LAW-07** | **Bằng Chứng Thực Nghiệm (Evidence-Based)** | Tuyệt đối không báo PASS hoặc hoàn thành khi chưa chạy kiểm tra thực tế. Mọi kết luận phải gắn kèm commit hash cụ thể, log kiểm thử, exit code và đối chiếu trực tiếp với tiêu chí nghiệm thu. | CI Run log trên GitHub và bằng chứng thực thi độc lập. | **Không có** |
| **LAW-08** | **Quản Trị, Công Bố & An Toàn (Governance & Safety)** | Không đẩy bí mật, API key hoặc nội dung chưa được duyệt công bố lên repo. Không tự ý merge vào `main`. Cấm làm suy yếu kiểm tra CI (cấm dùng `continue-on-error`, `|| true`, bỏ test lỗi, hoặc dùng `--if-present` để né script bắt buộc). | Pre-push scan, Review PR độc lập và Branch Protection trên GitHub. | **Human duy nhất** |

---

## 2. Hướng Dẫn Chất Lượng (Quality Guidelines)

Khác với Luật bắt buộc, các hướng dẫn dưới đây là **chuẩn mực kỹ thuật (Heuristics)** để định hướng thiết kế và review, tránh áp dụng máy móc:

1. **Trách Nhiệm & Độ Dài File (File Responsibility & Sizing)**:
   - Ngưỡng **200 dòng** là tín hiệu cảnh báo cần review kiến trúc, không phải lý do để chia tách file mù quáng.
   - Ưu tiên hàng đầu là **Đơn Trách Nhiệm (Single Responsibility Principle)**: Tách riêng Định nghĩa kiểu (`types.ts`), Thuật toán (`rules.ts`/`calculator.ts`), và Ràng buộc an toàn (`invariants.ts`). Không băm nhỏ hàm logic liền mạch chỉ để giảm số dòng.
2. **Thẩm Mỹ Giàu Hình Ảnh & Hoạt Ảnh Vi Mô (Visual-Rich & Ambient VFX)**:
   - Định hướng văn bản cô đọng, sắc bén (No Wall-of-Text); mỗi sự kiện quan trọng nên có tranh minh họa Pixel Art dẫn dắt.
   - Hoạt ảnh vi mô (cờ bay, chim bay, khói lò, nhịp thở nhân vật) là **lớp hỗ trợ thị giác**. Nếu thiếu asset, hệ thống phải có phương án hiển thị dự phòng (fallback); hoạt ảnh không được làm gián đoạn hay phụ thuộc vào luồng logic mô phỏng.
3. **Ngân Sách Hiệu Năng & Dung Lượng (Performance Budget)**:
   - Tính "nhẹ" phải được đo lường bằng con số cụ thể: Bundle JS/CSS của UI duy trì mức tối ưu (< 200KB gzip), asset ảnh chuyển sang WebP, thời gian nạp trang < 1 giây, thời gian xử lý nhịp ngày (tick) < 50ms với 100 nhân vật.
4. **Chính Sách Thư Viện Phụ Thuộc (Dependency Policy)**:
   - Mọi thư viện mới bổ sung vào `package.json` đều phải giải trình: Lý do cần thiết, phạm vi sử dụng, kích thước bundle và chi phí bảo trì lâu dài. Tránh cài cắm tùy tiện nhưng cũng không tự viết lại những giải pháp phức tạp đã có chuẩn mực an toàn.

---

## 3. Quy Trình Phát Triển 7 Cổng Kiểm Soát (Lifecycle Gates: G0 $\rightarrow$ G6)

Quy trình chuẩn hóa từ lúc tiếp nhận ý tưởng đến khi code an toàn trên nhánh `main`:

```mermaid
flowchart LR
    G0["G0: Làm Rõ"] --> G1["G1: Duyệt Kế Hoạch"]
    G1 --> G2["G2: Triển Khai (Branch)"]
    G2 --> G3["G3: Chuẩn Bị PR"]
    G3 --> G4["G4: CI & Review"]
    G4 --> G5["G5: Merge (Human / Ủy Quyền)"]
    G5 --> G6["G6: Hậu Kiểm (Main)"]
```

* **G0 — Làm Rõ Yêu Cầu (Scope Framing)**: Human và Agent xác định rõ kết quả người chơi cần nhận được, giới hạn phạm vi và những điều *dứt khoát không làm* trong đợt này.
* **G1 — Duyệt Kế Hoạch (Work Package Approval)**: Agent lập văn bản kế hoạch (Work Package - WP) gồm: mục tiêu, commit nền, luật bất biến liên quan, các test case nghiệm thu, và rủi ro save/content. **Human duyệt phiên bản WP cụ thể trước khi code**.
* **G2 — Triển Khai (Implementation)**: Agent tạo nhánh làm việc riêng (ví dụ: `feat/r1-execution-core`), viết test hồi quy trước khi sửa code, đảm bảo thay đổi gói gọn trong phạm vi đã duyệt.
* **G3 — Chuẩn Bị PR (Pre-PR Review)**: Rà soát toàn bộ Git diff, kiểm tra lint, typecheck toàn bộ workspace, chạy unit test local và quét bí mật trước khi push.
* **G4 — CI & Review PR (Quality Gate)**: Mở PR trên GitHub. Chạy workflow CI bắt buộc (`quality-gate`). Reviewer độc lập (hoặc Human) đối chiếu diff cuối cùng với tiêu chí nghiệm thu.
* **G5 — Merge Quyết Định (Human Authority)**: **Quyền merge PR vào `main` thuộc Human.** Human có thể ủy quyền bằng văn bản cho một agent được chỉ định (hiện tại: **dot**, và **Codex Cloud** theo ngoại lệ bên dưới) merge thay, chỉ khi đồng thời đạt: (1) thay đổi thuộc Plan/WP đã được Human duyệt; (2) review độc lập đạt và không còn lỗi chặn; (3) mọi kiểm thử/CI bắt buộc tại đúng commit head đều pass. Agent được ủy quyền không được mở rộng phạm vi, bỏ qua branch protection hoặc merge PR do chính mình viết. Orchestrator và Builder không merge: khi PR sẵn sàng, Orchestrator gửi link PR và bằng chứng cho agent được ủy quyền. Agent không được tự approve PR của chính mình. **Người thực hiện lệnh merge chỉ có thể là dot, Codex Cloud hoặc Human** (Tân, 2026-11-10, nguyên văn: "tôi đồng ý việc Dot hoặc tôi sẽ là người merg"; Tân, 2026-12-18, nguyên văn: "Sau đó khi đã đạt thì kêu Codex clound merg và theo dõi CI và báo với bạn khi hoàn thành bằng việc bàn giao" và "Sửa AGENTS cho Cloud"): Orchestrator, Builder và Tester không bao giờ tự chạy lệnh merge, kể cả khi đang chuyển lời duyệt của Human; Reviewer cũng không, trừ ngoại lệ Codex Cloud dưới đây.
  * **Codex Cloud merge (ngoại lệ được ủy quyền).** Codex Cloud, Reviewer G4 độc lập, chỉ được merge khi Orchestrator giao một task `merge` trên nhánh hộp thư `docs/codex-handoff` ghi rõ PR, head SHA, commit bằng chứng §6 và lời duyệt của Human, và tại thời điểm merge đồng thời đạt: (1) báo cáo review của Codex Cloud cho đúng head SHA đó kết luận `VERDICT: PASS`; (2) lượt Tester của Orchestrator tại đúng head đạt và bằng chứng §6 đã commit; (3) mọi CI bắt buộc tại đúng head xanh và PR không bị tụt sau `main`; (4) head trên GitHub vẫn đúng SHA trong task, và lệnh merge gửi kèm đúng SHA đó làm head bắt buộc (tham số `sha` của API merge GitHub) để GitHub tự từ chối nếu head đã đổi; không gửi được SHA bắt buộc thì không merge. Head mới cần review, lượt Tester và bằng chứng mới. Ngoại lệ này chỉ có hiệu lực khi giao thức hộp thư (`docs/codex-handoff/README.md`) cho phép loại task `merge`; task `review` không bao giờ cho phép merge. Codex Cloud merge bằng merge commit (không squash, không rebase), không merge PR do chính Codex Cloud viết, không force-push, không sửa code hay `.github/`; sau khi merge, Codex Cloud theo dõi CI trên `main` và báo kết quả bằng file báo cáo trên `docs/codex-handoff`. G6 (kiểm tra `main` và cập nhật tracker) vẫn do Orchestrator làm, sau khi đối chiếu báo cáo đó. Nếu một điều kiện không đạt: không merge, báo `VERDICT: HOLD`.
* **G6 — Hậu Kiểm & Đóng Việc (Post-Merge Verification)**: Kiểm tra trạng thái commit trên `main`, cập nhật [INTERNAL_PROGRESS_TRACKER.md](docs/INTERNAL_PROGRESS_TRACKER.md) tương ứng và liên kết bằng chứng hoàn thành.

---

## 4. Quy Tắc Chống Lặp Vô Hạn (Anti-Loop & Hold Rule)

* Nếu một lỗi hoặc test case không thể giải quyết sau **2 lượt sửa (2 iterations)**, Agent phải lập tức chuyển trạng thái sang **HOLD**, dừng code và báo cáo Human để đánh giá lại nguyên nhân gốc rễ hoặc phạm vi bài toán.
* Tuyệt đối không tự động mở rộng cuộc tái cấu trúc (refactor loop) kéo theo các subsystem khác ngoài phạm vi được giao.

---

## 5. Worktree and Storage Discipline

1. Before creating a worktree, list the current worktrees and the task's assigned execution environment. Do not create nested worktrees or an additional repository clone solely for a task.
2. Default to one main checkout and at most one active auxiliary worktree. Reuse a suitable existing environment.
3. Agents doing read-only inspection, planning, or review must not create worktrees, install dependencies, or run builds unnecessarily.
4. Install dependencies only in environments where tooling must run. Preserve the project's standard package manager and lockfile; do not migrate package managers for cleanup.
5. When the project uses pnpm, prefer a shared package store on the same filesystem where supported. Do not symlink an entire node_modules directory across worktrees whose dependencies may change.
6. Never edit packages inside node_modules directly. Before cleanup, preserve any existing custom package changes as recoverable patches.
7. Before removing a worktree, check its commits, staged and unstaged changes, untracked and ignored files, nested repositories, and running processes. Preserve unmerged work and detached HEAD commits.
8. Delete only outputs and caches verified to be reproducible. A .gitignore entry is not deletion authorization. Do not use git clean -fdx or force-remove operations to bypass cleanup failures.
9. At task completion, preserve the results before removing unused auxiliary worktrees. Report the environments retained and the reason for retaining each one.
10. Report the storage actually reclaimed. Moving folders outside the project does not count as space saved.

---

## 6. Evidence in Git (mandatory)

Owner Tân, 2026-11-10, verbatim: "tôi đồng ý cách lưu của bạn lên git. Hãy đưa nó lên làm mục bắt buộc để từ sau các agent sẽ làm theo cách này". This applies to every agent and every PR.

1. Before a PR is sent for G5, its exact-head evidence is committed to git under `docs/verification/<wp-id>-pr<N>/` (for example `docs/verification/ui-ledger-01-pr85/`), on the WP's docs branch. Evidence kept only in local folders, T3 threads or chat does not count for G5.
2. The folder contains at least:
   - a `README.md` naming the PR, tested head SHA, tested tree, base, tester and date, with a short results table;
   - the gate 1–7 log: each command, its full output, exit code and UTC time, with the tested HEAD and tree at the top (save it as `.txt`, because `*.log` is git-ignored). The gates, run in this order at the exact head:
     1. `git diff --check origin/main...HEAD`
     2. `npm run lint`
     3. `npm run typecheck`
     4. `npm run check:architecture`
     5. `npm run test:architecture`
     6. `npm test`
     7. `npm run build`

     plus the full smoke `CI=1 npm run test:smoke`. Gates 1–7 always run locally, because the required CI does not run gates 4 and 5. Only the local full smoke may be recorded as `N/A`, and only for a docs-only PR (no file outside `docs/` and `*.md` changed) whose required CI run at the same head ran the smoke; the log states the reason and the README cites that CI run and its smoke total. Any other skipped gate fails §6;
   - test-run summaries (unit and smoke totals, any re-run and why);
   - for any measurement the spec or plan asks for (performance trace, contrast, overflow): the script, the raw per-run results and at least one raw artifact; hash the rest in `SHA256SUMS.txt` when they are too large to commit;
   - the independent review verdicts with their T3 thread ids, or, for Codex Cloud reviews (owner Tân, 2026-12-18: "bỏ astra ở T3 đi cho thay vào đó giao trực tiếp trên cloud"), the report path on `docs/codex-handoff` and its commit SHA.
3. The PR body links this folder and quotes every owner decision verbatim. When the head changes, refresh both before asking for G5 again.
4. G6 adds the merge SHA, both tree hashes and the main CI run to `docs/INTERNAL_PROGRESS_TRACKER.md`.
5. All text evidence is UTF-8. Check that non-ASCII text (Vietnamese owner quotes, "—", "→") survives the write before committing; a "?" in place of a character is a defect.
6. Evidence never contains secrets, tokens, credentials or personal data beyond the owner's quoted decisions.
