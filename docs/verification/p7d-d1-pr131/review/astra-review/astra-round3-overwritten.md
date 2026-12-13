VERDICT: PASS

# PR #131 · P7-D D1 · Astra ind**VERDICT: PASS** for [PR #131](https://github.com/tanntran2000/Build-Settlement/pull/131) at `74dc666888f7eb9bc3a11a1429eadef0ec72db9d`.

Both round 2 P2 findings are closed. The saved-week check now runs inside the `world:bonds` error boundary, and the detached clone must pass the same bond and week checks before return. Both regression cases failed on the parent commit for the expected reasons and passed with the fix.

The two-file diff preserves existing assertions, BOMs and line endings. I found no new issue with rejected-row preservation or supported v14–v17 loads. I verified the Builder’s logs. The independent Tester rerun was still in progress at handoff.

[Round 3 review report](C:/Users/Admin/.t3/local-drafts/p7d-prD1/astra-review/astra-round3.md)  
**SHA-256** `13be1b1afd79c76aa39b18006588c079b55945cf28c356c99ff4e9c270b8a0b8`
bonds row before copying the city or applying migration defaults. See `packages/persistence/src/session-records.ts:114–116`.

**P2 — Closed: the saved-week check now reports the row error.** At `packages/persistence/src/session-records.ts:213–220`, retrieval of the original row, the roster and bond shape check, the comparison of each bond's `since` with the saved city week, and cloning all execute inside one try block. Its catch throws the existing error class with ref `world:bonds` and message `Invalid store record: world:bonds` (constructor at lines 10–11). U005's proxy passes the descriptor-based predicate, then throws on the element read performed by the week check. It asserts the class, ref and exact message at `packages/persistence/src/__tests__/upgrade-v16.test.ts:175–190`. The Builder's RED log shows that the parent leaked the original “Cannot read bond element” error and failed all three assertions.

**P2 — Closed: the detached bonds must pass the same checks before return.** At `packages/persistence/src/session-records.ts:214–219` both calls use the same predicate, roster and saved week. The second call inspects the actual clone. U005 supplies a Date-backed object with a plain prototype and the six valid own fields. The original passes the bond predicate. Cloning yields a Date without those fields, so validation rejects it before it can enter the returned state. See `packages/persistence/src/__tests__/upgrade-v16.test.ts:134,152–158,163–173`. The Builder's RED log shows the parent returned normally and all three error assertions failed for this case.

**P3 — No new finding in this commit.** The earlier portability note concerns an unchanged verification tool outside Correction 16. No new behaviour gap surfaced in the two-file diff.

## LAW-06 and scope

- **Rejected reads.** The reader sorts locally collected NPC entries, reads the bonds and validates a detached copy. It has no store write on this path (`packages/persistence/src/session-records.ts:185,200,211–229`). U005 checks the Date input's identity, descriptors, row JSON, prototype and timestamp. For the proxy it checks identity and backing descriptors, and snapshots the rows using the backing array so that the snapshot itself cannot trigger the throwing read. Both cases re-read and compare the pre-existing v17 slot (`packages/persistence/src/__tests__/upgrade-v16.test.ts:140–141,163–173,183–193`). These are direct-reader tests with a separately seeded slot. At the application entry point a rejected existing checkpoint bypasses the migration write (`packages/ui/src/character-life-session.ts:79–85,95–97,121`).
- **Supported saves.** Only current sessions invoke the new reader. V14, v15 and v16 continue through their original version-specific upgrade functions, and current sessions retain their final whole-state clone (`packages/persistence/src/session-records.ts:176–181,222–229`). U005 checks successful reads of all three historical record shapes against independently decoded state, then adds a bonds row to each and verifies rejection preserves both the input and the stored mixed slot (`packages/persistence/src/__tests__/upgrade-v16.test.ts:195–210`). Its historical examples are derived from a v16 fixture at lines 29–51. UI coverage reads all three versions from local rows and backups and verifies the original data survives (`packages/ui/src/__tests__/v16-load.test.ts:83–94`). A valid v17 nonempty bond round-trips with identical serialized state and unchanged row JSON (`packages/persistence/src/__tests__/upgrade-v16.test.ts:131–140`).
- **Diff and encoding.** The delta is exactly +39/−7. The only product hunk is the bonds reader. NPC order, state key order, historical dispatch and valid outputs are preserved. The test diff contains additions only. The previous assertions and fixtures remain in place. The committed persistence source has a UTF-8 BOM at line 1 at both revisions. The test blob has none at either revision. Both blobs use LF at both revisions. The Git blob searches found no CR, the diff shows no change to the final newline, and the whitespace check exited 0.

| File | Added | Deleted |
| --- | ---: | ---: |
| `packages/persistence/src/session-records.ts` | 13 | 7 |
| `packages/persistence/src/__tests__/upgrade-v16.test.ts` | 26 | 0 |

## Execution evidence

I inspected the Builder's saved runner logs. The tests-only RED on the parent exited 1 with six failed assertions across the two cases in U005. The targeted GREEN with the fix applied before commit exited 0 (7/7). At the reviewed commit and tree, the Builder's seven gates each exited 0, including 154/154 architecture tests and 3,929/3,929 unit tests. Full smoke passed 506/506 with exit 0. The independent Tester rerun was in progress at handoff and is outside this verdict. This review used the committed blobs, the GitHub PR metadata and existing logs. I ran no test, build or project script.

## Reviewer commands

The following inspection commands ran from the project root, starting with the fetch. Both CR searches exited 1 (no matching blob). All other inspection commands exited 0.

```powershell
git fetch origin
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/astra-review/astra-round2.md'
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/delivery/ASTRA-FIX2-REPORT.md'
git show -s --format='%H %T %P %s' 74dc666888f7eb9bc3a11a1429eadef0ec72db9d 41f8d75 c0061fe55cccb49171a696103fa358d15d30fe69 origin/feat/p7d-d1-bonds-state origin/main 88c88e1529f57e5479d95a3ad2a0d2019a54055c
git diff --no-ext-diff --no-textconv 41f8d75 74dc666
git grep -n -i -A 15 -B 3 'Correction 16' 88c88e1529f57e5479d95a3ad2a0d2019a54055c -- docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md
git diff --name-status c0061fe55cccb49171a696103fa358d15d30fe69...74dc666
git diff --numstat 41f8d75 74dc666
git diff --check 41f8d75 74dc666
git grep -n -P '^\x{FEFF}' 41f8d75 -- packages/persistence/src/session-records.ts packages/persistence/src/__tests__/upgrade-v16.test.ts
git grep -l -P '\r' 41f8d75 -- packages/persistence/src/session-records.ts packages/persistence/src/__tests__/upgrade-v16.test.ts
git grep -n -P '^\x{FEFF}' 74dc666 -- packages/persistence/src/session-records.ts packages/persistence/src/__tests__/upgrade-v16.test.ts
git grep -l -P '\r' 74dc666 -- packages/persistence/src/session-records.ts packages/persistence/src/__tests__/upgrade-v16.test.ts
Get-FileHash -Algorithm SHA256 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/astra-review/astra-round2.md' | Select-Object -ExpandProperty Hash
git grep -n '^' 74dc666 -- packages/persistence/src/session-records.ts
git grep -n '^' 74dc666 -- packages/persistence/src/__tests__/upgrade-v16.test.ts
git grep -n '^' 74dc666 -- packages/core/src/bonds/invariants.ts packages/core/src/world/arrays.ts
git grep -n '^' 74dc666 -- packages/ui/src/__tests__/v16-load.test.ts packages/ui/src/character-life-session.ts
Get-Content -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/delivery/runner/fix2-red.txt' -Encoding UTF8 | Select-String -Pattern '^HEAD|^Tree|^Command:|^Exit code:|AssertionError|Cannot read bond element|expected undefined|Tests +[0-9,]+|^# pass |506 passed'
Get-Content -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/delivery/runner/fix2-green.txt' -Encoding UTF8 | Select-String -Pattern '^HEAD|^Tree|^Command:|^Exit code:|AssertionError|Cannot read bond element|expected undefined|Tests +[0-9,]+|^# pass |506 passed'
Get-Content -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/delivery/runner/fix2-gates.txt' -Encoding UTF8 | Select-String -Pattern '^HEAD|^Tree|^Command:|^Exit code:|AssertionError|Cannot read bond element|expected undefined|Tests +[0-9,]+|^# pass |506 passed'
Get-Content -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/delivery/runner/fix2-smoke.txt' -Encoding UTF8 | Select-String -Pattern '^HEAD|^Tree|^Command:|^Exit code:|AssertionError|Cannot read bond element|expected undefined|Tests +[0-9,]+|^# pass |506 passed'
gh api repos/tanntran2000/Build-Settlement/pulls/131 --jq '[.number,.base.sha,.head.sha] | @tsv'
git grep -n -e 'class StoreRecordError' -e 'Invalid store record' 74dc666 -- packages/persistence/src
git grep -n -A 6 'function source' 74dc666 -- packages/persistence/src/__tests__/upgrade-v16.test.ts
git show 74dc666:packages/persistence/src/__tests__/upgrade-v16.test.ts | Select-Object -Skip 28 -First 30
git show 74dc666:packages/ui/src/__tests__/v16-load.test.ts | Select-Object -First 50
git grep -n -E 'fixtures/society-v1[456]|recordsToSession' 74dc666 -- packages/persistence/src/__tests__/upgrade-v14.test.ts packages/persistence/src/__tests__/upgrade-v15.test.ts
git grep -n -e 'society-v14/' -e 'society-v15/' 74dc666 -- packages/ui/src/__tests__/v14-load.test.ts
git grep -n -e 'const fixture' -e 'source(' -e 'recordsToSession' -e 'for (const version' -e 'life-new-game' -e 'readLocalCharacterLife' 74dc666 -- packages/persistence/src/__tests__/upgrade-v15.test.ts packages/ui/src/__tests__/v14-load.test.ts
```

The only review output written was this external draft. Its first line and SHA-256 are read after writing with these commands.

```powershell
Get-Content -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/astra-review/astra-round3.md' -TotalCount 1
Get-FileHash -Algorithm SHA256 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD1/astra-review/astra-round3.md' | Select-Object -ExpandProperty Hash
```
