# Orchestrator release E4b r1: fix the RED authoring errors (typecheck, and the browser errors seen in the cloud), then run RED

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread "P7-E E4 Step 0". This release applies on top of `e4b-step0-red-tuf.md` (`a6a18cd1`). Every rule in that brief still holds except where this release changes it.

This release runs under the owner's standing approval (mailbox v1.6), verbatim: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy". RED is **not yet accepted**, so these are fixes to your own RED authoring. No product code changes.

## HOLD (relay `896b7a5c`)

- Step 0 CONTINUE: 15 paths, about 1,160 lines, no owner decision. Accepted.
- `main` CI for `a098d4d9` is green: unit 4,826, smoke 576.
- RED typecheck failed at `npc-ntr-view.test.ts:322`. `NpcIntent.factors` is a 3-tuple, and the new E4B_R02 fixture passed only one factor.

## Orchestrator cloud check (your `RED.patch` at `a098d4d9`)

1. **Typecheck fix**, tested in the cloud. In E4B_R02, use `factors: ['high Stress', 'sad', 'high Arousal']`. The matching closing line becomes `'Rested: high Stress, sad, high Arousal.'`. This is the format `npc-bonds-view.test.ts:247` already pins.

   With only that change:
   - typecheck 0 and lint 0;
   - unit RED: 56 tests, 14 failed and 42 passed, every failure an AssertionError at an E4B target or an intended changed pin. That covers E4B_B01–B07, R01, R02, V01, V02 ×2, E4B_HISTORY and the old starting-past pin.
2. **Browser RED, 4 specs with the Chromium override:** 138 tests, 94 passed and 44 failed. These failures are **authoring errors, not target failures**:
   - **10 × `ReferenceError: openBody is not defined`.** `openBody` is exported from `npc-ntr.helpers.ts:164`, but `npc-ntr.spec.ts` line 4 does not import it. Affected: E4B_E01–E04 at both widths, and E4B_REFLOW at 320 and 375.
   - **14 × `BUILD fixture command precondition: INVALID_STATE`**, from `npc-ntr.helpers.ts:25`. They are raised by your Brothel date fixture (`npc-ntr.helpers.ts:186–189`: the `BUILD` of `tavern` at `service-1` and/or of `brothel` at `slum-1`). Affected: E4B_E06–E09 and both E4B_CONTROL cases, at both widths. Find out why `BUILD` refuses (phase, revision, tile, resources or live-state) and build a valid fixture through the real command.
   - **2 × `Control unreachable after 160 Tabs: c1-tab-4`** (E4B_E05 at both widths). Make the case fail at an explicit E4B_TARGET assertion on the missing Body history tab, not inside `tabTo`.

   The other 18 failures look like intended changed pins, and they fail at their assertions:
   - the six-tab literals (`toHaveText`), and E4A_E01's tab list;
   - E09 and keyboard focus (`toBeFocused`);
   - `E4B_TARGET: Body history tab is available`;
   - `E4B_TARGET: emitted event is grouped under its NPC`.

   Confirm each one in your classification.

## Steps

1. **Release the HOLD.** Move `<delivery>/runner/HOLD.txt` to `<delivery>/runner/released/HOLD-e4b-red-typecheck.txt`. Check that W is still at `a098d4d9` with your RED edits only, and nothing staged.
2. **Fix the authoring** in your RED test and helper files only:
   - the 3-tuple fix above;
   - the missing `openBody` import;
   - a valid Brothel and Tavern fixture through real `BUILD` commands, checking every precondition;
   - an explicit E4B_TARGET assertion before the E05 tab walk.

   Use a new helper and a new runner label. Do **not** rerun `author-red.cjs`, because that is a one-time transition. No product edit.
3. **RED.** Run:
   - typecheck and lint, both exit 0;
   - unit RED with the `red:` kind;
   - `npm run build`, then the browser RED over the same 4 specs.

   Every new or changed case must fail at its target, and every control must pass. Classify all failures.
4. **HOLD.** Write `RED-REPORT.md`, `RED-RESULTS.json`, `RED.patch`, `RED-EDIT.json`, `README.md` and `SHA256SUMS.txt`. Then relay `p7e-e4b/` to `docs/codex-handoff` under `carry-over/p7e-e4b-local/`, add/overwrite only.

Anti-loop: this is the first RED attempt after the authoring HOLD. A second authoring failure of the same kind is a HOLD to the owner.
