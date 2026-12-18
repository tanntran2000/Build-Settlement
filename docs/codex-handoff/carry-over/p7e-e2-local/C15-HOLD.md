# P7-E E2a C15 — HOLD before RED: source lookup tooling

## 1. Release needed

**A — Recommended:** Orchestrator releases this tooling HOLD and resumes from the already discovered path `packages/core/src/__tests__/helpers/npcs.ts`. Read that exact path once, then continue the approved RED → GREEN sequence within the 21 paths. Do not repeat either guessed path or write a source-enumeration helper. No scope, product, test, timeout or threshold change is requested by this tooling release.

**B:** Leave the thread on HOLD for Orchestrator handoff.

Reason: the standing tooling rule permits one repair/retry for a command failure that changed no tracked/product file; AGENTS.md §4 requires HOLD after two failed attempts on the same issue. I made two unsuccessful lookups of the same test fixture helper at guessed locations. The second read ignored the correct path already returned by the immediately preceding file inventory. This was a Builder error, not a product/test failure. No third lookup was attempted.

## State and completed work

Builder **gpt-6.1-sol / xhigh**. Head **c193d314f9c03c854d1d1f10d9296b952f863578**, tree **274795d22491d62886f135b426f5f7fa67074b8e**. Branch `feat/p7e-e2a-ntr-week`, PR [#142](https://github.com/tanntran2000/Build-Settlement/pull/142). This release made **zero product edits, zero test edits, zero test runs, zero commits and zero pushes**. All 21 source byte pins match; both Git diffs and status are empty. Frozen oracle SHA-256 **010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834** is unchanged.

Correction 15 was read in full from plan commit **d9960503d697a8cd6059e6f0e590a5681f0afd61**, raw blob SHA-256 **c05a83e9e96f622775e7edd7507882223f3a395d5fc5f660bf4b0e1ec6a104a2**. Owner Tân, verbatim: **"Sửa cả 2, Astra lần 3 (Recommended)"**. Full Astra round 2 final text was read untruncated: [P7-E E2a Astra r2](t3-thread://v2/82f1d24c-48b3-45c2-816a-f3148433510a/mcp:f17ad0c4-d7d9-4c34-9e73-76047c5e508c).

The C15.3 sweep is complete in [C15-STEP0.md](C15-STEP0.md): every route-input writer and every production v18 ingress/preparation path is listed with file:line, current text/effect and cleanup status. It found **no additional uncovered production route beyond C15.1 and C15.2**. Forty committed source blobs are pinned in [C15-STEP0-PINS.json](C15-STEP0-PINS.json). The graph index was checked first and found stale (December 8), so the sweep relied on current-source reads/searches, including generic ANSWER_SECRET relationship writes and every production caller of the strict UI preparation helpers.

The runner allowlist was updated exactly from 18 to **21** by adding `packages/simulation/src/npc-interaction-command.ts`, `packages/persistence/src/session-records.ts`, and `packages/persistence/src/__tests__/session-records.test.ts`. The original config is preserved as `c15-config-before.json`. Ports 4173/4174 were free at Step 0. Fetch was performed through `run:e2a-c15-fetch`, exit 0. No new branch or worktree was created.

## The two failed lookups

1. `rg -n -A 60 'export function withNpcs' packages/core/src/testing/npcs.ts`

   Actual diagnostic: `rg: packages/core/src/testing/npcs.ts: IO error ... The system cannot find the path specified. (os error 3)`.

2. `Get-Content -LiteralPath 'packages/core/testing/npcs.ts' -Encoding UTF8 -TotalCount 190`

   Actual diagnostic: `Cannot find path 'packages/core/testing/npcs.ts' because it does not exist.` PowerShell reported `PathNotFound` / `ItemNotFoundException`.

The inventory in the second command had already returned **`packages/core/src/__tests__/helpers/npcs.ts`**. That exact file was not read afterward because this is the second failure of the same lookup issue. Both enclosing read-only command batches finished with exit 0 because later independent reads succeeded; the lookup errors are not hidden or treated as passing. The failed subcommand exit codes were not separately captured. No test or product file was changed by either batch. [Structured diagnostics](C15-TOOLING-HOLD.json).

## Approved next work, not executed

- RED in `npc-ntr-c14.test.ts`: Hall servant affection/attraction 40, pending NTR plan/choice and an intimacy refusal; select successful force, require affection 35, settled `forced` refusal, cleared NTR planned/choice and unchanged input.
- RED in `session-records.test.ts`: stored main slot with otherwise valid harassment/hand; load then END_WEEK; only planned/choice clear; source records remain exact; a second malformed field remains rejected. Existing controls stay green.
- Extract the current inline C14 gate cleanup into a shared core NTR helper (existing approved rules.ts), reused by household-week and answerRefusal. Extract current narrow C14 recovery from character-life-save and reuse the same function in record loading on detached NPCs before isWorldNpcList. No duplicated logic or new path.
- Targeted GREEN, oracle guard, committed-candidate timing, quiet/gates, full CI=1 smoke, exact-head size and normal push remain pending for C15. Prior C193 results remain historical and are not substituted for a C15 candidate.

## Timing sequencing note for resumption

The existing accepted timing harness at `fixtures/p7e-e2-path-diff.ts:163–164` explicitly requires an exact **committed** candidate and an empty worktree:

```text
Measure the exact committed candidate.
Candidate measurement requires a clean worktree.
```

The resume sequence must therefore commit a GREEN candidate before its quiet/timing measurement, then run the remaining exact-head gates and smoke. No timing assertion or harness change is proposed. This note was discovered read-only; no candidate or timing run exists yet.

The shared-runner HOLD marker is retained until explicit release. No PR edits or merge. Current report, README, status and SHA256SUMS reflect this C15 HOLD; [GREEN-REPORT-C14-PUSHED.md](GREEN-REPORT-C14-PUSHED.md) preserves the completed C14 handback. The worktree is retained; storage reclaimed **0 B**.
