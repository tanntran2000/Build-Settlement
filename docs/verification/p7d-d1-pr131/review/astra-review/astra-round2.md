VERDICT: FAIL

# PR #131 · Astra independent review, round 2 · 2026-12-13

The historical data-loss finding is closed. Correction 14 item 2 remains incomplete for direct callers of `recordsToSession`. Two P2 paths in the changed validation block can produce the wrong result. The supplied Builder runs pass and exercise the ordinary saved-data cases.

PR https://github.com/tanntran2000/Build-Settlement/pull/131  
Base `c0061fe55cccb49171a696103fa358d15d30fe69`  
Reviewed head `41f8d75752156986dc880ed7d0706dccdb2c4a97`, tree `7e969bdeafa5adcd5f257d2b63f4ec232c9c2ee7`  
Sole parent `92b91f9ed01d91c5f57fbc91aebcbb37259e459f`  
Binding plan `59a6723b3413d730d3b80490aae76b7a589849d7`, `docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md:315–324`. Round 1 report SHA-256 verified as `762fbb38be4f8edcbdf761326bec08a5aabfc3993948fcb9474c335a1b750315`. All source lines below refer to the reviewed head unless otherwise indicated.

## Findings by severity

**P1 · Closed.** The key scan at `packages/persistence/src/session-records.ts:106–110` only populates a local set. After validating metadata, lines 114–115 reject the presence of a bonds row in v14/v15/v16 before copying the city (116) or applying any migration default (218–221). No call on this rejection path can replace a stored row. At the UI entry point a failed read of existing rows also bypasses the migration write (`packages/ui/src/character-life-session.ts:79–85,95–97,121`).

**P2 · Open · A direct v17 read can still throw an untyped exception during the week check.** At `packages/persistence/src/session-records.ts:214`, the reader calls `.every` on the supplied array. The descriptor-based array check at `packages/core/src/world/arrays.ts:4–13` can succeed for an array proxy even when ordinary property access throws. Thus the week check can throw before control reaches the error translation at `session-records.ts:216`. This matters at the exported boundary, where `StoredRecord.value` is `unknown` (`packages/persistence/src/game-store.ts:3`). The new cases at `packages/persistence/src/__tests__/upgrade-v16.test.ts:152–168` all use ordinary outer arrays. Keep validation of the original value and its week bound within the row-specific error boundary. A direct-reader regression should assert the exact error class, ref and message when the week check cannot read the input. This finding concerns in-memory API input.

**P2 · Open · A successful clone can change a validated bond’s shape.** At `packages/persistence/src/session-records.ts:214–216,223`, validation applies to the original value, and the detached result is returned without validating its shape. The predicate at `packages/core/src/domain/canonical-state.ts:21–33` checks prototype and own data-property descriptors. A Date-backed object with a plain prototype and the six valid bond fields can satisfy those checks and the field checks in `packages/core/src/bonds/invariants.ts:42–45`. Structured cloning serializes the internal Date value and omits those custom fields. The result is a Date in the returned bonds array. The parent’s clone-first path would reject that detached value. This is a second direct-reader consequence of moving validation. Retain the original validation and ensure the detached value also satisfies the bond and saved-week contract before returning it. A focused regression should pin the row-specific rejection and preservation of the original rows. Both P2 findings follow from static inspection. They were not executed in this review.

**P3 · Verification note · The portability check has an environmental precondition.** The old tool would fail its unconditional write on a checkout where the private directory is absent. The new no-destination branch is correct at `packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.ts:100–104`. The Builder's no-argument run exited 0. The log does not establish that the old private directory was absent on that machine, and no committed caller testing that property was found. The clean-checkout failure condition is supported by the old/new code comparison. A no-argument success on the Builder's machine alone could also occur with the old code.

## Coverage of the four round 1 findings

| Round 1 item | Evidence of the fix and what the check detects |
| --- | --- |
| P1 · Mixed historical rows | U005 at `packages/persistence/src/__tests__/upgrade-v16.test.ts:169–184` covers all three versions. It reads each genuine historical slot, compares it with the independently decoded portable state, then adds a nonempty bonds row, stores the mixed slot, and pins the error class, ref and message. It compares both the caller’s input JSON and the stored-row JSON before and after rejection. Reverting the guard makes the mixed slots load successfully. The Builder’s RED records these failures. The current-only writer is at `packages/persistence/src/session-records.ts:97–103`. U005 lines 131–140 cover a valid v17 nonempty bond and exact round trip. L003 at `packages/ui/src/__tests__/v16-load.test.ts:82–94` covers successful loads and row preservation through the UI for all three historical versions. |
| P2 · Original bond validation | U005 lines 152–168 pin the error and input identity/descriptors/JSON for an uncloneable member, a hidden extra field and a future week. The first two distinguish the parent implementation: the Builder’s RED shows a native clone error and acceptance of the normalized invalid record respectively. The future-week case is a retained-behaviour control. These cases pass in the Builder’s GREEN. The two direct-reader gaps above remain. |
| P2 · Portable verification tool | The old unconditional write at parent line 102 is gone. Head lines 101–104 keep the repository proof and stdout, and write an extra copy only for a nonempty caller-supplied destination. The tool itself is the verification command. Its assertions at lines 95–97 still compare the golden, fixture names and fixture bytes. The environmental qualification is recorded under P3 above. |
| P3 · Carry of current bonds and road | `packages/ui/src/__tests__/v16-load.test.ts:97–105` builds one canonically ordered owned pair at saved week 6, and a nonzero light road with tier 1. A reset in the returned session to empty bonds or zero road now fails both the full-result and JSON comparisons. The correct product path already carried both fields, so the Builder's RED run correctly passed this UI case. The expected value is cloned after the call at line 103, so this control specifically detects changes in the returned copy. |

## Scope, encoding and assertions

`git diff --numstat` gives exactly the four paths in Correction 14. The diff adds 41 lines and removes five. The only product change is the bonds reader. Its two additional direct-input behaviours are described above. The proof tool changes the delivery copy destination. The remaining changes are test data and assertions. No previous assertion is removed or relaxed. Only new diagnostic assertions use `expect.soft`, which still fails the test on mismatch, as shown by RED. Correction 15 at `upgrade-v16.test.ts:175` narrows the literal type of `1` without changing the row value.

| Committed blob | Added / deleted | BOM, both commits | Line endings, both commits |
| --- | ---: | --- | --- |
| packages/persistence/src/__tests__/upgrade-v16.test.ts | 27 / 0 | absent | LF |
| packages/persistence/src/session-records.ts | 8 / 3 | UTF-8 BOM | LF |
| packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.ts | 2 / 1 | absent | LF |
| packages/ui/src/__tests__/v16-load.test.ts | 4 / 1 | absent | LF |

Both revisions’ blob searches found no CR byte. The Builder’s CRLF count for the persistence source describes its checked-out copy. The diff has no EOF-newline change or whitespace diagnostic.

## Execution evidence and commands

The Builder’s exact-head logs identify the reviewed head and tree. Gates 1–7 each exited 0, unit tests passed 3,929/3,929, architecture tests passed 154/154, and full smoke passed 506/506 with exit 0. The Builder’s targeted RED exited 1 (one failed, ten passed), targeted GREEN exited 0 (11/11), and the no-destination proof exited 0. I inspected the logs and source. The independent Tester’s rerun was in progress at handoff. No suite, repository script or build ran as part of this review.

The following inspection commands ran from the project root. The first was `git fetch origin`. The two CR searches and the two searches for a committed caller of the verification tool returned Git exit 1 (no matches). The remaining inspection commands returned 0.

```text
git fetch origin
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/astra-review/astra-round1.md'
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/delivery/ASTRA-FIX1-REPORT.md'
git show -s --format='%H %T %P %s' 41f8d75752156986dc880ed7d0706dccdb2c4a97 origin/feat/p7d-d1-bonds-state c0061fe55cccb49171a696103fa358d15d30fe69
git diff --no-ext-diff 92b91f9 41f8d75
git grep -n -i -e 'Correction 14' -e 'Correction 15' 59a6723b3413d730d3b80490aae76b7a589849d7 -- docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md
Get-Content -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/astra-review/astra-round1.md' -TotalCount 23
git grep -n -A14 '### Correction 14' 59a6723 -- docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md
git grep -n '^' 41f8d75 -- packages/core/src/bonds/invariants.ts packages/core/src/world/arrays.ts
git grep -n '^' 41f8d75 -- packages/persistence/src/session-records.ts
git diff --numstat 92b91f9 41f8d75
git diff --check 92b91f9 41f8d75
git show 41f8d75:packages/ui/src/__tests__/v16-load.test.ts
git show 41f8d75:packages/persistence/src/__tests__/upgrade-v16.test.ts | Select-Object -Skip 121 -First 68
git show 41f8d75:packages/ui/src/character-life-session.ts
git show 41f8d75:packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.ts
git show 41f8d75:packages/persistence/src/session-records.ts | Select-Object -Skip 95 -First 25
git grep -l -P '^\x{FEFF}' 92b91f9 -- packages/persistence/src/__tests__/upgrade-v16.test.ts packages/persistence/src/session-records.ts packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.ts packages/ui/src/__tests__/v16-load.test.ts
git grep -l -P '\r' 92b91f9 -- packages/persistence/src/__tests__/upgrade-v16.test.ts packages/persistence/src/session-records.ts packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.ts packages/ui/src/__tests__/v16-load.test.ts
git grep -l -P '(?<!\r)$' 92b91f9 -- packages/persistence/src/__tests__/upgrade-v16.test.ts packages/persistence/src/session-records.ts packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.ts packages/ui/src/__tests__/v16-load.test.ts
git grep -l -P '^\x{FEFF}' 41f8d75 -- packages/persistence/src/__tests__/upgrade-v16.test.ts packages/persistence/src/session-records.ts packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.ts packages/ui/src/__tests__/v16-load.test.ts
git grep -l -P '\r' 41f8d75 -- packages/persistence/src/__tests__/upgrade-v16.test.ts packages/persistence/src/session-records.ts packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.ts packages/ui/src/__tests__/v16-load.test.ts
git grep -l -P '(?<!\r)$' 41f8d75 -- packages/persistence/src/__tests__/upgrade-v16.test.ts packages/persistence/src/session-records.ts packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.ts packages/ui/src/__tests__/v16-load.test.ts
git grep -n -A13 'function hasWeeklyKeys' 41f8d75 -- packages/core/src
git grep -n -E 'Proxy|proxy' 41f8d75 -- packages/persistence/src/__tests__ packages/core/src/bonds/__tests__ | Select-Object -First 24
git show 41f8d75:packages/persistence/src/game-store.ts
Get-Content -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/delivery/runner/fix1-red.txt' -Encoding UTF8 | Select-String -Pattern 'DataCloneError|DOMException|AssertionError|Tests |exit code'
Get-Content -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/delivery/runner/fix1-proof.txt' -Encoding UTF8 -Tail 10
Get-Content -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/delivery/runner/fix1-green-2.txt' -Encoding UTF8 -Tail 15
Get-FileHash -Algorithm SHA256 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/astra-review/astra-round1.md' | Select-Object -ExpandProperty Hash
git grep -n -F 'p7d-d1-path-diff.ts' 41f8d75 -- packages ':!**/fixtures/p7d-d1-path-diff.ts'
git show 41f8d75:packages/core/src/domain/canonical-state.ts | Select-Object -First 35
git grep -n -e 'function isDataRecord' -e 'const isDataRecord' 41f8d75 -- packages/core/src
git grep -n -F 'p7d-d1-path-diff.ts' 41f8d75 -- ':!docs/**' ':!**/p7d-d1-path-diff.ts'
git grep -n -e 'readStoredCheckpoint' -e 'let loaded = records' -e 'if (!marker' -e 'await d.store.migrateSlot' 41f8d75 -- packages/ui/src/character-life-session.ts
Get-Content -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/delivery/runner/fix1-gates.txt' -Encoding UTF8 | Select-String -Pattern '^HEAD|^Tree|^Exit code:|^Command:|Tests +[0-9,]+ passed|^# pass '
Get-Content -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/delivery/runner/fix1-smoke.txt' -Encoding UTF8 -Tail 13
git show -s --format='%H %T' origin/feat/p7d-d1-bonds-state
git grep -n -e 'export function captureSaveData' -e 'readDenseArray' 41f8d75 -- packages/persistence/src/save-data.ts packages/core/src/world/npc.ts
gh api repos/tanntran2000/Build-Settlement/pulls/131 --jq '[.number,.base.sha,.head.sha] | @tsv'
Get-Content -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/delivery/runner/fix1-gates.txt' -Encoding UTF8 | Select-String -Pattern '154' | Select-Object -Last 4
Get-Content -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/delivery/runner/fix1-smoke.txt' -Encoding UTF8 | Select-String -Pattern '506 passed' | Select-Object -Last 1
Get-Content -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/delivery/runner/fix1-proof.txt' -Encoding UTF8 -TotalCount 7
Get-Content -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/delivery/runner/fix1-proof.txt' -Encoding UTF8 | Select-String -Pattern '^Command:'
```

The only output file written by the reviewer is this requested external report. Its SHA-256 is read after writing using `Get-FileHash -Algorithm SHA256 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/astra-review/astra-round2.md'`.
