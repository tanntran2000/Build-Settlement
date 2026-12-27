# P7-H H2 Step 0 — local trial

Trial ready for the Orchestrator's file/test/text decision. No branch was pushed and no PR was opened. This packet is local.

Authority: “Duyệt spec P7-H”, “Duyệt kế hoạch P7-H”, “Duyệt gộp vào H2”. Plan/spec read at f979af20613404ff653b184ebee32563a23552de; deferred copy read from origin/docs/codex-handoff. The approved plan wins over the spec.

Base: `c6873f5f63068acdc96d996d7b064c246614b292`, tree `8c122288ebebd5047184c9a02a8cf867fea599d2`. Trial head: `9433b0429cd9cba7080213cba26e62b14691e4d8`; trial tree: `f6922eae910d583ba5fe0fb7fe35de38ef92d383`. Branch: `feat/wander-screens-trial`.

## Existing tests: changes beyond keys, counts or renames

| File and test | Old value / assertion | Trial value / assertion | Approved rule |
|---|---|---|---|
| tests/e2e/character-life-navigation.spec.ts — reference layout keeps navigation persistent at 1600px | City Requirements is the first panel, y in [75, 85] | Go out is the first panel, y still in [75, 85]; City Requirements must follow its bottom | H2.1 puts Go out at the top of the City page. The original run failed with Requirements y = 117.78125. No threshold increased. |

## Other existing test changes

None. H2.0 changed no existing test. No existing key, catalog hash, count, fixture, timeout or budget was changed. The first regression run’s summary and its one original failure remain in logs/h22-regression-browser.txt; the final rerun is in logs/final-browser.txt.

## Files outside the H2 list

H2.0's files are explicitly approved by its own expanded list. These additional files need the Step 0 decision:

| File | Why the trial changes it | Alternative without it |
|---|---|---|
| packages/simulation/src/npc-wander-command.ts | Extract and export meetingAvailability; ANSWER_MEETING and the meeting buttons read that same free-action guard, including STALE_COMMAND. | Duplicate the guard in the UI, or execute a throwaway command to discover a reason. |
| packages/simulation/src/npc-acquisition.ts | Extract recruitmentSpace; recruitCheck and the home selector now read the very same free-bed result. | Repeat the Mansion/hall bed calculation in the UI. |
| packages/ui/src/TileManagement.svelte | Capture the closing action log before H1 clears it, pass report context and screen visibility, recognize H1 refusal codes on repeated input, and mount the existing Requirements snippet after Go out. No saved-state/schema field is added. | Omit goOut/visit/persuade report rows, or change persisted report/schema; leave Requirements above Go out. |
| tests/e2e/character-life-navigation.spec.ts | Update the old first-panel geometry pin as shown above. | Keep the first-panel assertion on a panel the approved design moves down. |

## Fixtures and size

Fixtures and golden files to regenerate: none. Historical save fixtures stay unchanged. Screenshot baselines to regenerate: none; the eight packet pictures are new live captures, not golden files.

Changed lines below mean additions plus deletions, excluding JSON; tests include new unit and browser tests. Stage boundaries are the local task commits. H2.2 includes one extra H2.0 preservation test, which compares all exported shipped catalog projections against the unchanged validators and recursively checks freezing.

| Task | Product lines | Test lines | Total |
|---|---:|---:|---:|
| H2.0 | 209 | 43 | 252 |
| H2.1 | 93 | 84 | 177 |
| H2.2 | 239 | 259 | 498 |

Total without JSON: 927 changed lines. It is below about 1,500, so no further split is proposed. H2.0 alone leaves main playable; H2.1 adds outings; H2.2 adds acquaintances/reports.

## Results

| Check at the final head | Result | Evidence |
|---|---|---|
| Unit | 6513 / 6513, exit 0 | logs/gate-6.txt |
| Existing browser specs for touched screens | 182 passed, exit 0 | logs/final-browser.txt |
| Outing browser spec | 13 passed, exit 0 | logs/final-outing.txt |
| Architecture policy | exit 0 | logs/gate-4.txt |
| Architecture tests | 154 tests, exit 0 | logs/gate-5.txt |
| Diff check, lint, typecheck, build | every exit 0 | logs/gate-1.txt, gate-2.txt, gate-3.txt, gate-7.txt |
| 375 px and 1280 px | no sideways overflow; minimum new-card text contrast 5.3654:1 | logs/final-outing.txt |

Normal UI build preceded browser runs; every run used --trace off. No full smoke was run: it is explicitly assigned to the cloud Tester. No full JSON reports or traces are in this packet.

| First download | Gzip bytes | Raw per-file measurement |
|---|---:|---|
| H1 baseline | 248,501 B | assets/index-D3kEVlIL.js = 242636 B; assets/index-DoJjWli4.css = 5865 B |
| After H2.0 | 234,075 B | assets/index-k7kSoWz-.js = 228210 B; assets/index-DoJjWli4.css = 5865 B |
| After H2.1 | 234,367 B | assets/index-B-q0AmsJ.js = 228487 B; assets/index-d2QqjtHO.css = 5880 B |
| End of H2.2 | 235,216 B | assets/index-D1VebiSS.js = 229336 B; assets/index-d2QqjtHO.css = 5880 B |

H2.0 changed 29 files, all in its expanded list: 24 catalog/helper import sites, validate.ts, vite.config.ts and three new files. It changed no existing test. H2.0 saves 14426 B, above the 13,000 B requirement. H2.2 ends 1141 B above H2.0, below 1,500 B, and 14784 B below 250,000 B. The measure counts the HTML's eager module scripts, modulepreloads and stylesheets with Node gzipSync, exactly as first-download.spec.ts.

### What can leave the first download

The runtime data validators now leave it. OutingPanel, AcquaintanceCard and outing-text are separate lazy assets. The 20 deferred lines are not in the eager download. The reminder imports text only for an open meeting/husband; the report imports it only when city lines exist. H1's npc-wander-text.json still supplies command refusals, report labels, week events and join history. The source label City and three log labels are UI-only candidates for a later demand-loaded projection; this trial preserves the existing eager sourceLabel/action-tooltip interface. None of its remaining narrative/error fields is screen-only; moving those requires a separate command/week loading design. No such loading change is proposed here.

### One rule, one place

UI reads meetPercent, visitChance (percent, band and factors), visitsLeft, husbandPriceMilli, goOutAvailability, visitAvailability, husbandAvailability and persuadeAvailability. Meeting uses the newly extracted meetingAvailability. Home free beds use newly extracted recruitmentSpace, also used by recruitCheck. Talk/Gift do not roll, so they show their cost and Suspicion without an invented percentage. The price, meter deltas and wait numbers in button text read shipped rule data.

### Cards, focus and report order

City starts with Go out, then City Requirements and the existing map. Inside Go out, the meeting is first; husbands sort before the other acquaintance summaries. Household scenes remain on the resident's Characters page. One line beside End Week counts all open meetings, husbands and household scenes, and names Walk on / Back off / saying nothing; it does not disable End Week. A new husband's focus request is kept above the lazy boundary, so it works even if the panel was never opened. Imports/reloads establish the initial card set without issuing a focus request.

Meeting opening focuses its heading; either answer returns to the place button, including after reload. Husband answers and visit results focus their result inside the card. Persuade focuses the panel's result even when success removes her card. The old-week action log shows the exact STALE_COMMAND reason before pressing; End Week remains usable and repairs the week.

Decision 9 lines appear once in the city letter. Each captured goOut/visit/persuade entry appears once with its existing label and outcome, outside household interactions. The Lord's existing print panel uses the stored woman name after departure; a browser case verifies it.

## Choices I made and open points

| Point | Trial reading / one proposal for the owner |
|---|---|
| Missing screen copy | Approve or replace the single proposal per line in missing-text.md. The trial does not claim approval for that copy. |
| Non-probabilistic actions | Talk and Gift show no percentage; Date and Intimacy show visitChance; Persuade shows the approved 30%. |
| Report fidelity | The H1 log does not store the outing place or visit subtype. Show the approved log label, stored/regenerated name and outcome once; keep the exact narrative as the immediate result. Do not infer a missing subtype or alter save/schema. |
| Expanded ordinary cards | View expansion is temporary. Meeting and husband state survive save/load and reopen without taking focus; ordinary acquaintance summaries remain available and load on opening. |
| Empty outing result | Show the last result while the panel instance is open; the H1 log has no place with which to reconstruct its prose after a reload. |

One bundled owner question is left to the Orchestrator: approve the four extra files, the geometry-pin change, the above readings and the proposed display copy, or give replacements. No rules or balance changes are requested.

## Pictures of the running trial

| Capture | File |
|---|---|
| City with Go out, 1280 px | pictures/01-city-go-out-1280.png |
| Meeting, 1280 px | pictures/02-meeting-1280.png |
| Acquaintance, 1280 px | pictures/03-acquaintance-1280.png |
| Husband, 1280 px | pictures/04-husband-1280.png |
| Persuade, 1280 px | pictures/05-persuade-1280.png |
| Report line, 1280 px | pictures/06-report-1280.png |
| Acquaintance, 375 px | pictures/07-acquaintance-375.png |
| Husband, 375 px | pictures/08-husband-375.png |

Pictures contain only the running game's panels/text and empty frames. No artwork is generated or copied.

## Local state and verification limits

The existing p6c-c1 auxiliary worktree is retained on feat/wander-screens-trial so the trial can be rerun. feat/wander-rules still points at the untouched H1 head. The task used only that existing auxiliary worktree. The main checkout on docs/worktree-storage-rules and the pre-existing feat-city-navigation-windows checkout on feat/goods-stock-buffer are retained untouched because they belong to other work. No worktree or clone was created, no dependency installed, and 0 B was reclaimed. No amend, reset, stash, clean, merge or push was used. The trial remains local; G4/CI and the full smoke are the Orchestrator/Tester release work after Step 0 approval.

The final review here is the implementer's self-review; no independent PASS is claimed. The cloud Tester receives trial.patch, the exact tree and this evidence.

Tooling corrections: one PowerShell brace-path read was corrected; the new test's CatalogError import was aligned with its module-reset generation; the first browser RED used an invalid week-0 fixture and a short timeout, then was rerun with the valid H1 stale-week fixture and ordinary config; one picture waited for the lazy third card before capturing. The initial picture of the entire scroll region was replaced by a viewport capture. A read-only PowerShell revision argument was quoted after its braces were parsed as a shell expression; no repository state changed. The new no-points fixture was corrected from four entries to the catalog’s five after a direct zero-points assertion failed; it now verifies zero points and the exact refusal, without changing gameplay data. These corrections did not change existing test thresholds.
