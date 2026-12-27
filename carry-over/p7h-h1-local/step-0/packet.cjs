const fs = require('node:fs');
const path = require('node:path');
const out = __dirname;
const read = name => JSON.parse(fs.readFileSync(path.join(out, name), 'utf8'));
const tests = read('test-summary.json'), trial = read('trial-inventory.json'), market = read('market-comparison.json');
const restored = read('restoration.json'), pins = read('catalog-pin-values.json'), literals = read('ruleset-literals.json');
const text = `# P7-H H1 Step 0 — HOLD, STOP-001

**Disposition:** mandatory early stop; this packet is a reproducible incomplete trial, not approval or completed H1. No commit, push, PR or mailbox write was made. The TUF relay instruction to keep the packet local overrides the earlier request for a packet commit.

## 1. Stop, authority and measured scope

Plan/spec commit: 43da815647106b6353bc34624023ee5ad24b1a2b. Approved words: “Duyệt spec P7-H”, “Duyệt kế hoạch P7-H”. Exact copies: [plan](approved-plan.md), [spec](approved-spec.md).

Base: b8a2b5a38ed1a0c9625798bfe205a02992ff04a3, tree 95d9a2a3856bd8a6e1a9aee50a099aa5fc2082c9.
Trial tree: **${trial.tree}**. [trial.patch](trial.patch) is a git diff --binary --full-index against that base, including new files. [tree.txt](tree.txt) records its hash. Applying the patch to a temporary index reproduced that exact tree; apply --check also succeeded after restoration.

**STOP-001:** a fixed city key draws its given name from <id>, and nameSalt draws only one of the 40 families. A legal 100-NPC roster can already contain all 40 combinations. The proof uses 40 residents, zero acquaintances, seed 42, week 41, slot 0, given name Adrel. The partial trial generated 1,024 salts, covering all 40 names, and every name collided. Source inspection proves that further salts cannot leave that finite set. The clean main base accepted the roster, portable save/load and detached rows. Evidence: [trial stop log](stop-001-proof.txt), [main probe log](main-probes.txt), [main proof values](main-name-space-proof.json), and the two supplied proof tests. No fallback was invented.

| Slice | Added + removed lines, excluding fixtures and JSON | Scope actually reached |
|---|---:|---|
| H1.1 | ${trial.sizes['H1.1']} | Partial catalog, city source, state validation and upgrade wiring |
| H1.2–H1.5 | ${trial.sizes['H1.2–H1.5 (tests only)']} | RED visit tests/helper and stop proof only; no commands/week/join/bot implementation |
| Total | ${trial.totalWithoutFixturesOrJson} | Below 2,400 so far; complete H1 size is **unknown** |

Full per-file additions/removals: [trial-inventory.json](trial-inventory.json). No size-based split is claimed from an unfinished feature. The stop is a plan conflict, not the line budget.

## 2. Existing tests, fixtures, pins and allowlist

**Actual existing test/fixture/golden edits: zero.** The trial stopped before any existing assertion was updated. Historical v21 fixtures were read unchanged; the new v21-upgrade test exercises all ten. No new v22 fixture set was created. Therefore this packet does not claim an exhaustive change approval list for completed H1.

All ${tests.existingFailedTests} existing failed test names, by file, are in [failing-tests.md](failing-tests.md). Exact expected/received diffs, without truncation, are in [trial-failures.json](trial-failures.json). This is an impact census, not permission to replace expectations mechanically. Most failures require reviewing current-shape synthetic fixtures, old-version input semantics or catalog pins. Old historical input versions must remain historical.

Pure current-ruleset expectation candidates are grouped in **one table**, [ruleset-pins.md](ruleset-pins.md): ${literals.filter(row => row.pureExpectedPin).length} source locations. Every other unit ruleset literal and test context is retained in [ruleset-literals.json](ruleset-literals.json). Smoke references were not exhaustively inventoried after STOP-001.

| Existing file / test | Old value | Measured candidate value | Reason / disposition |
|---|---|---|---|
| core world npc-generator.test.ts / pins the complete frozen data including all 80 globally distinct given names / sha(before) | ${pins.oldBefore} | ${pins.newBefore} | sources.city changes catalog data; assertion unchanged pending owner review |
| Same test / sha(data) | ${pins.oldData} | ${pins.newData} | Same reason; [exact pin record](catalog-pin-values.json) |
| core character validate.test.ts / fixture builder, line 28 | Player literal without wander | Requires empty wander on a current-format synthetic player | Compiler reports missing required field; fixture left unchanged |

**Actual product files outside H1 allowlist: zero.** Candidate extensions found for a resumed brief are below; none was edited. [Main source excerpts](main-source-proof.txt) come from the exact base, not the trial.

| Candidate product file outside allowlist | Main proof / reason | Recommendation |
|---|---|---|
| packages/ui/src/acquisition-view.ts | sourceLabel at line 13 indexes TRIAL_BUILDINGS[source].name; cardFor passes household.source at line 19. city is no building and the source union no longer fits its parameter. | Decide and approve a city label and this reader in H1 |
| packages/simulation/src/character-life-observation.ts | actionTypes at lines 113 onward explicitly enumerates supported commands; no new wander commands. This function does not read household.source or call cardFor. Its report projection also does not carry wander lines. | Decide required headless observation exposure; approve this file if included |
| packages/core/src/trial/acquisition.ts | Departure and salt caps at lines 15–17 count only market recruits; detached departures store kind/name/id, not city admission data. | Review city departure bounds/proof representation before H1.4 |

## 3. Executed verification and unexecuted measurements

| Execution | Result | Evidence |
|---|---|---|
| Full CI=1 unit suite on clean base | ${tests.baseline.passed}/${tests.baseline.tests}, exit 0; ${tests.baseline.files} files | baseline-tests.txt and baseline-tests.json |
| Full CI=1 unit suite on stopped trial | ${tests.trial.passed}/${tests.trial.tests}; ${tests.existingFailedTests} old + ${tests.newFailedTests} new failures, exit 1; ${tests.trial.pending} pending | stopped-trial-tests.txt/.json and test-summary.json |
| Failure accounting | All 307 failures enumerated; no suite-level errors, skipped tests or unlisted failed assertions | test-summary.json and trial-failures.json |
| City generator | 1,000 adult servants over 50 seeds pass profile/household/repeat-generation checks; valuation remains RED | h11-source-trial.txt; complete trial result for the final tree |
| v21 upgrade | Ten fixtures in the loop, empty wander only plus ruleset; smuggled wander/goOut/city refused | upgrade-v21-trial.txt, 4 tests pass, exit 0 |
| Names / text | 40 distinct family words do not occur in given/epithet/rival-word/regular lists; all 24 supplied text strings unchanged | catalog test in full trial; text-audit.json |
| Main vs trial market generator | Exact bytes equal for 600 stock offers + 100 auction lots, 50 seeds, week 1; ${market.bytes} B | market-comparison.json, market-main.json, market-trial.json; both probe logs exit 0 |
| Final trial typecheck | Exit 2 at core: missing wander in existing test literal; city household source passed to market-only npcValueMilli. Later workspace typechecks did not run. | stopped-trial-typecheck.txt |
| End Week 100 NPCs, alternating trial/main on TUF | **Not run: STOP-001 before End Week implementation. No timing claim.** | No substituted benchmark |
| First download | **Not measured: incomplete trial and typecheck failure.** No build run or bundle-budget claim. | No stale build used |
| Guard 500 × 104, 40 × 30 no-outing digest, pace, full smoke | **Not run: commands/week/join not implemented.** | No acceptance claim |

Market sameness is limited to the generator slice that was actually trialled. It does not prove unimplemented command or End Week behavior. Raw market bytes are retained, not only their hash. Logs record UTC, base HEAD/tree, command and exit; the final partial product tree is the trial tree above. Early RED/typecheck logs belong to intermediate trial states and are not represented as final-tree acceptance runs.

## 4. Critical checks and decisions left open

Read [open-points.md](open-points.md) for the single consolidated handoff to the Orchestrator. No question was sent directly to Tân.

| Requested check | Proven now | Still unproven / proposed next decision |
|---|---|---|
| Decision 7 city roster | Main custom-name roster and both persistence representations accept the STOP-001 state | Joined/released/contract-ended/dead city NPCs in same/later weeks: not implemented or tested. Main acquisitionKey rejects city and conflates id week with boughtWeek; detached departure lacks actual boughtWeek/nameSalt. |
| Decision 6 clock | Main advances city before household/interaction steps; interaction log and prints clear inside runInteractionWeek | For open N+1, evaluate visits and prints against closed N. Explicit Back off N..N+3 vs ignored-card next four weeks; print multiplicity and away/lastMet overlap need specification. No new week behavior claimed. |
| Decision 2 refusal last entry | Main invariant requires pending refusal to be the final refused entry | Three new regression cases are RED because GO_OUT/VISIT/PERSUADE are not implemented. They must return REFUSAL_OPEN before appending a log entry. |
| City source readers | Generator/household source partial implementation tested; npcValueMilli/npcSellMilli can yield NaN; UI label reader is market-only | Decide valuation semantics; never permit city sale. Keep historical validators rejecting city in v21 and earlier. Observation exposure requires owner scope decision. |
| 40 families / text | All family-word checks pass; 24 copy strings match exactly | No approved city-source/log/refusal/Talk/Gift text was supplied. The selected family words remain trial content. |

The household price reader is in the H1 allowlist, but its city value is not decided by the data or plan. The trial deliberately leaves the pricing regression RED rather than silently choosing a new price. The zero-sale expectation in that exploratory test is a proposed contract, not an owner decision.

## 5. Reproduction, restoration and relay

The packet contains the new trial test sources under new-tests/, raw logs/reports, complete binary patch, data copies, proof scripts, [restoration.json](restoration.json) and SHA256SUMS.txt. No dependency was installed. No build folder, trace archive, secret, email or machine path is part of the packet; paths in execution logs are redacted. Each artifact is below 5 MB.

Cloud Tester: start at the exact base; git apply --check <packet>/trial.patch, then git apply --index <packet>/trial.patch. git write-tree must return ${trial.tree}. CI=1 npm test is expected to reproduce a **failing partial trial**, not a completed H1. The main-name-space probe must run on the clean base with P7H_PACKET set to this packet; its input families are in data/npc-wander.json. The market probe runs once per variant and compares the exact byte buffers.

Restoration: ${restored.restoredTrackedFiles} tracked files restored with git restore --source=HEAD --staged --worktree -- explicit paths; ${restored.removedNamedTrialFiles} named trial files removed individually. Temporary verification probes were also removed individually. Final HEAD remains detached at the exact base, tree ${restored.baseTree}; git status --porcelain is empty. Patch replay and apply checks pass. The assigned auxiliary worktree is retained as requested. The primary checkout and the other existing auxiliary environment were not edited or removed. No cache/build cleanup or net storage savings are claimed (0 B).

**Next action (2 minutes):** Orchestrator reads STOP-001 and consolidates the deterministic name-fallback decision with the open points into one owner question. Resume H1 only after the plan is corrected; no fallback was implemented here.
`;
fs.writeFileSync(path.join(out, 'packet.md'), text, 'utf8');
console.log(JSON.stringify({packetBytes: Buffer.byteLength(text), trialTree: trial.tree, existingFailureFiles: Object.keys(tests.existingFailureFiles).length}));
