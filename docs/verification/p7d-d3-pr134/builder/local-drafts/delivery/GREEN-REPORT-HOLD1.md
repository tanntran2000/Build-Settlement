# P7-D D3 — GREEN HOLD 1: D3.1 test depends on D3.2

2026-12-14. Builder: **gpt-6.1-sol / xhigh**. This is a pre-implementation HOLD, not a GREEN result. No product or test file was edited in this turn. No GREEN test, commit, gate, smoke, push, PR or merge was attempted.

## Blocking dependency and required decision

The GREEN brief step 1 requires the complete `npc-arcs.test.ts` file to pass 32/32 before `commit:d3-1`. It also says: **“If D3.1 cannot be committed on its own with its own tests green, HOLD with the reason; do not merge the two tasks into one commit without the owner.”**

The accepted A032 block has a D3.2 dependency:

- `packages/simulation/src/__tests__/npc-arcs.test.ts:373` names the test `preserves deterministic full weeks with generated arcs and secrets`.
- Line 375 supplies two unrevealed spy secrets with `sinceWeek: 1`; the fixture world is week30, so the first closing week is past the eight-week automatic reveal minimum.
- Line 379 asserts both arc completions **and** `expect(report.secrets).toStrictEqual(saved.npcs.map(npc => npc.character.id));`.
- Binding plan line200 lists D3.1's arc helpers and `runArcStep`, returning arcs/trait. Line206 assigns `runSecretStep` to D3.2. The GREEN brief likewise assigns reveal production and report secrets to step 2.
- Current `npc-interaction-week.ts:67–76` runs bonds, then clears locks/resets the log and builds a report without secret reveals. D3.1-only arcs/trait hooks cannot satisfy A032's secret-id assertion.

This is a static dependency finding; no new failing run is claimed. The accepted RED run already stopped A032 at its explicit missing runArcStep assertion, so its later secret assertion was not exercised there. Making the complete file green before the first commit requires crossing the ordered task boundary or changing the accepted test contract. Neither has been done.

**Recommended owner option A:** permit the narrow prerequisite `runSecretStep` and its ordered report wiring to be implemented before `commit:d3-1`, retaining all test names/assertions and the two-commit split; D3.2 then adds ANSWER_SECRET, routing, observation and the remaining verification. **Option B:** revise the test/commit contract so the mixed arc-and-reveal A032 case belongs to D3.2. No option is assumed approved, no test is moved/skipped, and the tasks are not combined into one commit.

## Verified bindings and current worktree

Corrections 23 and 24 read in full. Plan SHA-256 `e82c585bf7a38ebb1f41f2663ed4deec64d7191e255b78a5fd540670324a20a5`; runner SHA-256 `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`; config SHA-256 `a22eb9056596b6c025c9beed50dfdc61306414b3e3c02854e319afd21ff676ea`. All matched before the runner phase.

Owner quotes retained as binding context: “Giao Step 0 D3 đi”; “Duyệt cả 6 theo A (Recommended)”; “Sửa 3 test, làm tiếp (Recommended)”. They approve the RED/state/rule contracts; they do not release the GREEN brief's explicit task-separation HOLD above.

HEAD `5e9c7760ddf411750584b7699532cba99f72f7ea`; tree `b7ae273b11eb712e7f8d77ce9c0eb75276fdf00f`; branch `feat/p7d-d3-arcs-secrets`. Status remains the accepted RED state:

```text
 M packages/simulation/src/__tests__/npc-interaction-simple.test.ts
 M packages/simulation/src/__tests__/npc-interaction-week.test.ts
?? packages/simulation/src/__tests__/npc-arcs.test.ts
?? packages/simulation/src/__tests__/npc-secrets.test.ts
```

## Phases and results

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:green-preflight-status | 0 | 0 | Exact base HEAD/tree and accepted four-path RED worktree |
| run:green-arcs | — | — | Not run: task-boundary dependency found by source inspection |
| commit:d3-1 / commit:d3-2 | — | — | Not attempted |
| GREEN unit/typecheck, gates, architecture, smoke, push | — | — | Not attempted; no new totals or remote head |

Runner log: `delivery/runner/green-preflight-status.txt`. No runner failure or own tool error occurred. No runner HOLD.txt was created by this read-only phase. Prior RED totals belong to RED2-REPORT.md and are not presented as GREEN results.

**HOLD:** stop here under GREEN brief step 1. Await a release that resolves this narrow dependency before product work.
