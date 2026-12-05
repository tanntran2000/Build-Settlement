# R-033 P3 Builder evidence

Owner (Tân), verbatim, 2026-12-05: "Sửa P3 ngay"; "Duyệt G1".

Builder: Codex, model `gpt-6.1-sol`, reasoning effort `xhigh`. Execution date: 2026-12-05 (UTC).

## Approved scope and identity

- Binding WP: `docs/superpowers/plans/2026-12-05-r033-p3-test-precision.md`, branch `docs/r033-p3`, commit `9c1f1a7b9927ede64ec5045ce6c101e72b602b50`.
- Local WP: `C:/Users/Admin/.t3/local-drafts/r033p3/r033p3-wp.md`; verified SHA-256 `44bbb12a15cc55cf6a40fa3ef6c74b5b0de73b3b3a03c9ec3de15452cccf75a7`.
- Shared runner: `C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs`; verified SHA-256 `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`.
- Branch: `test/r033-p3-precision`.
- Base: `c3c8b1c3f2ef0e31e8bb09de2076f154cc4067a2`; base tree: `7ce69163974a4f6d433620a7a770d301f07d965d`.
- Committed and tested HEAD: `edb9af6a19a9d19f699362f6964be3a6b6d8f7a7`.
- Committed and tested tree: `0badc84fc430d7e42a464786d0675fe454a572db`.
- Remote branch SHA, verified by the runner using `git ls-remote`: `edb9af6a19a9d19f699362f6964be3a6b6d8f7a7`.

Only `tests/e2e/first-download.spec.ts` changed: **1 file, 4 insertions, 3 deletions**. The approved v5 file was copied byte for byte. Its source, copied file, and committed blob all have SHA-256 `f63e8d679a40cc2ca6980d1d06d58c056b18c09c37d0202c4837d8bc8523d87c`. The committed blob contains **0 CR bytes**. The final diff and credential-pattern scan are recorded in [runner/p3-blobs.txt](runner/p3-blobs.txt).

The regex now uses `[.]js$` to require a literal period before `js`. The load-failure assertion selects the single `PANEL_LOAD_FAILED` list item and requires `Occurrences: 1 ·` within that entry. Product code, test budgets, and timeouts were unchanged.

## Results

| Check | Result | Evidence |
| --- | --- | --- |
| Fetch, clean starting status, switch to exact approved base | PASS, exits 0; status output empty | [fetch](runner/p3-fetch.txt), [status](runner/p3-status.txt), [switch](runner/p3-switch.txt) |
| Approved one-file diff | PASS, +4 / -3 | [diff](runner/p3-diff.txt) |
| Pre-commit build | PASS, exit 0 | [build](runner/p3-build.txt) |
| Pre-commit typecheck | PASS, exit 0; 0 errors, 0 warnings | [typecheck](runner/p3-typecheck.txt) |
| Pre-commit lint | PASS, exit 0 | [lint](runner/p3-lint.txt) |
| Focused first-download suite | **4 passed (14.9s)**, exit 0 | [focused GREEN](runner/p3-green.txt) |
| Commit using supplied message | PASS, exit 0; allowed file only | [commit](runner/p3.txt) |
| Committed blob and final diff | PASS, exit 0; 0 CR bytes; exact v5 hash; credential-pattern scan clear | [blob check](runner/p3-blobs.txt) |
| Gates 1–7 at committed HEAD/tree | **7/7 PASS**, each command exit 0 | [full gates](runner/gates-p3.txt) |
| Architecture tests within gates | **154 passed** | [full gates](runner/gates-p3.txt) |
| Unit tests within gates | **3,719 passed in 179 files** | [full gates](runner/gates-p3.txt) |
| Full smoke at committed HEAD/tree, runner sets CI=1 | **473 passed (39.3m)**, exit 0 | [full smoke](runner/smoke-p3.txt) |
| Regular push and remote SHA equality check | PASS, both commands exit 0; new remote branch equals tested HEAD | [push](runner/push-p3.txt) |

The gate sequence was `git diff --check origin/main...HEAD`, lint, typecheck, architecture check, architecture tests, unit tests, then build. Gates and smoke confirmed the exact committed HEAD/tree and a clean worktree before and after execution.

Pre-gate quiet check passed in round 1: mean CPU 6.2%, maximum 10%, ports 4173/4174 free. Pre-smoke round 1 was busy (mean 15.2%, maximum 63%); the shared runner waited its configured interval and passed round 2 (mean 2.4%, maximum 4%, both ports free). This was the runner's normal quiet sampling, with no failed command or manual rerun. See [quiet gates](runner/quiet-gates-p3.txt) and [quiet smoke](runner/quiet-smoke-p3.txt).

Builds emitted the existing Vite chunk-size advisory; commands still exited 0. No warning threshold or build configuration was changed.

## Phase records and supplied RED evidence

[runner-exits.json](runner-exits.json) records all **15 runner phases**, each exit 0, with UTC start/end, phase-start HEAD/tree, commands, command exit codes, and its full-output log. Phase-start HEAD precedes the switch/commit for those phases; the tested committed identity is recorded above and in [runner/tested-head.json](runner/tested-head.json).

Executing-plans ledger: one task, one allowed file, no shared-interface conflict. The user's exact runner sequence takes precedence over skill workspace scripts.

RED evidence belongs to Claude's supplied dry-run, as the WP directs. Builder did not mutate product code or rerun the mutant. [red/dryrun.txt](red/dryrun.txt) records v4 accepting the ten-occurrence mutant, v5 rejecting it, and real code with v5 passing all four tests. [red/regex-check.txt](red/regex-check.txt) records the new regex accepting the `.js` filename and rejecting the `abcXjs` and `.css` filenames. The original dry-run scripts and files are preserved unchanged; their hashes are included in the manifest.

## Delivery and retained environment

The final delivery is `C:/Users/Admin/.t3/local-drafts/r033p3/delivery/`. [SHA256SUMS.txt](SHA256SUMS.txt) uses LF and covers every regular file in this delivery except itself. README and JSON were written as UTF-8 with LF, and the owner's Vietnamese quotes were checked after writing.

The previous R-033 delivery at `C:/Users/Admin/.t3/local-drafts/r033/delivery/` was not changed. The assigned worktree `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01` is retained on the pushed branch to preserve the result and execution environment. No worktree or clone was created; no cleanup was performed; storage reclaimed: **0 bytes**.

No PR was opened and no merge was performed. This delivery records Builder execution; it does not claim an independent review or a new CI result.
