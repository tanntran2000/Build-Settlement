# TASK-21 · Independent G4 review · PR #152 · P7-DESC D1a

| Run | Evidence |
|---|---|
| Inspected detached | `59f64f5109c278fb449e4daa5fbff26fa94323e9` |
| Tree | `97e08a18a2bde7805ef762856c5302e8bede3235` |
| Sole parent / main | `2d9baa377966e9c58cd86803076b909b25f4686d` |
| Mailbox read | `35f689def472732d4a40c71a61e1470bef2070ef` · protocol v1.6 |
| Run | 2026-12-22 UTC · GPT-6 Codex Cloud · launched by T3 Claude on TUF |
| Binding documents | Plan and spec v0.2 at `17de581ac55cd9c8e19a8b057707e716b14fb394`, including Correction 1, D1 contracts and test plan, D1a release and delivery |

| Check | Result |
|---|---|
| Scope | Exact six release paths, +481 / −0. No state, ruleset, generator, simulation, persistence, UI, dependency, CI or threshold change. |
| Data and types | Deep equality with the parsed Decision 1 block. Decision 2 and catalog declarations match CONTRACTS.md. Signed negative controls accepted. |
| Validator | **Fail** on two independent mutations below. 64 other exact diagnostics matched, including D102–D108, sparse levels, unsafe load and warning boundary. |
| Shape | 452 ordinary mutations across 41 containers rejected with CatalogError and zero getter reads. Covered omitted keys, holes, extra visible and hidden keys, symbols, custom prototypes and accessors. Inheritance from Object.prototype is the exception below. |
| Work groups | Sorted flattened IDs equal all 16 manager IDs once across six groups. A same-length duplicate also failed as required. |
| Structure | All 41 containers frozen. Validator imports only the catalog type. No runtime cycle or LAW-02 violation. |
| Tests | D101–D109 use a separate literal, controls and concrete assertions. Reconstructed RED.patch test and head have identical Git blob `814c85c46cca5de8ff326d0852bae071444f8eed`. Builder recorded 43 passed, exit 0. |
| Bundle | Node gzipSync on the two first-download assets identified in size-results.json gave 206,003 B JS + 5,865 B CSS = 211,868 B, 38,132 B below the cap. |

## P2 · A missing required field can invoke an inherited getter

`packages/core/src/data/validate.ts:1611-1613` via lines 1469–1470 and 519–520. The descriptor check compares the record with its own enumerable keys. The subsequent schema loop reads each required field by ordinary lookup, including missing ones. A custom prototype is rejected, but the standard prototype can supply the missing value.

Reproduced in an isolated Node process with the head exports in scope.

```js
const raw = structuredClone(NPC_CONDITION)
delete raw.wear.rest
let reads = 0
Object.defineProperty(Object.prototype, 'rest', {
  configurable: true, get() { reads += 1; return 2 }
})
try {
  console.log(validateNpcCondition(raw) === raw, reads) // true 1
} finally {
  delete Object.prototype.rest
}
```

An inherited data value of 2 also passed. This requires a pre-existing prototype property. The returned catalog lacks its own rest value and can yield undefined once the property disappears. D1a requires refusal without executing the getter.

Fix the condition schema traversal to pass undefined for absent own fields, using Object.hasOwn before reading, while retaining the existing descriptor checks and missing-field diagnostics. Test both inherited cases in isolation, requiring zero reads and `npc-condition.json#wear.rest: expected integer >= 0`. Preserve optional-field behavior if changing the shared helper.

## P2 · Removing one token manufactures another required placeholder

`packages/core/src/data/validate.ts:1594-1601`. Set `raw.text.warn = '{pa{name}rt}'` on a fresh clone and call validateNpcCondition. It returns successfully. The original string contains no literal `{part}`. Removing `{name}` first creates `{part}`, which then passes the second check. Substituting a name such as Ada in the original gives `{paAdart}`, leaving the weekly warning without a body part.

Check each required token against the original string. Reject leftover braces after a single scan of allowed tokens or replace matches with a non-brace separator that cannot join fragments. Add a D108 regression expecting `npc-condition.json#text.warn: missing placeholder {part}`. Also reject `{name} {pa{name}rt}` for the same reason.

## Limits

Node 24.22.3 probes exited 0 and confirmed both unexpected acceptances. The in-memory loader resolved .js to .ts and elided legacy type imports in domain/population.ts. No tracked code changed. Dependencies were absent, so I did not rerun Vitest, typecheck, lint or build. Bundle verification used the delivered assets. Full smoke was excluded by TASK-21. Neither defect requires a change to the approved data.

VERDICT: FAIL
