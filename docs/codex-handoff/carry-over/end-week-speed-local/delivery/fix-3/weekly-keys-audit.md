# Key-check audit — HOLD

Head: d92716669556efa19f679caec40ef5899620df2c
Tree: d579bbd75f7343046a8cadaa4b58f6d228c144be

## Confirmed outside-scope case

SET_WORKERS field-1 workers=1 succeeds on both main and head. The target player's Money starts at 0. Main returns 0; head returns 1000. Both set workers to 1 and revision to 1, and neither mutates the target. ownKeys and getOwnPropertyDescriptor always return unchanged Reflect answers. Only the later player get depends on whether the descriptor was read once or twice.

The command dispatcher checks isLiveCharacterLifeSessionState at character-life-command.ts:32, then rereads session.player while building next at :118. keysOf/validation reads the player descriptor once on head versus twice on main (character/validate.ts:30-31,125,138). Both files are outside the allowed product scope. This is a real success with a different resulting Money value, not only a changed Boolean key answer.

Evidence: paired-session-audit.cjs, paired-session-audit.json and paired-session-audit.txt. Probe exit 0 confirms the difference using two in-memory bundles; the main bundle substitutes every final PR product module with its main Git object. No repository source changed. The probe's provisional location range 120-121 is corrected to the actual output-copy line 118 here; result data is unchanged.

## Bounded review before the mandatory stop

| File and lines | Caller | Status | Reason |
|---|---|---|---|
| packages/core/src/character/validate.ts:30,125,137,138 | keysOf → isLiveCharacterLifeSessionState → hasCharacterLifeProfiles | HOLD | The session key check reads player descriptor once at head, twice on main. Later raw.player property reads can return a different valid player based on that count. Keys and descriptors themselves stay identical. |
| packages/simulation/src/character-life-command.ts:32,118 | executeCharacterLifeCommand | HOLD | After the live check the command constructs next.player by reading session.player again. Paired SET_WORKERS succeeds at both revisions, but returns Money 1000 at head and 0 on main. This file is outside the allowed scope. |
| packages/simulation/src/character-life-command.ts:35,68,86 | executeCharacterLifeCommand command checks | BOUNDED_COMMAND_PATH_REVIEWED | plainFields takes command own data descriptor values into a fresh null-prototype record before the direct command key checks; later command checks use that record. This does not snapshot the session and does not close the HOLD above. |
| packages/simulation/src/world-npc.ts:15,17,20,24,30,34 | executeWorldNpcCommand | CORRECTION_4_REGRESSIONS_PASS | After the initial key check, one plain command record supplies type, expected fields, revision and dispatch. S_F07 n=1..8 all refuse without clearing the post. The direct session copy remains structuredClone. |
| packages/simulation/src/world-npc.ts:68,73 | executeWorldNpcCityCommand | SESSION_REREADS_IDENTIFIED_NOT_EXHAUSTIVELY_RESOLVED | This exported entry checks the four-field session and later reconstructs those fields. A root Proxy can be read again; the audit stopped on the proven outside-scope Character Life case before completing all related session cases. |
| packages/simulation/src/tile-trial-apply.ts:14,15,26,28 | applyTileTrialCommand | BOUNDED_COMMAND_PATH_REVIEWED | The initial raw key check precedes a plain c spread; later type/expected-field/dispatch checks use c. State is structuredCloned before the action. No conclusion about every possible nested input is claimed after the required audit stop. |
| packages/simulation/src/item-command.ts:20,21,26 | executeItemCommand | INTERNAL_REREADS_IDENTIFIED | The body reads raw after key checks. The production graph shows executeCharacterLifeCommand as its caller, whose plainFields snapshot supplies raw; this handler is not re-exported by the simulation package index. Arbitrary direct internal-module calls were not classified after the HOLD. |
| packages/simulation/src/mansion-command.ts:38,39 | executeMansionCommand | INTERNAL_REREADS_IDENTIFIED | The body reads raw after its key check. The inspected dispatcher supplies its plainFields result. The broader inbound audit was stopped on the concrete outside-scope case. |
| packages/simulation/src/npc-acquisition.ts:118,119 | executeAcquisitionCommand | INTERNAL_REREADS_IDENTIFIED | The body reads raw after its key check. The inspected dispatcher supplies its plainFields result; other transitive entry classification was not completed after the HOLD. |
| packages/simulation/src/npc-care-command.ts:31,83,86,87 | plainFields / careAvailability | BOUNDED_COMMAND_PATH_REVIEWED | The public availability API first copies own data descriptor values via plainFields and reads only that raw record after its key check. No state mutation occurs in availability. |
| packages/simulation/src/npc-gift-command.ts:56,60,62 | giftAvailability | BOUNDED_COMMAND_PATH_REVIEWED | The public availability API likewise uses plainFields before its key check and later reads that record. |
| packages/core/src/world/npc.ts:107,109,110,111 | isNpcWorldSessionState | SESSION_REREADS_IDENTIFIED | The Boolean validator reads city/outside/npcs/bonds after checking root keys. Its downstream direct NPC command uses structuredClone on the root; all other paths were not exhaustively resolved after the HOLD. |
| packages/core/src/world/session.ts:39,41 | isWorldSessionState | SESSION_REREADS_IDENTIFIED | The Boolean validator reads city and outside after checking root keys. It does not snapshot the session. No blanket safety claim is made for callers after the HOLD. |
| packages/core/src/trial/state.ts:14,16,21,82,84 | isTileTrialState / isTileTrialPlanningState | SESSION_REREADS_IDENTIFIED | These city validators read the checked record and nested records again. Public Tile Trial command subsequently structuredClones the city; the exhaustive transitive audit was stopped on the concrete outside-scope case. |

## Coverage and unfinished work

Fresh graph generation 2026-12-25T13:14:15Z reports 94 direct production functions, with no remaining inbound-trace page. Tracked non-test source inventory has 209 reference lines in 45 files. Every reference and its line is in weekly-keys-audit.json / weekly-keys-references.txt. Current and main source snapshots are in weekly-keys-source.txt and weekly-keys-main-source.txt.

The audit is **not complete**: remaining references are explicitly NOT_COMPLETED_REQUIRED_HOLD in the JSON inventory. The release requires stopping on this case, so no exhaustive PASS, no further fix and no head timing is claimed.
