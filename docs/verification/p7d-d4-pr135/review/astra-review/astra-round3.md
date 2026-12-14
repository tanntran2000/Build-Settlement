VERDICT: PASS

# P7-D D4 independent review, round 3 (Astra)

Reviewed head `b992e1b3630fe3a45c537469210d536daa4740cc`, tree `bf8c0b47798228eb9ed49ed9ca0f6a7acf77ac8b`, sole parent `85b049f55c3cc68173d146cf51a5facdcacf317d`, base `f38a75ec7919ad41f7e4a8f1ee72dfe904dc123c`. The first command was `git fetch origin` (exit 0). `git rev-parse origin/feat/p7d-d4-ui origin/main` confirmed the head and base.

## Findings by severity

- **P1/P2** — No new findings. The round 2 closures stand for the Planning departure names (P1) and the corrected Git-blob inventory (P2).
- **P3** — Both round 2 observations stand. The report prop in `SoloWeekReport.svelte` declares full NPC records although callers can supply name-only records. The focus test in `npc-bonds.spec.ts` measures the button rectangle and leaves the outer focus outline unmeasured. Both remain nonblocking.

## Checks and evidence

| Check | Result and commands |
|---|---|
| C34 and owner decision | `git show e81c259:docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md` gives Tân’s instruction “Give V035 a 20 s limit, C34 (Recommended)”. `git show -s --format='%H%n%T%n%P%n%B' b992e1b` confirms the subject names the import round trip and 20 s limit. The body identifies C34 and V035, records the 5,372 ms timeout under the 5,000 ms default and quotes the owner verbatim. |
| Exact change | `git diff --no-ext-diff --no-textconv --no-renames --unified=9 85b049f..b992e1b` shows one changed line in one file. At `packages/ui/src/__tests__/npc-bonds-view.test.ts:307`, V035’s closing `});` becomes `}, 20_000);`. Every assertion, fixture, other test and product file is identical to the parent. |
| Blob bytes | Read both revisions with `git cat-file blob <rev>:packages/ui/src/__tests__/npc-bonds-view.test.ts` into Python byte buffers. Comparison with line endings retained found line 307 to be the sole difference (exit 0). Both blobs have zero CR bytes, no UTF-8 BOM and 316 LF bytes. Parent is 33,371 bytes, SHA-256 `a083745cbea5d37f3e775716fb5d27c2426a6dd0909c138540426cbdc0910846`. Head is 33,379 bytes, SHA-256 `7b8ec9b8426d6a3fc016420f66d3af057409de65eae7dbb69f9a48c572e3aab0`. |
| C29 scope | Compared `git diff --no-renames --name-status f38a75e...b992e1b` with `STEP0-HOLD.md` §11, lines 234–247. All 13 changed paths are on the 14-path allowlist. The unused path is `packages/ui/src/npc-sheet-view.ts`. `git diff --check f38a75e...b992e1b` exited 0. |
| Execution evidence | `Get-FileHash -Algorithm SHA256` matched the supplied round 2 report and Claude Tester log hashes. The tester log at the reviewed head and tree records exit 0 for each of gates 1–7 and full smoke, with 4,090/4,090 unit tests and 554/554 smoke tests. Builder’s `delivery/FIX2-REPORT.md` records a first download of 198,817 B gzip against the strict 200,000 B cap. Runtime results are attributed to their executors. |
