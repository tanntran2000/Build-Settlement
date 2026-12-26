# TASK-56 · Independent G4 review · PR #166 · Lipstick L2

| Record | Value |
|---|---|
| Inspected commit, detached and matching refs/pull/166/head | `69040c5f698a060c97bb921d1b51b13f57aceda3` |
| Tree | `d436ab9babff00319072e566b38fda460e19ff18` |
| main base | `7348716313c78b38fae2b462c83c3c0544944c2e` |
| Mailbox read | `90cc3e3b2838603fd1cff5d592154af32a4e3c5f` |
| Authority | Protocol v1.6, plan and spec at `279473fc6ed04e15141665ec9e2197f8d7a889ce`, including “Duyệt file và test L2”. Checked the brief at c80cca51 and Step 0 and delivery records at fdb7d352. |
| Run | 2026-12-26 UTC · GPT-6 Codex Cloud · launched by T3 Claude on TUF · review only |

## Results

| Check | Independent evidence at the inspected head |
|---|---|
| Scope and tests | Seven commits. Product 22 files +355/−22, tests 12 files +598/−9. Allowlist plus approved text data. `git diff --check` exited 0. The two existing guard tests and gift test retain the required assertions, week and step counts, timeouts and coverage, with the approved seed changes. No UI or platform imports added. Core cycle below. |
| Focused execution | Node 24.22.3 in-memory harness, exit 0 for both groups. Switch off 71 cases, on 41 cases. Prepared game 8 weeks, 116 steps, 12 successful Apply, 1 Bath, 1 Answer. Only successful dispatches count. |
| Week order | End Week closes the scene before wages and settlement. Bond, route and body effects read the closed week before expiry and equipment removal. Gags suppress effects while time runs. Checked last-week effects, fatal outcomes, departure, unanswered Letters and separate Date and event cards. Lychee exception below. |
| Random and consent | New rolls use separate print and scene salts. Date outcome precedes the scene. Seeded Date probes at percent − 1 and percent succeeded and failed respectively for plain 62, Cherry 67, foreign print with Tsundere 57, both 62. See conditional draw observation below. |
| Prints and Tsundere | Checked FIFO cap, Peach duration, agreed requests, refused and forced outcomes, priority and weekly reset. Independent foreign-print Gift returned noticed=null, Talk returned scolded. |
| Scenes, blocking and saves | Checked route, loyalty, cooldown, one scene per week, stored door colour, allowed lane, follow cost and pending refusal. Exercised 2 kinds × 4 lip states including null × 3 answers. All 24 round-tripped in planning before and after answering and after End Week / Next Week. No second answer or stuck transition found. L1 bounds match the print and lipstick durations. |
| Command integrity | Reviewed the single caller snapshot in plainFields and subsequent reads of plain copies. Targeted block cases cover the scene NPC, other NPCs, equipment, notices, post replacement, release, sale and home changes. Refusal tests compare source bytes and serialized saves. |
| Cost | No new per-NPC roster search inside the weekly loops or consent calculation. Notice checks at most six Lord prints. Scene closure does extra linear copying when a scene exists. No independent timing claim. |

## Findings

### P2 · Lychee loses its weekly bonus at full closeness

`packages/simulation/src/npc-bonds-week.ts:101-105` clamps the bonus before applying the non-meeting penalty. At 100 the +1 disappears, then −1 reduces closeness to 99. L2.1 requires one additional point on every bond compared with the same week without lipstick. The uncoloured result has room for that point. This is new in L2. The base only applies ordinary drift.

Reproduced through the dispatcher with `fixture(2)` (seed 42, week 3). Move the second NPC's home to `house-5` in the fixture and set her hobbies to `['cooking','reading']`. Give the pair one bond with rivalry 0, lovers false and since 1. Use `item` and `APPLY_LIPSTICK` for zero, one or both NPCs, then End Week and Next Week. They choose reading and cooking in different homes. All nine planning states reloaded successfully before and after the week.

| Initial closeness | No Lychee | One | Both | Expected with either or both |
|---|---:|---:|---:|---:|
| 98 | 97 | 98 | 98 | 98 |
| 99 | 98 | 99 | 99 | 99 |
| 100 | 99 | 99 | 99 | 100 |

Apply the ordinary drift and the single Lychee bonus together before clamping existing bonds. Keep the bonus alone for first meetings. Add the separated 100-point pair as a regression case alongside the existing 30-point test.

### P3 · New runtime import cycle through lipstick rules

`packages/core/src/lipstick/rules.ts:3` imports gear. Follow these value imports under `packages/core/src` to reproduce the cycle.

`lipstick/rules.ts:3 → condition/gear.ts:3 → trial/items.ts:2 → mansion/rules.ts:3 → world/npc-household.ts:6 → world/npc-generator.ts:3 → condition/rules.ts:2 → lipstick/rules.ts`

A second return path runs through `world/npc-generator.ts:7 → interaction/rules.ts:12`. The base already cycles through outfit and items. L2 adds the lipstick module to that group. No initialization failure occurred in the probes, and the simulation command modules stayed acyclic. This fails the task's no-import-circle check.

Remove the gear dependency from the new pure rules. For example, check the NPC's own equipped mouth slot directly with an own-key guard in wornLipstick. The only mouth item in this catalog is the gag. Test parity with isGagged and rerun the runtime import graph check. Keep the existing command-level gag refusal.

## Conditional draw observation

The literal claim that old draw counts never change with lipstick does not hold for changed gameplay eligibility. With `fixture(2)`, closeness 76, both neglected for 3 weeks, same home and shared hobby, End Week gives 79 without Lychee and 80 with it. Tracing the seeded generator showed zero versus one draw from `lovers:4:npc_w1_guild_0:npc_w2_guild_0` at `packages/simulation/src/npc-bonds-week.ts:116-118`. The existing threshold is 80. This is the expected consequence of the approved bonus. No new feature borrows an old stream or shifts draws within a shared sequence. I did not count threshold eligibility as a separate defect.

## Limits

No dependencies were installed. Vitest was absent. I ran the six new test files with Node's TypeScript transform, in-memory module resolution and type-import elision, Node assertions for the matchers used, and the scene JSON override for the two suites that mock it. This does not verify Vitest timing or bundling. The extra boundary, Gift, consent, RNG and scene probes used the same loader. I did not independently repeat the full unit suite, typecheck, lint, build, archived saves, timing measurements or CI. Full smoke and the 500-seed bot were excluded by TASK-56. No PR action or merge.

VERDICT: FAIL
