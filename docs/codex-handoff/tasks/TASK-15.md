# TASK-15 · review · PR #149 · P7-E E3b consent, refusal, body record, Brothel date

- Kind: review (official independent G4 review, protocol v1.6). A review task never authorises a merge.
- PR: https://github.com/tanntran2000/Build-Settlement/pull/149, branch `feat/p7e-e3b-ntr-consent-body`
- Commit to inspect: `349a776e90b6136dc47260a60622b38cb4d74518`, tree `df062e6d5118213d96fb3c999c4e23c7f9d64862`. This is the pushed PR head: one commit on `main` `2fdff220`, 15 paths, +365 / −27.
- Base: `main` `2fdff2207835a671d79148fab1f1e50530054825` (E3a #148 merged; 0 behind).
- Binding:
  - the plan at `50ff8de5`: Decisions 4, 8 and 9, Correction 1 and **Correction 18** items 1, 2 and 4 (E3b);
  - spec v0.10 (`f4cb4d43`) §8, §9, §11, §13.1 and §14;
  - the Builder's E3 Step 0 (`ef814393`: `BEFORE-AFTER.md` rows R05 and R06, and `DETERMINISM.md`);
  - the E3b `STEP0-CHECK.md` and its 15-path allowlist under `carry-over/p7e-e3b-local/`;
  - the RED relay `b96fe41b` and the delivery relay `26f9d7fd`.
- Thread: a new Codex Cloud thread for PR #149 (one thread per PR).
- Time budget: 90 min
- Output: `docs/codex-handoff/reports/TASK-15.md`

## Context

- **E3b scope:**
  - tier consent terms −5 / −10 / −20 on date and intimacy;
  - at Corrupted, a 25 % refusal through the P7-C refusal path (`ntr-refuse:<week>:<npcId>:<seq>`, draw 1);
  - one shared Player body append for voluntary, forced and request intimacy (R06), with extras at `ntr-extra` draw 2 (draw 1 reserved) and rollback on overflow;
  - the Brothel date: `NO_VENUE`, no hobby match, and an optional pending `venue` (an old four-key record stays Tavern, R05);
  - the `history.date` venue template and its validator;
  - guard date-venue generation;
  - the TASK-14 P3 case `E3B_RELOAD_PLEAS`.
- **RED** (`b96fe41b`): 306 tests, 58 intended failures and 248 controls. Claude reproduced it in the cloud: 306 / 58 / 248, typecheck 0, lint 0.
  - The setup HOLD before it was only the oracle EOL repair (released by r1 `99bf20eb`).
  - **No test edit after RED.** Claude checked all eight test files at the head against the frozen hashes.
- **Builder results at `349a776e`** (TUF shared runner):
  - focused 306 / 306;
  - gates 1–7 exit 0 (unit 4,794 / 4,794, architecture 154);
  - `CI=1` smoke 554 / 554;
  - first download 209,620 B gzip (cap 250,000).
- **Timing** (base `2fdff220`, identical inputs, cold, 32 warm-ups, 200 samples). Warmed medians, base → candidate:
  - S1 20.990 → 21.545;
  - S12 27.050 → 28.862;
  - B 25.709 → 25.740 ms.

  All S1, S12 and B result hashes are identical on both sides. The oracle hash is unchanged.

Owner decisions (Tân), verbatim:
- "Duyệt theo A" (Correction 18);
- "tiếp tục làm và xây đi";
- standing approval (mailbox v1.6): "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".

## Checks

1. **Scope.** `git diff --name-only 2fdff220 349a776e` is exactly the 15-path E3b allowlist, all inside the Correction 18 24-path union.
   - E3a behaviour is unchanged.
   - No new save key beyond the optional date-only pending `venue`. No new salt, suffix, tuning value, body shape, dependency, CI, `.github`, timeout or threshold.
   - The ruleset stays `tile-society-18`.
2. **Consent.**
   - The tier term applies only on route and when she is not let go, on date and intimacy.
   - Boundaries at Live 24/25, 49/50 and 74/75 use the highest regular lane.
   - Rounding, clamps and factor order are unchanged.
   - A closed gate and let go add no term.
3. **Corrupted refusal.**
   - A direct, eligible intimacy at Corrupted first draws `ntr-refuse:<week>:<npcId>:<seq>` draw 1, strict < 0.25.
   - A hit takes the existing paid refused/pending path.
   - A miss continues the existing consent stream unchanged.
   - No draw for Date, request, Force/Accept, lower tiers, a closed gate, let go or unavailable commands.
   - The seq survives reload and replays the same result.
4. **Body record (R06).**
   - Exactly one append per completed voluntary, forced or request intimacy, with no double append.
   - Accept, refusal and failed Force write nothing.
   - Part → act: hand → handjob, mouth → oral, breast → breastPlay, vagina → sex, ass → anal. Partner `player`, how `together`.
   - Mouth and vagina extras at `ntr-extra` draw 2, strict < 0.3. Same-week reuse is as documented.
   - Base or extra overflow rolls back the whole action.
   - R-038: each NPC is detached before any write.
5. **Brothel date (R05).**
   - Default Tavern behaviour and `NO_TAVERN` are unchanged.
   - Brothel needs a built Brothel (`NO_VENUE`), gives no hobby match, and roleplay still applies.
   - An unknown venue is `INVALID_COMMAND`.
   - The pending venue survives JSON and store reload, and an old four-key record loads byte-identical as Tavern.
   - Answering an already-paid date does not re-check the building (C032).
6. **Catalog.** `history.date` = "You spent time together at the {venue}.", with the exact validator diagnostic. The default output equals the old Tavern sentence. All other values are unchanged.
7. **Old pins.** Check that the extended full-state body expectations agree with item 4:
   - `npc-interaction-consent.test.ts` (C014, C039);
   - `npc-interaction-week.test.ts` (W004);
   - `npc-ntr-c14.test.ts` (C15_F1).

   No other field or cost changes.
8. **TASK-14 P3.** `E3B_RELOAD_PLEAS` asserts `pleas` = 1 across JSON and store reload and the same next resolution.
9. **Timing.** The helper names `2fdff220` / `94f8968b`. The relayed medians are under 50 ms with identical result hashes. The `across60` timeout and the oracle are unchanged.

The review is read-only on code. You may run unit tests, typecheck and lint in the cloud; do not run the full smoke. Report P1/P2/P3 findings with `file:line`, a reproduction and a fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
