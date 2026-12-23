# TASK-33 · re-review · PR #158 · P7-DESC D4 fix-1, Hospitals share the Herbs

- **Kind:** review (after TASK-32) under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/158, branch `feat/p7desc-d4`.
- **Commit to inspect:** `ab648d3953e1cbbcf6b997746324ae85041751c6`, tree `9b4c46b38304236a1f3019ef24b2f31ea28650c5`, second commit on `1178bfef180ea08cff769d62b10ebd4f2aca35d5` (reviewed in TASK-31 and TASK-32).
- **Base:** `main` `238da0e74dd0e2854265969c37d5a853b8b60cd7`.
- **Binding documents:** plan Correction 6 at `77d30abbfc1db5546a195fb263f716e1bab2c418` (branch `docs/p7-npc-design`), which replaces Correction 5.2; the brief `carry-over/briefs/p7desc-d4-fix1-tuf.md`; otherwise as in TASK-31.
- **Thread:** resume the Codex Cloud thread of TASK-31 and TASK-32.
- **Time budget:** 10 min.
- **Output:** `docs/codex-handoff/reports/TASK-33.md`.

## Why

TASK-32 passed with each Hospital judged alone. The owner was then asked and decided otherwise, verbatim: "Khi chỉ đủ 1 nơi thì nên chỉ chọn 1 trong 2 nơi sau đó nơi còn lại ko nhận sẽ đc report là fail do thiếu thuốc". In English: when there is enough for one place only, choose one of the two; the other does not take the patient and is reported as failed for lack of medicine.

## Checks

1. **The rule.** Does `npc-care-command.ts` do exactly what Correction 6 says? Work out the supplied Hospitals yourself for several towns: Hospitals of level 1 and 2 in both orders, a first Hospital that is too large for the stock while a later one fits, a closed or understaffed Hospital between them, 0 to 3 Herbs and the values just below.
2. **Agreement with End Week.** When nothing else changes the Herbs, is the Hospital that may operate the one that `workshop-operation.ts` supplies, and are the refused ones those in `hospitalsIdle`? Name any case where they differ and say whether Correction 6 covers it.
3. **Capacity.** One patient for each supplied Hospital; which code comes first when a Hospital has no Herbs, when a patient already had surgery, and when all supplied places are taken. A refusal leaves the state byte-identical.
4. **What must not change:** `BUY_CARE` and `BUY_POTION`, the 20 Money, treatment results, the order of the older refusals.
5. **Scope:** two paths only, `npc-care-command.ts` and its test file. Do the new tests fail on the old rule for the right reason?
6. Anything in TASK-31 or TASK-32 that this change reopens.

The surgery button and its messages on screen come in D5; their absence here is not a finding. The review is read-only on code. No smoke, no guard bot. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
