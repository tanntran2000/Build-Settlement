# P7-D D1 Astra round 2 fixes — completed and pushed

Builder: gpt-6.1-sol, xhigh. Date: 2026-12-13 UTC.
Status: both Correction 16 P2 fixes implemented and verified locally.
Gates 1–7 pass; unit 3,929/3,929; architecture 154/154; smoke 506/506.
Pushed HEAD: 74dc666888f7eb9bc3a11a1429eadef0ec72db9d.
Tree: eb22728923ca732157586b8293f89ea8c009100a.
Review head: 41f8d75752156986dc880ed7d0706dccdb2c4a97, tree
7e969bdeafa5adcd5f257d2b63f4ec232c9c2ee7.
Original base: c0061fe55cccb49171a696103fa358d15d30fe69.
Branch: origin/feat/p7d-d1-bonds-state. Existing PR: #131.

## Binding review, authority and scope

Astra's full round 2 report was read. Its SHA-256 matched
71bfffae37341030d77995a51ede5b7dc735396b9fb43e07bc284038ad6054a4.
Correction 16 was read in binding-plan-88c88e1.md. SHA-256 matched
7a63554281853aae714cbd43593a3b0eed3ec0f4889f2d65e9792e188f6fb191.
Owner (Tân), verbatim: "Sửa 2 P2 rồi review vòng 3 (Recommended)".

Shared runner SHA-256 matched
e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9.
The unchanged 97-path config matched
e68d7c8e70cce2d7a8a2728a6124035c5feeb572b90bae4c4f5bac67a75da7af.
run:fix2-status confirmed the required head and empty porcelain. Final scope
inspection and commit confirmed exactly the two permitted paths:

| File | Added lines | Deleted lines |
|---|---:|---:|
| packages/persistence/src/__tests__/upgrade-v16.test.ts | 26 | 0 |
| packages/persistence/src/session-records.ts | 13 | 7 |
| Total | 39 | 7 |

No other repository path changed. No existing assertion, test name, timeout,
retry, threshold, dependency, ruleset or saved field changed. Full diff:
runner/fix2-diff.txt; scope check: runner/fix2-scope.txt.

## Each finding → file:line before → after

Paths are repository-relative; after-lines refer to the pushed commit.

| Finding | File:line | Before → after |
|---|---|---|
| C16.1, original-value boundary | packages/persistence/src/session-records.ts:212 | Only cloning was translated to a row error → readBonds encloses retrieval, original shape validation, saved-week check, cloning and detached validation in one try/catch. Any exception becomes the existing StoreRecordError('world:bonds'). |
| C16.1, shared contract | packages/persistence/src/session-records.ts:214 | Original week check ran outside catch → the shared valid function checks isNpcBondList and every since <= saved week, invoked inside the row boundary. |
| C16.2, clone changes shape | packages/persistence/src/session-records.ts:218 | A successfully cloned value was returned without shape validation → validate the detached copy against the same valid contract before returning it. |
| C16.1 regression | packages/persistence/src/__tests__/upgrade-v16.test.ts:176 | Ordinary array controls only → proxy element access throws during the week check; assert exact error class, ref, message and unchanged input/store. |
| C16.2 regression | packages/persistence/src/__tests__/upgrade-v16.test.ts:152 | No internal-Date normalization case → Date-backed object has a plain prototype and the six valid fields; pin row rejection and unchanged rows, own descriptors, prototype and timestamp. |

The roster and session key order remain unchanged. readBonds is invoked only
for current sessions; the closed historical world:bonds guard is unchanged.
The final whole-state structuredClone remains. Original and detached checks
share one validator, so the bond and saved-week contracts stay identical.

The proxy snapshot substitutes only its directly inspected backing array to
make a JSON snapshot without invoking the deliberately throwing index get.
It still covers every row and payload field, and separately pins the caller's
proxy identity and backing bond descriptors. Date input uses full ordinary
row JSON plus descriptor/prototype/timestamp checks. Existing stored rows
are compared before and after both rejection paths.

## RED evidence and targeted GREEN

red:fix2-red ran upgrade-v16.test.ts with only the test additions at review
head 41f8d75. Child exit 1 / runner exit 0, expected. Result: 6 passed / 1
failed across seven tests; U005 reports exactly six failed assertions:

- Date-backed case: the reader accepted the normalized Date result, so error,
  ref and message were undefined. Exact assertions at lines 165–167 failed.
- Proxy case: raw Error('Cannot read bond element') escaped instead of the
  row error. Class, ref and exact message assertions at lines 188–190 failed.

Both fixtures first pass the descriptor-based core predicate, proving that
the requested read/clone boundaries are reached. All unchanged-input/store
checks and the other six tests passed. No import, compile, setup or timeout
error substituted for RED. Evidence: runner/fix2-red.txt, UTC
2026-12-13T05:00:35.174Z–05:00:40.172Z; Vitest 2.00 s.

After the product fix, run:fix2-green passed 7/7, child 0 / runner 0,
Vitest 1.90 s. The persistence package typecheck ran before the full checks:
run:fix2-typecheck-persistence passed; run:fix2-typecheck then passed all
packages, including Svelte 0 errors and 0 warnings. run:fix2-unit passed
3,929/3,929 in 193 files, Vitest 127.34 s. All child and runner exits were 0.

## Encoding audit and commit

Initial raw-byte evidence: runner/fix2-before-bytes.txt. Final pre-commit
audit: runner/fix2-byte-audit.txt. CR bytes were counted directly.

| File | Bytes before → after | CR before → after | BOM before → after |
|---|---:|---:|---|
| packages/persistence/src/session-records.ts | 20,115 → 20,325 | 255 → 261 (six net added lines) | present → present |
| packages/persistence/src/__tests__/upgrade-v16.test.ts | 15,243 → 16,835 | 0 → 0 | absent → absent |

The product file keeps its existing CRLF checkout encoding and UTF-8 BOM;
the test file stays LF without BOM. No EOF-newline change appears in the
diff. New cases reuse existing typed StoredRecord arrays rather than adding
widened schemaVersion literals. The existing 1 as const annotation remains.

| File | Before SHA-256 | After SHA-256 (checked-out bytes) |
|---|---|---|
| packages/persistence/src/session-records.ts | 040b5011e5f08918ec74baa6b757142b3f9fbb54b45120f11ac465a1ef4c7d8d | a021e9bd3e1fd1804e8e53331b0115d3eead5232a43b68032fab028e1b46b0b7 |
| packages/persistence/src/__tests__/upgrade-v16.test.ts | 7670574a614ca01aa31c2f3874a72e41ef64fe9ed25d6b39c66c5b8315cc8ed5 | c8bba7c157945dcd0b4a44d1a75484c52207b5379f450077ac9e2a727143fdf9 |

commit:fix2 staged exactly two paths, both permitted by the narrower brief
and the unchanged runner allowlist. Child add 0 / commit 0 / runner 0.

- Commit: 74dc666888f7eb9bc3a11a1429eadef0ec72db9d
- Tree: eb22728923ca732157586b8293f89ea8c009100a
- Parent: 41f8d75752156986dc880ed7d0706dccdb2c4a97
- Message: fix(persistence): keep bonds row checks inside the row boundary; Astra r2
- Body quotes Correction 16 verbatim.
- Runner proved a clean worktree and wrote tested-head.json with this head,
  tree, original base and branch.

quiet:fix2-quiet passed in round 1: CPU samples [0,6,2,5,1], mean 2.8%,
maximum 6%, no listeners on ports 4173/4174. UTC:
2026-12-13T05:06:26.441Z–05:06:35.631Z (9.190 s).

## Gates 1–7 at the pushed head

| Gate | Command | Exit | Result |
|---|---|---:|---|
| 1 | git diff --check origin/main...HEAD | 0 | no whitespace diagnostics |
| 2 | npm run lint | 0 | ESLint max-warnings 0 |
| 3 | npm run typecheck | 0 | all packages; Svelte 0 errors / 0 warnings |
| 4 | npm run check:architecture | 0 | PASS; no violations, cycles or errors |
| 5 | npm run test:architecture | 0 | 154/154; none skipped; 43,232.4335 ms |
| 6 | npm test | 0 | 3,929/3,929 in 193 files; 126.71 s |
| 7 | npm run build | 0 | core, simulation and production UI built |

Gate phase UTC: 2026-12-13T05:06:40.411Z–05:11:23.006Z (282.595 s).
The runner proved the tested head/tree and a clean worktree before and
after gates. Complete output: runner/fix2-gates.txt. The existing Vite
large-chunk advisory was a warning; no threshold or configuration changed.

## Full smoke and verified push

Full smoke ran with CI=1, one worker and 506 tests. Result: **506 passed,
0 failed**, Playwright duration **48.0 minutes**. The full log contains 506
successful test rows. All 11 first-download cases passed, including the
200,000 B gzip budget and lazy-report failure/focus contracts. No test was
retried, skipped, weakened or re-timed.

Smoke child UTC: 2026-12-13T05:11:30.604Z–05:59:40.161Z (2,889.557 s).
Full runner phase UTC: 05:11:30.353Z–05:59:40.574Z (2,890.221 s).
The runner proved the same tested head/tree and a clean worktree before and
after. No file was edited while smoke ran. Full output: runner/fix2-smoke.txt.

push:fix2-push accepted fix2-gates and fix2-smoke as passing at the same
tested head, then ran:

    git push -u origin feat/p7d-d1-bonds-state
    git ls-remote --heads origin feat/p7d-d1-bonds-state

Both child commands exited 0; runner exit 0. Normal fast-forward push:
41f8d757 → 74dc6668. The returned remote head exactly matched the tested
commit. Phase UTC: 2026-12-13T05:59:49.357Z–05:59:56.201Z (6.844 s).
Complete evidence: runner/fix2-push.txt. No force-push, stash, reset, amend
or rebase was used.

Existing PR https://github.com/tanntran2000/Build-Settlement/pull/131 was
confirmed already linked to this T3 thread immediately after push. No PR
was created; no GitHub title, body, comment, review or merge action was
performed. Astra round 3 and Claude's independent testing are not claimed
by this Builder report.

The round 2 P3 portability qualification is acknowledged: the previous
no-argument run did not establish that the old private directory was absent.
The reviewed tool's conditional-destination code remains unchanged. No new
portability experiment or tool change was made in this two-file task.

## Final phase table

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:fix2-status | 0 | 0 | required head; initially clean |
| run:fix2-before-bytes | 0 | 0 | initial hashes, CR and BOM recorded |
| red:fix2-red | 1, expected | 0 | 6 passed / 1 failed; both paths reproduced |
| run:fix2-records-edit | 0 | 0 | only the bonds block replaced |
| run:fix2-green | 0 | 0 | 7/7 passed |
| run:fix2-typecheck-persistence | 0 | 0 | touched package passes before full checks |
| run:fix2-typecheck | 0 | 0 | full workspace passes |
| run:fix2-unit | 0 | 0 | 3,929/3,929; 193 files |
| run:fix2-diff | 0 | 0 | exact two-file diff recorded |
| run:fix2-scope | 0 | 0 | exactly the two permitted modified paths |
| run:fix2-byte-audit | 0 | 0 | CR/BOM preserved |
| commit:fix2 | add 0; commit 0 | 0 | two paths; +39 / −7; clean |
| quiet:fix2-quiet | 0 | 0 | round 1; mean 2.8%, peak 6% |
| gates:fix2-gates | all seven 0 | 0 | unit 3,929; architecture 154; build passes |
| smoke:fix2-smoke | 0 | 0 | 506/506; 48.0 min |
| push:fix2-push fix2-gates fix2-smoke | push 0; ls-remote 0 | 0 | remote equals tested head |

Final pushed HEAD: **74dc666888f7eb9bc3a11a1429eadef0ec72db9d**.
Tree: **eb22728923ca732157586b8293f89ea8c009100a**.
Remote branch: **origin/feat/p7d-d1-bonds-state**.
Unit: **3,929/3,929 in 193 files**.
Architecture: **154/154**, no skips.
Smoke: **506/506**, 48.0 min.

No failure, tool error, patch retry or HOLD occurred in this round 2 fix
execution; the sole nonzero test command was the expected RED. This UTF-8
report was written only after push. Raw runner logs preserve the full
commands, outputs, exit codes and UTC boundaries at the tested head.

<!-- FIX2-END -->
