# P7-DESC D1b — Release 3 pushed

Head: 3fe7ee8a1a94ecb0e46cdee592a14f91dd9d7691
Tree: 455fef910370de68e9612f73026b12c4bc672b6a
Base: 118ab4ff6ac91b7fc6c10ddea3069debed41632e
Previous commit, preserved: 73fc2d05236ae49373d0367765bf58d9a475b289
Verified remote: refs/heads/feat/p7desc-d1b-condition-state
Builder: gpt-6.1-sol, xhigh.

## Change and acceptance

The exact patch released at d1c0f32985ee9479160bf0c9e93f38b5372080ee changes only packages/core/src/condition/__tests__/capture-generator-v18.test.ts: one baseBlobs() git ls-tree call replaces 93 per-blob git calls, and toStrictEqual checks the entire ordered source-blob list. The existing 5,000ms timeout and all other assertions are unchanged. Snapshot and manifest bytes are unchanged. The solo test passes, exit 0, 52ms test time (876ms total Vitest duration).

A second commit, “test(core): verify generator provenance with one git call”, was created through R commit:d1b-r3-commit using the UTF-8 LF no-BOM message file. The first commit was not amended or rewritten. The combined D1b range has 91 paths, all allowlisted; non-fixture added + removed lines total 1238 (fixture JSON/report TXT excluded; helper TS included).

At 3fe7ee8a1a94ecb0e46cdee592a14f91dd9d7691, all seven gates exit 0 in order: diff check, lint, typecheck, architecture check, 154 / 154 architecture tests, 4,986 / 4,986 unit tests in 218 files, and build. Svelte has zero errors and warnings. Build emits the existing Vite chunk-size advisory. No unit timeout occurred. machine-load.jsonl records a 98% CPU sample during the unit run.

Full CI=1 smoke passes 610 / 610 (28.1m), exit 0. npm run test:smoke ran its regression build before Playwright. No retries or passing-run traces are included. The first-download suite passes 11 / 11, exit 0; its raw JSON annotation measures 212760 B gzip, below 250,000 B. D1a reference was 211,874 B, delta 886 B. measurement-first-download.ts, raw JSON, HTML and every measured JS/CSS asset are included.

D306 remains the prior actual 615157-byte 100-NPC record measurement, below 1,048,576 B. Release 3 changes only the provenance test, so that measurement script and all product/fixture blobs remain unchanged. The already-relayed raw console result and exact script are referenced in REFERENCES.json; they are not repeated or described as a fresh measurement.

R push:d1b-push d1b-gates d1b-smoke performed an ordinary push and verified the remote head equals 3fe7ee8a1a94ecb0e46cdee592a14f91dd9d7691. No force push, PR or merge occurred. Worktree is clean. All three historical HOLD files remain byte-identical. Both old feature branches and all existing worktrees are retained; storage reclaimed is zero.

## Delivery references

This folder contains only new Release 3 evidence. REFERENCES.json pins the prior FINAL.patch, fixture proof, D306 result, shared runner and snapshot to git. Apply the prior patch plus the already-relayed Release 3 cloud patch to reconstruct the tree, or fetch the pushed feature branch. No old snapshot, RED.patch, FINAL.patch, old log, shared-runner copy or trace.zip is repeated. SHA256SUMS.txt covers every other file, each under 5,000,000 B.

No extra pins, timeouts, fixture regeneration, script corrections or test reruns were needed. No owner decision remains for this release. The next step is relay to carry-over/p7desc-d1b-local/release-3/ for the Orchestrator's review.