# TASK-42 · Independent G4 review of PR #162 · P6-C C3

| Review record | Value |
|---|---|
| Inspected detached head | `3557d60a5d36a8edce3823d46c26b86d5dfb43a0` |
| Tree | `8f316e4940b6428bf0fd767eb54cfc5c26dce5c7` |
| Base | `560dc75337c1ee9612b3f0593b41c92fa31bdf20` |
| Mailbox read | `8069c09d1a0f5d34f7f68722ad9cafc1186c675f` · v1.6 · publication recheck `06f9ca4a023cb85f9638eb468d948dd0fc489241` (launch record only) |
| Authority | Plan and spec at `240c8342ef7482fdc3e1a745998bc8fdfe73231c`, Corrections 1–5 and `carry-over/briefs/p6c-c3-tuf.md` |
| Run | 2026-12-24 UTC · GPT-6 Codex Cloud · launched by T3 Claude on TUF · review only |

## Results

| Task checks | Independent evidence |
|---|---|
| 1 · Scope | Two commits, 19 product files (+786/−103), 15 test paths. The 12 changed expectations match Correction 5.10. Other test changes add key checks, the gift suite and bot inputs. No dependency, CI, timeout or threshold change. `git diff --check` exited 0. |
| 2 · Speed-up | Ordinary data, null prototypes, symbols, hidden fields, accessors and repeated expected names retain the previous membership semantics. Both Sets preserve membership for their typed lists. Stateful proxies differ in both modes (F2). |
| 3–5 · Commands and buttons | Traced detached writes, separate NPC copies, revision checks, purse and capacity checks. Refusals preserve ordinary inputs. Focused tests cover full lists, 999 materials, stale revisions, phases, shops, shelf indices and doses. Own extra `constructor` and `__proto__` keys refused in direct purchase probes. See F3–F5. |
| 6 · Potions | At 95 Love records 5. A fight below the gain floors at zero. With save/load after each step, 50 → 60 → 66 after Quartz → 72 after a Brothel date → 62 on close. Lifelong and later readers see settled affection. Earlier post readers do not (F1). Both post paths apply Berserker before gear and the 100 cap, weeks N and N+1, then +15 Stress and one line. Mindbreak limits match Slave and Servant, with lifelong refused. Release isolates effects. |
| 7 · Books | One per NPC per week, skill limit, Light Stress and experience carry match Decision 3. History eviction also affects the pheromone roll (F6). |
| 8 · Condoms | Seed 1, week 2, open refusal saved and loaded. C3_C03 confirms Accept retains the item. Successful force consumed id 1 when held. After sale or destruction and buying id 2, force left id 2 alone and added 3 load. A request with an extra draw recorded both acts identically and changed load from 3 to 0. Brothel is a Date venue and refused the extra field. Magic and full inventory covered by C3_C02. See F5 and F7. |
| 9 · Steel | Bundled base and head separately in memory. Compared the item report excluding Steel, market and shelf at week 1. Zero differences across seeds 1–5,000 with one Mine (282 hits, 5.64%), and seeds 1–100 with zero or two posted Mines (0 and 2/5 hits respectively). One independent draw per matching post. |
| 10 · Recipes | Checked 26 rows against §9 and Decision 2. Twenty fixed, six upgrades, four potions at Hospital/Drug Store, others at Smithy. At most one finished input of count one. Output resale minus input resale and fee ranges from −3,300 to −100 milli. |
| 11 · Boredom | Dark without either underwear piece gets +2 Stress/−1 obedience in work clothes, +1 Stress and a removal roll for zero-exposure Casual. Either piece, other styles, higher exposure and lower Mind exclude it. |
| 12 · Bot | The generator has readiness and field branches for all three commands, inventory gifts and both condom entry points. The gear checker compares prior slots and ownership independently. Generic validation and round trips still use product code. No independent bot oracle checks prices, dose arithmetic or consumption. Coverage of a type alone does not establish success. |
| 13 · Budgets | First download passed. This host missed the End Week limit on both revisions. See measurements below. |

## Execution

- `npm ci --ignore-scripts --no-audit --no-fund` and `npm run build` exited 0 on Node 24.22.3. Vite warned about a minified chunk above 500 kB. The two eager assets in dist/index.html totaled 229,430 B with Node gzip, below 250,000 B.
- Focused Vitest run of the release's 13 files exited 1. 759 of 761 passed. C2_G02 (6,683 ms) and C2_W15 (6,900 ms) exceeded 5,000 ms. A serial rerun of those two with the original timeouts exited 0, both passed. No assertion failures.
- In-memory Node probes used the released clinic setup with independent commands, branch comparisons and arithmetic. The Steel comparison used Git blobs from the base for changed modules. No source files were modified.
- The mailbox C3 end-week-timing.mjs ran four times at the head, each exiting 1. With 100 NPCs × 14 pieces, 32 warmups and 200 measured closes, medians were 123.64, 116.51, 84.58 and 129.31 ms (limit <50). A separate in-memory bundle of the same 14-piece case from main measured 141.42 ms (exit 0 for measurement). All five result hashes matched the two TUF delivery logs (35.28 and 35.14 ms at head). This confirms a local budget miss, with no evidence of a slowdown against main on this host. Repeat on an idle reference host after fixing F2. Keep the threshold unchanged.

## Findings

### P2 · F1 · Love can change a post for the entire closing week

`packages/simulation/src/character-life-command.ts:98–106,155`, `packages/core/src/ntr/rules.ts:19–22,95–99`. Correction 5.6 requires expiry before any affection read. Wages already read it (the two clamped losses commute), then the post context uses it to decide route eligibility, absence and distraction.

Reproduced with the seed-42 clinic fixture, week 2, Retainers' Hall, working Watch House NPC, combat 80, letGo true, strayed false, affection 35 and attraction 40. Give Love and reload. The temporary bond crosses 40. Combat went from 80 to 56 and the security target from 15 to 12 versus the undosed control. Both closed at affection 35. Settle on a detached opening roster before wages and use that roster for all opening calculations. Keep failed End Week inputs unchanged.

### P2 · F2 · The faster key check changes accepted values

`packages/core/src/domain/canonical-state.ts:32–45`, `packages/core/src/trial/items.ts:136`. A fresh Proxy over {a:1} returning ["a"] on the first ownKeys call and [] thereafter, checked against ["a"], returned false on main and true here. For {a:1,b:2}, return ["a","b"] twice then ["b","a"]. The former ordered check returned false and the new one true. The removed walks are observable. Restore the original checks at untrusted boundaries and reserve the fast path for known plain internal records. Test both examples and remeasure. A single walk cannot reproduce arbitrary subsequent trap results.

### P2 · F3 · A purchase can deliver a good outside the sale list

`packages/simulation/src/npc-gift-command.ts:28,57,101–115`. In the funded clinic, wrap an otherwise valid BUY_DRUG for water in a Proxy whose defId reads return water three times and magic-book on the fourth. Dispatch succeeded and placed a Magic Book in consumables. Validation and execution read different values. Separately, an enumerable type getter ran in giftAvailability before validation and could change the purse, while dispatch refused without invoking it. Capture plain data descriptors once and use their values throughout validation and execution. Share this parsing with the button and reject accessors without reading them.

### P3 · F4 · The buttons miss arithmetic failures

`packages/simulation/src/npc-care-command.ts:67–75,90,106`, `packages/simulation/src/npc-gift-command.ts:60–62,120–123`. A valid clinic with nextItemId at Number.MAX_SAFE_INTEGER returned null from both helpers for BUY_CARE ointment-1 and BUY_DRUG condom. Both commands returned EXECUTION_ERROR. The same mismatch occurred buying water with revision at that limit. Preflight safe increments after normal refusals, checking the item counter only when allocating an instance. Include duration arithmetic for effects that extend past this week.

### P3 · F5 · Explicit undefined silently omits protection

`packages/simulation/src/npc-interaction-command.ts:167,218,247`, `packages/simulation/src/household-week.ts:130,142`. Both an Intimacy command and an accepted request with an own condom field set to undefined succeeded as if absent. This affects direct TypeScript callers. Require an owned valid id whenever the field is present, keeping omission legal.

### P2 · F6 · Losing the Lust Book line can suppress pheromone

`packages/simulation/src/npc-gift-command.ts:97`, `packages/simulation/src/npc-life-week.ts:13,46–56`, `packages/simulation/src/npc-body-week.ts:51,118–120`. At Lust 40, base 30 and lustOpen 40, read the book and alternate assignment and removal at slum-1. After reload, 19 changes closed at 45 and 20 at 44. Only 18 were needed with a resting NPC at zero Stress whose birthday falls on the next week. Recovery and birthday displaced the line before settlement. The rise falls from 5 to 4, removing a 50% pheromone chance entirely. The one-book limit still holds.

Smallest fix without another state key: retain the current book line when trimming recent history, evicting the oldest other row instead. Use the same bounded append for post, interaction and weekly events through settlement, including rows dated the opening week. Test eviction across reload and a seed where the pheromone roll would succeed.

### P3 · F7 · A modified save can reserve a future item

`packages/core/src/interaction/invariants.ts:36–40`, `packages/core/src/character/validate.ts:137`, `packages/simulation/src/npc-interaction-command.ts:100,189`. In the seed-1 refusal above, change pending.condom from 1 to nextItemId (2). Live validation and save/load accepted it. Buy a new condom, then force successfully. The command consumed the new id 2 and left id 1. Normal purchases never recycle ids. At the shared session boundary require pending.condom below nextItemId while allowing missing older ids for legitimate sales and destruction. This validator predates C3 and may need a separate scope decision.

## Limits

No full smoke or 500-seed bot per task. I did not repeat the complete unit suite, lint, typecheck, Windows execution or GitHub CI. Focused tests and direct probes cover representative valid and malformed sessions. They cannot establish equivalence for every possible object or every game history. The standalone world command, departure storage week and deferred C4 wording remain outside this review. No product edits, PR actions or merge.

VERDICT: FAIL
