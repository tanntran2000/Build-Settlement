# TASK-45 · Independent G4 re-review · PR #162 · P6-C C3 fix-3

| Record | Value |
|---|---|
| Inspected detached head | `2acd4b30f548c72386c65413a8cda2bc9201aa22` |
| Tree | `cfd0fd1a3561db192dc678c1dc7c854ad5846f9d` |
| Base | `560dc75337c1ee9612b3f0593b41c92fa31bdf20` |
| Mailbox read | `7b1100c96c0d2d63df4a428f719eff09c77c503b` · protocol v1.6 |
| Run | 2026-12-25 UTC · GPT-6 Codex Cloud · launched by T3 Claude on TUF |
| Basis | TASK-42 through TASK-44, Claude's TASK-44 response, fix-3 release and plan through Correction 9 at `ffaa789704605fa26d13ae4c81915d4e7f0b7696` |

## Results

| Check | Independent evidence |
|---|---|
| Scope | Two commits from `e82abda4`. Test tree `cc1bda41076c4923620592321f3882498389f1c3`. One product file +6/−5 and two tests +24/−1. The only changed existing assertion compares delegated content instead of identity, as authorized by “Sửa tận gốc C3”. |
| One read | In `packages/simulation/src/character-life-command.ts:35–37,107–113` the caller's command is used only to obtain the descriptor snapshot. ENACT_LAW also snapshots its lobby. Both post paths, both city paths, preconditions and all other handlers use the captured values. Further copies in handlers read stable data. |
| TASK-44 | Closed. The exact proxy no longer replaces the protected farm. The refusal code depends on which tile is present in the descriptor, detailed below. The valid unrelated replacement still succeeds. |
| C3_F12 | The test compares complete results with strict equality and throws on repeat inspection. An instrumented in-memory replay counted violations even if the dispatcher caught an exception. The 160 generated steps tried 49 distinct types, succeeded for 39 and included four lobbies. The additional minimal payloads brought coverage to all 59 distinct types. Zero direct or duplicate reads detected. An additional nonempty curfew vote with free set to pay succeeded and spent 11,000 milli with zero violations. |
| Plain commands | Compared separately bundled main and head on 38 law-vote cases with ordinary and null prototypes. Error codes and messages, successful law state, revision and gold matched. Missing lobby gave INVALID_COMMAND, malformed lobbies gave LOBBY_INVALID, empty curfew votes gave VOTE_SHORT and a valid paid vote passed. Checked extra keys, stale revision, arrays, symbols, hidden fields, constructor, __proto__, and accessors. No getter ran and the inputs remained unchanged. |
| Earlier reviews | TASK-42 F1–F7 and TASK-43 R1–R3 remain closed. The focused suites exercised Love settlement, key checks, shop and care commands, arithmetic limits, optional ids, history retention and saved refusals. No new issue found in the integrated paths reviewed. |
| Performance | Both fix-3 TUF timing files identify this head and tree. The 100-NPC, 14-piece medians were 42.83 and 42.43 ms, below the 50 ms TUF limit in Correction 8. |

## Exact REPLACE result

The literal TASK-44 proxy stores plain-1 and returns field-1 only through a direct property read. With the pending date and farm fixture, main returned REFUSAL_OPEN. Fix-3 returned **INVALID_PLACEMENT** because the captured command asks to put a farm on plain-1. The direct read is never invoked. A descriptor naming the protected field-1 returns **REFUSAL_OPEN**, including when the direct read would name plain-1. Replacing plain-1 with a processor succeeds while field-1 keeps its two workers and resident.

The task predicted REFUSAL_OPEN for the literal proxy. Correction 9 makes the descriptor authoritative, so the observed refusal is consistent with the approved rule. The two views can diverge only for an in-process proxy, outside normal play. No change recommended.

## Execution and findings

- `git diff --check` against both main and fix-2 exited 0.
- Vitest ran character-life-command, npc-gift-command, canonical-state and npc-interaction-consent at the pinned head. All 254 tests passed in 35.20 s, exit 0.
- Node probes compared base and head in memory and independently counted repeated reads during C3_F12. No P1, P2 or P3 findings remain.

## Limits

The 59-type check includes refusals and does not prove successful execution for every command. I reviewed the fix-3 diff in the context of the earlier whole-PR reviews. I did not repeat the full unit suite, build, CI, smoke, 500-seed bot or timing runs. The TUF numbers are from the delivered logs. No product edits, PR actions or merge.

VERDICT: PASS
