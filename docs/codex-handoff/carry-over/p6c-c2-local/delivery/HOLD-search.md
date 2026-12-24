# P6-C C2 — HOLD on optional read-only search

Status: HOLD at step 3/5. RED and focused GREEN completed; full validation and push remain incomplete.

## Failure location, cause and proposed fix

My optional read-only diagnostic passed `packages/simulation/src/__tests__/setup*` as a positional rg path. PowerShell did not expand it, and rg rejected that Windows filename pattern:

```text
rg: packages/simulation/src/__tests__/setup*: The filename, directory name, or volume label syntax is incorrect. (os error 123)
```

The command exited 1. It followed a successful Get-Content of the existing balance test, whose full output is in that tool result; no source change resulted. The diagnostic was investigating why the default Vitest reporter omitted the balance console row. It was not required to establish a failing test.

Doubtful assumption: PowerShell would expand a wildcard used as an rg positional filename. Proposed fix, not run: omit this optional diagnostic, or use existing paths with rg's own --glob filters. There was no retry.

The owner's latest release was “Cho T3 làm tiếp C2”; it allowed correction of the prior Git helper. That correction succeeded: all helper Git/Node calls now use spawnSync with argument arrays and shell:false, npm uses Node plus npm-cli.js, and both patches applied correctly. This new HOLD follows the relay's explicit instruction that a new unexpected failure of another kind requires a full packet.

## Evidence completed at the approved trees

| Check | Result | Evidence |
| --- | --- | --- |
| Tests-only Git tree | 910d04ead3f8902d0cc96ee56c6e5752aac5e0ed, exact | red-proof.json, test-commit.json |
| RED: exactly six files | 44 failed / 248 passed (292), exit 1 | red.txt, red.result.json |
| RED failure distribution | gear 22; npc-gear-week 16; six C2_GUARD_GEAR rows | red.txt |
| Combined Git tree | 709d595c5b3f08ce76ab44be87d27d1b1488d754, exact | product-commit.json |
| Focused GREEN | 292 passed in six files, exit 0 | green-focused.txt, green-focused.result.json |
| Gate 1: diff check | exit 0 | gate-1.txt |
| Gate 2: lint | exit 0 | gate-2.txt |
| Gate 3: all workspace typechecks | exit 0; Svelte 0 errors, 0 warnings | gate-3.txt |
| Gate 4: architecture check | exit 0; violations/cycles/errors empty | gate-4.txt |
| Gate 5: architecture tests | 154 passed, 0 failed, exit 0 | gate-5.txt |
| Gate 6: full unit suite | interrupted intentionally on HOLD; no total claimed | HOLD-search.json |
| Gate 7: build | not run | — |

Precommit staged diff check and targeted sensitive-content scan also completed without matches. No product code was added beyond the approved patch; no test expected value was changed beyond the reviewed fixture setup.

## Commits and current state

Base: c19d4a1889cac0bcc6ce1a8e4c21889c3ec77004.
Tests commit: 7a76134f4bc2c63bcf27efd432abb3df27264300.
Product HEAD: 531be7584f855c38418598f672630e1fe44fcd92.
Tree: 709d595c5b3f08ce76ab44be87d27d1b1488d754.

Worktree: C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1.
Branch: feat/p6c-c2.
Git status observed after stopping the runner: clean.

The task's gates-push Node runner (PID 24748) and its enumerated child processes were stopped to prevent further execution after HOLD. Gate 6 had started, but its result is unknown; this was a deliberate interruption, not evidence of a unit-test failure. The runner buffered child output, so it did not write a completed gate-6 log before termination. No gate 7 or push log exists. No timing has run.

## Artifacts and retained environments

All files remain under C:/Users/ADMIN/.t3/local-drafts/p6c-c2/. HOLD.md, HOLD.json, HOLD-resumed.md and HOLD-resumed.json remain unchanged. The old helper is preserved as run-before-argv.cjs, and the previous failed apply-tests log remains separate from the successful apply-tests-r2 log.

Setup/npm ci were not repeated. The reused p6c-c1 worktree is retained because it holds the two unpushed commits. Other worktrees were left untouched. No new worktree, PR, browser run, full smoke, merge, stash, reset, clean or cleanup occurred. No storage reclamation is claimed.

Next action (under two minutes): review this packet and decide whether to release HOLD to resume exact-head gates 1–7, then immediate push and the two timing runs. Do not reapply patches or recreate commits.

