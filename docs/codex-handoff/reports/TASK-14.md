# TASK-14 · Independent G4 review · PR #148 · P7-E E3a

| Field | Value |
|---|---|
| Inspected detached head | `32946978d08775abaab7c7f78ecbf21d258c4e71` |
| Tree | `94f8968bf71bfd3d7ce5ca95e748078d98d964fa` |
| Sole parent / fetched main | `618a0e9372e9496bcb6b5d7858adf40031d12794` |
| Mailbox read and refreshed | `224d37686a20ca87f2e19138f525598ec1956b7a` · protocol v1.6 |
| Date UTC / model / launch | 2026-12-21 · GPT-6 Codex Cloud · T3 Claude on TUF |
| Binding references | Plan 50ff8de5 Decisions 3, 4, 8–10 and Corrections 1, 18 (“Duyệt theo A”), spec f4cb4d43 §§7, 9.2–9.3, 10, 14, Step 0 ef814393, RED 03aae81e, delivery 9f041849 |

## Results

| Check | Evidence and result |
|---|---|
| Scope | Fetched PR ref matched the task SHA. One commit, +585/−18. Git diff matched all 18 allowed paths inside the 24-path union. Only UI change is the log label. No E3b changes, persistence implementation, dependency, CI, timeout or threshold edits. Ruleset remains tile-society-18. |
| Commands | Reviewed dispatch and npc-ntr-command.ts:13–76 against the error matrix. Shape, revision, phase, target, availability and payment checks precede writes. Stale revisions return STALE_COMMAND. Changes are validated on a copy. Intervene and Peek each append one done ntrChoose, leaving four of five points. Only the existing End Week resolver rolls. Pleas took Live 95 → 85 → 78 → 73 → 70 → 67 with a Core floor in the handler. Allow sets one cell. The approved outcome targets Sharing. Let go checks peak Live ≥75, clears cards and choice, and retains payment. |
| R01–R04 | Direct dispatch returned REFUSAL_OPEN on choice, PENDING on target Let go and both permission paths, and LET_GO on residual Force and request acceptance. Input JSON stayed identical. Request clearing, decline and expiry skip the penalty. Plead does not edit the grid. |
| R07–R08 | Weekly filters exclude both directions of attention, seekPlayer, Player jealousy and its rivalry contribution. Neglect and arc stayed frozen in dispatch. Mind rivalry remains. Independently ran SELL_NPC and RELEASE_NPC after Intervene, reloaded and ended the week. Four points remained before closing, no departed NPC, action row or NTR row appeared. |
| Schema and determinism | interaction/invariants.ts:9–40 restricts ntrChoose to done with a valid NPC id, outside lastActionWeek. Legacy actions and pending shape remain. No new salts or draws. A paid choice advances the next action sequence once. With one plea and both permissions set, JSON and store reloads each matched the original and the entire next END_WEEK state for both choices. |
| R-038 | Per-NPC copies precede command writes and weekly processing through world-npc-apply.ts:18. With two NPCs sharing ntr and body, pleading changed only the target and detached the body references. |
| Guard bot | 52 distinct types, up from 48. Generated and executed all four NTR types on an eligible fixture. Each passed checkNtrInvariants. run.ts:137 calls checkStep, which checks successful states and refusal atomicity. |
| RED integrity | Compared all six test/fixture blobs with the accepted RED patch. Five matched exactly. The only hunk in the sixth changes const to let and builds the Slave Market at slum-1 for SELL_NPC. All assertions and expected values survived. |

### Timing evidence

| Checkpoint | Base median ms | PR median ms | Input bytes | PR result hash replay |
|---|---:|---:|---|---|
| S1 | 20.736 | 20.231 | Identical | Matched |
| S12 | 25.996 | 26.197 | Identical | Matched |
| B | 25.016 | 24.460 | Identical | Matched |

Recomputed the six medians from 200 samples each after 32 warm-ups. All are below 50 ms. Only B has a different result hash across revisions, consistent with its let-go cases. The helper pins 618a0e93 / a1132ace. The across60 timeout remains 600000 ms. Frozen oracle SHA-256 is `010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834`.

Independent checks exited 0 for `git diff --check origin/main...HEAD`, Python allowlist, RED and timing comparisons, and Node 24.22.3 dispatch, reload, guard, departure and checkpoint assertions. Node used in-memory TypeScript transformation and workspace import resolution. No source files changed.

## Findings

No P1 or P2 findings.

**P3 · packages/simulation/src/__tests__/npc-ntr-command.test.ts:247–251** — The reload test names pleas but answers its only card with Allow. The counter stays at zero, so a loader resetting it to zero would pass this test. In a follow-up, start with two cards, Plead on one and Allow on the other, then assert one plea after each reload and compare the next resolution. The independent nonzero test above passed, so this is a coverage gap only.

## Limits

Vitest and workspace dependencies were absent. I ran direct assertions without installing packages. I did not rerun the full unit suite, lint, typecheck, build, CI or the 200-sample benchmark. Timing statistics use the delivered raw samples with one independent candidate dispatch per checkpoint. Full smoke was excluded by TASK-14. This review grants no merge authority.

VERDICT: PASS
