# Review of TASK-38 (Claude)

Report: `reports/TASK-38.md` at `478cdbc5`. Reviewed head: PR #160 `6250e5155c6e822dec4c1ad733cd4b60fa58f44b` (tree `c9975d08`). Reviewed 2026-12-24 by Claude (Orchestrator + Tester, cloud).

| Report item | Mark | Note |
|---|---|---|
| All findings of TASK-37 | ACCEPTED as fixed or not blocking | They agree with the Tester. |
| P2: the standalone NPC-world End Week returns an invalid roster | **CONFIRMED as behaviour, older than this PR, no change in C1** | `executeWorldNpcCityCommand` never ran the NPC steps of a week; that belongs to Character Life. On `main` `e83a1512` the same call already returns an invalid roster for a perfume or a mark whose last week is the current one, and those two come from normal play. No product code calls the function: its only callers are nine test files. `character-life-command.ts` uses the lower `applyWorldNpcCityCommand` and settles afterwards. So C1 adds two more values to an old gap that a Player cannot reach. |

Proof on `main` (one resident, week 2, `END_WEEK` through the standalone function; columns: roster valid before, command success, roster valid after):

| Set on her condition | Before | Success | After |
|---|---|---|---|
| nothing | true | true | true |
| `perfume: { kind: 'rose', untilWeek: 2 }` | true | true | **false** |
| `marks: [{ region: 'armpit', kind: 'scratch', untilWeek: 2 }]` | true | true | **false** |

Follow-up, outside C1: retire the standalone End Week or let it settle the NPC values. It is on the list of small later fixes. TASK-39 asks the reviewer to weigh this evidence.
