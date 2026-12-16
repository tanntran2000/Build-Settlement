A1 Builder: owner decision on the m-smoke HOLD (merge head 32472f79965eb969d0637e22821e7e745ca4879c).

Facts (Claude, from the Windows System log): the laptop entered sleep at 06:38:27Z (resumed 06:38:29Z, low-power return 06:39:21Z) and again at 06:47:42Z (resumed 06:47:44Z). The goods-stock 375px failure folder is stamped 06:39:28Z and the mansion-furniture 1600px failure (`net::ERR_NETWORK_IO_SUSPENDED`) at 06:47:44Z — both failures coincide with the wake-ups. The merge changes only package-lock.json (dev-only semver), no UI code. Your copies in delivery/runner-merge/smoke-failure/ stay as evidence.
Owner Tân, verbatim, 2026-12-16: "Chạy lại smoke 1 lần, giữ máy thức (Recommended)". Claude has now set a keep-awake hold on this machine for the session.

Do exactly this, with the same config (runner-merge/a1-merge-run.json):
1. Confirm HEAD is still 32472f79965eb969d0637e22821e7e745ca4879c, clean worktree. Do not touch test-results/ yourself.
2. Release by renaming delivery/runner-merge/HOLD.txt to delivery/runner-merge/HOLD-1-m-smoke-sleep-released.txt.
3. quiet:m-quiet-2 ; smoke:m-smoke-2 (once). If it fails: copy the failing folder(s) to delivery/runner-merge/smoke-failure-2/ first, then stop with HOLD; no rerun.
4. If it passes: push:m-push m-gates m-smoke-2 (regular push), then verify remote head and tree.
5. Update MERGE-REPORT.md (first smoke 552/2 with the sleep facts above, the owner quote, the rerun result, push readback) and its SHA-256. End with HOLD and the report path. Do not open or edit any PR.
