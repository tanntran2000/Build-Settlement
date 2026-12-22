# TASK-22 · Independent G4 re-review · PR #152 · P7-DESC D1a fix-1

| Run | Evidence |
|---|---|
| Inspected detached | `f2d7ef36a29942bbd0e8bc7ee30486216addb443` |
| Tree | `20de3b763215721c27fd126a8cc599f8f7492331` |
| TASK-21 parent | `59f64f5109c278fb449e4daa5fbff26fa94323e9` |
| PR base | `2d9baa377966e9c58cd86803076b909b25f4686d` |
| Mailbox read | `5d17faa3ba76c3f681f34a53641d0704a6197c7a`, including task commit `c2bd80c27d3f2e250c7ab815f0f6ea46ab759586` |
| Run | 2026-12-22 UTC · GPT-6 Codex Cloud · T3 Claude on TUF resumed the PR #152 thread · protocol v1.6 |
| Binding | TASK-21 plan and spec at `17de581a`, Correction 1, D1 contracts, test plan and D1a release, plus fix-1 release `9b35d1a7` |

| Check | Independent result |
|---|---|
| Scope and assertion integrity | `git diff --stat HEAD^ HEAD` shows only the condition test and validator, +24 / −7. All 17 test lines are additions. The full-index test diff matches fix1/RED.patch byte for byte. Both SHA-256 digests match the release. The complete PR remains within the six paths. |
| TASK-21 P2 inherited field | Closed. Both inherited sources passed on the parent. The head rejected both with the exact required message and zero getter reads. |
| TASK-21 P2 joined placeholder | Closed. All three D110 inputs passed on the parent and failed as required at the head. All 10,047 generated cases across five templates agreed with an independent token scan, including 180 valid cases. |
| Shared helper | All 14 shipped catalogs validated identically on parent and head. The two versions also agreed on returned data or error class and message for 1,176 building field cases, 448 accepted and 728 rejected. Covered required and optional fields, deletion, explicit undefined, null, invalid values and own values. |
| TASK-21 regression checks | All 64 exact diagnostics matched. All 452 shape mutations raised CatalogError with zero getter reads. All 41 containers were frozen. The six groups still partition all 16 manager IDs. Signed controls passed. Decision 1 data, Decision 2 types, catalog and exports are unchanged. No new runtime imports, cycle or LAW-02 issue. |
| First download | Recompressing the delivered fix-1 JS and CSS with Node gzipSync gave 206,009 + 5,865 = 211,874 B, 38,126 B below the cap. |

## Findings

No open P1, P2 or P3 findings.

- `packages/core/src/data/validate.ts:520` now checks ownership before lookup. With `wear.rest` deleted and either a getter returning 2 or a data value of 2 on Object.prototype, the result was `npc-condition.json#wear.rest: expected integer >= 0`. The getter ran once on the parent and never at the head. Absent ordinary fields still reach their rules as undefined, preserving optional behavior.
- `packages/core/src/data/validate.ts:1594-1601` checks each literal in the original string. For `{pa{name}rt}` and `{name} {pa{name}rt}` the result was `npc-condition.json#text.warn: missing placeholder {part}`. With `{name} {part} {pa{name}rt}` it was `npc-condition.json#text.warn: unknown placeholder`. Space substitution prevents fragments from joining during the remaining brace check.

## Limits

Independent Node 24.22.3 probes, patch comparison and diff checks exited 0. The in-memory loader resolved .js imports to TypeScript and elided a legacy type import in domain/population.ts. Parent comparisons used its validator blob with the unchanged dependencies. Generated text cases are finite.

No installed project dependencies were available, so I did not rerun Vitest, typecheck, lint or build. Full smoke was excluded by TASK-22. Builder logs in `carry-over/p7desc-d1a-local/fix1/runner/` show five expected RED failures, 48 focused GREEN passes, 4,891 unit passes and 610 smoke passes. Bundle measurements used the supplied assets. This review authorizes no merge.

VERDICT: PASS
