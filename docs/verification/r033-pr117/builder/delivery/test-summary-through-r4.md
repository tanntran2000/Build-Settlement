# R-033 test-run summary

Final tested and pushed HEAD: 5ea6aa064fecab2616e6bf2aacf7060798983997; tree: d57faa1308a4d0c672d42d04d73f47074a90eb5a; base: c840dd6ac433c7ee9969a8adaa0b061c8beab8c3.

| Final run | Total | Exit |
|---|---|---|
| t2-green-r4 (six e2e files) | 83 passed, 0 failed; both acquisition focus cases passed | 0 |
| t2-unit-r4 | 793 passed / 40 files | 0 |
| gates-r4 | Gates 1–7 all passed; full unit 3719 / 179 files; architecture tests 154 | 0 for each of 7 commands |
| smoke-r4, CI=1 | 474 passed, 0 failed, 40.1m; 469 existing + 5 new | 0 |
| push | Regular new-branch push and ls-remote verification | 0 for both commands |

RED and authorized rerun history:

- t1-red: missing loader module, command exit 1 as expected; runner exit 0. Initial UI GREEN 793 passed; typecheck failed because Fake returned void. Owner release 1, verbatim: "Duyệt sửa 1 dòng". One-line test-double fix to return an empty object; approved UI and typecheck reruns exited 0. Task 1 commit 06515d0b6b46ade4885dbe998b7eb4439bb6b1a6.
- t2-red: 4 failed, 1 passed; test 2 passed; first-download test Received 205838. The brief's 205794 baseline predated D5. Owner release 2, verbatim: "Duyệt, làm tiếp". Claude accepted the +44 B baseline with no code change.
- Initial t2-green: 76 passed, 1 failed due to lazy Options modal timing. Owner release 3, verbatim: "Cách A". Correction 1 retained OptionsDialog statically and approved the exact v2 spec; t2-green-r3 passed 77/77, UI 793/793. Task 2 commit 4f841ed9f17dcd45dbc551f73c477cb502281fa3. Its gates passed, but full smoke had 472 passed and 2 acquisition heading-focus failures.
- Owner release 4, verbatim, 2026-12-05: "Cách A". Correction 2 retained AcquisitionPanel statically. Only InsideCity.svelte and lazy-panel.ts changed in new commit 5ea6aa064fecab2616e6bf2aacf7060798983997; no test file changed for this correction. All final r4 runs above passed. Every prior log and HOLD-1.txt through HOLD-4.txt is retained. No unapproved retry was run.

Test 1 from the build used by t2-green-r4: **176635 B gzip**. Files: assets/index-62LtLq2U.js (171033 B) and assets/index-77hfIeQI.css (5602 B). The approved first-download.spec.ts performs the D1 calculation; first-download-r4.json records the same-build arithmetic because list reporting does not print successful annotations. Raw build index is retained. All five first-download cases also passed in the full exact-head smoke.
