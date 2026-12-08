P7-C C1 Builder: RED accepted. GREEN for Tasks C1.1 and C1.2 is released. Push, PR and merge are still not allowed in this turn.

Claude's check: my own vitest runs at 4f31c51 match yours (4 controls pass, 28 fail at the predicted boundary). After your fixture fix, test 20 fails at `Valid v16 hand-authored fixture must import through the real codec` (line 312), test file SHA-256 8e348c8a…6f14f74. Owner (Tân), verbatim, 2026-12-07: "Sửa fixture rồi GREEN (Recommended)".

Binding: plan copy binding-plan-98d268a.md (SHA-256 808cf877…), spec copy unchanged, your STEP0-HOLD.md (§0 as approved in Correction 1, §15 allowlist, the byte inventory) and the three RED files as they are now. Same shared runner, same config, same rules (check runner and config SHA-256 first; any runner failure or own tool error is a HOLD; never reuse a label; never edit the runner, config or another script).

Do, in order:
1. C1.1 Step 3: implement data, types, validators, ruleset 16 and `upgradeV15Session` per Decisions 1, 2, 9 (history map) and 10. Generate `society-v16/` fixtures. Update every existing test, pin, literal and golden your Step 0 inventory lists for C1.1, file by file as the inventory says, nothing more. Regenerate the golden once; save its path diff (allowed paths only: `player.actions`, `npcs[*].interaction`, the ruleset id) to delivery/golden-path-diff.txt.
2. C1.1 Step 4: RUN green:green-data -- npx vitest run packages/core/src/interaction/__tests__/npc-interaction-data.test.ts ; RUN green:green-upgrade -- npx vitest run packages/persistence/src/__tests__/upgrade-v15.test.ts (use `run:` if the runner has no `green:` kind). Both must pass in full. Then commit through the runner (`commit:c1-1 <msgfile>`, message file in delivery/) with message `feat(core): npc interaction data, state and ruleset 16`.
3. C1.2 Step 3: implement per Decisions 3, 4, 5, 7 (C1 part), 8, 11 and Correction 1 items 3 and 5. Update the C1.2 entries of the inventory.
4. C1.2 Step 4: RUN the simple file under a new label; it must pass in full. Then RUN run:unit-all -- npm test (whole suite). Commit through the runner (`commit:c1-2 <msgfile>`) with message `feat(simulation): action points and simple npc actions`.
5. RUN run:green-status -- git status --porcelain (must be empty) and RUN run:green-log -- git log --oneline 4f31c51..HEAD.
6. Write delivery/GREEN-REPORT.md (UTF-8): files changed per commit (every path must be in the allowlist), each inventory row done (file:line before → after), test totals per run, the golden path diff, and anything you could not do. Then HOLD. Claude reviews the diff before the C1.3 gates.

If a test still fails after two fix attempts, HOLD and report; do not weaken or delete a test or an assertion, and do not change a RED test without reporting it first.

Reply with the model and effort used, the two commit SHAs, the runner phases with exit codes, test totals, and the report path.
