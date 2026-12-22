# Orchestrator release: P7-DESC D2b (horny rule, silent straying, balance and speed), RED to push in one turn, TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in a NEW thread "P7-DESC D2b". Read this whole file before running anything. `<T3>` = your `.t3` folder on TUF, W = the worktree.

D2a is merged: PR #155 → `main` `3e628b3e88464cf55ec9478abfb1e091379ca79b`, tree `e5a63e957b246ab799d275efb9ba880e2c94ac76` (the tested tree).

Owner (Tân), verbatim: "Ok theo A đi" (plan **Correction 3** at `995e5622` on `docs/p7-npc-design`, items 1 to 5); "Tự đi tìm đàn ông: Ko cần có cảnh báo nhưng sẽ biểu thị trên lịch sử"; and the standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".

## Scope

Tasks **D2.3 and D2.4** of the plan with Correction 3, Decision 7, and spec §9. Mechanics only; all NPCs are adult women (18+); nothing graphic. No data, save key, ruleset, command or screen change. Exposure and scent still count as nothing (D3).

## Allowlist (17 paths)

Product (8):
- `packages/core/src/condition/rules.ts`
- `packages/core/src/ntr/rules.ts`
- `packages/core/src/world/npc.ts`
- `packages/simulation/src/npc-body-week.ts`
- `packages/simulation/src/npc-ntr-week.ts`
- `packages/simulation/src/npc-interaction-week.ts`
- `packages/simulation/src/npc-interaction-command.ts` (one import line)
- `packages/simulation/src/npc-bonds-week.ts`

Tests (9):
- `packages/simulation/src/__tests__/npc-horny-week.test.ts` (new)
- `packages/simulation/src/__tests__/npc-body-balance.test.ts` (new)
- `packages/simulation/src/__tests__/guard-bot/properties.ts`
- `packages/simulation/src/__tests__/npc-intents.test.ts`
- `packages/simulation/src/__tests__/npc-body-week.test.ts` (the W06 addition below)
- `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts` (added cases only)
- `packages/simulation/src/__tests__/npc-bonds-week.test.ts` (added cases only)
- `tests/e2e/npc-ntr.spec.ts` (added case only)
- `tests/e2e/npc-ntr.helpers.ts` (added helper only)

A path outside it is a HOLD.

## Trial patch

`carry-over/p7desc-d2b-local/d2b-trial-product.patch` in this commit: my working draft on the D2a tree, with the guard-bot change. Cloud trial: typecheck and lint exit 0; unit 5,109 of 5,111, and the two failures are exactly the released changes below. The full cloud smoke on this draft passes 612 of 612, so no existing browser test should change.

As in D2a, it is a starting point. **You write the tests from the plan and your TEST-PLAN.** Read the draft critically; the plan wins over the draft.

## Existing tests that change (exactly these)

| Test | Change |
|---|---|
| `npc-intents.test.ts` N019, "does not create a request from the old thresholds alone" | An NPC with Arousal ≥ 80 now asks although her chosen intent is Rest: `requests` holds her id, her notice is `request`. Intent and Stress stay. Rename the title so that it states the new rule. |
| `npc-intents.test.ts` N005, "forces Rest for a not working NPC…" | The same rule. Rest stays the intent. |
| `guard-bot/properties.ts` | The gate oracle accepts a planned event below bond 40 when `strayed`; the condition check also calls `isNpcCondition`. The independent oracle stays. |
| `npc-body-week.test.ts` D2_W06, second case | From TASK-26 (P3): assert the five loads **before** `runBodyStep` as well: only hand 2 for the resolved Encounter, else all 0. |

Any other failing existing test is a HOLD, with its output.

## Rules that the draft and your tests must agree on

1. **Order.** The horny rule is settled for every NPC first, then everyday harassment and wear. So city Corruption from a stray counts for that week's harassment chance.
2. **Requests.** The band is read at the start of the intent step, before her own intent changes Arousal. Loyal before asks before a normal candidate; inside a band the old score and id order. Nothing changes in her chosen intent or in the `intent:` draws. An open notice, a locked NPC and one who was let go are skipped. In the Mansion only the normal rule applies. Drifts adds no request, but a normal candidate stays one.
3. **Self-relief.** Loyal, outside the Mansion, not let go: Arousal halves (rounded down), counter `self-relief` +1. Nothing else.
4. **Straying.** Asks or drifts, 6 or more neglected weeks after this week's update, no resolved P7-E Encounter in the closed week. Stream `stray:<closed week>:<npcId>`: happens, venue, part, Sex-exp, always four draws. The `ntr-extra` stream is never opened. Exactly one act, load 2, lane Strangers, "cheating". It creates no regular, discovery, confrontation, report row or plan.
5. **Shared outcome.** A planned Encounter and a stray use one function for their common effects. A planned Encounter keeps every draw, value and order it has on `main`.
6. **An existing plan stays.** A next-week event that the NTR step planned in the same End Week, and its warning, survive a stray (Correction 3, item 3).
7. **Protection.** Affection above 80 is read when the NTR step starts. For such an NPC a drawn Encounter becomes a harassment by the same lane, unless her grid allows that lane's Encounter (spec §9: the planner "may only plan a harassment for her"). All five `ntr-plan:` draws stay. An Encounter planned earlier still resolves.
8. **Gate.** `onRoute` and the saved-state check accept `strayed` at any bond, never the Mansion. The weekly tier loss never raises affection.
9. **Clearing `strayed`.** Every lane below 25 Live and completed attention that week, from the same attention record that resets neglect. A counter of 0 alone is not attention. Then `clearNtrPlanOutsideRoute` runs for every NPC.

## Tests to write

D2_Y01 to D2_Y13, D2_B01 and D2_B02 of the TEST-PLAN in `carry-over/p7desc-d2-local/` (D2_B03 is the guard-bot run below), with Correction 3 applied. Also:
- an NPC who is locked that week and has Arousal 100 does not ask and does not break the step;
- a stray of a Dark NPC when the weekly Corruption allowance is already used;
- one e2e case in `npc-ntr.spec.ts` at 1280 px: after a real End Week with a stray, the History tab shows the exact entry "Went looking for a man at the …", Letters show no line about it, and nothing overflows. Fixed fixture and seed, no product hook.

Balance, from my cloud run of the real wear rule (200 seeds, 104 weeks): 1.05 at 10 % and 45.27 at 50 %. The plan's bounds are below 10 and 30 to 55. If your numbers leave the bounds, HOLD.

**Evidence runs, not unit tests:** the 500-seed guard bot (seeds 1000 to 1499, 104 weeks), and the End Week timing with 100 NPCs using the P7-E script: median below 50 ms. Save scripts, raw results and machine data.

## Steps

1. **Fetch and pin.** `origin/main` = `3e628b3e88464cf55ec9478abfb1e091379ca79b`; if it moved, use the new tip and say so. W clean, then `git switch -c feat/p7desc-d2b-horny-rule origin/main`. New runner config and a new empty delivery folder under `<T3>/local-drafts/p7desc-d2b/`.
2. **RED.** Tests and released changes before any product edit; run with `red:`, no build. Check your fixtures with `isLiveCharacterLifeSessionState` before the subject command; saves are Planning checkpoints. Every failure must come from missing D2b behaviour; explain each new test that already passes.
3. **GREEN.** List every difference from the draft with one reason each.
4. **Commit:** `feat(simulation): horny rule and silent straying`, then `test(simulation): body wear balance`. One commit is fine if they cannot be separated cleanly.
5. **At the committed head:** gates, full `CI=1` smoke, first-download size (D2a: 214,663 B; cap 250,000 B), guard bot, timing.
6. **Push** to `feat/p7desc-d2b-horny-rule`. Never force. Open no PR.
7. **Report** as for D2a. Build the checksums inside the shared runner with Node, not with PowerShell .NET calls. T3 Claude on TUF relays it under `carry-over/p7desc-d2b-local/`, add/overwrite only, without trace.zip files and without files that hold an email address.

Delivery contents: `REPORT.md` (head, tree, base, totals, bytes, remote ref, model and effort, differences from the draft), `RED.patch`, `FINAL.patch`, `README.md`, `SHA256SUMS.txt`, the runner logs, and the guard-bot and timing evidence.

Unchanged rules: shared runner only; no `git stash`, `reset` or `clean`; no sed, native text pipes or inline `node -e`/`python -c` in PowerShell; no new timeouts; keep BOM and line endings; no blank line at the end of a file. Anti-loop: two failed attempts on one issue is a HOLD.
