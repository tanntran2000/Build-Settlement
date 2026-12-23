# D4 fix-1 delivery

Head ab648d3953e1cbbcf6b997746324ae85041751c6; tree 9b4c46b38304236a1f3019ef24b2f31ea28650c5; parent 1178bfef180ea08cff769d62b10ebd4f2aca35d5; remote refs/heads/feat/p7desc-d4, confirmed at head. PR https://github.com/tanntran2000/Build-Settlement/pull/158.

REPORT.md and REQUIREMENTS.md cover owner Correction 6, tests, review, exact patch identity and scoped rulings. RED/GREEN JSON and runner logs prove 6/32 then 38/38. UNIT-SUMMARY.json and GATES.txt prove all seven gates and 5363/5363 at this head. first-download.json records 219857 B gzip. Local smoke/timing are omitted only under the explicit fix-1 release; Cloud/CI own new-head smoke.

SHA256SUMS.txt hashes every packet file except itself. Packaging/read-back logs live outside the packet so hashed logs stay stable. No source raw-byte checks, email addresses, trace.zip or files at/above 5 MB.

Next action: relay REPORT.md and the delivery folder.