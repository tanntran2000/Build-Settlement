# E3b Step 0 and RED — requested HOLD

Model and effort: gpt-6.1-sol / xhigh.

## Artifact and scope

Base HEAD: 2fdff2207835a671d79148fab1f1e50530054825. Tree: 94f8968bf71bfd3d7ce5ca95e748078d98d964fa. Branch: feat/p7e-e3b-ntr-consent-body. No commit or push was made.

The accepted Step 0 check fixes the E3b allowlist at 15 paths within the approved E3 union, with an estimate of about 650 changed lines. STEP0-CHECK.md records the complete re-pinned before/after rows, routes R05/R06, E3a-protected behavior, graph coverage gaps and source fallback.

This turn changes exactly eight existing test/support files. No product file, guard generator, dependency, timeout, assertion outside the approved pins, oracle content or save format was changed. The timing helper changes only E2B2_BASE/TREE to this base/tree; its oracle, fixture construction and timing method remain unchanged.

## Setup and baseline

The r1 oracle repair ran the two explicit commands one at a time: remove only its tracked working copy, then restore from git with core.autocrlf=false. Verification passed: i/lf w/lf, SHA-256 010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834, clean status and the original HEAD. Every command/output/exit is in runner/e3b-oracle-repair.txt. No second install was needed.

The prior setup HOLD is preserved in setup-hold-1/ and runner/released/HOLD-e3b-oracle-eol.txt. That setup issue is resolved under release 99bf20eb.

Baseline: 236/236 passed across all seven existing test files in the allowlist, exit 0. Evidence: runner/e3b-baseline.txt and baseline-vitest.json.

## RED verification

Typecheck exit 0, including Svelte 0 errors and 0 warnings. Lint exit 0. Evidence: runner/e3b-red-typecheck.txt and runner/e3b-red-lint.txt.

RED: **306 total, 58 intended failures, 248 protected passes**. The child test process exited 1; the shared runner's red kind exited 0 as required. Every failure is an AssertionError at its target. There are zero setup failures, unexpected passes, unexpected failures or failures outside the selected allowlist test files.

The pre-run RED-EXPECTATIONS.json declared these same totals before RED ran: 51 new feature failures, seven approved old-pin failures, 229 unchanged baseline controls and 19 new protected controls.

| Test file | Total | Intended failures | Protected passes |
|---|---:|---:|---:|
| guard-bot-self.test.ts | 36 | 1 | 35 |
| npc-interaction-consent.test.ts | 46 | 2 | 44 |
| npc-interaction-week.test.ts | 33 | 1 | 32 |
| npc-ntr-c14.test.ts | 28 | 1 | 27 |
| npc-ntr-command.test.ts | 71 | 0 | 71 |
| npc-ntr-hooks.test.ts | 80 | 47 | 33 |
| npc-interaction-data.test.ts | 12 | 6 | 6 |

Targets cover tier boundaries and highest regular, stable factor/rounding, the Corrupted refusal threshold and saved seq/replay, all five body parts through voluntary/Force/request completion, strict extras draw2 and same-week reuse, base/extra overflow rollback, per-NPC ownership, Brothel building/no-hobby/roleplay rules, optional venue schema, pending Brothel replay/Force, exact history catalog/template diagnostics and guard date generation. Old full-state body pins are extended independently without production addBody calls.

All existing E3a cases remain unchanged and pass. The added TASK-14 P3 E3B_RELOAD_PLEAS control passes with pleas=1 after both JSON and store reload and equal next resolution. The 19 new protected controls are explicitly listed in RED-RESULTS.json; they were classified before execution, not treated as unexpected feature passes.

The complete test stdout/stderr and exact command are in runner/e3b-red.txt. red-vitest.json contains every full failure message. RED-RESULTS.json contains the 58-case assertion/location inventory and per-file counts. One initial reporting read exceeded the tool output cap; a bounded read was used, without changing or rerunning tests.

## Change size and hashes

8 files, 314 insertions and 5 deletions: 319 changed lines in this RED diff. The product portion is still unimplemented. With approximately 80–130 product lines remaining, the updated combined projection is about 399–449 lines, below the original estimate and the approximate 1,500-line checkpoint.

```text
 .../__tests__/npc-interaction-data.test.ts         |  21 +-
 .../src/__tests__/fixtures/p7e-e2-path-diff.ts     |   4 +-
 .../src/__tests__/guard-bot-self.test.ts           |  15 ++
 .../src/__tests__/npc-interaction-consent.test.ts  |  12 +
 .../src/__tests__/npc-interaction-week.test.ts     |   2 +-
 .../simulation/src/__tests__/npc-ntr-c14.test.ts   |   1 +
 .../src/__tests__/npc-ntr-command.test.ts          |  12 +
 .../simulation/src/__tests__/npc-ntr-hooks.test.ts | 252 ++++++++++++++++++++-
 8 files changed, 314 insertions(+), 5 deletions(-)
```

RED.patch is 35191 bytes, SHA-256 a18235426415f1f143f712296433b07e6a25c2a4ee705dac85889e8e5d2db5ab. RED-EDIT.json records each file's original BOM/EOL, base blob, before/after working-byte hashes and LF-normalized post-hash. Existing BOM/EOL formats were preserved; no blank final line was added. Nothing is staged.

## HOLD and relay

This is the requested Step 5 handback HOLD, not an unexpected RED failure. No product implementation, commit or push may start without the next release.

Worktree retained: C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e3b, for the resumed approved stage. The E3a and other existing worktrees remain untouched. The only deletion was the explicitly authorized temporary oracle working-copy removal immediately restored from git. No worktree/branch removal, stash, reset or clean occurred. No storage was reclaimed.

Delivery: C:/Users/ADMIN/.t3/local-drafts/p7e-e3b/delivery

T3 Claude can relay p7e-e3b/ to docs/codex-handoff under carry-over/p7e-e3b-local/, add/overwrite only.
