# P7-F F2 fix-2 ledger

Fix base d6562643c518f66f010cb8d40de1f963626997d0. TASK-71 report at 46eb370c; brief 2f74eaca. The product findings of TASK-70 are closed; only the supplied test fixture changes. Patch blob 44f31bed2c1b5bc234d49311cb81a409dc202371 was verified before git apply.

The T3 interruption had already ended every owned fix-1 measurement process. Two task-path/ancestry inventories, listener checks for 4173/4174 and a headless-browser check found no survivor before fix-2 started. Interrupted bot statuses are marked KILLED, not passes; partial artifacts remain outside the worktree. No old measurement is used to certify the new head. No untracked worktree file was found, and nothing was deleted.

One commit: 90eeca4987533ac10a1927a2631072fd5c8755bf, tree b663f270ddfc650578e0fbfafd20ab5d15965c59. Only packages/ui/src/__tests__/posts-view.test.ts changed, four additions and two deletions, exactly the patch. No product or existing expected value changed.

Negative control: a Vitest pre-load plugin reads the six fix-1 product paths from Git at 43dfb620 while using the newly committed tests. It never changes the checkout. Five relevant modules/data files are loaded (the Svelte component is not imported by these unit tests). Exact observed RED: 8 failed / 36 passed, including the now genuinely unpaid Market. Current product: 44/44 pass. The original nine-failure claim is superseded: aa774605 had seven failures; this fixture produces eight. Staffed Smithy, staffed/supplied Hospital and Drug Store are positive controls.

Gates run sequentially at the new head. Temporary verification indexes are retained privately; no cleanup deletes old or untracked artifacts. The old-product config and all collectors use spawnSync with shell:false; npm runs through process.execPath.

Final head 90eeca4987533ac10a1927a2631072fd5c8755bf pushed normally and linked to PR 171 after all gates passed. 6706 units; 154 architecture cases. Download 239244 B (+1422). Fresh sameness 1200/1200 plus first-F1-week equality passes. Eight fresh bot workers and selected browser are attached. The ordinary command proof and timing have not started yet; start proof after browser, timing only after every job ends. Packet generation waits for all exact-head results. Old fix-1 partials are retained and not reused.

All fresh runs at 90eeca49 passed: 136 browser cases; 1200 sameness weeks; 10 ordinary command pairs; 1500 bot games over 140425 actual weeks, zero violations, no missing/duplicate pair. All recorded bot columns and command hashes equal the reviewed 43dfb620 data. All measurement collectors exited. Isolated End Week: F1 median 26.3711 ms, F2 median 26.05945 ms; 100 pairs after 8 warmups each; save 398721 B. No unexpected failure or failed fix round. No source/test changed after the single commit.

Packet review expanded the RED excerpt with the five actual OLD_PRODUCT paths from the preserved raw log and updated the excerpt selector. No source/test change or test rerun; original raw hashes remain unchanged.
