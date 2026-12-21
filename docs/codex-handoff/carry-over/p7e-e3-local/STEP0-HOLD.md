# P7-E E3 Step 0 — HOLD

## Owner decisions — one collected handback

1. **Exact scope and save/log contract.** A (recommended): approve the proposed 24-path union in `allowlist.json`, including the twelve paths beyond the PR E3 row described in BEFORE-AFTER.md. The important additions are a genuine `ntrChoose` action-log value to charge one AP, an optional date-only `pending.venue` to retain a refused Brothel date across reload, the shared intent/request guards, the report label required by the expanded LogAction type, and a venue template in the existing `NPC_INTERACTION.history.date` field. This adds one optional save key and one log enum value; it is not already covered by the E1 shape approval. Preserve ruleset v18 and accept old four-key pending records with Tavern default; a ruleset bump is not proposed. B: withhold these additions and revise the command/save design before RED. Reusing a Talk/Training entry to hide the AP charge, or silently treating a refused Brothel date as Tavern, is not recommended. Existing body helpers and all numeric NTR catalog fields are sufficient; no new salt, numeric tuning value, body shape or dependency is proposed.

2. **Uncovered routes and draw positions.** A (recommended): approve the bounded route contract in BEFORE-AFTER.md R01–R08 and DETERMINISM.md: NTR_CHOOSE returns existing REFUSAL_OPEN while a P7-C refusal is open; NTR_LET_GO returns PENDING while that NPC has a pending refusal; confrontation Allow shares the grid's PENDING guard; Force and imported request acceptance return LET_GO for a let-go target; Let go clears an existing request without its expiry penalty, retaining renewal/lifelong administration; imported residual let-go requests cannot be accepted or penalised. Player extras reserve ntr-extra draw 1 and use draw 2, matching the existing encounter extra position; repeated same-week Player completions reuse that documented result rather than adding an unapproved seq suffix. Preserve historical departed-action semantics (W010/W013); omit the new ntrChoose bookkeeping entry from interaction report actions and do not refund it on sale/release. B: supply alternative error/notice/draw/report semantics before RED. These are concrete gaps, not changes made in this turn.

3. **Timing comparison base.** A (recommended): move only the measurement helper's comparison base/tree from `000cf9744f44da28df01acddae0e29151889d37e` / `3874891e8cffe9586fbbb1c42a69490280edc64f` to E2b.2 merge `618a0e9372e9496bcb6b5d7858adf40031d12794` / `a1132ace5cf36de7ed63fcad214ec5ec3c6b8628`, isolating E3's added weekly filters. B: retain 000cf974, which combines E2b.2 and E3. Keep the same across60 case, both ordinary replay variants, 600000 ms timeout, identical S1/S12/B input bytes, one cold / 32 warm-ups / 200 samples, and strict warmed full-dispatch median <50 ms. The frozen oracle's MAIN, TREE and hash do not change.

4. **Size and release split.** A (recommended): E3a includes all four commands, the complete LetGo relationship/weekly/Force/request guards, AP-log, guard coverage and timing metadata (about1,265 lines); E3b adds tier consent/Corrupted refusal/Player body/Brothel date (about555 lines). LetGo's full promised behavior ships together in E3a. Each gets its own base refresh, Step0, RED and gates. Static total is1,820 changed lines: product450, tests1,335, fixtures35 (range1,550–2,150). B: explicitly accept the full larger E3 package. The required `p7e-e3-run.json` is an unrun full-union proposal at branch `feat/p7e-e3-ntr-commands`; after a split decision, the Orchestrator must release the appropriate subset/config. No split, branch or execution environment has been created.

5. **Housekeeping partly completed; local branch retained after refusal.** Owner approval **"ok"** stands. T3 Claude verified the395-byte Playwright shim as reproducible npm output for direct devDependency `@playwright/test`, resolving the duplicate-provider checker finding. On the instructed retry, status was empty and ancestry exited0. `git worktree remove C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2` succeeded, exit0. `git branch -d feat/p7e-e2b2-ntr-behaviour` then refused, exit1: `error: the branch 'feat/p7e-e2b2-ntr-behaviour' is not fully merged`. Work stopped immediately; no force deletion or retry. **118,105,540 logical regular-file bytes reclaimed** (6,684 files before →0 after). Git left five dangling workspace junctions/directories, retained untouched. The local branch remains. This is no longer blocked by the shim or missing approval.

## Authority and committed inputs

Builder: **gpt-6.1-sol / xhigh**, T3 Code, TUF Windows, 2026-12-21. The original relay made item9 CHECK-ONLY; the later direct-owner approval released that restriction. The brief itself says **"Step 0 still ends in a HOLD: its decisions go to the owner."** E3 implementation remains held on decisions1–4; worktree removal has succeeded and only local branch deletion stopped at Git's refusal, as recorded below.

| Input | Pinned identity / result |
|---|---|
| Brief read first | `47bb3b2079cc4b8733f08771ef6353317d60c38d:docs/codex-handoff/carry-over/briefs/e3-step0-tuf.md` |
| Permitted fetch | `git fetch origin main docs/p7-npc-design docs/codex-handoff`, exit 0 |
| origin/main | `618a0e9372e9496bcb6b5d7858adf40031d12794`; tree `a1132ace5cf36de7ed63fcad214ec5ec3c6b8628`; matches the brief |
| Plan | blob `0239e78b5a3db1268b4e355924bc60a2d9c23118`, SHA-256 `54483fd853530257baa9a81db390b9607c70fc086044699ea23cdf90bcfd35bb`; current design branch still has this blob |
| Spec v0.10 | blob `b176fd1d21abcc8dcbbef8cb02850f52f4037e39`; full spec and plan, including E3.0–E3.3, Decisions 3/4/8/9/10, Review Focus 2/4/5 and Corrections 1–17 read |
| Governance | origin/main AGENTS.md blob `d5278f3007b3ee4ea09bc3e3770524fab99e1481`; Hard Laws and §§4–6 read |
| Earlier context | Every mailbox `briefs/e2b2-*.md`, E2b.2 Step 0 documents/config and timing helper read; prior Step 0 at f753efe3 used as format/context, not current evidence |
| Assigned environment | Existing main clone `C:/Users/ADMIN/Desktop/Thông tin/Build-Settlement`, canonical Git worktree path `D:/Thong_Tin/Build-Settlement`; assigned docs branch `docs/worktree-storage-rules`, HEAD `663446807cbae2acd9fcf41391b8e694f3754beb` |

## Step 0 items 1–8

| Item | Completed preflight output |
|---|---|
| 1 Allowlist | Exact 24 paths, each reason/provenance and twelve proposed additions. No product/test file edited. |
| 2 E2b already does | Complete E3.1/E3.2 RED and Review Focus matrix in BEFORE-AFTER.md. Intervene resolution, Peek, Sharing, cards/catch, 35% skip and 70% skills already exist. |
| 3 Pins | Changed and protected full-state/catalog/consent/request/neglect/jealousy/arc/report/guard/fixture pins recorded, with 72 committed-source blocks and raw whole-repo searches. C15_F1's complete expected forced-Intimacy state is a required body update. |
| 4 Routes | All four new commands, changed date/intimacy/Force/request routes, exact Decision 8 codes, stale/atomicity, sale/release and portable/store/UI load boundaries covered. Uncovered routes R01–R08 collected for owner decision 2. |
| 5 Determinism | New/refactored draw table, persisted seq origin, unchanged P7-C and E2 stream positions, reload contracts and all new save/catalog data enumerated in DETERMINISM.md. Static proof only; runtime replay deferred. |
| 6 Performance | E3 changes End Week paths even though its command handlers are outside the tick. Existing across60/helper/checkpoint remains suitable; only comparison base needs owner decision 3. No timing run. |
| 7 Estimate | 450 product + 1,335 tests + 35 fixtures = 1,820; split proposed as owner decision 4. |
| 8 Runner | Required base/branch/worktree/delivery/allowlist plus inherited quiet 30/50 settings written to p7e-e3-run.json. Runner not invoked; E3 worktree not created. |

## Item 9 — worktree removed; branch deletion refused; stopped

Former target: `C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2`, HEAD before removal `cba2b674e709cfb26cd7ca76d80d25b40fe41375`. The owner explicitly approved removing it and its local branch if clean, verbatim **"ok"**. T3 Claude's next follow-up resolved the shim finding, instructed two fresh Git checks once followed by the two removal commands, and prohibited a new checker. Those instructions were followed. Current execution and byte measurements are in HOUSEKEEPING-REMOVAL.json; the earlier inventory and verifier history remain in HOUSEKEEPING-FOLLOWUP.json / HOUSEKEEPING.json / PROCESS-CHECK.json.

| Check | Observed result |
|---|---|
| `git status --porcelain` | Re-run once immediately before removal: exit0, empty. |
| `git merge-base --is-ancestor HEAD origin/main` | Re-run once immediately before removal: exit0. Earlier `git log origin/main..HEAD` also exit0/empty. |
| `git status --ignored --porcelain` | exit 0; only `node_modules/`, `packages/core/dist/`, `packages/simulation/dist/`, `packages/ui/dist/`, `packages/ui/node_modules/`, `packages/ui/regression/dist/`, `test-results/` |
| Untracked and nested Git | `git ls-files --others --exclude-standard` exit 0/empty; `git submodule status` exit 0/empty; full non-junction traversal found no nested `.git` and no traversal error. The root `.git` worktree pointer is expected. |
| Folder users | Fresh CIM command-line/executable and loaded-module scan at2026-12-21T02:27:25.0670278Z: zero matches,159 unavailable command lines,0 module enumeration errors. Handle/handle64 utility not available; arbitrary open handles and process CWD remain unverified. |
| Size / reclaimed storage | Immediately before removal at2026-12-21T02:31:36.6678678Z:118,105,540 logical regular-file bytes /6,684 files, matching the non-junction inventory. After removal at2026-12-21T02:31:57.2242589Z:0 regular-file bytes /0 files. **118,105,540 bytes reclaimed**, measured by removed folder content, not free-space fluctuation or inferred physical clusters. |
| Dependency reproducibility / resolved finding | Earlier176 archive integrity checks and4,734 byte-for-byte installed-file comparisons succeeded. T3 Claude independently verified the395-byte `.bin/playwright` shell shim as standard npm-generated output selecting direct devDependency `@playwright/test`. Its finding is accepted as resolved; no new checker was written or run in this retry. |
| `git worktree remove C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2` | Exit0, no output. Worktree is no longer registered. Git left only directories and five dangling internal npm workspace junctions; they contain0 regular bytes and were not force-removed. |
| `git branch -d feat/p7e-e2b2-ntr-behaviour` | Exit1, exact output below. Branch retained; no `-D`, retry, configuration change or further deletion. |

Exact branch-deletion output:

~~~text
error: the branch 'feat/p7e-e2b2-ntr-behaviour' is not fully merged
hint: If you are sure you want to delete it, run 'git branch -D feat/p7e-e2b2-ntr-behaviour'
hint: Disable this message with "git config set advice.forceDeleteBranch false"
~~~

The hint above is recorded output, not an executed command. Despite the successful origin/main ancestor check, Git's `-d` merge check refused; the branch is preserved as instructed.

Verification history: the first read-only archive parser assumed every tar used `package/` and stopped at Chai's valid `chai/` prefix. That parser assumption was corrected to one consistent archive root; the next run verified all archive files, then hit its single-provider bin-map assumption. The earlier turn stopped there. T3 Claude subsequently resolved the shim finding and released the exact cleanup retry above. No dependency, wrapper or product file was edited to make a check pass.

Retained environments: main clone and unrelated `feat-city-navigation-windows` / `feat/goods-stock-buffer` worktree remain at their original HEADs. E2b.2's registered worktree is removed; its local branch and five dangling workspace junctions/directories remain because `-d` refused and no force cleanup was authorised. `local-drafts/p7e-e2b2` delivery untouched. No new checkout, branch, install, product build/test, server, stash/reset/clean, commit or push occurred. The sole repository cleanup mutation was the approved worktree removal; evidence updates are under this E3 draft folder.

## Evidence limits

All code findings are pinned to the committed main above. The graph (`p7e_e2b2_green`, generation 2026-12-19T07:22:32Z) supplied candidates only: it is stale for E2b.2 paths and excludes tests/e2e; both coverage pages were read, and every material claim uses direct Git source/search fallback. Static inspections are not product, regression, save round-trip, timing or CI PASS claims.

Next action (under two minutes): T3 Claude relays the worktree-removal result and exact branch refusal; retain the branch and dangling junctions.
