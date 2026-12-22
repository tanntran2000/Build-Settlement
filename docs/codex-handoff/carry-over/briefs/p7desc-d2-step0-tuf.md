# Orchestrator brief: P7-DESC D2 (wear, harassment, horny rule), Step 0 preflight (read only), TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder (gpt-6.1-sol xhigh) on TUF, in a NEW thread named "P7-DESC D2 Step 0". Read this whole file before running anything. `<T3>` = your `.t3` folder on TUF.

This turn is Step 0 only. Do not edit product or test files, create or switch a branch, create a worktree, install, build, run tests, start servers, commit or push. Write only to the output folder below.

## Context

- D1a and D1b are on `main` (`3bd5b84cf37014a1f41f80f71c6d64d154655430`). D1c is PR #154 at `2d606fadaad33a3de147bddddb2e682a2e7ff289`: Codex PASS, waiting for the owner's merge. **Read D2's starting point from `2d606fad`** (`origin/feat/p7desc-d1c-figure`); its tree becomes `main` with the merge. If D1c changes, I tell you.
- **D2 is the first P7-DESC PR that changes play**: weekly wear and marks, everyday harassment, the horny rule and silent straying.
- Exposure counts as 0 and scent as none in D2; D3 supplies both. No new command, item, price or screen.
- All NPCs are adult women (18+). Mechanics only; text is evocative, never graphic; no other game is named.

Owner (Tân), verbatim: "Duyệt spec v0.2"; "Duyệt plan, giao D1" (the plan with D1 to D5); "Tự đi tìm đàn ông: Ko cần có cảnh báo nhưng sẽ biểu thị trên lịch sử"; and the standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".

## Binding documents (read fully, from git)

- **Plan** `docs/superpowers/plans/2026-12-22-p7desc-body-outfits.md` on `origin/docs/p7-npc-design` at `b2c998e3e6bd9b09b30ee115ba06431dda26de22`: Global Constraints, Review Focus 1, the 7 differences, Decisions 1, 4, 5, 6, 7 and 8, the D2 allowlist row, Tasks D2.1 to D2.4.
- **Spec** v0.2 in the same tree: the sections on wear, marks, harassment, the horny rule and §15 (End Week order). Where they differ, the plan wins.
- **P7-E as merged:** `npc-ntr-week.ts`, `npc-bonds-week.ts`, `npc-interaction-week.ts`, `ntr/rules.ts`, and their tests.
- **`AGENTS.md`:** Hard Laws, §4, §5, §6.

## Step 0 items

For each: file:line and current text at `2d606fad`, and before → after.

1. **Allowlist.** The exact D2 paths from the plan's row, plus every other path D2 truly needs, with its reason.
2. **Contracts.** Final TypeScript signatures of Tasks D2.1 to D2.3, `NtrWeekTally`, the `worked` input and the `InteractionReport.body` rows. State which function writes each field of `condition` and `ntr` during End Week.
3. **End Week order.** The full step list today and after D2, with the line of each call. For every value that two steps read or write (Arousal, Stress, affection, bond, `planned`, neglect weeks, Corruption cap, `load`), say who sees the old value and who the new one. Flag any order that the plan leaves open.
4. **Random streams.** Every existing `npcLifeRandom` salt used in End Week, proof that the four new salts clash with none, and proof that no existing stream gains or loses a draw.
5. **Pins D2 changes.** Search all packages, `tests/e2e` and scripts for every assertion, fixture, golden, hash, replay checkpoint or report text that changes once wear, harassment or straying runs. Include tests that run End Week with working NPCs outside the Mansion, tests with Arousal ≥ 80, saved reports in persistence tests, e2e pages that show Stress, Letters or History, and the balance and guard-bot suites. Name the rule behind each change. Learn from D1b: UI load shapes and e2e pins were missed twice.
6. **Edge cases.** What the plan's rules give for each, with the line that decides it: an NPC who moves into or out of the Mansion that week; absent, resting, on a break, or without a post; let go; sold; her building paused or demolished; both an NTR event and everyday harassment due; a stray in the week an Encounter was planned; a full `regulars` list; a counter at its maximum; the weekly Corruption cap already used. List any case the plan does not decide.
7. **Test plan.** Map each RED bullet to a named test and file, with its fixture and expected value. For the seeded rate and balance tests, give the seeds, the bounds from the plan and the expected run time under the 5,000 ms limit on your machine.
8. **Line estimate.** Product, tests and fixtures separately. Above about 1,500 lines without fixtures, propose a split at a task boundary, with your recommendation.
9. **Runner config.** Write `p7desc-d2-run.json` modelled on D1c: branch `feat/p7desc-d2-body-week`, delivery `<T3>/local-drafts/p7desc-d2/delivery/runner`, the item 1 allowlist, base left as `MAIN_AFTER_D1C`. Do not run it. The `p7e-e4b` worktree is reused again; change nothing in it.

## Output and HOLD

Write to `<T3>/local-drafts/p7desc-d2/` only, UTF-8: `STEP0-HOLD.md` (owner decisions first, numbered, each with options and your recommendation; then points for the Orchestrator; then the item answers), `allowlist.json`, `BEFORE-AFTER.md`, `CONTRACTS.md`, `END-WEEK.md`, `TEST-PLAN.md`, `p7desc-d2-run.json`, `README.md`, `SHA256SUMS.txt`.

An owner decision is only a rule of play, a number, a scope change or a split that the plan and spec do not settle. A pure implementation choice is yours; name it in one line.

Then HOLD once. T3 Claude on TUF relays the folder under `carry-over/p7desc-d2-local/`, add/overwrite only, without email addresses.

Read-only rules: read with `git show 2d606fad:<file>` and `git grep -n ... 2d606fad -- <paths>`; no sed, native text pipes or inline `python -c` in PowerShell; no `git stash`, `reset` or `clean`.
