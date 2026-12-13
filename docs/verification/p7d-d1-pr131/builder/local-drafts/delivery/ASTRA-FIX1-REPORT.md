# P7-D D1 Astra round 1 fixes — completed and pushed

Builder: gpt-6.1-sol, xhigh. Date: 2026-12-13 UTC.
Current status: Correction 15 complete. All four scoped findings are
implemented; touched tests 11/11, gates 1–7, unit 3,929/3,929, architecture
154/154 and full smoke 506/506 pass. Normal push verified the remote head.
The earlier HOLD 13 record below is retained as history and is resolved.

Pushed HEAD: 41f8d75752156986dc880ed7d0706dccdb2c4a97, tree
7e969bdeafa5adcd5f257d2b63f4ec232c9c2ee7. Review base for this fix:
92b91f9ed01d91c5f57fbc91aebcbb37259e459f.
Base: c0061fe55cccb49171a696103fa358d15d30fe69.
Branch: feat/p7d-d1-bonds-state. PR #131 was not opened or edited here.

## Binding review and authority

Astra's full round 1 report was read, SHA-256:
762fbb38be4f8edcbdf761326bec08a5aabfc3993948fcb9474c335a1b750315.
Correction 14 was read in binding-plan-914d6fd.md, SHA-256:
5bceb8a8e042e4acaf6d8bcf2240aa0f5d63b487a2bb2592e832c54f121e6fdc.
Owner (Tân), verbatim: "Builder sửa P1 + 2 P2 + P3 (Recommended)".

Runner SHA-256 matched
e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9.
The unchanged 97-path config matched
e68d7c8e70cce2d7a8a2728a6124035c5feeb572b90bae4c4f5bac67a75da7af.
run:fix1-head confirmed the required head, run:fix1-status printed nothing,
and run:fix1-files confirmed all four intended files are already tracked.
No new repository path, dependency, timeout, retry or skip was introduced.

## Finding-by-finding committed changes

Paths below are repository-relative; line numbers refer to the pushed files.

| Finding | File:line | Before → after |
|---|---|---|
| P1, C14.1 | packages/persistence/src/session-records.ts:114 | Historical v14/v15/v16 could ignore world:bonds → reject its presence immediately after meta validation with StoreRecordError('world:bonds'), before reconstruction/migration defaults. |
| P1 regression | packages/persistence/src/__tests__/upgrade-v16.test.ts:175 | Genuine historical controls only → retain those controls and add mixed slots for all three versions, each containing the nonempty bonds row; pin error class, exact ref/message, unchanged input JSON and unchanged memory-store rows. |
| P2 validate before clone, C14.2 | packages/persistence/src/session-records.ts:212 | Clone world:bonds while constructing state → retain the original value for validation first. |
| P2 validate before clone, C14.2 | packages/persistence/src/session-records.ts:213 | Validate normalized clone → validate original closed shape, roster and saved-week bound; only then clone accepted bonds, mapping a clone failure to StoreRecordError('world:bonds'). Final state clone remains. |
| P2 regression | packages/persistence/src/__tests__/upgrade-v16.test.ts:152 | No clone/normalization cases → function-containing array, bond with nonenumerable extra property, and future since-week; exact class/ref/message, input descriptors/references/JSON and existing stored rows all pinned. |
| P2 portable proof tool, C14.3 | packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.ts:102 | Unconditional hard-coded private delivery copy → optional --destination=<path>; no outside copy without it. Repository proof and stdout remain. |
| P3 current-session carry, C14.4 | packages/ui/src/__tests__/v16-load.test.ts:97 | Empty bonds and zero road → typed current session with one canonical owned pair (closeness 37, rivalry 12, lovers false, since 6) and road {light:1,dark:0,trait:{road:'light',tier:1}}. Full-result and exact JSON comparisons retained. |

Only new diagnostic assertions use expect.soft, so both requested defects
are observable in one U005 run. Every existing assertion is unchanged.

## RED and targeted GREEN

red:fix1-red ran the persistence upgrade-v16 and UI v16-load files at
92b91f9 with only the new test changes. Child exit 1 / runner exit 0, as
expected: 10 passed / 1 failed across 11 tests. Persistence: 6 passed / 1
failed (U005); UI: 4/4 passed, including the nondefault carry fixture.

U005 recorded exactly 15 failing diagnostic assertions:

- Uncloneable array: native DataCloneError/DOMException instead of
  StoreRecordError, undefined ref, native clone text instead of the exact
  "Invalid store record: world:bonds" message (three failures).
- Nonenumerable malformed bond: normalized and accepted, so error/ref/message
  were undefined (three failures).
- Mixed v14/v15/v16 slots: accepted rather than rejected, giving undefined
  error/ref/message for each version (nine failures).
- The future-since case and all original and added unchanged-input/store
  checks passed; the UI case is a regression control, not an expected RED.

First failure: upgrade-v16.test.ts:162, "expected DOMException ... to be an
instance of StoreRecordError". Mixed-row failures are at lines 179–181.
Full evidence: runner/fix1-red.txt; UTC 03:30:36.239Z–03:30:42.023Z.

After the product/tool changes, run:fix1-green passed both files, 11/11,
child 0 / runner 0; Vitest duration 2.35 s. UTC:
03:32:08.814Z–03:32:13.509Z. Evidence: runner/fix1-green.txt.

run:fix1-proof executed verification with no destination and no --generate:

    node packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.ts

It passed, child 0 / runner 0, without requesting any outside directory.
The historical fixture/tool checks, golden comparisons and frozen generator
baseline all passed. The repository proof SHA-256 remains byte-identical:
49559e5600f3eb97c7bb6255a6921a2c33d21a0f0c9bb61797c4eadde578a433.
Evidence: runner/fix1-proof.txt; UTC 03:31:56.033Z–03:31:57.442Z.

## Historical HOLD 13 — new mixed-row fixture widens schemaVersion

This historical record is retained for traceability. Correction 15 below
releases it and records the applied annotation and successful continuation.

run:fix1-typecheck failed, child exit 2 / runner exit 1. It started at
2026-12-13T03:32:22.608Z; child ended 03:32:45.774Z; HOLD written at
03:32:45.777Z. Core and simulation typechecks passed. Persistence reported
TS2345 at upgrade-v16.test.ts:176 and :178:

    Types of property 'schemaVersion' are incompatible.
      Type 'number' is not assignable to type '1'.

The new mixed-row literal at line 175 has schemaVersion: 1 without a literal
annotation. Its array therefore infers schemaVersion as number, unlike the
StoredRecord schemaVersion literal type 1. The runtime tests execute and pass,
but the test fixture does not typecheck. This is a Builder-authored test
typing error, not a stale existing expectation or a product failure.

Proposed narrow fix, NOT applied:

    packages/persistence/src/__tests__/upgrade-v16.test.ts:175
    schemaVersion: 1 → schemaVersion: 1 as const

No runtime value, assertion, fixture content, name or timeout needs to change.
The current brief requires HOLD on any failing phase with no retry; the
Builder did not apply the annotation or rerun any phase. The runner's
HOLD.txt remains in place, and fix1-typecheck.txt preserves the full output.

## Historical phases and totals through HOLD 13

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:fix1-head | 0 | 0 | required HEAD confirmed |
| run:fix1-status | 0 | 0 | initially clean |
| run:fix1-files | 0 | 0 | four existing tracked paths |
| run:fix1-before-bytes | 0 | 0 | initial hashes, CR counts and BOM recorded |
| red:fix1-red | 1, expected | 0 | 10 passed / 1 failed; both defects reproduced |
| run:fix1-records-edit | 0 | 0 | narrow product fix, original encoding retained |
| run:fix1-proof | 0 | 0 | verification passes with no destination |
| run:fix1-green | 0 | 0 | 11/11 across both touched test files |
| run:fix1-typecheck | 2 | 1 | TS2345 in new test fixture; HOLD |
| npm test | — | — | not run after HOLD |
| commit:fix1 | — | — | not run |
| quiet:fix1-quiet | — | — | not run |
| gates:fix1-gates | — | — | not run |
| smoke:fix1-smoke | — | — | not run |
| push:fix1-push | — | — | not run |

No new whole-unit, architecture or smoke totals are claimed for the working
fixes. Accepted baseline evidence at the unchanged HEAD 92b91f9 remains unit
3,929/3,929 in 193 files, architecture 154/154, smoke 506/506. Those results
precede these uncommitted changes. The latest results for the touched files
are persistence 7/7 and UI 4/4; fresh complete gates still remain required.

## File bytes and hashes at HOLD

Before-edit byte evidence is runner/fix1-before-bytes.txt. The product file
had 250 CR bytes and a UTF-8 BOM. The two test files and the proof tool had
zero CR bytes and no BOM. Product replacements used the original CRLF and
UTF-8 BOM; the LF files used exact patches. The final runner byte/diff audit
was not run because the typecheck HOLD stopped later phases. Literal SHA-256
reads after the HOLD preserve the working-file identities below.

| File | Before SHA-256 | Working SHA-256 |
|---|---|---|
| packages/persistence/src/session-records.ts | b774b9f2878be757ec53c2ce5730e86136f04cd47c7384f19afa2fba98e821ee | 040b5011e5f08918ec74baa6b757142b3f9fbb54b45120f11ac465a1ef4c7d8d |
| packages/persistence/src/__tests__/upgrade-v16.test.ts | 9e00682733e9d12f0553104b9dbee3dd069bb118228aa6eb7df7da5d9bcf4572 | be49579ecc35f3d165371083dc8ab8e0bb8e39c7e2f6c2244bb9865660deb514 |
| packages/ui/src/__tests__/v16-load.test.ts | ddbe4892c5ab57d22807463302e279b5541738c7ea913d8282959bffee42d8cf | 724d32415bce31f17ad4a4f3da6e6be199b013439417fca8fd460cb25f2941c7 |
| packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.ts | d800acee3a3ccc687c6a1507bf53ef551b9b9d315d096605eefa73d74fe724c1 | 17e8783647948604d0f793052a9e64e1aeb2f68d87b4f65db7aeddd6f8d2d3ed |

At that HOLD, no new commit or pushed head. Existing commit/tree were retained. No PR was
opened or edited, no merge attempted, and no git stash used. This packet
records the completed RED/GREEN checks and the exact blocker for release.

## Correction 15 release — exact annotation, GREEN and commit

Owner (Tân), verbatim: "Sửa `1 as const`, đi tiếp (Recommended)".
Binding-plan-59a6723.md Corrections 14–15 were read. SHA-256 matched
03ec8ac2f43bffeea83b30bdf0b6f44a7ddd4ad36531b2cf030683289f33648f.
The runner/config hashes still matched the values recorded above. Claude
preserved the prior HOLD as runner/HOLD-13-fix1-typecheck-released.txt.

run:fix1-c15-status confirmed HEAD 92b91f9 and exactly the four intended
modified paths. Only the approved annotation was then changed at
packages/persistence/src/__tests__/upgrade-v16.test.ts:175:

```diff
-    const mixed = [...historical, { slotId: 'old', id: 'bonds', table: 'world' as const, schemaVersion: 1, value: structuredClone(bonds) }];
+    const mixed = [...historical, { slotId: 'old', id: 'bonds', table: 'world' as const, schemaVersion: 1 as const, value: structuredClone(bonds) }];
```

No runtime value, assertion, test name or timeout changed. The full four-file
diff is runner/fix1-diff.txt. Scope against review head 92b91f9:

| File | Added | Deleted |
|---|---:|---:|
| packages/persistence/src/__tests__/upgrade-v16.test.ts | 27 | 0 |
| packages/persistence/src/session-records.ts | 8 | 3 |
| packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.ts | 2 | 1 |
| packages/ui/src/__tests__/v16-load.test.ts | 4 | 1 |
| Total | 41 | 5 |

run:fix1-green-2 passed both touched files, 11/11, child 0 / runner 0;
Vitest 2.62 s. run:fix1-typecheck-2 passed all packages with 0 Svelte errors
and 0 warnings, child 0 / runner 0. run:fix1-unit passed 3,929/3,929 in
193 files, Vitest 126.52 s, child 0 / runner 0. Their runner logs retain
complete output and UTC command boundaries. No further test retry occurred.

run:fix1-byte-audit records the final worktree encodings before commit:

| File | Bytes | CR before → after | BOM before → after |
|---|---:|---:|---|
| packages/persistence/src/session-records.ts | 20,115 | 250 → 255 (five added lines) | present → present |
| packages/persistence/src/__tests__/upgrade-v16.test.ts | 15,243 | 0 → 0 | absent → absent |
| packages/ui/src/__tests__/v16-load.test.ts | 9,128 | 0 → 0 | absent → absent |
| packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.ts | 6,993 | 0 → 0 | absent → absent |

The product file retains its original CRLF worktree encoding; the other
three remain LF. The new fixture SHA-256 after Correction 15 is
7670574a614ca01aa31c2f3874a72e41ef64fe9ed25d6b39c66c5b8315cc8ed5.
The other three hashes remain exactly the working hashes recorded at HOLD.
Reversing only the approved annotation in memory produces SHA-256
be49579ecc35f3d165371083dc8ab8e0bb8e39c7e2f6c2244bb9865660deb514,
matching the accepted HOLD-file bytes. That audit proves Correction 15
introduced no unrelated test change.

commit:fix1 staged exactly these four allowlisted files and committed:

- Commit: 41f8d75752156986dc880ed7d0706dccdb2c4a97
- Tree: 7e969bdeafa5adcd5f257d2b63f4ec232c9c2ee7
- Message: fix(persistence): reject stray bonds row in historical slots; Astra r1
- Body quotes both Correction 14 and Correction 15 owner decisions verbatim.
- Child add 0 / commit 0 / runner 0; clean worktree proved after commit.
- Runner wrote tested-head.json with this head/tree, original base and branch.

No new repository path was introduced; all four belong to the unchanged
97-path allowlist. No fixture, golden or repository proof bytes changed.

## Exact-head gates, smoke and verified push

quiet:fix1-quiet passed in round 1: CPU samples [3,1,0,0,0], mean 0.8%,
maximum 3%, no listeners on ports 4173/4174. Phase duration 9.349 s.

All seven gates passed at commit 41f8d757, tree 7e969bde:

| Gate | Command | Exit | Result |
|---|---|---:|---|
| 1 | git diff --check origin/main...HEAD | 0 | no whitespace diagnostics |
| 2 | npm run lint | 0 | ESLint max-warnings 0 |
| 3 | npm run typecheck | 0 | all packages; Svelte 0 errors / 0 warnings |
| 4 | npm run check:architecture | 0 | PASS; no violations, cycles or errors |
| 5 | npm run test:architecture | 0 | 154/154; none skipped; 39,486.0609 ms |
| 6 | npm test | 0 | 3,929/3,929 in 193 files; 109.96 s |
| 7 | npm run build | 0 | core, simulation and production UI built |

Gate phase UTC: 2026-12-13T03:44:51.977Z–03:48:51.587Z (239.610 s).
The runner proved the tested head and a clean worktree before and after.
Full output: runner/fix1-gates.txt. The existing Vite large-chunk advisory
remained a warning; no budget, timeout, configuration or dependency changed.

Full smoke ran with CI=1, one worker and 506 tests. Result: **506 passed,
0 failed**, Playwright duration **45.7 minutes**. All 11 first-download cases
passed, including the 200,000 B gzip budget and lazy-report failure/focus
contracts. The log contains 506 successful test rows and no failed test row.
The representative acquisition checkpoint stayed at 320,903 B portable JSON
and 336,629 B IndexedDB row JSON, with 100 NPCs and 105 records.

Smoke child UTC: 2026-12-13T03:49:00.094Z–04:34:52.146Z (2,752.052 s).
Full runner phase UTC: 03:48:59.848Z–04:34:52.613Z (2,752.765 s).
The runner proved the same tested head/tree and a clean worktree before and
after. No file was edited while smoke ran. Full log: runner/fix1-smoke.txt.

push:fix1-push required passing fix1-gates and fix1-smoke logs at that head,
then performed a normal fast-forward push from 92b91f9 to 41f8d757. It ran:

    git push -u origin feat/p7d-d1-bonds-state
    git ls-remote --heads origin feat/p7d-d1-bonds-state

Both child commands exited 0; runner exit 0. The returned remote branch was
41f8d75752156986dc880ed7d0706dccdb2c4a97, equal to the tested head. Push
phase UTC: 2026-12-13T04:35:01.792Z–04:35:07.779Z (5.987 s).
No force-push, stash, amend, reset or rebase was used.

The existing PR https://github.com/tanntran2000/Build-Settlement/pull/131 was
linked to this T3 thread after push. No PR was created; no GitHub PR title,
body, comment, review or merge operation was performed. Astra round 2 and
Claude's independent testing are outside this Builder turn.

## Final phase table for the Correction 15 release

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:fix1-c15-status | 0 | 0 | accepted head; exactly four scoped working changes |
| run:fix1-green-2 | 0 | 0 | 11/11; persistence 7/7, UI 4/4 |
| run:fix1-typecheck-2 | 0 | 0 | all packages pass |
| run:fix1-unit | 0 | 0 | 3,929/3,929; 193 files |
| run:fix1-diff | 0 | 0 | four-file exact diff recorded |
| run:fix1-byte-audit | 0 | 0 | CR/BOM preserved; C15 reverse-hash proof passes |
| commit:fix1 | add 0; commit 0 | 0 | four paths; +41 / −5; clean |
| quiet:fix1-quiet | 0 | 0 | round 1; mean 0.8%, peak 3% |
| gates:fix1-gates | all seven 0 | 0 | all gates pass; unit 3,929; architecture 154 |
| smoke:fix1-smoke | 0 | 0 | 506/506; 45.7 min |
| push:fix1-push fix1-gates fix1-smoke | push 0; ls-remote 0 | 0 | remote equals tested head |

Final pushed HEAD: **41f8d75752156986dc880ed7d0706dccdb2c4a97**.
Tree: **7e969bdeafa5adcd5f257d2b63f4ec232c9c2ee7**.
Branch: **origin/feat/p7d-d1-bonds-state**.
Unit: **3,929/3,929 in 193 files**.
Architecture: **154/154**, no skips.
Smoke: **506/506**, 45.7 min.

This report was finalized only after smoke and push completed. Every finding
has its file:line before→after record above; expected RED and the resolved
typecheck HOLD remain preserved. The raw runner logs retain exact commands,
full outputs, exits and UTC timestamps. Builder: gpt-6.1-sol, xhigh.

<!-- FIX1-END -->
