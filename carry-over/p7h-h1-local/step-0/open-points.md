# P7-H H1 Step 0 — points for the Orchestrator

Base: b8a2b5a38ed1a0c9625798bfe205a02992ff04a3. Plan/spec: 43da815647106b6353bc34624023ee5ad24b1a2b.

No owner answer is inferred here. Trial code is disposable and is not approved implementation.

## STOP-001 — finite name space, confirmed

For one city key, the `<id>` stream fixes the given name; only the family changes with `<id>:family:<nameSalt>`. There are 40 families. Decision 2 forbids a name already in the NPC roster, while the roster can contain 100 NPCs. A valid portable roster of 40 women can occupy every one of the 40 combinations for the next key, with no known women. No salt can yield a unique name. Decisions 1/2/4/8 therefore do not define a possible successful-meeting outcome in that state. The trial did **not** implement a suffix, redraw the given name/key, skip a successful meeting or alter the market streams.

`wander-name-space-stop.test.ts` validates that roster and checks 1,024 salts: 40 distinct generated names, all occupied. Source inspection proves the finite bound independently of sampling: `name = given + ' ' + family`, with `given` drawn before the salt and `family` restricted to the 40-entry catalog. Recommendation: Orchestrator asks the owner to approve a deterministic fallback, preferably a name suffix on the isolated name stream. This is a recommendation only. Implementation stopped immediately after reproducing the conflict.

## Other points found before the stop

1. **City valuation is undefined.** `npcValueMilli` indexes `price.baseMilli[source]`; Decision 1 adds `sources.city` but no price base. `npcSellMilli` calls it for any NPC. A city servant produces NaN. Recommendation: reject a city sale at the command as for all servants, and explicitly decide whether pure valuation maps to Guild or has no sale value. The exploratory zero-sale assertion is a proposed contract, not an approved value; it remains RED rather than adding a price silently.
2. **Existing UI source lookup is outside H1.** `acquisition-view.ts:sourceLabel` indexes `TRIAL_BUILDINGS[source].name`; `cardFor` invokes it for every household source. There is no city building. Recommendation: approve a city label in data and this reader in H1. `observeCharacterLife` does not call `cardFor` or read the household source; its explicit action list and report projection still need a decision for the five new commands and wander report. It is outside the allowlist.
3. **Outing bonus maximum.** Decision 2 restricts bonus to multiples of 15 up to 60; Decision 4 says every empty outing adds 15 without stating the cap. Recommendation: saturate at 60, including empty streets outings. Trial invariant currently follows Decision 2; command not implemented.
4. **Family words and husband first-name list.** The 40 family words are not supplied by the copy. The trial selects 40 words, checked against given names, epithets, rival-name words and regular names. Recommendation: review that data as part of Step 0. For husbands, use the existing regular first-name list; the plan specifies the draw salt but not its catalog.
5. **New text missing from supplied copy.** No city-source label, log action labels, Talk/Gift result, command refusal messages, or accepted Pay/Threaten/Back off report line discriminator is specified. Recommendation: Orchestrator supplies the missing English labels/messages; preserve the supplied copy unchanged.

## Checks that remain open because implementation stopped

| Area | Main evidence / uncertainty | Recommendation for the resumed brief |
|---|---|---|
| Decision 6 clock | `runHouseholdWeek` and `runInteractionWeek` receive the advanced city week. Actions still belong to the closed week until the end of `runInteractionWeek`. | Treat open week as N+1 and closed week as N explicitly. Read actions and still-valid prints for N before clearing them. Do not reuse the advanced week for quiet-week visits or print freshness. |
| Four weeks away | Clicked Back off in Planning N covers N through N+3; an unanswered card at End Week N covers N+1 through N+4. The phrase "move lastMetWeek along" does not fully specify a week containing both a visit and Back off. | Specify incrementing vs resetting lastMetWeek and the overlap case. Resetting it to each current week would erase earlier unattended weeks. |
| Print count | A print has untilWeek but no creation week. "A fresh print of hers +10" does not say whether two valid prints add 10 once or 20, or whether a retained Peach print counts again. | Define freshness as validity against the closed week and decide once per woman vs per print; do not infer a creation time absent from state. |
| Roster and detached departures | Main's acquisitionKey rejects city, equates the id week to boughtWeek, and limits a slot to stockSize. A detached departure holds only kind/name/id. Name salt and actual admission week are absent after departure. | Decide the city departure proof explicitly; test same-week/later-week join, release, contract departure and death across both readers. Do not weaken the existing market proof or apply the market equal-week rule to the meeting week. |
| Departure bounds | `trial/acquisition.ts` derives departureCap and name-salt bounds from NPC cap plus market recruits only. Three already-known women can join in one week in addition to market recruits. This file is outside the H1 allowlist. | Review those bounds and any necessary city departure metadata with the owner; do not hide an extension in acquisition-replay alone. |
| Join Sex-exp | The plan chooses salt join:<id> but does not say whether each remembered act or each part gets a draw, nor how multiple acts are aggregated. | Orchestrator specifies aggregation and draw order before H1.4. |
| Unanswered card order | Back off must happen once before the quiet/print steps and no second card may open in that same End Week. | A test must distinguish the closed-week visit log from the advanced city week and assert no re-open after an ignored card at Suspicion 100. |

No finding here authorises a new field, fallback, number, test expectation or out-of-allowlist edit. These are questions for the Orchestrator to consolidate for the owner.
