HEADROOM-01 Builder: Step 0 HOLD 1 released by the owner. Finish Step 0 only (no commit, push, PR or merge).

Owner (Tân), verbatim, on your STEP0-HOLD.md §0:
1. "Cho làm tiếp, sửa nháp gọn hơn (Recommended)" → option A: release the runner HOLD; verify the worktree; redo the throwaway draft with smaller edits; build, measure, clean up, complete Step 0. This is the second attempt at the draft edit: if it fails again, HOLD (anti-loop) — do not try a third way.
2. "Chuyển luôn signedMilli (Recommended)" → option A: signedMilli, the private robbery-outcome map and homeRobberyReportText move to report-labels.ts with their type/format imports; report-letters.ts imports signedMilli (and anything else it still uses) back from report-labels.ts. No copy, no text change.
3. "Giữ locked, chỉ bỏ onnextweek (Recommended)" → option A: SoloWeekReport keeps `locked` as a display-only prop; only `onnextweek` goes, with the button.
4. "Thêm 3 file, chỉ đổi chỗ tìm nút (Recommended)" → option A: tests/e2e/ledger.spec.ts, tests/e2e/items.spec.ts and tests/e2e/mansion-needs.spec.ts join the scope; only the locator that finds Plan next week changes (and ledger's last-child check reads the eager reports destination, still BUTTON). Every content, order and state assertion stays byte-identical.

Claude updated the runner config allowlist to these 11 paths (previous copy C:/Users/Admin/.t3/local-drafts/headroom-01/runner-config-8paths-ebef1499.json; new SHA-256 d606beacb57ade20532ef326a2472ae55992322dcba38c8adc6bf5d21d1dec45). Claude will record these decisions as a WP correction.

Steps:
1. Rename C:/Users/Admin/.t3/local-drafts/headroom-01/delivery/runner/HOLD.txt to HOLD-1-step0-draft-letters-released.txt (keep its content).
2. Through the runner: prove HEAD is ca6afd9 and `git status --porcelain` is empty.
3. Draft edit: smaller and verifiable. Prefer the file-edit tool on exact text (read the file first; this worktree checks out with CRLF under autocrlf=true — check the actual line endings by counting CR bytes, do not assume) over a multi-block PowerShell script. Keep line endings as they are.
4. Build, measure the first download (same method as your base) and the new SoloWeekReport chunk; save the draft patch and the new file text under delivery/step0/; restore only the edited tracked files from HEAD and remove only report-labels.ts; prove clean status and HEAD through the runner.
5. Complete the rest of Task 0 (items 3–8 of the Step 0 brief: exhaustive importers, full focus matrix with the held-load contract, failure/log-once path, exact test/byte inventory, final allowlist of 11 paths or a HOLD if more are needed, RED tests with exact assertions and predicted failures).
6. If the measured first download is at or above 198,000 B, HOLD with options (do not widen scope).

Then HOLD once with the completed STEP0-HOLD.md (replace the partial packet; keep the HOLD 1 history in a short section), README.md and a complete SHA256SUMS.txt (LF, every file in the folder tree except itself). Reply with model and effort, the measured saving and the path.
