# P7-E E1 — Astra round 1 fixes GREEN and pushed

## 1. Owner decisions and binding scope

Owner (Tân), 2026-12-17, verbatim: “Sửa cả 5, Astra lần 2 (Recommended)”. This authorizes F1–F5 in plan Correction 9, commit `ebef3bef1c0f02270e2616fbc02b5059910c5cfe` on `origin/docs/p7-npc-design`. [binding-plan-c9.md](C:/Users/Admin/.t3/local-drafts/p7e-e1/binding-plan-c9.md) is byte-identical to that committed plan; SHA-256 `2e51ee6157915c01677ff15668201a8730e0defb1e59db1ce8299eaccdb7704b`. Implementation spec remains v0.8, SHA-256 `ff3dc1bc945a7de90573eccdb96b35319738df461b9eea00cfb8094240368943`; Correction 5 is E4-only.

The approved scope remains exactly 88 paths. Correction 6: owner verbatim “Nâng giới hạn”, then “250 KB”: first download must be below **250,000 B gzip**; the +300 B growth stop is withdrawn. Corrections 7 and 8: “Cho sửa, thêm vào E1 (Recommended)” and “Cho sửa, chạy tiếp (Recommended)” approved the budget and Brothel test amendments already present at the reviewed head. Earlier approvals and the owner-ordered isolation release are preserved verbatim in [the prior GREEN report at 3ef56c32](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/astra-r1/before/GREEN-REPORT.md).

No new owner decision is required by this delivery. No fixture, golden, value pin, timeout, dependency, runner code or allowlist changed in this round. No stash/reset/clean, file parking, new helper/wrapper file, PR content edit or merge occurred. All project test, build, commit, measurement and push commands used the existing shared runner.

## Result and exact head

Builder **gpt-6.1-sol, xhigh**, 2026-12-17. Fixes are committed and pushed to `origin/feat/p7e-e1-ntr-state`. The runner verified the remote SHA and a clean worktree. Existing [PR #141](https://github.com/tanntran2000/Build-Settlement/pull/141) is linked; Tester and Astra round 2 remain the Orchestrator handoff.

| Item | Value |
|---|---|
| Base | `d363679afe914a08464c1214e66b434e7e607432` |
| Base tree | `32cb9b5330c434df29af9e98528f11f306daaa7e` |
| Tested and pushed head | `0b47ce4481e83d96a7af7a8eb988fb042a55e136` |
| Tested tree | `3a986f020969da8e5793260ae29d3a55758a3dbc` |
| New commit | `fix(core): P7-E E1 Astra round 1 fixes` |
| Round 1 fix diff | **7 files, 93 insertions, 12 deletions** |
| Complete E1 diff | **88 files, 31,936 insertions, 147 deletions** |
| Scope | Exact changed-path set equals the approved 88; the other 81 blobs match `3ef56c32` |
| Current runner HOLD | Absent |

[Committed-blob inventory](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/GREEN-BLOB-INVENTORY-0b47ce44.json) hashes all 88 committed blobs, independently of checkout CRLF. [Diff stat](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/green-diff-stat-final.txt) and [complete patch](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/green-committed-final.diff) record the final tree. Existing BOMs and line endings were preserved, and no changed committed file ends with an extra blank line. The old source snapshot is historical: the seven C9 files below are its approved later changes; the other files remain unchanged.

- [packages/core/src/data/validate.ts](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/core/src/data/validate.ts)
- [packages/core/src/ntr/__tests__/npc-ntr-data.test.ts](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/core/src/ntr/__tests__/npc-ntr-data.test.ts)
- [packages/core/src/ntr/__tests__/npc-ntr-state.test.ts](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/core/src/ntr/__tests__/npc-ntr-state.test.ts)
- [packages/core/src/ntr/body.ts](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/core/src/ntr/body.ts)
- [packages/core/src/ntr/invariants.ts](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/core/src/ntr/invariants.ts)
- [packages/persistence/src/__tests__/upgrade-v17.test.ts](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/persistence/src/__tests__/upgrade-v17.test.ts)
- [packages/persistence/src/upgrade-v17.ts](C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/persistence/src/upgrade-v17.ts)

## Findings and regressions

Original independent verdict: **FAIL, four P2 and one P3**, at `3ef56c32`: [Astra review P7-E E1 #141 r1](t3-thread://v2/82f1d24c-48b3-45c2-816a-f3148433510a/mcp:b47e9e2c-a51e-411f-9a88-7bb386eb2e16). This report records Builder fixes and local verification; it does not replace the pending independent round 2 verdict.

| Finding | Final behavior and source | Regression |
|---|---|---|
| F1 / P2 | `upgrade-v17.ts:14` rejects a historical Brothel on the detached snapshot before changing the ruleset | v14, v15, v16 and v17 positive controls migrate; each injected Brothel is rejected, and source JSON and encoded bytes remain exact |
| F2 / P2 | `body.ts:34` builds fresh partner, acts and how maps, then assigns the completed part once | Shared act map changes only the selected act with the exact valid sum; a rejected final write leaves the complete body unchanged |
| F3 / P2 | `invariants.ts:46` requires `choice === null` and no confrontations when letGo is true | Both invalid saves are rejected with the full exact save error; a valid independently planned event remains accepted |
| F4 / P2 | `validate.ts:1550` requires an own view key with `clear === false` | Inherited `toString` is rejected at the exact `npc-ntr.json#peek.spotCover.<spot>` error for all four spots |
| F5 / P3 | `npc-ntr-state.test.ts:53` compares all 150 committed v17 rows directly after removing only ntr and body | S002 passes the frozen baseline; one non-ntr/body name mutation in an external scratch copy fails that exact comparison |

### RED at the reviewed head

The tests were written first. All four production source hashes matched committed `3ef56c32a5c140e3ad3a96f90ca80ec51722e2a1` before fixes. The shared-runner RED selected **12 new cases**, with **12 intended failures**, **0 unexpected passes**, no setup error and no timeout. Its other 204 cases were unselected by the explicit CLI filter. The following GREEN selected all 216 tests. Full failure messages and source-hash evidence are in [RED-CASES.json](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/astra-r1/RED-CASES.json), [RED-VERIFICATION.json](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/astra-r1/RED-VERIFICATION.json) and [the raw RED log](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/runner/e1-astra-r1-red.txt).

| Selected RED case | Failing assertion | Duration ms | Actual result |
|---|---|---:|---|
| C9F1 rejects a v14 checkpoint containing a v18-only Brothel without changing its source | upgrade-v17.test.ts:264:20 | 69.107 | Intended assertion failure |
| C9F1 rejects a v15 checkpoint containing a v18-only Brothel without changing its source | upgrade-v17.test.ts:264:20 | 39.005 | Intended assertion failure |
| C9F1 rejects a v16 checkpoint containing a v18-only Brothel without changing its source | upgrade-v17.test.ts:264:20 | 27.848 | Intended assertion failure |
| C9F1 rejects a v17 checkpoint containing a v18-only Brothel without changing its source | upgrade-v17.test.ts:264:20 | 21.173 | Intended assertion failure |
| C9F3 rejects letGo with a pending choice through the save validator | upgrade-v17.test.ts:279:18 | 32.465 | Intended assertion failure |
| C9F3 rejects letGo with a pending confrontation through the save validator | upgrade-v17.test.ts:279:18 | 26.947 | Intended assertion failure |
| C9F4 rejects inherited toString as the post Peek cover with the exact error | npc-ntr-data.test.ts:345:17 | 11.117 | Intended assertion failure |
| C9F4 rejects inherited toString as the tavern Peek cover with the exact error | npc-ntr-data.test.ts:345:17 | 1.912 | Intended assertion failure |
| C9F4 rejects inherited toString as the brothel Peek cover with the exact error | npc-ntr-data.test.ts:345:17 | 1.376 | Intended assertion failure |
| C9F4 rejects inherited toString as the slum Peek cover with the exact error | npc-ntr-data.test.ts:345:17 | 1.348 | Intended assertion failure |
| C9F2 detaches an updated act from a shared partner map and keeps the exact sum | npc-ntr-state.test.ts:277:16 | 14.581 | Intended assertion failure |
| C9F2 leaves the complete body unchanged when the final part assignment fails | npc-ntr-state.test.ts:300:18 | 2.001 | Intended assertion failure |

For F1, every failure was the expected non-null migration result at `toBeNull`; the source-byte preservation controls passed. For F2, the complete expected body / unchanged-body assertion failed after the known final-write error was caught. For F3, the old validator returned a success object instead of the exact invalid-save result. For F4, the old validator returned normally, so the exact-error helper received no CatalogError. These were behavioral failures at their declared assertions.

### F5 frozen oracle proof

The committed fixture SHA-256 remains `bd862feb9cd2f1cffe7605fc0bc930dfab15e0e55a914ff13f75b4e53bf4d2fc`. S002 passed for all 150 rows without deriving any expected field using production `secretFor`. A direct run of the same comparison also passed all 150 committed rows.

The external [scratch fixture](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/astra-r1/f5-scratch-generator-v17.json) changed exactly `[0].result.npc.character.name`: `Catril Willowfen` → `Catril Willowfen scratch`. The same comparison then exited 1 with `AssertionError [ERR_ASSERTION]: F5 frozen generator comparison at row 0`. [Mutation record](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/astra-r1/f5-scratch-mutation.json) records that single semantic difference and the unchanged repository fixture. The original fixture and all other fixture/golden blobs were never edited.

## Exact-head gates and smoke

The shared runner checked the tested HEAD/tree and clean worktree before and after the gates and full smoke. Quiet passed on round 3 with samples **13, 0, 1, 0, 0%**, mean **2.8%**, maximum **13%**, and no listeners on ports 4173/4174. The first two busy rounds are retained in the quiet log; no threshold changed.

| Gate | Command | Exit | Command seconds | Result |
|---|---|---:|---:|---|
| 1. Whitespace | `git diff --check origin/main...HEAD` | 0 | 0.095 | No whitespace errors |
| 2. Lint | `npm run lint` | 0 | 14.164 | Zero warnings |
| 3. Workspace typecheck | `npm run typecheck` | 0 | 42.668 | Svelte 0 errors / 0 warnings |
| 4. Architecture graph | `npm run check:architecture` | 0 | 10.003 | 189 production files; no violations, cycles or errors |
| 5. Architecture tests | `npm run test:architecture` | 0 | 41.836 | 154 / 154 pass |
| 6. Full units | `npm test` | 0 | 167.573 | 4418 / 4418 pass in 207 files; Vitest 165.88 s |
| 7. Production build | `npm run build` | 0 | 33.956 | Core, simulation and UI build pass |

[Unabridged gates 1–7](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/runner/e1-astra-r1-gates.txt) includes the A1 fixed set: **9 records, all failure null**; its fixed summary took **59478.328 ms**. [guard-fixed.json](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/astra-r1/guard-fixed.json) preserves all records, timings, coverage and refusals. MAINT-01 ownership controls also ran in the full unit suite.

Full **CI=1** smoke: **554 / 554 passed**, one worker, **0 failures, 0 skips, 0 retries**, Playwright **49.7m**, npm command **2991.939 s**, exit **0**. Its log contains 554 successful result rows. [Full smoke log](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/runner/e1-astra-r1-smoke.txt) records UTC start/end, head/tree and the unabridged output.

Before Playwright ran, `test-results/` was copied and byte-verified: **1313 files, 98,025,040 B**. No file was edited during smoke. After success, the full passing results were preserved and byte-verified: **138 files, 46,885,918 B**, in [smoke-pass-copy](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/astra-r1/smoke-pass-copy); see [verification](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/astra-r1/SMOKE-PASS-VERIFICATION.json). Historical failure copies and their releases remain intact. No C9 test timed out or was retried.

## Size and save measurements

The unchanged algorithm is `C:/Users/Admin/.t3/local-drafts/maint-01/delivery/measure-first-download.cjs`, SHA-256 `8412df7dc7683baf9972125b6be9987d40dd2b3924f440c939311dd295202de5`. It ran through the shared runner on the production build at `0b47ce4481e83d96a7af7a8eb988fb042a55e136`.

| Revision | JS gzip B | CSS gzip B | Total gzip B |
|---|---:|---:|---:|
| Fresh base d363679 | 193,016 | 5,865 | **198,881** |
| Exact head 0b47ce44 | 197,604 | 5,865 | **203,469** |
| Delta vs base | +4,588 | 0 | **+4,588** |

**PASS: 203,469 < 250,000 B**, leaving **46,531 B**. The C9 delta from the prior 3ef56c32 measurement is +42 B. The retired +300 B stop was not applied. Base and head match on Node **v24.19.0**, zlib **1.3.2.1-motley-3246f1b**, lockfile SHA-256 `ab9403e419e3aa5193e7ed720e02d5499212ed270fba92a5b09aa3d412972046`, and every installed toolchain manifest hash: Vite 6.4.6, Svelte 5.59.2, Svelte Vite plugin 5.1.1, TypeScript 5.9.3.

[Raw exact-head measurement](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/astra-r1/head-size.json), [base comparison](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/astra-r1/size-comparison.json) and [raw HTML/JS/CSS/gzip artifacts](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/astra-r1/size-e1-astra-r1-head-assets) retain the numbers and source bytes.

U011 also measured **531,483 B** for **100 NPCs**, each with **4 lanes, 5 confrontations and a full body act/partner/how record**, against **1,048,576 B** (1 MiB), leaving **517,093 B**. The unchanged exact portable and row round trips passed. U011 passed within the full gate and was selected once more solely to emit the raw byte count with the verbose reporter: **997 ms**, existing **5000 ms** limit unchanged, command exit **0**. Its 37 other file cases were unselected by that measurement CLI filter; all 38 had already passed in the 216-test GREEN and full unit gate. [Raw save measurement](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/runner/e1-astra-r1-save-size.txt) includes the numeric console output.

## Golden, fixtures and commits

No fixture, golden or value pin changed after the reviewed head. The original ten v18 fixtures and golden were generated exactly once earlier in E1. The protected path proof remains byte-identical: [golden-path-diff.txt](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/golden-path-diff.txt); it permits only NPC ntr/body additions, the Brothel catalog entry and ruleset changes. Both golden ruleset changes remain the same; no other golden path was regenerated. The complete C9 diff contains only the seven approved files listed above, and the other 81 committed blobs match the reviewed head.

| Commit | Tree | Subject |
|---|---|---|
| `c2dff3fda6a106e9a795286a9d6500502f31f464` | `6bfe3f4e24643391d831078d7b5d6e72e2d2164c` | feat(core): npc ntr data and validator |
| `58a659c9d0267371dd525bc993e0d2e041b6edc7` | `79a7722f548a24786d90ce6b447377cc880d87f1` | feat(core): npc ntr state, body record, brothel and ruleset 18 |
| `c14ecb7d3d5c0943d11523af00674792d6071d3e` | `dd28b2809d033bc1fd47923ca689939d725265ad` | test(e2e): first-download budget 250,000 B (owner decision) |
| `3ef56c32a5c140e3ad3a96f90ca80ec51722e2a1` | `df61b491d7d227240d10a664d5115bf8c7b92b13` | test(simulation): brothel in the buildable list (owner decision) |
| `0b47ce4481e83d96a7af7a8eb988fb042a55e136` | `3a986f020969da8e5793260ae29d3a55758a3dbc` | fix(core): P7-E E1 Astra round 1 fixes |

## Raw timings and delivery

| Runner label | Child exit | Command seconds | UTC start | UTC end |
|---|---:|---:|---|---|
| e1-astra-r1-red | 1 | 3.076 | 2026-12-17T12:58:45.958Z | 2026-12-17T12:58:49.034Z |
| e1-astra-f5-baseline | 0 | 2.788 | 2026-12-17T12:59:32.816Z | 2026-12-17T12:59:35.604Z |
| e1-astra-f5-direct | 0 | 0.289 | 2026-12-17T13:00:08.574Z | 2026-12-17T13:00:08.863Z |
| e1-astra-f5-scratch | 1 | 0.281 | 2026-12-17T13:00:09.116Z | 2026-12-17T13:00:09.397Z |
| e1-astra-r1-green | 0 | 4.764 | 2026-12-17T13:01:18.237Z | 2026-12-17T13:01:23.001Z |
| e1-astra-r1-smoke | 0 | 2991.939 | 2026-12-17T13:20:30.741Z | 2026-12-17T14:10:22.680Z |
| e1-astra-r1-save-size | 0 | 3.806 | 2026-12-17T14:10:50.873Z | 2026-12-17T14:10:54.679Z |
| e1-astra-r1-size | 0 | 0.133 | 2026-12-17T14:11:03.627Z | 2026-12-17T14:11:03.760Z |

The RED child exits of 1 are expected assertion failures; their runner phases passed. Other selected regression and measurement phases exited 0. [RUN-INDEX.json](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/astra-r1/RUN-INDEX.json) contains every C9 command, including commit, all quiet rounds, gates, credential scan and push.

The pre-push credential-pattern scan covered the exact set of all 88 committed changed files, with zero matching files. This is the recorded pattern scan, not a broader security-review verdict. [Credential coverage](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/astra-r1/CREDENTIAL-PATTERNS.json) and [pre-push verification](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/astra-r1/PREPUSH-VERIFICATION.json) retain its scope and the final checks.

Normal push exited **0** and `git ls-remote` returned `0b47ce4481e83d96a7af7a8eb988fb042a55e136` for `refs/heads/feat/p7e-e1-ntr-state`. [Push log](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/runner/e1-astra-r1-push.txt) contains that exact remote verification. PR #141 was linked immediately after the push; its content was not edited. The worktree is clean, and no runner HOLD marker exists.

[GREEN-SUMMARY.json](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/GREEN-SUMMARY.json), [GREEN-INTEGRITY.json](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/GREEN-INTEGRITY.json) and [GREEN-FINAL-VERIFICATION.json](C:/Users/Admin/.t3/local-drafts/p7e-e1/delivery/GREEN-FINAL-VERIFICATION.json) are current at this head. [SHA256SUMS.txt](C:/Users/Admin/.t3/local-drafts/p7e-e1/SHA256SUMS.txt) covers every file recursively except itself. Text delivery files are UTF-8/LF; owner quotes are verified without replacement characters.

The assigned C: worktree and existing D: checkout are retained for Orchestrator, Tester and Astra handoff. Storage reclaimed: **0 B**. The prior accepted C3/C4 RED and isolation history remain archived. The independent Tester run and Astra round 2 follow this Builder delivery; exact-head evidence still goes on the WP docs branch before G5. Only dot or the owner merges.
