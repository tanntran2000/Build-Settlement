# P7-D D4 — Correction 34: V035 time limit

Builder: gpt-6.1-sol, xhigh. Local date: 2026-12-15 (Asia/Bangkok); log timestamps below are UTC on 2026-12-14. Status: verified and pushed. No PR opened or edited.

- Tested/pushed head: `b992e1b3630fe3a45c537469210d536daa4740cc`.
- Tested tree: `bf8c0b47798228eb9ed49ed9ca0f6a7acf77ac8b`.
- Parent head: `85b049f55c3cc68173d146cf51a5facdcacf317d`.
- Branch: `feat/p7d-d4-ui`; remote `origin/feat/p7d-d4-ui`.
- Commit: `test(ui): give the npc bonds import round trip a 20 s limit`.
- Binding: Correction 34 in `binding-plan-e81c259.md`, SHA-256 `5179c55293371844a6743121398337d823c858de345c997385fbb626e29bcf47`, verified before editing.
- Shared runner SHA-256 rechecked: `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`.
- Unchanged 14-path config SHA-256 rechecked: `c60a995d894e411f8049bda14d9b9608c3e7c985fde67e852799bf3ab74de3dd`.

## 1. Authorization and scope

Owner (Tân), verbatim, 2026-12-14:

> Give V035 a 20 s limit, C34 (Recommended)

Correction 34 records Astra round 2 PASS at 85b049f and Claude Tester's gate 6 timeout: V035 took 5,372 ms against the default 5,000 ms under full-suite load; 1,003 ms alone, followed by a full 4,090/4,090 unit rerun. These are the Orchestrator's preceding observations, not new runs by this Builder.

Only `packages/ui/src/__tests__/npc-bonds-view.test.ts` changed. V035 (`round trips every proposed imported fixture before rendering`) now passes `20_000` as the last `it` argument. No fixture, assertion, other test or product code changed. One commit, one insertion and one deletion; full committed diff is in `runner/f2-final-diff.txt` and the precommit review in `runner/f2-diff.txt`.

```diff
@@ -307,1 +307,1 @@ V035 closing call
-});
+}, 20_000);
```

The commit body names C34 and quotes the owner verbatim (`commit-d4-f2.txt`). Distinct `d4-f2-quiet`, `d4-f2-gates`, `d4-f2-smoke` and `d4-f2-push` labels avoid the runner's label-only log collision. All commands used the unchanged shared runner; no wrapper, script or config was written.

## 2. Test-file hash and committed bytes

Measured from `git cat-file blob b992e1b3630fe3a45c537469210d536daa4740cc:packages/ui/src/__tests__/npc-bonds-view.test.ts`. The inline measurement reads the child process's raw StandardOutput.BaseStream into a byte buffer, without text decoding. Full command and raw JSON: `runner/f2-blob-bytes.txt`.

| Property | Committed blob |
| --- | --- |
| Bytes | 33,379 |
| SHA-256 | `7b8ec9b8426d6a3fc016420f66d3af057409de65eae7dbb69f9a48c572e3aab0` |
| CR bytes | 0 |
| UTF-8 BOM | No |
| Final LF | Yes |
| Blank line at EOF | No |

Previous blob: 33,371 bytes, SHA-256 `a083745cbea5d37f3e775716fb5d27c2426a6dd0909c138540426cbdc0910846`. The eight added bytes are the explicit timeout argument. Measurements are from Git blobs, not the CRLF checkout.

## 3. Results and first download

- Targeted view unit file: 36/36 passed; Vitest duration 14.18 s, test execution 4.90 s.
- Exact-head gates 1–7: all exit 0, including typecheck with zero errors/warnings, architecture 154/154, unit 4,090/4,090 in 198 files and production build.
- First-download spec: 11/11 passed; 39.3 s. Annotation saved in `f2-size-head.json`:

```json
{"type":"first-download","description":"198817 B gzip: assets/index-BkYtiLIT.js, assets/index-DoJjWli4.css"}
```

Measured size is 198,817 B, one byte above the previous head's 198,816 B, with 1,183 B headroom under the unchanged 200,000 B cap. The actual measured result is recorded rather than the brief's expected unchanged size. The committed diff confirms this is a test-only change.

- CI=1 full smoke: 554/554 passed, Playwright duration 49.1 minutes. No file, report included, was edited while smoke ran.
- Quiet passed its first round: samples 2, 4, 1, 0, 1; mean 1.6%, peak 4%; no listeners on 4173/4174.
- Existing build chunk-size and NO_COLOR/FORCE_COLOR warnings remained non-blocking. No thresholds changed.

## 4. Runner phases


Full logs: `delivery/runner/<label>.txt`. They contain the tested head/tree, exact command, UTC start/end, full stdout/stderr and child exits. Runner exits were all observed as 0. No phase failed or was retried.

| Label | Child exit(s) | Runner exit | Wall duration | Result |
| --- | --- | ---: | ---: | --- |
| f2-status | 0 | 0 | 0.201 s | PASS |
| f2-diff | 0 | 0 | 0.136 s | PASS |
| f2-view | 0 | 0 | 36.431 s | PASS |
| d4-f2 | 0, 0 | 0 | 0.809 s | PASS |
| d4-f2-quiet | 0 | 0 | 13.300 s | PASS |
| d4-f2-gates | 0, 0, 0, 0, 0, 0, 0 | 0 | 277.971 s | PASS |
| f2-size-head | 0 | 0 | 41.950 s | PASS |
| d4-f2-smoke | 0 | 0 | 2957.801 s | PASS |
| d4-f2-push | 0, 0 | 0 | 6.219 s | PASS |
| f2-blob-bytes | 0 | 0 | 0.765 s | PASS |
| f2-final-diff | 0 | 0 | 0.070 s | PASS |
| f2-final-status | 0 | 0 | 0.079 s | PASS |

Exact-head gates:

| Gate | Command | Exit | Duration |
| --- | --- | ---: | ---: |
| 1 | git diff --check origin/main...HEAD | 0 | 0.077 s |
| 2 | npm run lint | 0 | 15.930 s |
| 3 | npm run typecheck | 0 | 41.466 s |
| 4 | npm run check:architecture | 0 | 8.875 s |
| 5 | npm run test:architecture | 0 | 46.005 s |
| 6 | npm test | 0 | 133.326 s |
| 7 | npm run build | 0 | 31.787 s |

Smoke phase UTC: `2026-12-14T18:14:24.826Z` → `2026-12-14T19:03:42.627Z`. The runner set CI=1 for `npm run test:smoke` and verified the same tested head and clean worktree afterward.

## 5. Push and final state

Normal fast-forward push: `85b049f5..b992e1b3` to `origin/feat/p7d-d4-ui`, completed at `2026-12-14T19:03:52.072Z`. The subsequent `git ls-remote --heads origin feat/p7d-d4-ui` returned `b992e1b3630fe3a45c537469210d536daa4740cc` at `2026-12-14T19:03:54.776Z`; remote equality passed. Tested/pushed tree: `bf8c0b47798228eb9ed49ed9ca0f6a7acf77ac8b`.

Final `git status --porcelain` is empty (`runner/f2-final-status.txt`). The post-smoke listener check found no listener on 4173 or 4174 (`runner/f2-blob-bytes.txt`). No preview server was started outside the runner. No PR opened or edited.
