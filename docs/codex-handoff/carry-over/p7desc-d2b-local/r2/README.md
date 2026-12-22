# D2b r2 / r2a delivery

Read REPORT.md and RESULTS.json. The branch was pushed at the exact tested head; no PR was opened. The deep guard campaign is explicitly pending in cloud per brief-r2a.md. Local guard output records an intentional stop and is not a PASS.

RED.patch is the accepted repaired RED test set; FINAL.patch is the complete committed main-base-to-head diff; d2b-tests-r2.patch is the sole r2 preparation change. Raw results, runner logs, machine data, scripts and the real D2b History screenshot are included. Source pins identify each approved release. Historical stop scripts contain historical process IDs and are audit artifacts, not instructions to execute again.

SHA256SUMS.txt uses SHA-256 and plain relative path strings generated with Node; all listed files are rehashed after reading the manifest back. It excludes only itself and runner/d2b-r2-package.txt, the still-active finalization log. No passing trace.zip is included.
