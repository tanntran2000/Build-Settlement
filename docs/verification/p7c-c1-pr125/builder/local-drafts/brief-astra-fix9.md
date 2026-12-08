P7-C C1 Builder: Astra round 1 on PR #125 (f82ad74) is FAIL with one P1 and one P2. Claude confirmed both in the code. Push, PR and merge are still not allowed in this turn.

Owner (Tân), verbatim, 2026-12-08: "Builder sửa cả 2 (Recommended)". Binding: plan Correction 3, commit 00d0a4ad7224b45e59252f68613d5681b6f68cd1 on docs/p7-npc-design (local copy binding-plan-00d0a4a.md). Astra's full review: astra-review/astra-round1.md (SHA-256 e7ffa2a4…).

P1: `packages/simulation/src/npc-interaction-week.ts` applies the Order rest −15 after the P7-A step has already decided recovery (`npc-life-week.ts:24`). An NPC with a city post at Stress 100 (working false) ends at 95 → 80 but stays not working next week.
P2: `packages/simulation/src/npc-interaction-command.ts:45` and the other action writes add an integer delta to a saved value that may be fractional (validators allow e.g. familiarity 50.5), so Talk writes 53.5.

Fix exactly per Correction 3:
1. After the Order rest relief in runInteractionWeek: if `working` is false and Stress <= P7A_TRIAL.stressResume, set working true, record one `recovered` event (recordNpcLifeEvent, same week number the P7-A step used that End Week) and put her id in that week's `npcLife.recovered` report list (id order, no duplicate). Use existing helpers; find where the npcLife report is built in character-life-command.ts. Do not reorder other End Week steps.
2. Every value a C1 action writes (relationship stats, Mind, Stress, including Order rest Stress) becomes `clamp(Math.trunc(old + delta))`. No change to the upgrade, validators or saved values.

Do, through the shared runner only (all files are already in the allowlist; config unchanged, SHA-256 01be5563…):
3. RED first: add to packages/simulation/src/__tests__/npc-interaction-simple.test.ts two new it( blocks: (a) NPC with city post, Stress 100, working false, Order rest, End Week → Stress 80, working true, exactly one `recovered` history event and report entry; (b) imported save with familiarity 50.5 (neutral traits), Talk → familiarity 53 and Number.isInteger. Do not change existing tests or assertions. RUN a new label (e.g. run:red-astra-1) with `npx vitest run packages/simulation/src/__tests__/npc-interaction-simple.test.ts -t "<the two names>"`; both must fail for the predicted reason (80 not working / 53.5). Any other result is a HOLD.
4. Implement the fix. RUN run:green-astra-1 (same file, whole), then run:unit-all-5 (npm test) and run:green-typecheck-5.
5. commit:c1-2c with message "fix(simulation): order rest recovery and integer action writes" (plus your usual trailer). Then new status/log labels.
6. Stop there and reply. Claude updates tested-head.json and releases C1.3 (quiet, gates, smoke, push) in the next turn.
7. Any failing run other than step 3's expected RED is a HOLD; do not retry. Keep each file's line endings. Do not use `git stash`. Update GREEN-REPORT.md: this fix, the owner quote, the diff, new hashes.

Reply with the RED and GREEN results, the diff, the new commit, HEAD and tree.
