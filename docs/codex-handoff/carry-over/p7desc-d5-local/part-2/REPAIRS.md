# P7-DESC D5 repair ledger

Test-fixture repairs: 0. Evidence/packaging-script repairs: 1 of the 1 allowed.

1. Location: `p7desc-d5-progress.cjs`, live artifact enumeration after the feature push, while the first full smoke remained running. The reader exited 1 with `ENOENT` from `fs.statSync`: Playwright removed a temporary entry under `.playwright-artifacts-0` between directory enumeration and the stat call. This read-only observer was outside the acceptance runner and did not change its result or interrupt it.
2. One repair: exclude hidden temporary trees and tolerate only `ENOENT` in the observer's directory/stat reads. Other I/O errors still throw. Product, tests, expected values, limits, timeouts and runner were unchanged. No file was removed by this repair.
3. Validation: the repaired reader exited 0 at `2026-12-23T06:35:43.937Z`; the first smoke continued. `runner/progress-repair-check.txt` records a shared-runner check. This was not a full-suite retry. A second failure of this issue requires HOLD.
