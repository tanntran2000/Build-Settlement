# R-033 Release 5 test-run summary

Final tested and pushed HEAD: 1b2c5bda39ae3a4a9bb41be84099e2da90c071e9; tree: 7ce69163974a4f6d433620a7a770d301f07d965d; base: c840dd6ac433c7ee9969a8adaa0b061c8beab8c3.

| Run | Result | Exit |
|---|---|---|
| t2-typecheck-r5 | 0 errors, 0 warnings | 0 |
| t2-lint-r5, t2-build-r5 | Both passed | 0 each |
| t2-green-r5 (seven files) | 84 passed, including v4 cases 1–4 and smoke.spec.ts | 0 |
| t2-unit-r5 | 793 passed / 40 files | 0 |
| gates-r5 at committed HEAD | Gates 1–7 passed; full unit 3719 / 179 files; architecture tests 154 | 0 each of 7 |
| smoke-r5 at committed HEAD, CI=1 | 473 passed, 0 failed, 40.1m (469 existing + 4 new) | 0 |
| push-r5 | Regular push and remote-SHA verification | 0 each of 2 |

Targeted GREEN and UI unit runs preceded the commit. Gates and full smoke ran at the final exact HEAD and verified that the worktree stayed clean. All four v4 first-download cases also passed in that exact-head smoke.

RED history and why runs were repeated:

- t1-red: expected missing loader module; test command 1, RED runner 0. Initial UI GREEN passed 793; typecheck failed because Fake returned void. Owner release 1 ("Duyệt sửa 1 dòng") authorized only the one-line fake fix; approved reruns passed. Task 1 commit 06515d0b6b46ade4885dbe998b7eb4439bb6b1a6.
- Original t2-red: 4 failed, 1 passed; test 2 passed; test 1 Received 205838. Owner release 2 ("Duyệt, làm tiếp") accepted the +44 B D5 baseline, correcting the brief's pre-Task-1 205794 value.
- Initial t2-green had 76 passed and 1 Options timing failure. Correction 1, owner "Cách A", kept OptionsDialog static; r3 GREEN 77 passed, UI 793 passed. Commit 4f841ed9f17dcd45dbc551f73c477cb502281fa3 passed gates but full smoke had 472 passed and 2 acquisition focus failures.
- Correction 2, owner "Cách A", kept AcquisitionPanel static. Commit 5ea6aa064fecab2616e6bf2aacf7060798983997 had targeted r4 83 passed, UI 793, gates and 474-test smoke passed. These results remain valid for that older head and spec; the later Astra round 1 review was FAIL and is not represented as a PASS.
- Correction 3, owner "Cách A" then "Cách A1", keeps SoloWeekReport, CharacterCreation and CityFallen static, withdraws D3, and strengthens the first-download spec to v4. Claude's provided v4 RED dry-run at 5ea6aa0 was 1 failed, 3 passed (red/c3-red.txt); it was not rerun by Builder. Claude's dry-run with the patch passed 84 (red/c3-green.txt). Builder verified patch/spec hashes, applied the exact approved patch, and ran the final r5 checks above. No other source/test change or unapproved retry was made.

Quiet-machine waits were part of the existing runner: quiet-gates-r5 passed on round 4 after three busy samples; quiet-smoke-r5 passed on round 2 after one peak exceeded its cap. Every sampling command exited 0; neither wait was a failed test or an extra test retry.

Test 1 from the build used by t2-green-r5: **189320 B gzip**. assets/index-CpXir2hx.js: 182646 B; assets/index-DHDjUTPV.css: 6674 B. D1 uses gzipSync default options and the index.html module-script/modulepreload/stylesheet file list. Because list reporting omits successful annotations, task2/first-download-r5.json and task2/build-index-r5.html preserve the same-build arithmetic, asset hashes and raw index. Measurement script is the approved v4 spec, SHA-256 98efef2f39e281b8c9515969522478c6af8b4f64ea64d5e25d9cb893252d1ca9.

All prior logs, aliases, HOLD records, failed-run traces and contexts remain unchanged. test-summary-through-r4.md preserves the earlier summary. Independent review refresh and Claude Tester measurements remain outside this Builder execution.
