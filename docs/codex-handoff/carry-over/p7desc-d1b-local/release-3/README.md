Release 3 is pushed at 3fe7ee8a1a94ecb0e46cdee592a14f91dd9d7691, tree 455fef910370de68e9612f73026b12c4bc672b6a, refs/heads/feat/p7desc-d1b-condition-state. Start with REPORT.md and RESULTS.json, then runner/d1b-gates.txt, runner/d1b-smoke.txt and runner/d1b-size.txt.

Relay this folder add/overwrite-only to carry-over/p7desc-d1b-local/release-3/. REFERENCES.json points to previously relayed artifacts instead of repeating them. The new measurement includes raw per-run JSON, its unchanged source script and measured raw assets. The three earlier HOLD files remain untouched outside this folder.

package-release-3.mjs only collected completed evidence; it ran no product, test or build command. SHA256SUMS.txt covers every other file, and every file is below 5 MB. No PR was opened.