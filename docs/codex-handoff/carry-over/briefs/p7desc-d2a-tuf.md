# Orchestrator release: P7-DESC D2a (wear, marks, everyday harassment), RED to push in one turn, TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in a NEW thread "P7-DESC D2a". Read this whole file before running anything. `<T3>` = your `.t3` folder on TUF, W = the worktree.

D1c is merged: PR #154 → `main` `0f302a91df67a86387c4622d06b5c8dcf6055d7c`, tree `a0bd194524911a4f59c968ebda958ca21c7bade8` (the tested tree). Your D2 Step 0 packet is accepted. Thank you: its list of changed tests was exact.

Owner (Tân), 2026-12-22, verbatim: "Ok theo A đi" (your five decisions, option A each; plan **Correction 3** at `995e5622` on `docs/p7-npc-design`), and the standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".

## Scope

Tasks **D2.1 and D2.2** of the plan with Correction 3: load, weekly wear, the four-week count, marks, everyday harassment, the report rows. Mechanics only; all NPCs are adult women (18+).

Not in this PR (D2b): horny band, requests by band, self-relief, straying, the `strayed` gate, the affection floor, the plan protection above 80, `clearNtrPlanOutsideRoute` after the body step, the balance test and the timing evidence. Also no data, save key, ruleset, command or screen change.

## Allowlist (14 paths)

Product (8):
- `packages/core/src/condition/rules.ts`
- `packages/core/src/interaction/types.ts`
- `packages/simulation/src/npc-body-week.ts` (new)
- `packages/simulation/src/npc-ntr-week.ts`
- `packages/simulation/src/npc-interaction-week.ts`
- `packages/simulation/src/npc-interaction-command.ts`
- `packages/simulation/src/character-life-command.ts`
- `packages/ui/src/report-letters.ts`

Tests (6):
- `packages/simulation/src/__tests__/npc-body-week.test.ts` (new)
- `packages/ui/src/__tests__/report-letters.test.ts` (added cases only)
- `packages/simulation/src/__tests__/npc-interaction-consent.test.ts`
- `packages/simulation/src/__tests__/npc-interaction-week.test.ts`
- `packages/simulation/src/__tests__/npc-ntr-c14.test.ts`
- `tests/e2e/npc-sheet.spec.ts` (added case only)

A path outside it is a HOLD.

## Trial patch

`carry-over/p7desc-d2-local/d2a-trial-product.patch` in this commit is my working product draft against the `main` tree above. Cloud trial: typecheck, lint, architecture exit 0; unit 5,047 of 5,052, and the five failures are exactly the released changes below. Full smoke 610 / 610, no e2e change needed.

It is a starting point, not a specification. I wrote no new tests for it on purpose: **you write the tests from the plan and your TEST-PLAN**, so that they check the draft independently. Read the draft critically. A draft that contradicts the plan is wrong; fix it and say so in the report.

## Existing tests that change (exactly these)

| Test | Change |
|---|---|
| `npc-interaction-consent.test.ts` C014, C038, C039 (through `completed()`) | Intimacy adds load 2 on the part, and 3 when the established extra draw succeeds. A forced action adds one mark. |
| `npc-interaction-week.test.ts` W004 | `ass` load +2. No mark. |
| `npc-ntr-c14.test.ts` C15_F1 | `hand` load +2 and one mark. |

The expected mark must be calculated in the test from the stream `mark-forced:<week>:<seq>` and the catalog lists, not by calling product helpers. Any other failing existing test is a HOLD, with its output.

## Rules that the draft and your tests must agree on

1. **Streams.** `mark-forced:<week>:<seq>` draws region, kind, weeks. `mark:<week>:<npcId>` draws happens, kind, weeks, for a resolved NTR harassment. `harass:<week>:<npcId>` always takes six draws: happens, part, mark, region (reserved), kind, weeks. No existing stream gains or loses a draw.
2. **Marks.** `untilWeek` = the week of the mark + weeks − 1; the End Week that closes W keeps `untilWeek` ≥ W + 1. A harassment marks its own part, or the leg for the vagina. The cap evicts the oldest inserted mark, not the shortest.
3. **Wear.** Plan Decision 4. A rest week is one without any harassment of that NPC. An already permanent part keeps `worn` at 0, so it never warns or turns permanent again.
4. **Load** is cleared for every NPC at End Week, also in the Mansion.
5. **Who worked** is read at the opening of the week, from the same item week context that production uses, with the building enabled. `ntrPostAbsent` is not called again. An NPC who becomes exhausted during that End Week still counts; one who only recovers in it does not.
6. **Everyday harassment** never opens its stream for an NPC whose NTR event that week was a resolved harassment. It writes wear, Stress, one counter `harassed-<part>` and possibly a mark, and nothing in `ntr` or `body`.
7. **Ownership.** `condition` may be shared with the input session in the action commands: replace it, never write into it. The input stays byte-identical, also when a counter or load overflow aborts the command.
8. **Report.** One `harassment` row with `npcId: null` first, then `warn` and `permanent` rows by NPC id and part order. `body` is absent when empty, and frozen. Letters show the household row under "Household", before the named NPCs.

## Tests to write

From your TEST-PLAN: D2_W01 to D2_W09, D2_H01 to D2_H05, D2_UI01. Changes to it:
- D2_H04, "active failed-operation case": an enabled post that lacks staff or materials **does** roll; paused and demolished do not.
- D2_H01: the 60% cap only through a clearly artificial input; say so in the test name.
- Add: a permanent part over four more touched weeks gives no row.
- Add: `worked` read through the real `END_WEEK` command, not only through `runBodyStep`.
- Add one e2e case in `npc-sheet.spec.ts` at 1280 and 1600 px: after a real End Week with a hit, the Letters page shows "Household" with the exact sentence, without horizontal overflow. Use a fixed fixture whose seed gives the hit; no product hook.

## Steps

1. **Fetch and pin.** `origin/main` = `0f302a91df67a86387c4622d06b5c8dcf6055d7c`; if it moved, use the new tip and say so. W clean, then `git switch -c feat/p7desc-d2a-body-week origin/main`. Runner config `<T3>/local-drafts/p7desc-d2a/p7desc-d2a-run.json`: that base and branch, a new empty delivery folder, the allowlist above.
2. **RED.** Write the tests and the released changes before any product edit. Run them with `red:`. Save `RED.patch` and the output. Every failure must come from missing D2a behaviour; explain each new test that already passes.
3. **GREEN.** Implement, starting from the draft if you agree with it. List every difference from the draft in the report with one reason each.
4. **Commits,** two: `feat(simulation): weekly body wear and marks`, then `feat(simulation): everyday harassment outside the mansion`. One commit is fine if the tests cannot be separated cleanly.
5. **At the committed head:** `R gates:d2a-gates`, `R smoke:d2a-smoke` (full `CI=1` smoke), `R run:d2a-size -- npx playwright test tests/e2e/first-download.spec.ts --reporter=json` (D1c: 213,487 B; cap 250,000 B).
6. **Push** with `R push:d2a-push d2a-gates d2a-smoke` to `feat/p7desc-d2a-body-week`. Never force. Open no PR.
7. **Report** in `delivery/`: `REPORT.md` (head, tree, base, totals, bytes, remote ref, model and effort, differences from the draft), `RED.patch`, `FINAL.patch`, `README.md`, `SHA256SUMS.txt`. T3 Claude on TUF relays it under `carry-over/p7desc-d2a-local/`, add/overwrite only, without trace.zip files and without files that hold an email address.

Unchanged rules: shared runner only; no `git stash`, `reset` or `clean`; no sed, native text pipes or inline `node -e`/`python -c` in PowerShell; no new timeouts; keep BOM and line endings; no blank line at the end of a file. Anti-loop: two failed attempts on one issue is a HOLD.
