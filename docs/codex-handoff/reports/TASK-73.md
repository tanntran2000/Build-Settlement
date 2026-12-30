# TASK-73 · Independent G4 review of PR #172 · P7-G G1

**FAIL.** A damaged save can load and then block End Week. Valid games also lose equipment, release the wrong worker and resolve attacks with different odds from the ones shown by the planning helper.

Reviewed `feat/camp-rules` and the fetched PR ref at `a4d0f55691c0b0b48cb0a9f82e8d44359d90ad2d`, tree `adc0324fcc3d323a202fc4ace5f859dc0d205933`, against `main` `1c407ef5fab1cb376277cdc62371ad4fa2e4dcab`. The range has 11 commits, 166 files, +2,077/−353. I used TASK-73 at `8d3536f80fc44a32e60610bf5bd64fce140a955f`, protocol v1.6, and the plan through clarification 7 and spec v0.3 at `cd98444a466f39e80b8bf7890fdef89119718b5f`. The subsequent mailbox brief on the lockfile leaves TASK-73 unchanged. This verdict covers only the pinned code. No merge or code edits.

## Reproduction setup

I ran in-memory Node probes bundled from the checkout with esbuild. For the town, use `createCharacterLifeSession(seed, {...DEFAULT_PLAYER_DRAFT, currentName:'Camp Keeper'})` and `withNpcs(value, NPC_TEST_KEYS)` as in `packages/simulation/src/__tests__/camp-work.test.ts`. Set gold, food, wood and iron to 1,000,000 each. For the attack setup, release the workers at field-1 and plain-1, build military-barracks at service-1, set four workers there and call `takeNpc` on the first NPC. Use current revision and week, four guards, zero soldiers, no leader and an empty sell list unless specified. Seed 42 unless stated. Numbers below are observed results. All camp failures below concern new paths. I identify shared main behavior separately.

## Findings

### 1. P1 · A missing leader lane breaks the next week

`packages/core/src/camp/invariants.ts:59-62`, `packages/core/src/ntr/invariants.ts:41-46`, `packages/simulation/src/camp-week.ts:13-21`. Remove the leader lane from the held NPC in the attack setup. Both serialize and deserialize succeed. End Week returns EXECUTION_ERROR because even a quiet week dereferences the missing lane. Conversely, a resident with null raiders and an extra leader lane at Live/Core 99 loads even through the v23 upgrade. The guard bot rejects this but the actual loader accepts it.

Require the lane on every captive and disallow it without raiders in the shared NPC validator. Exercise file and record loaders and v23 migration, including preservation of the original on rejection.

### 2. P1 · Kidnapping destroys all equipped items if they do not all fit

`packages/simulation/src/camp-move.ts:21`, `packages/simulation/src/household-week.ts:110-117`. In the base town fill inventory with rare-weapon IDs 1–50 and storage with 51–70 expiring week 3. Equip 71 on the first NPC and set nextItemId to 72. The save is valid. After takeNpc the save remains valid but item 71 is nowhere in it. Main already drops equipment for a permanent automatic departure on overflow. G1 applies that fallback to a temporary absence, despite the return-to-storage rule.

Preserve each ID once. Reserve space or retain overflow in a validated location until it can be returned. Test full and partially full storage through capture, reload and return.

### 3. P1 · Workforce release removes an outgoing guard

`packages/simulation/src/society-facilities.ts:55-64`, `packages/simulation/src/crime-week.ts:74`, `packages/simulation/src/camp-rescue.ts:8-13`. In the attack setup use 40 Free, 20 common Luminaries, weekly_middle 93, a staffed level-one Academy at spec-2 training makers and one trained soldier with four zero recruit buckets at service-1. Send three guards. The starting save validates. Training releases one worker. Seed 1 loses and seed 4 wins. Both report two dead and finish with one trained soldier and zero guards. The only worker at home was the trained soldier, so the survivor must be a guard.

The release cap protects the total sent, but the trimming formula counts the three absent guards as releasable. Immediately after release, three workers include one trained soldier, leaving two guards for three away. The raid calculation can then see negative available guards. Trim the defending roster only, restore all outgoing buckets unchanged, and drop empty garrison rows. Assert the composition before the raid and after losses in both outcomes.

### 4. P2 · Planning and resolution disagree on rescue odds

`packages/core/src/camp/rules.ts:58-64`, `packages/simulation/src/camp-rescue.ts:28`. Seed 14, opening Crime 20, four guards. Planning rescueFacts gives 26%. End Week changes Crime to 15, recalculates 30% and wins with a roll of 29.540382%. No intervening command was issued. The plan's table gives 26%. The isolated formula tests miss the change in inputs.

Use the same decision-time inputs for the forecast and the roll, including the ransom decay week and leader bonus. Add this full dispatcher case with a draw between the two thresholds.

### 5. P2 · An attack leader can leave before the roll

`packages/simulation/src/camp-command.ts:33-38`, `packages/simulation/src/character-life-command.ts:204-210`, `packages/simulation/src/camp-rescue.ts:37-48`. Seed 1, set the first remaining servant's weeksLeft to 0 and notice to renewal. The save validates and the attack accepts her. The same command then prevents answering her renewal through the busy check. End Week removes her before the loss. Neither list contains her, and she gets neither loss outcome. Main's renewal departure is intentional. Accepting this leader is new.

Refuse a pending departure with NPC_BUSY or reserve her through resolution and defer departure. Cover expiration with forced nonrenewal as well as an open notice.

### 6. P2 · An unposted attack leader rests

`packages/simulation/src/character-life-command.ts:197`, `packages/simulation/src/npc-life-week.ts:33-34`. Seed 4, set the first remaining unposted NPC's Stress to 40 and send her as leader. She wins and returns with 31, exactly the no-attack control. The life step only checks an active city post. Clarification 5 requires working stress. Pass her ID separately into the stress calculation while keeping her out of post and Mansion contributions. Test an unposted leader and a Mansion leader through a win.

### 7. P2 · Damaged timing and answer data load and affect play

`packages/core/src/camp/catalog.ts:19-25`, `packages/core/src/camp/invariants.ts:75-91`, `packages/simulation/src/camp-week.ts:14,54-66`. In separate week-one saves, a resident with emptyRaiders plus homeWeek 999 loads, and a held NPC's men event dated week 2 loads but silently becomes quiet at the next End Week (mistreated stays zero). The engine consumes announcements dated the opening week only. Injecting a scout or word answer with zero action entries also survives both save operations and executes for free. A ransom answer inserted with a zero purse and no payment likewise returns the captive. A zero balance alone cannot distinguish a genuine payment from a fabricated one.

Validate return dates against city week, align plan/event validation with the actual announcement clock, and reconcile answers with the AP log and verifiable payment evidence. Preserve legitimate prepaid saves. Test independent changes through both loaders.

### 8. P2 · An attack can sell a captive who has never joined

`packages/simulation/src/camp-command.ts:32`, `packages/core/src/camp/invariants.ts:90`, `packages/simulation/src/camp-rescue.ts:32`. Seed 4, add the sole non-joined captive's ID to sell. The command succeeds and the win removes her from both lists despite her reserved bed. Spec §8 gives the optional sale to those who joined. Decision 4 reserves the others' places. Require joined membership in the command and saved answer, and test that a mixed list is refused atomically.

## Coverage and limits

- The ordinary bot short-circuits the new draw when preparedCamp is false. planKidnap exits before drawing when disabled. A prepopulated fixture still resolves under decision 14. Delivery evidence in `carry-over/p7g-g1-local/delivery/switch-parity.txt` reports zero differences across empty, Mansion and Hall runs of 40 seeds × 30 weeks each. The packet reports 1,000 games in each bot mode. I did not repeat the deep bot runs. The bot sends all troops, no NPC leader and an empty sell list (`packages/simulation/src/__tests__/guard-bot/commands.ts:591-596`), leaving the mixed-force, leader and explicit-sale cases above uncovered.
- Inspected the v23 copy-and-validate upgrade, strict own keys, reserved places, post succession, notices, bonds, scene and pending refusal cleanup, opening Love Potion settlement, wages, garrison projections, raid and fall ordering, AP and purse checks. The base rescue table and casualty formulas agree for fixed inputs. Save checks cover duplicate NPCs, held limits, excess soldiers, extra keys and acquisition replay. Findings 1 and 7 describe additional invalid inputs.
- Read the camp texts, event branches and data. I found no sexual camp treatment or event writing the prohibited stats or body record. The mistreatment branch changes hold, Stress, scars, the count and a bruise. The recovery sites use isWornOut. No additional independent recovery predicate surfaced.
- The 159 Step 0 paths plus the seven files in delivery/additional-files.md match the diff. I checked the changed assertion inventory and the delta from accepted trial 4ba877d7. The changed existing test helper after that trial tightens the leader provenance oracle. I found no reduced threshold or CI change. No dependency change at this head. The four manifests add only sideEffects false. I found no registration relying on a bare package import. The build invokes data checks explicitly. I did not run full smoke or perform exhaustive mutation testing.
- Separately, main and this head pin minimatch 11.0.10 at `package-lock.json:2359`. Mailbox `a644363e` reports the CI audit block for GHSA-p9q2-3w37-w9wr and a separate approved update. That pre-existing dependency is outside these eight findings. I did not apply or evaluate the later patch.

## Independent checks at a4d0f556

- `git diff --check origin/main` and `git diff --exit-code origin/main -- package-lock.json .github` returned 0.
- `npm run build` returned 0 with Vite's large chunk warning. Node gzip of the entry files referenced by dist/index.html measured 241,897 B JS and 5,859 B CSS, totaling 247,756 B against the 250,000 B limit.
- `npm test` exited 1. 6,855 of 6,857 tests passed in 284 files. Both failures were timeouts. The camp guard bot also timed out in a concurrent focused run (137/138). A sequential `vitest run camp- --maxWorkers=1` passed 138/138 across 14 files, exit 0. A separate `vitest run wander-guard.test.ts --maxWorkers=1` passed 2/3, exit 1. The 10,000-roll test at `packages/simulation/src/__tests__/wander-guard.test.ts:30` hit 120,000 ms again. That test file is unchanged on main. I have no evidence attributing the timeout to this PR. No timeout or assertion was adjusted.
- During review the PR moved to `7d1af185dae0abf4dacca9b4dda2dedc6065fbd2`. A fetched diff from the reviewed head shows only package-lock.json (+11/−11). This is not a G4 verdict on that newer commit.

VERDICT: FAIL
