# P7-D D2 — Astra round 2 fix report

Date: 2026-12-13 UTC. Builder: gpt-6.1-sol, xhigh reasoning effort.

**Current status: the clone-count HOLD was released under Correction 22; the fix is committed, all gates and smoke passed, and the branch was pushed.** Tested/pushed HEAD: `1b8937452382ab28d7166ec3144a0761be33b111`; tree: `b7ae273b11eb712e7f8d77ce9c0eb75276fdf00f`.

The original HOLD sections and their then-current identity, results and uncommitted-state descriptions below are preserved as historical evidence. The release and successful continuation are recorded after that original record, under “Correction 22 release and completed continuation”.

Owner (Tân), verbatim: **“Sửa tận gốc (Recommended)”**.

## HOLD and required decision

`run:fix2-green` failed at `packages/simulation/src/__tests__/end-week-checks.test.ts:109`, test `End Week makes no extra copy`:

```text
AssertionError: expected 18 to be 15 // Object.is equality
expect(cloneCount).toBe(POST_TASK1_END_WEEK_CLONES);
```

The approved Correction 21 implementation makes an independent `structuredClone` for every NPC on End Week. This run observes 18 calls against the existing exact pin of 15. The new ownership regressions pass. The brief forbids changing an existing assertion or retrying a failed GREEN phase, so work stopped without changing the pin or attempting another implementation.

The owner/Orchestrator must reconcile the required per-NPC cloning with this existing clone-count contract before a release. No proposed assertion or scope change has been applied. No typecheck, full unit run, commit, quiet, gates, smoke or push was attempted after this failure. The runner's `HOLD.txt` remains in place.

## Reviewed identity and binding inputs

| Item | Value |
| --- | --- |
| PR (unchanged) | https://github.com/tanntran2000/Build-Settlement/pull/132 |
| Starting / current committed HEAD | `e3766f9cf8cd89ca873e9ba844ccdf90e484243f` |
| Committed tree | `6408c6d764d3832606cb2e4e60f6780f28018029` |
| Branch | `feat/p7d-d2-intents-bonds` |
| WP base | `e74dc8f7f7536ffe18bacd183664d4e6b359028c` |
| Worktree | `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01` |
| New commit or push | None; the three source/test edits remain uncommitted. |
| Review SHA-256 | `5011c9277319734ccf121cda44d0ae57d8329a83472f5f01d0339bb38eeb7ebb` |
| Plan `binding-plan-baeb2ed.md` SHA-256 | `c57531a05ba904ad04bc7d0afd952599b49b0ca8f7d5505accf1124d18938e59` |
| Shared runner SHA-256 | `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9` |
| Config SHA-256, unchanged 25 paths | `f568aa0eb4d04561b9e45a6dc10e50af013b8e4e89747e8756fb1696dc61cf21` |

The full Astra round 2 review and Correction 21 items 1–4 were read. All four hashes above were checked before runner phases. `run:fix2-status` confirmed the reviewed HEAD, tree, branch and an empty starting `git status --porcelain`.

## RED: all four specified defects reproduced

Four `AstraR2` blocks were appended to `packages/simulation/src/__tests__/npc-bonds-week.test.ts`. Existing blocks, including every Correction 20 regression, were unchanged. Each new block validates its fixture, dispatches the public command on live and JSON-round-tripped input, compares complete results, and checks an input snapshot and serialized bytes. The real codec also verifies the JSON control state.

Command: `npx vitest run packages/simulation/src/__tests__/npc-bonds-week.test.ts -t AstraR2`.

Result: **4 failed / 38 excluded by the test-name filter**, 42 collected. Child exit **1**, runner exit **0**, duration 2.40 s. All four first failures were exact assertions for the predicted defect, with no setup, mock, type or import failure. No source skip was added.

| Correction | Exact test name | First failure at reviewed HEAD | Match |
| --- | --- | --- | --- |
| 3(a) | `AstraR2 declining a request owns the answered NPC interaction record` | `npc-bonds-week.test.ts:256:66`: `expected [ 3, 3 ] to strictly equal [ 3, null ]` | Yes |
| 3(b) | `AstraR2 declining a request owns the answered NPC relationship record` | `npc-bonds-week.test.ts:275:79`: `expected [ 47, 47 ] to strictly equal [ 47, 50 ]` | Yes |
| 3(c) | `AstraR2 accepting a request owns the answered NPC needs record` | `npc-bonds-week.test.ts:294:63`: `expected [ 100, 100 ] to strictly equal [ 100, 40 ]` | Yes |
| 3(d) | `AstraR2 End Week owns each NPC interaction before neglect and intents` | `npc-bonds-week.test.ts:312:65`: `expected [ 2, 2 ] to strictly equal [ 1, 1 ]` | Yes |

## Uncommitted product fix

| File:line at reviewed parent | Before → after |
| --- | --- |
| `packages/simulation/src/character-life-command.ts:97` | Replace the four-line needs/emotions shallow-copy loop with `if (type === 'END_WEEK') next.npcs = next.npcs.map(npc => structuredClone(npc));`. Every NPC is independently detached before subsequent weekly writes; order and other session fields remain the same. |
| `packages/simulation/src/household-week.ts:136` | Request branch retains `const next = structuredClone(session);`, then assigns `next.npcs = next.npcs.map(npc => structuredClone(npc));`, then resolves `const npc = next.npcs[index];`. |
| `packages/simulation/src/household-week.ts:145` | Remove the now-redundant two shallow copies of `needs` and `emotions`. |
| `packages/simulation/src/household-week.ts:161` | Renewal/lifelong branch retains the session clone, independently clones every NPC with the same map, then resolves the selected household. |

Only these two product files and the approved test file were edited. Product edits used exact, freshly read contexts and preserved CRLF without BOM; the test file remained LF without BOM. The starting byte audit is in `runner/fix2-byte-before.txt`. No post-failure source audit command was run. The prohibited clone sites in `npc-interaction-command.ts`, `world-npc.ts`, `mansion-command.ts` and `npc-acquisition.ts:117` were not edited.

## GREEN result and phases

The targeted command included the complete bonds-week, household-week, character-life-command, npc-life-week and end-week-checks files. This checks both changed command paths, Correction 20 regressions, existing household behavior and the clone-count invariant before the full suite.

```text
npx vitest run packages/simulation/src/__tests__/npc-bonds-week.test.ts packages/simulation/src/__tests__/household-week.test.ts packages/simulation/src/__tests__/character-life-command.test.ts packages/simulation/src/__tests__/npc-life-week.test.ts packages/simulation/src/__tests__/end-week-checks.test.ts
```

Result: **152 passed / 1 failed across 5 files**, duration **6.71 s**. Four files passed completely, including all **42/42** bonds-week tests and every prior Correction 20 regression. The only failure was the existing clone-count assertion above: end-week-checks **14 passed / 1 failed**. Child exit **1**, runner exit **1**. The runner wrote `HOLD.txt` at `2026-12-13T13:19:25.332Z`.

| Phase | Child exit | Runner exit | Result |
| --- | ---: | ---: | --- |
| `run:fix2-status` | 0 | 0 | Reviewed HEAD and clean starting worktree confirmed. |
| `run:fix2-byte-before` | 0 | 0 | Actual CR/LF counts, no BOM, SHA-256 recorded before edits. |
| `red:fix2-red` | 1 | 0 | Expected 4/4 assertion failures, all matched. |
| `run:fix2-own-week-npcs` | 0 | 0 | Replaced the End Week shallow-copy loop with per-NPC clones. |
| `run:fix2-own-notice-npcs` | 0 | 0 | Both notice branches detach each NPC; redundant shallow copies removed. |
| `run:fix2-green` | 1 | 1 | **HOLD:** 152 passed / 1 failed; clone count 18 versus 15. |
| Typecheck | — | — | Not run after HOLD. |
| Full unit suite | — | — | Not run after HOLD. |
| `commit:fix2` | — | — | Not run. |
| `quiet:fix2-quiet` | — | — | Not run. |
| `gates:fix2-gates` | — | — | Not run; no new architecture total. |
| `smoke:fix2-smoke` | — | — | Not run; no new smoke total. |
| `push:fix2-push` | — | — | Not run; no new remote head. |

Evidence: [RED log](runner/fix2-red.txt), [GREEN failure log](runner/fix2-green.txt), [runner HOLD](runner/HOLD.txt), [starting status](runner/fix2-status.txt), [starting byte audit](runner/fix2-byte-before.txt), [End Week edit](runner/fix2-own-week-npcs.txt), [notice edit](runner/fix2-own-notice-npcs.txt).

No test, assertion, timeout or threshold was changed after the failure, and no retry, stash, commit, push or PR edit occurred. The existing worktree and uncommitted three-file fix are retained for the owner's decision. This report is the only post-HOLD write and lives outside the repository.

## Correction 22 release and completed continuation

Owner (Tân), verbatim: **“Đổi ghim thành 15 + số NPC (Recommended)”**. The earlier owner quote **“Sửa tận gốc (Recommended)”** remains binding through Correction 21. Binding plan: `binding-plan-e8cb3f1.md`, SHA-256 `80315d36fde461bf1454e7a212c210c55dffc0f726ecbb9ea7233ee1c82792ef`; both Corrections 21 and 22 were read. Runner and 25-path config hashes were rechecked and unchanged.

Claude preserved the runner HOLD as [HOLD-2-fix2-green-clone-pin-released.txt](runner/HOLD-2-fix2-green-clone-pin-released.txt). `run:fix2-release-status` confirmed the three preserved uncommitted files at reviewed HEAD `e3766f9`, before the approved fourth-file edit. No fix-2 source edit was discarded.

### The sole approved existing-assertion change

`packages/simulation/src/__tests__/end-week-checks.test.ts:109` before:

```ts
  expect(cloneCount).toBe(POST_TASK1_END_WEEK_CLONES);
```

After (comment at 109, assertion at 110):

```ts
  // Correction 21 clones each NPC once.
  expect(cloneCount).toBe(POST_TASK1_END_WEEK_CLONES + state.npcs.length);
```

`POST_TASK1_END_WEEK_CLONES` remains exactly **15**. The three-NPC fixture therefore expects exactly **18**; further copies still fail. No other existing assertion, fixture value, timeout, threshold or test name changed. All Correction 20 tests remain unchanged. CRLF was preserved: CR/LF counts 183/183 → 184/184; BOM absent. Working-tree SHA-256 before → after: `46cddc7e7fab383747b8b2e6a8fd8ddd320c85a42b7d7e4b7b56f9d288997638` → `fa96ad37f0aa9bffdea1bbbe4350163f9c68d45527e010d848cab5ced6c0f124`.

### Commit and exact-head outcome

| Item | Final value |
| --- | --- |
| New commit / tested HEAD / pushed remote HEAD | `1b8937452382ab28d7166ec3144a0761be33b111` |
| Tested tree | `b7ae273b11eb712e7f8d77ce9c0eb75276fdf00f` |
| Parent | `e3766f9cf8cd89ca873e9ba844ccdf90e484243f` |
| Subject | `fix(simulation): clone each npc separately in end week and notices; Astra r2` |
| Scope | Four allowlisted files; 83 insertions, 9 deletions. |
| Targeted verification after release | **153/153** across the same five complete files. |
| Full unit verification | **3,995/3,995** in 195 files, before commit and again in exact-head gates. |
| Architecture tests at exact head | **154/154**. |
| Full CI smoke at exact head | **506/506**, 49.0 min, no retry. |
| Final worktree | Clean, confirmed by `run:fix2-final-status`. |

The commit message quotes Corrections 21 and 22 and both owner decisions verbatim; see [commit-fix2.txt](commit-fix2.txt). The runner wrote [tested-head.json](runner/tested-head.json). No source or report file was edited while smoke ran. The original HOLD was not bypassed: only the owner's released assertion change was applied, followed by new phase labels.

### Continuation phases

All phases used the unchanged shared runner. Logs contain full commands, outputs, exits and UTC times. The original RED and clone-count HOLD are retained in the earlier table.

| Phase | Child exit(s) | Runner exit | Result |
| --- | --- | --- | --- |
| `run:fix2-release-status` | 0 | 0 | Preserved three-file fix confirmed at the reviewed parent. |
| `run:fix2-c22-pin` | 0 | 0 | Applied only the approved assertion and one-line comment; recorded before/after bytes. |
| `run:fix2-green2` | 0 | 0 | Same five files: **153/153**, 6.74 s. |
| `run:fix2-typecheck` | 0 | 0 | Workspace passed; Svelte 0 errors / 0 warnings. |
| `run:fix2-unit` | 0 | 0 | **3,995/3,995**, 195 files, 133.74 s. |
| `run:fix2-diff` | 0 | 0 | Complete four-file diff saved. |
| `run:fix2-diff-check` | 0 | 0 | `git diff --check origin/main`: no whitespace defect. |
| `run:fix2-byte-audit` | 0 | 0 | UTF-8, BOM, CR/LF and EOF checks passed for all four files. |
| `commit:fix2` | 0, 0 | 0 | Add and commit succeeded; all paths allowlisted, worktree clean. |
| `quiet:fix2-quiet` | 0 × 11 | 0 | Passed on scheduled round 11/12; final mean 4.4%, peak 13%, ports free. |
| `gates:fix2-gates` | 0 × 7 | 0 | All seven gates passed at `1b893745`. |
| `smoke:fix2-smoke` | 0 | 0 | **506/506**, 49.0 min, CI=1. |
| `push:fix2-push fix2-gates fix2-smoke` | 0, 0 | 0 | Fast-forward push; `ls-remote` equals tested HEAD. |
| `run:fix2-final-status` | 0 | 0 | Empty `git status --porcelain` after push. |

The quiet phase was one invocation with the runner's configured internal sampling rounds, not a phase retry. UTC `2026-12-13T13:30:40.157Z` → `14:22:04.140Z`, **3,083.983 s**. Ports 4173/4174 were free in every round.

| Scheduled round | CPU mean | CPU peak | Quiet |
| --- | ---: | ---: | --- |
| 1 | 8.2% | 23% | No |
| 2 | 12.6% | 28% | No |
| 3 | 19.8% | 71% | No |
| 4 | 10.0% | 19% | No |
| 5 | 19.2% | 60% | No |
| 6 | 7.8% | 18% | No |
| 7 | 7.4% | 24% | No |
| 8 | 13.6% | 47% | No |
| 9 | 9.0% | 19% | No |
| 10 | 20.8% | 42% | No |
| 11 | 4.4% | 13% | Yes |

Gates ran UTC `14:22:10.739Z` → `14:27:10.229Z`, **299.490 s**, at the committed HEAD and tree with a clean worktree before and after.

| Gate | Command | Exit | Result |
| --- | --- | ---: | --- |
| 1 | `git diff --check origin/main...HEAD` | 0 | No output. |
| 2 | `npm run lint` | 0 | Passed. |
| 3 | `npm run typecheck` | 0 | Passed; Svelte 0 errors / 0 warnings. |
| 4 | `npm run check:architecture` | 0 | No violations, cycles or errors. |
| 5 | `npm run test:architecture` | 0 | **154/154**, 42.412 s. |
| 6 | `npm test` | 0 | **3,995/3,995**, 195 files, 134.64 s. |
| 7 | `npm run build` | 0 | Passed. |

Smoke ran UTC `14:27:52.186Z` → `15:17:04.932Z`, **2,952.746 s** including regression build. The runner set CI=1 and ran the full suite with one worker: **506 passed, 0 failed**, Playwright duration 49.0 min. Tested HEAD and clean worktree were confirmed before and after. The existing Vite large-chunk and `NO_COLOR`/`FORCE_COLOR` advisories did not change exit status; no warning threshold or build configuration changed.

Push ran UTC `15:17:11.802Z` → `15:17:18.405Z`, **6.603 s**. The runner verified both exact-head evidence logs, pushed without force, then checked:

```text
1b8937452382ab28d7166ec3144a0761be33b111 refs/heads/feat/p7d-d2-intents-bonds
```

PR #132 remains linked in T3. No PR content was edited and no merge was attempted. GitHub CI and independent re-review at the new head are not claimed as complete. Claude's required 100-NPC tick remeasurement remains with Claude under Corrections 21–22.

### Final four-file scope and byte inventory

Diff against reviewed parent `e3766f9`:

| File under `packages/simulation/src/` | Added | Removed | Change |
| --- | ---: | ---: | --- |
| `__tests__/end-week-checks.test.ts` | 2 | 1 | Correction 22 comment and exact `15 + NPC count` assertion only. |
| `__tests__/npc-bonds-week.test.ts` | 74 | 0 | Four appended Correction 21 regression blocks; existing blocks unchanged. |
| `character-life-command.ts` | 1 | 4 | Independent per-NPC End Week clones replace the shallow-copy loop. |
| `household-week.ts` | 6 | 4 | Independent NPC clones in both notice branches; redundant shallow copies removed. |
| **Total** | **83** | **9** | All four paths already allowlisted. |

The final byte audit ran before commit. No source file changed after it. Counts are actual bytes; the LF-only test remained LF-only, and CRLF files remained CRLF. Every file is valid UTF-8 without BOM, with one final newline and no trailing blank line.

| File under `packages/simulation/src/` | Bytes | CR before → after | LF after | SHA-256 of working-tree bytes |
| --- | ---: | --- | ---: | --- |
| `__tests__/end-week-checks.test.ts` | 9,792 | 183 → 184 | 184 | `fa96ad37f0aa9bffdea1bbbe4350163f9c68d45527e010d848cab5ced6c0f124` |
| `__tests__/npc-bonds-week.test.ts` | 42,669 | 0 → 0 | 317 | `1e095a29eec751fb519c055b426b6b80a290e04363b67609eca7a22b2514f7a3` |
| `character-life-command.ts` | 14,871 | 200 → 197 | 197 | `54a581898bffa72a039a785aa7bb7670fb4ba2cca9fa43192d28d74a5de025ec` |
| `household-week.ts` | 11,047 | 180 → 182 | 182 | `de5c02bbc44668cac771602f18a834f5c662f94e72b8ef74e6c52d15fd24ebf9` |

The old `npc-life-week.ts` ordinal ordering and Authority regression remain unchanged. Correction 21 item 4's clone sites, meeting-pair algorithm, P3 notes, ruleset, data, UI, save layout, fixtures, golden and timeouts remain outside this fix. The existing worktree is retained clean on the pushed branch.

### Continuation evidence index

- [Release status](runner/fix2-release-status.txt), [approved pin edit and hashes](runner/fix2-c22-pin.txt), [targeted GREEN 153/153](runner/fix2-green2.txt).
- [Typecheck](runner/fix2-typecheck.txt), [full unit 3,995/3,995](runner/fix2-unit.txt), [full four-file diff](runner/fix2-diff.txt), [whitespace check](runner/fix2-diff-check.txt), [byte audit](runner/fix2-byte-audit.txt).
- [Commit](runner/fix2.txt), [quiet](runner/fix2-quiet.txt), [gates 1–7](runner/fix2-gates.txt), [full smoke](runner/fix2-smoke.txt), [push and remote verification](runner/fix2-push.txt), [final clean status](runner/fix2-final-status.txt).
- [Commit message with both corrections and owner quotes](commit-fix2.txt), [tested HEAD and tree](runner/tested-head.json), [preserved released HOLD](runner/HOLD-2-fix2-green-clone-pin-released.txt).

Final result: the owner's released fix is committed and pushed at the tested head, with all required local checks passed. Independent tick measurement, testing and Astra round 3 remain the Orchestrator's handoff.
