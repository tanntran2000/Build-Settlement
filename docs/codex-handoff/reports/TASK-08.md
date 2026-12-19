# TASK-08 · Independent G4 review of PR #144 · P7-E E2b.1

| Review record | Value |
|---|---|
| Inspected head | `bbcdcf3e203af1c5c77bb33fd4280da0b1bc7bb1` (detached, matched refs/pull/144/head) |
| Tree | `e1f88dd5cac803419677d8053b2a1fe8b623f72b` |
| Base | `d1265edd102df4185ddf4a36d9517952ca05f367` |
| Mailbox read | `f4a7029bca7c8cd584d8d847bba37dd9a66cbd10` · protocol v1.5 |
| Date / model / launch | 2026-12-19 UTC · GPT-6 Codex Cloud · direct TASK-08 prompt in this session |
| Authority | Correction 16 items 2 and 5, spec v0.10 §5.1.1 at `9e870f8b`, Step 0 `DETERMINISM.md` at `8c25605` |

## Results

| Check | Evidence and result |
|---|---|
| 1. Catalog | PASS. Parsed the Step 0 table and compared all 16 rows and ordered keys (merchants, luminaries, free, makers, bound) with `packages/core/src/data/npc-ntr.json:48–190`. Drug-store equals Slum (1,1,1,3,3). Removing the replaced flat field and the two new fields leaves identical ordered catalog data at base and head. |
| 2. Threshold | PASS. `packages/simulation/src/npc-ntr-week.ts:27–41,65–73,112` reads Strangers Live before lane creation, gain and settlement. Draw 1 must be strictly below min(60, 10 + Live / 4 + bonus) / 100. Only a post event on the NPC’s current manager tile adds 15. Live 1 gives 10.25% unposted. At Live 100 the own-post maximum is 50%, so the 60% guard is verified by inspection. |
| 3. Random stream and weights | PASS. The same eligibility guards precede the single `ntr-regular:<week>:<npcId>` stream. Face, class and name consume positions 1–3 even on rejection. `packages/core/src/ntr/rules.ts:57–72` multiplies each weight by Free, common plus elite for each specialist class, or all Bound. Unposted Hall falls back to Slum without a bonus. Other venues retain their own rows even for posted NPCs. No salt or draw moved. |
| 4. Validation | PASS. `packages/core/src/data/validate.ts:476–486,1462–1467,1487–1490,1500–1504,1517–1520` closes the map over the manager list and each row over five classes. It requires nonnegative safe integers and positive row sums. Base, bonus and cap accept integers 0–100, divisor 1–100. Exact CatalogError paths and messages passed the pins in `packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:556–588`. |
| 5. Regression coverage | PASS. Independent replay reproduced the same 37 failures by name and cleared all 37 at head. The separate extra-act pairs 0.299999/0.3 at `packages/simulation/src/__tests__/npc-ntr-week.test.ts:205–209` and both original 30% data values are unchanged. |
| 6. D001 | PASS. `git diff 5024b400 bbcdcf3e` replaces one direct cast with two lines at `packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:472–473`. The intermediate unknown preserves the value, full strict comparison and ordered-key assertions. |
| 7. Scope | PASS. Exactly the five production files (catalog.ts, npc-ntr.json, validate.ts, rules.ts, npc-ntr-week.ts) and two tests allowed by Correction 16. No E2b.2 text, timing, tier or gossip changes. No dependency, CI, timeout, gate threshold, UI, persistence or save-shape edits. Frozen oracle blob remains `ae891b43371614e912e3f4bac7454bff5266feb3`. |
| 8. Saves | PASS. Searched production references to both field names and postClassWeights. `packages/persistence/src/character-life-save.ts:27–28` reads body rules. `packages/core/src/ntr/invariants.ts:30` uses only the unchanged regulars.max for the count. Neither the old chance nor its replacements enter save or snapshot records. |

## Verification

| Run | Observed result |
|---|---|
| Independent Git and Python checks | `git diff --check d1265edd HEAD` exited 0. Catalog comparison and comparison of the accepted RED.patch against the two test diffs through 5024b400 passed. Inspection checkout stayed clean. |
| Independent Node 24.22.3 replay | Ran both focused test files using in-memory TypeScript loading, Node strict assertions, parameter expansion, fixture hooks and the seeded random mock. For RED, supplied base production modules and JSON with the accepted test blobs from 5024b400. For GREEN, used the inspected head. RED 160/197 passed, 37 failed. GREEN 197/197 passed. Both result checks exited 0. |
| Recorded Vitest evidence at `9fa8e026` | Under `docs/codex-handoff/carry-over/p7e-e2b1-local/delivery/`, red.json and runner/e2b1-green.json have matching test names. The 37 failures match the replay exactly. The focused runner/e2b1-green-r5.txt header names 5024b400 before the D001 commit. The separate runner/e2b1-gates-r5.txt names the requested head and tree, with 4,561 passing tests and seven zero exits. |

## Findings

No P1, P2 or P3 findings.

## Limits

Vitest was absent from this checkout. The independent replay used a temporary Node harness without installing dependencies or writing code files. Full gates and typecheck rely on the recorded runner evidence. I did not run browser smoke per TASK-08 or assess G5 merge readiness.

VERDICT: PASS
