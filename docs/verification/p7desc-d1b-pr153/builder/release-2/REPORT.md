# P7-DESC D1b — Release 2 HOLD

Head: 73fc2d05236ae49373d0367765bf58d9a475b289
Tree: 7edb927c529d793b046d99f898e93ea906ecae8b
Base / parent: 118ab4ff6ac91b7fc6c10ddea3069debed41632e
Branch / intended remote: refs/heads/feat/p7desc-d1b-condition-state
Remote feature ref does not exist; no push was attempted. origin/main remains 118ab4ff6ac91b7fc6c10ddea3069debed41632e.
Builder: gpt-6.1-sol, xhigh.

## Observed blocker

The exact-head d1b-gates command stopped at npm test (exit 1). Result: 4,985 passed / 4,986 tests; 217 passed / 218 files. The only failed case is packages/core/src/condition/__tests__/capture-generator-v18.test.ts:78, “captures the immutable base generator and occupied v18 witnesses, then verifies provenance”: Test timed out in 5000ms. Raw evidence: runner/d1b-gates.txt, lines 1681–1708; runner/HOLD.txt is preserved.

This identifies a timing failure, not its underlying cause. The normal verification branch at line 113 invokes git rev-parse separately for each of 93 source blobs. Process launch cost under a full-suite workload is a hypothesis only. The focused run included this unchanged test and passed. No timeout, assertion, fixture, product or runner changes were made after failure; no retry occurred.

Release 1 says “Anything else unexpected is a HOLD as before.” Release 2 permits one own-script fix only when it “changes no product file, assertion, fixture, timeout or cap”. The observed unit-test timeout is held for an explicit release; the shared runner also blocks further attempts while runner/HOLD.txt exists. Both earlier HOLD.txt files still match their preflight hashes. No HOLD file was removed or overwritten.

## Completed evidence

The two exact Release 2 patch edits were applied. Path-diff --verify ran once, exit 0; all eleven expected fixture hashes match. No society-v19, golden or base snapshot was regenerated.

Focused: 1,300 / 1,300 tests in 50 files, exit 0. The command used --disableConsoleIntercept to retain the actual console measurement. Typecheck and lint exit 0; Svelte reports zero errors and warnings. Precommit build exit 0, with the existing Vite chunk-size advisory. Commit was made through the shared runner using commit-message.txt, UTF-8 LF without BOM.

At committed head, diff check, lint, typecheck, architecture check, and 154 / 154 architecture tests exit 0. Full unit exits 1 as above; the final gate build was not reached. Full smoke, first-download measurement and push were not run. No first-download size or smoke PASS is claimed.

D306 actual 100-NPC record size: 615157 bytes (cap 1,048,576), captured in runner/d1b-r2-focused.txt. Each NPC carries the full maximal condition (five parts, five marks and perfume). The unchanged measurement test is included. D1a first-download reference is 211,874 bytes, not a measurement of this head.

## Scope and preservation

Exactly 91 changed paths, all on the approved allowlist. Non-fixture added + removed lines: 1236 (fixture JSON and report TXT excluded; helper TS included). The committed worktree is clean. All old branches and worktrees are retained, with zero storage reclaimed. catalog-golden.test.ts and npc-ntr-week.test.ts were only executed, not edited.

Release 1 post-RED changes were explicitly released by e7941b65c441a88a338b275926cb85394432fcb4 (UI current shape, current-version envelope, generator look-list hash witness, and two type-only annotations). Release 2 changed only the helper maxBuffer and the exact mansion-rooms upgrade expectation. No additional pins or own-script corrections were made during Release 2. No RED rerun occurred.

The immutable base snapshot is 2285088 bytes, SHA-256 452bc0dd1a811f2d061ff299ede6000c62e4faaf8f41ee6c8ec30553e121b5ab, source 118ab4ff6ac91b7fc6c10ddea3069debed41632e, tree 20de3b763215721c27fd126a8cc599f8f7492331; 700 rows and four sample pins. It remains committed and byte-identical. FINAL.patch intentionally excludes this already-relayed generator-v18.json; apply it alongside the prior snapshot or fetch the committed branch after a later push. RED.patch is already relayed and is not repeated. No trace.zip is included.

## Owner decision

1. Release a correction for provenance verification timing at capture-generator-v18.test.ts:113, preserving every assertion, snapshot byte and the 5,000ms timeout, or provide another explicit resolution. No implementation of this proposed direction has been made. Keep all three HOLD files and the committed tree for the next release.