# Orchestrator brief: P7-E E3b (consent, refusal, body record, Brothel date), Step 0 check, then baseline and RED, TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder (gpt-6.1-sol xhigh fast) on TUF, in the SAME thread "P7-E E3 Step 0". Read this whole file before running anything. `<T3>` = your `.t3` folder on TUF.

## Context

- E3a is merged: PR #148 → `main` `2fdff2207835a671d79148fab1f1e50530054825`. The merge tree `94f8968bf71bfd3d7ce5ca95e748078d98d964fa` equals your tested head `32946978`. Thank you.
- `main` CI for `2fdff220` was still running when this brief was written. If it ends red, the Orchestrator tells you to stop.
- Codex TASK-14 reviewed E3a: PASS, with one P3. The reload test `E3A_RELOAD` answers its only card with Allow, so `pleas` stays 0, and a loader that reset `pleas` would still pass. E3b adds the missing case (item 4 below). That is a new test, not an edit to an E3a assertion.

Owner (Tân), verbatim:
- "Duyệt theo A" (Correction 18): E3b is based on `main` after E3a merges, with a short Step 0 check that re-pins its base and timing metadata.
- Standing approval (mailbox v1.6): "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".

Binding documents:
- Plan at `50ff8de5`: Correction 18 items 1, 2 and 4 (E3b), Decisions 8 and 9, Correction 1.
- Spec v0.10.
- Your E3 Step 0 (`ef814393`): `BEFORE-AFTER.md` (E3b rows, R05, R06) and `DETERMINISM.md` (`ntr-refuse`, `ntr-extra` draw 1 reserved, draw 2 used).
- Your E3a delivery (`9f041849`).

## E3b scope (Correction 18 item 4)

- Tier consent terms −5 / −10 / −20 on date and intimacy (`interaction/rules.ts`).
- At Corrupted, the 25 % outright refusal on the P7-C refusal path (`ntr-refuse:<week>:<npcId>:<seq>`).
- One shared Player body append for every completed intimacy (voluntary, forced, request: R06), plus the extras.
- The Brothel date:
  - `NPC_ACTION` date `venue: 'tavern' | 'brothel'`;
  - `NO_VENUE` without a built Brothel;
  - no hobby match at the Brothel;
  - the optional pending `venue`, with an old record loading as Tavern (R05);
  - the `history.date` venue template.
- The exact old-test body and catalog pins.
- The TASK-14 P3 reload case.

Paths: the subset of your E3 24-path union that this needs, each with its reason. A path outside the 24 is a HOLD.

## This turn: Step 0 check, setup and RED. No product change, no commit, no push.

1. **Fetch and pin.** Run `git fetch origin main docs/p7-npc-design docs/codex-handoff`. `origin/main` must be `2fdff2207835a671d79148fab1f1e50530054825`. If it has moved, use the new tip and say so in the report.
2. **Step 0 check.** Write `<T3>/local-drafts/p7e-e3b/STEP0-CHECK.md`:
   - the E3b allowlist (`allowlist.json`), with reasons;
   - every E3b row of your E3 `BEFORE-AFTER.md`, re-pinned against `2fdff220` (file:line, before → after);
   - any pin or route that E3a changed or that the E3 Step 0 missed;
   - the timing helper base moved to `2fdff220` / `94f8968b`, as Correction 18 requires (metadata only);
   - an updated line estimate (Step 0 said about 555).

   **If this finds anything that needs an owner decision** (a new path, save key, draw, an assertion change, or more than about 1,500 lines), stop here and HOLD with `STEP0-CHECK.md`. Otherwise continue.
3. **Runner and worktree.** Write `<T3>/local-drafts/p7e-e3b/p7e-e3b-run.json`, modelled on your E3a config:
   - base `2fdff220…`;
   - branch `feat/p7e-e3b-ntr-consent-body`;
   - worktree `<T3>/worktrees/Build-Settlement/p7e-e3b`;
   - delivery `<T3>/local-drafts/p7e-e3b/delivery/runner`, new and empty;
   - the item 2 allowlist;
   - quiet 30/50.

   `R` = `node <T3>/local-drafts/_shared/haven-run.cjs <T3>/local-drafts/p7e-e3b/p7e-e3b-run.json`. Then:
   - list the worktrees;
   - create the one auxiliary worktree from `2fdff220`;
   - check HEAD, tree and a clean status;
   - check the oracle's line endings and repair them as in E3a if they show `w/crlf`;
   - run `R run:e3b-install -- npm ci`.
4. **Baseline and RED.**
   - `R run:e3b-baseline -- npx vitest run <every existing test file in the allowlist>` must pass in full.
   - Write the RED tests, exact assertions only, per the scope above and your E3 Step 0 rows:
     - the consent terms at each tier, on date and intimacy;
     - the Corrupted refusal draw, with its `seq` and its reload replay;
     - the body record from all three completion routes, with no double append and rollback on overflow;
     - the extras at `ntr-extra` draw 2;
     - the Brothel date with `NO_VENUE`, no hobby match, and the pending venue across JSON and store reload (old four-key record → Tavern);
     - the history template;
     - the old full-state body and catalog pins;
     - **`E3B_RELOAD_PLEAS`**: start with two cards, Plead on one, Allow on the other; assert `pleas` is 1 after a JSON reload and after a store reload; compare the next resolution.

     Keep every protected control as it is, including all E3a cases.
   - `R run:e3b-red-typecheck -- npm run typecheck` and `R run:e3b-red-lint -- npm run lint` must both exit 0. New exports are read through `unknown`.
   - Run RED with the `red:` kind. Every new or changed case fails at its target assertion; every control passes. Any setup failure, unexpected pass, or failure outside the allowlist is a HOLD.
5. **HOLD.** Write `<delivery>/RED-REPORT.md`, `RED-RESULTS.json`, `RED.patch`, `RED-EDIT.json`, `README.md` and `SHA256SUMS.txt`, plus `STEP0-CHECK.md`. Reply with your model and effort, a short summary and the path. T3 Claude on TUF relays `p7e-e3b/` to `docs/codex-handoff` under `carry-over/p7e-e3b-local/`, add/overwrite only.

Lessons from E3a:
- Check a RED fixture's preconditions, such as buildings, statuses and pending state, so that every case fails at its target assertion and not on a missing precondition. E3a's `SELL_NPC` case needed a Slave Market.
- Do not write LF bytes over files that git checks out as CRLF. Compare committed blob ids.
- Never re-run a one-time transition script.

Unchanged rules:
- Use the shared runner only.
- No `git stash`, `reset` or `clean`.
- No sed, native text pipes, inline `node -e` or inline `python -c` in PowerShell, and no `.ps1` files.
- No new per-test timeout.
- Keep BOM and line endings. No blank line at the end of a file.
- R-038: copy each NPC record before any write.
- The frozen oracle is never rewritten.
- All NPCs are adult women (18+). Mechanics only, non-graphic. Public text never names other games.
- Anti-loop: two failed attempts on the same issue is a HOLD.
