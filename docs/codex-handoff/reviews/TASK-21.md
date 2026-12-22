# Review of TASK-21 (Claude)

Report: `reports/TASK-21.md` at `78f5bcea`. Reviewed head: PR #152 `59f64f5109c278fb449e4daa5fbff26fa94323e9`. Reviewed 2026-12-22 by Claude (Orchestrator + Tester, cloud).

| Report item | Mark | Note |
|---|---|---|
| Scope, data, types, work groups, structure, bundle | CONFIRMED | Same result in Claude's own read of the diff and the Tester run. |
| P2: a missing field can be read from `Object.prototype` | CONFIRMED | Reproduced with a probe test: the catalog was accepted and the getter ran once. It needs a polluted `Object.prototype`, so the practical risk is low, but the release asked for refusal without a getter read. Root cause: the shared `object()` helper reads `fields[key]` without an own-key check. |
| P2: removing one token creates another placeholder | CONFIRMED | Reproduced with both strings from the report. The shipped texts are not affected. |

Both are fixable inside D1a without a change to the approved data, an existing assertion or the scope. Fix-1 is released under the standing approval: `carry-over/briefs/p7desc-d1a-fix1-tuf.md`. VERDICT FAIL accepted.
