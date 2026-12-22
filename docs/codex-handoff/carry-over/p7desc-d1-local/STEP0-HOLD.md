# HOLD — P7-DESC D1 Step 0

## Owner decisions, in order

1. **Release the exact94-path D1 inventory.** OptionA (recommended): approve allowlist.json and the before/after changes in BEFORE-AFTER.md, including49 existing test/support files,6 new test/support files and15 fixture/proof files, alongside24 plan product paths. OptionB: narrow scope and request a revised test/route plan before code. No extra product subsystem, dependency or package manifest is proposed. Additional paths exist because current-version assertions, historical handcrafted NPCs, three UI loaders/local routes and frozen generator/E2 oracle consumers all need explicit compatibility updates. Original oracle/fixture bytes and original generator sample hashes remain frozen.
2. **Split at D1.1.** OptionA (recommended): D1a = data/catalog/validator, then D1b = state + generator + ruleset/upgrade/loaders after D1a merges. Estimated440 and1,440 non-fixture changed lines respectively; the combined D1 estimate is1,880. OptionB: explicitly retain one D1 PR as a scope exception to the plan's approximate1,500-line split rule. Do not split live state from its upgrade. The requested feat/p7desc-d1 runner config describes the combined draft only and must be revised to the chosen branches/bases before execution.
3. **Authorize reuse of the existing p7e-e4b folder.** OptionA (recommended): retain the old feat/p7e-e4b-ntr-body-history branch and reuse its clean folder on a NEW approved D1 branch from origin/main when implementation is released. OptionB: leave the folder/branch assigned to its owner and keep execution unassigned until a permitted existing environment is designated. No deletion or new worktree is proposed. The shared runner does not create or switch branches; an owner-released setup must make the branch match the config first. This report does not authorize that setup.
4. **Approve explicit contract interpretations.** OptionA (recommended): nullable care/surgery weeks are null or safe integers1..savedWeek; perfume untilWeek is a safe integer>=savedWeek, matching marks and end-of-week expiration; meanWear keeps fractional means; appearance widens all catalog-backed id lists (including outfit choices with role_default retained), but presentation stays feminine and numeric height/weight/measurement choices stay exactly as today. OptionB: specify different bounds or restrict the intended appearance lists before tests are fixed. The plan states care/surgery <=week and known perfume but does not spell out these lower/expiry bounds; these interpretations are exposed here rather than silently added. All wear parts, thresholds and data values otherwise follow Decisions1–2 exactly.

## Item1 — Exact allowlist

`allowlist.json` is the complete sorted94-path list, without globs. BEFORE-AFTER.md contains a table naming every path and its reason. Its24 product paths expand the D1 row exactly. Existing test/support routes are an explicit owner decision1; no implicit permission is taken from the broad word “tests”. New sources have before=absent at base; declarations and contract text are in CONTRACTS.md. Full new fixture payloads are not fabricated during Step0.

## Item2 — Contracts and validator call sites

CONTRACTS.md gives final Decision2 TypeScript, NpcConditionCatalog and every export produced by D1.1–D1.3. Its route table covers saved portable sessions, detached database rows, City/World/NPC World, direct UI preparation, local rows and legacy text. Runtime validators stay current-only. The condition catalog is validated once when loaded; live NPC shape/condition/strayed is checked through the complete session validators on save/load and dispatch. Historical inputs are closed-shape checked before additions, then their detached augmented view is checked with the complete v19 validator. No current validator is weakened to accept absent fields.

## Item3 — All changing pins, fixtures and routes

BEFORE-AFTER.md quotes pinned current source lines and proposes before->after for all current18 literals; NPC/NTR key lists and ZERO constructors; older handcrafted fixtures/restoration paths; sample generator hashes and two historical generator oracles; all current fixture route references; current-version persistence/UI branches; catalog-golden and SOCIETY_TRIAL hash; E2 oracle adapter and guard-bot proof. Raw search evidence covers all `packages`, `tests/e2e`, `scripts` at base (search-version/shape/pins/generator.txt); long JSON lines are summarized with their pinned blob rather than emitted as multi-megabyte rows.

The nine society-v18 life fixtures have zero NPCs, confirmed by static JSON parsing; all ten files and their hashes are in evidence/society-v18-manifest.json. New occupied v18 tests are mandatory to prevent a vacuous path-diff claim. Do not overwrite old fixtures or place a non-save manifest inside the save family directories, since current test walkers treat every file there as a checkpoint.

No current e2e assertion pins a generated NPC's skin/hair/build text. Player appearance preview text at character-life.spec.ts:139 is unrelated and stays fixed. NPC sheet and NTR browser views read imported profile/state; full smoke still runs later. Inline legacy appearance data is historical and remains byte-identical. Replay checkpoints use same-run generated hashes, not a new literal golden to replace.

## Item4 — Frozen v18 before the new bridge

At base, upgrade-v17.ts:15 writes live SOCIETY_RULESET and:23 calls live emptyNtr, then:35–55 uses live final validators. Once live becomes19, that would falsely produce new shape at the old step. The proposed bridge instead writes literal18, constructs the old13-key NTR (no strayed), adds no condition, and finishes via upgradeV18City/WorldSession/NpcWorldSession/Session. Complete proposed behavior and an exact constructor are in CONTRACTS.md. Existing v14–v16 delegates keep chaining; Brothel-before-v18 refusal, input-copy safety, alias precedence and profile preservation stay intact.

No live validator can validate raw frozen v18 after D1. Historical key checks plus validation of the detached augmented view preserve strictness without a second copy of every old validator. The final life validator still checks bonds, player, profile linkage, acquisition replay, age/adult invariants, planning phase and the pending action. Existing obsolete-event-part recovery remains scoped to that compatibility case and must operate on the returned detached copy.

## Item5 — Generator proof and old unfinished offers

Source: core/world/npc-generator.ts:52–148. Let T be the already drawn trait count (1 or2), G=1 for a servant contract (Guild), else0. The main identity stream uses this exact order:

| Main draw ordinal | Value | Source lines |
|---|---|---|
| 1,2,3 | origin, given name, initial epithet | 97–101 |
| 4,5 | young/older branch, age inside selected range | 102 |
| 6–10 | management, technical, medical, combat, negotiation | 103–106 |
| 11, then12..11+T | trait count, T distinct trait selections | 107,47–50 |
| 12+T..15+T | socialClass, mind, lustBase, beauty | 110–113 |
| 16+T,17+T | first/second distinct hobby | 114 |
| 18+T,19+T | obedience, affection | 117–118 |
| 20+T..23+T | preference id/strength, flaw id/strength | 119–120 |
| 24+T..37+T | appearance: presentation, skin, eyes, hair colour/length/texture/style, face shape/features, build, height, weight, outfit, measurements | 52–67,121 |
| 38+T..42+T | five part history counts in hand,mouth,breast,vagina,ass order | 70–83,122; npc-life.ts:49 |
| 43+T..45+T | brothel.customers, act.threesome, act.withNpc | 82 |
| next one iff G=1 | wage | 124–128 |
| final two | learningAptitude, warmth | 140 |

Total main draws =47+T+G (48/49 for slaves,49/50 for Guild). `drawOne` always calls random once even for a singleton; selecting a longer array changes its index mapping only. `face.features` remains a single `drawOne` of single-feature arrays. No retry/rejection sampling is introduced. The appearance block remains14 draws, so past/wage/profile axes receive the same random values. All pre-appearance values are unaffected. `emptyNtr`, `bodyFromCounters` and conditionFromBody consume zero draws. Thus every non-appearance old field stays equal, including past, value and wage.

Other independent streams: drawEpithet uses one newly initialized `id + ':name:' + attempt` stream per salt attempt; the main first epithet draw still occurs even with nonzero nameSalt. secretFor uses `id + ':secret'`, with its existing chance draw and conditional kind draw. Market name generation repeats the same first three identity draws on a fresh stream. Rival generation uses its own `npc_w<week>_<source>_lot:rivals` stream. None changes with appearance-array length.

| Regeneration entry | Pinned source | Consequence |
|---|---|---|
| Stock display/purchase and salted names | core/trial/acquisition.ts:56–60; called by simulation/npc-acquisition.ts and UI/acquisition-view.ts | acquisitionNpc regenerates full NPC/profile from seed/week/source/slot/salt. New looks/starting condition appear once on offers; owned records are not regenerated. |
| Auction lot creation | simulation/npc-acquisition.ts:62 | generateNpc computes unchanged value and opening price; lot retains its saved data. |
| Auction rivals | core/trial/acquisition.ts:66–75 | Default value regenerates lot NPC; appearance/condition do not enter npcValueMilli, so names/ceilings/hints unchanged. |
| Replay proof | core/trial/acquisition-replay.ts:10–35,72–77,91–105 | Rebuilds lot value/rivals/rounds and seeded names; stored raises/out/price/leader/status remain valid. It does not compare regenerated appearance against owned profiles. |

An unfinished v18 lot/stock is copied unchanged by upgrade. Offers are keys plus purchase/auction state, not owned NPC full records. When redrawn they may look different; non-appearance old fields, value, rivals and lot rounds remain exact. New purchases get conditionFromBody; already owned NPCs get fresh zero condition and retain saved looks. D206 and D305 test both sides. The700-key main snapshot is captured only after release, from base before D1 product edits (TEST-PLAN.md).

## Item6 — Size

Existing measured full-record baseline531,483 B; estimated D1 full condition/five marks/perfume615,683 B. LINE-ESTIMATE.md and evidence/size-calculation.json give raw source, arithmetic, assumptions and margins. This is below the brief's1,000,000 B decision threshold. Actual candidate serialization and byte-identical round trip remain UNRUN; no PASS is inferred.

## Item7 — RED test plan

TEST-PLAN.md maps every D1.1–D1.3 RED bullet to a named test/file, input fixture/precondition and exact expected output. It explicitly covers all load routes, the empty historical-fixture trap, old malformed input vs current malformed input error strings, full record round trip, same-seed comparison and unfinished midweek state. Claude confirms RED on base before product edits; snapshot capture is expected GREEN and uses run:, never red:.

## Item8 — Line estimate and split

Estimated product640 + new tests/support920 + existing pin/test changes320 =1,880 non-fixture lines. Recommendation and task-boundary split are in LINE-ESTIMATE.md. Generated fixture bytes/lines are separate. No test threshold, timeout, command refusal or rule of play is loosened to meet the budget.

## Item9 — Runner and environment

`p7desc-d1-run.json` matches the E4b config schema: base `2d9baa377966e9c58cd86803076b909b25f4686d`, branch `feat/p7desc-d1`, delivery `C:/Users/ADMIN/.t3/local-drafts/p7desc-d1/delivery/runner`, exact allowlist, quiet30/50 with12 rounds/300 seconds (quiet only when a later timing task requires it). It has not been run. Future calls use run: for GREEN and red: only for an expected failing test. Three UTF-8 LF no-BOM commit-message files are supplied, passed as `R commit:<label> <path>`, not message text.

`evidence/environment.json` records the existing main clone's actual branch `docs/worktree-storage-rules`, HEAD `663446807cbae2acd9fcf41391b8e694f3754beb`, clean status. It is not checked out to main; every source conclusion uses origin/main's pinned blob instead. origin/main remained exactly the expected PR151 merge, with no moved-tip substitution.

For p7e-e4b, `git status --porcelain` returned the empty string (exit0). HEAD `0121cd446496a01f951627108728a29890161e1d` is an ancestor of origin/main (`merge-base --is-ancestor` exit0). It is technically reusable with a new branch from origin/main after owner decision3; the runner will reject today's old branch against the D1 config until that authorized setup occurs. Its branch, HEAD and folder have not changed. The unrelated retained city worktree also stays untouched. No new environment, install/build/test/server/commit/push or cleanup occurred. Reclaimed storage0 B.

## Evidence scope and final disposition

Used the required codebase-memory skill: graph project haven-retained-city was indexed2026-10-28 and has missing/stale paths; coverage excluded e2e. It was not reindexed (read-only scope). Exhaustive literal/pin checks and structural conclusions therefore use pinned Git source fallback across the requested scopes, not graph absence. Coverage was checked for material scopes and the candidate inventory, then separately for the final long-line e2e pin. All unreturned/unknown coverage is treated as a gap and covered by source fallback. Raw responses are in evidence/graph-coverage.json and evidence/graph-coverage-long-line-pin.json. Final literal classification uses unabridged Git output; compact display excerpts are never used to decide absence.

Read the mailbox brief at `fcbefadea64c21504fc4504305b1ec851dcafa36` and both design documents at the requested commit in full, plus AGENTS §1/4/5/6 and E1 upgrade/test/fixtures/evidence. The four numbered owner decisions above are the one release packet. **Disposition: HOLD, Step0 only; do not start D1 implementation from these drafts.**
