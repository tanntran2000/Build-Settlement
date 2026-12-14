# P7-D D3 — GREEN HOLD 2 at green-arcs (A014 fixture)

Date: 2026-12-14. Builder: **gpt-6.1-sol / xhigh**. D3.1 implementation is uncommitted. The first prescribed GREEN run returned **31 passed / 1 failed**. The shared runner wrote `delivery/runner/HOLD.txt`; no retry, assertion change, commit, D3.2 command work, gate, smoke or push followed.

## Failure and source evidence

`run:green-arcs` (`npx vitest run packages/simulation/src/__tests__/npc-arcs.test.ts`) failed only:

```text
checks arc gates before the closing Bedroom affection gain
AssertionError: expected 49 to be 50 // Object.is equality
packages/simulation/src/__tests__/npc-arcs.test.ts:185:98
```

Vitest: 32 tests, **31 passed / 1 failed**, duration 3.94 s (tests 2.18 s). Child exit1; runner exit1. Full output: `delivery/runner/green-arcs.txt`. The accepted test was left unchanged.

Read-only inspection after the failure establishes a test-fixture mismatch:

- A014 sets the resident's room to `room-3` and raises that room's level to3, but never sets its type to Bedroom (`npc-arcs.test.ts:184`).
- `acquisition-fixture.ts` calls `seedFixtureMansionBeds` in town/populate. The actual helper is exported by core/package.json as `./src/__tests__/helpers/npcs.ts`.
- `core/src/__tests__/helpers/npcs.ts:23–38` resets `nextRoomSeq = 3`; its first appended room is **`append('maids-quarters', 10)`**. Thus this fixture's `room-3` is Maids' Quarters.
- `mansion/effects.ts` builds effects from each room's **typeId and level**, not its id. Increasing Maids' Quarters to level3 does not give a Bedroom's affection effect.

The observed unchanged affection49 is consistent with occupying Maids' Quarters. This is evidence for an A014 setup defect, not permission to change the test. No Mansion product code has been changed and no new probe/test run was made.

**Proposed narrow owner release:** in A014 setup only, set the already-selected `room-3`'s `typeId` to `bedroom` before its existing level3 assignment (or construct a valid level3 Bedroom through the existing room setup). Preserve every assertion, value, name and timeout. Then re-run the complete arc file under a new label. The Builder has not applied this proposal.

## Work preserved before HOLD

Seven production paths were changed within the 14-path allowlist:

| Path | Uncommitted implementation |
|---|---|
| packages/core/src/bonds/rules.ts | arcTemplate, arcStageName, nextGate, arcRoad, lordTraitTier using shipped data |
| packages/core/src/interaction/rules.ts | Dark slave consent in existing status factor; shared precise scaling and final stat write rounding |
| packages/simulation/src/npc-arcs-week.ts (new) | runArcStep and runSecretStep, ordinal id processing, safe counts, only new reveal salt |
| packages/simulation/src/npc-interaction-week.ts | opening-trait hooks, early Dark obedience, Light neglect parity, arcs → reveals → lock/log reset, omitted/frozen report fields |
| packages/simulation/src/npc-interaction-command.ts | Dark Gift/Praise-Respect scaling; Light Discipline/force-success resentment with owned recipient records |
| packages/simulation/src/npc-acquisition.ts | Light Trust/affection bonus at common admission, generation/pricing untouched |
| packages/simulation/src/index.ts | public weekly arc/reveal exports |

No RED test changed during this implementation turn. E01/E02 and both new test files remain as accepted after Correction24. The five R-038 clone statements were not edited. Existing no-trait scaling callers retain their truncation; new lord-scaled writes round after combining the old stat and all factors.

The other 31 arc-file tests passed, including all trait hook tests, completion/tier/order tests, ownership, automatic secret reveal and deterministic replay. Their pass does not substitute for a full GREEN file or the later unit/typecheck/gates.

## Bindings, report preservation and phases

Correction25 was read in full and verified: plan SHA-256 `f19cff7b341bc5d6faef1c7abeef6b1c66c4d08f2c6c85ddbdd3848a6eebee8b`. Runner SHA-256 `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`; config SHA-256 `a22eb9056596b6c025c9beed50dfdc61306414b3e3c02854e319afd21ff676ea`; all matched before execution.

Owner quotes retained for the eventual commits: “Giao Step 0 D3 đi”; “Duyệt cả 6 theo A (Recommended)”; “Sửa 3 test, làm tiếp (Recommended)”; “Đưa bước lộ bí mật vào D3.1 (Recommended)”. Correction25 permits reveal in D3.1 and preserves the two-commit split; it does not authorize a new test edit.

The previous report was preserved with a plain rename, through the runner, as `delivery/GREEN-REPORT-HOLD1.md`; no prior evidence was overwritten. No smoke was running while any file was edited.

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:green-start-status | 0 | 0 | Base HEAD/tree and accepted four-path RED state |
| run:green-preserve-hold1 | 0 | 0 | Plain Rename-Item preserved HOLD1 report |
| run:green-arcs | 1 | 1 | 31 passed / 1 failed at A014; runner HOLD |
| commit:d3-1 | — | — | Not attempted |
| D3.2, full unit/typecheck, architecture, gates, smoke, push | — | — | Not attempted; no new totals or remote head |

HEAD remains `5e9c7760ddf411750584b7699532cba99f72f7ea`, tree `b7ae273b11eb712e7f8d77ce9c0eb75276fdf00f`, branch `feat/p7d-d3-arcs-secrets`. Product edits are preserved in the worktree; no stash/reset/rebase occurred. No PR was opened or edited.

Byte reads during implementation confirmed acquisition retained CRLF (190 CRs after five added lines) and the simulation barrel retained CRLF (12 CRs after one added line). Other touched production files use their existing LF convention; the new weekly file uses LF. The final exhaustive byte/diff-stat and tick-budget evidence remains pending because the runner HOLD stopped verification.

**HOLD:** await owner/Claude resolution of A014's room-type setup before any source/test edit or further runner phase. No retry has been made.
