P7-C C3 Builder: Task C3.0 Step 0 preflight only (UI: actions panel, refusal and request cards, shell counter, profile lines, report section). No product or test edit, no commit, push, PR or merge in this turn.

Context: you are the P7-C Builder (Sol 6.1 xhigh, fast), same thread as C1 and C2. Claude is Orchestrator and Tester; Astra 6.2 reviews; only dot or the owner merges. PR C2 (#126) is merged: main = b4f9e6e5b5c7d46f6d765125cc9c9dd0325e2de0 (tree aeabeef4fca59dca8658ced730deaa58feffe3e8), main CI run 48495903405 green (3,843 unit in 187 files, 475 smoke; 154 architecture). C1+C2 delivered all rules, commands (NPC_ACTION incl. date/intimacy, ANSWER_REFUSAL, request accept/decline), pending-refusal guards, the weekly interaction step and InteractionReport. C3 adds the UI only.

Owner (Tân), verbatim: spec G1 "Duyệt P7-C"; plan "Duyệt, giao C1"; 2026-12-10 "Ok bắt đầu C3 đi". Standing: "mấy phần hiệu năng nên để làm sau sau khi tổng hợp xong và đầy đủ hết thông tin rồi làm 1 lần giờ tiếp tục build mới đi" (no perf work mid-WP unless a gate forces it). UI text is English only.

Worktree: C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01, detached at b4f9e6e (clean). Read only for Step 0: do not switch or create branches or worktrees, install, build, run tests or start servers. `git fetch origin` is fine. Inspect with plain file reads and `git` only; do not write scripts or keep REPL state.

Binding documents (read fully):
- Plan: C:/Users/Admin/.t3/local-drafts/p7c-prC3/binding-plan-4659e89.md (SHA-256 fececbf22f21b631662d8313613bfabe504618a1dda0817035cb6308725415a5) = docs/superpowers/plans/2026-12-07-p7c-npc-player.md at 4659e89 on docs/p7-npc-design (unchanged at the branch tip). C3 = Tasks C3.0–C3.2, allowlist "PR C3", Review Focus 1, Global Constraints, Corrections 1–9 (lessons; Correction 7 item 7 and item 9 bind C3 directly).
- Spec: C:/Users/Admin/.t3/local-drafts/p7c-prC3/binding-spec-75bee8f.md (SHA-256 385d59625d7e384cc9d880a9beb8618942f79f71d0e4f3f68b3f4e24115e2014), UI sections.
- AGENTS.md (Hard Laws, §4 anti-loop, §6 evidence).

Task C3.0: list, each with file:line and current text at b4f9e6e:
1. First-download budget FIRST (Correction 7 item 7): the current first-download gzip at main is about 198,141 B of 200,000 B (headroom ~1.9 KB). For every C3 change, say whether it lands in the eager main chunk or in a lazy chunk (NpcSheet, MansionPanel etc. are lazy via lazy-panel.ts), and estimate its gzip cost. CharacterLifeShell, HouseholdNotice, report-letters.ts and SoloWeekReport are probably eager: say so from the import graph. Propose how C3 stays under 200,000 B (e.g. NpcActionsPanel and npc-actions-view inside the lazy NpcSheet chunk; a tiny eager counter). If C3 cannot fit without moving other code or a new lazy panel, HOLD with options.
2. Lazy-panel focus (Correction 7 item 9): every focus()/getElementById/querySelector C3 adds or relies on that targets an element inside a lazy panel, and how it waits for the load.
3. NpcSheet / npc-sheet-view: current tabs, props, how it receives session/npcs/oncommand, existing tests (unit and e2e) that pin its DOM, text or tab order, and what the jealousy band and "Weeks without your attention: N" lines change (before → after).
4. HouseholdNotice: current notice kinds and buttons, how 'request' renders today, ANSWER_NOTICE / request accept-decline command shapes from C2, existing tests pinning it.
5. CharacterLifeShell: header layout, where "Actions n/5" goes, tooltip pattern used elsewhere (accessible, keyboard), existing tests pinning the header text.
6. Report: report-letters.ts and SoloWeekReport current sections, how InteractionReport (C1+C2 shape) reaches the UI, the "With your household" section grouped by NPC, and every test/snapshot pinning letter text.
7. Commands: exact command payloads the UI dispatches (NPC_ACTION fields per action, Gift itemId, Intimacy part, ANSWER_REFUSAL accept/force, request accept/decline), the observation/availability source (character-life-observation) for button enable state and reasons, and the failure codes → reason strings the plan lists (no points, "She refuses you until the week ends", no Tavern, no item, Order rest used, no city post). Say where the UI gets each reason without recomputing rules (LAW-02).
8. Bands and factors: where consentChance/forceChance/factors are exported for the view (core interaction/rules.ts), and how npcActionsView gets band + three factors without duplicating rule code.
9. Keyboard and layout: the existing keyboard helpers in tests/e2e (keyActivate, tabTo, go, selectPerson…), viewport cases 1280 and 1600, and the screenshot pattern used by earlier UI WPs (where files go, naming).
10. Every existing test, fixture, snapshot or literal C3 changes, with before → after (exact after-bytes, or "byte-identical").
11. Files outside the "PR C3" allowlist that C3 must touch (e.g. lazy-panel.ts, first-download.spec.ts, CharacterLifeCharacters.svelte), each with its reason.
12. The RED tests you will write first: file, test name, assertions with the plan's exact values and strings, and the failure you expect for each on b4f9e6e. Claude dry-runs these before you start RED, so be exact.

Lessons that bind C3 (C2 Astra rounds 1–2 failed on these):
- A focus continuation after an async load moves focus only if focus is still on the saved element; no body exception.
- Before making anything lazy, grep every lookup that targets it.
- Byte scope: no BOM, CR or unrelated line change in touched files; one-line exceptions stay one line.
- Exact assertions only: no string-argument `toThrow`, `stringContaining`, `toMatch` on messages, or partial `toMatchObject` where the full value is known.
- UI never mutates state; it dispatches commands (LAW-02). No rule code duplicated in the view.
- No new per-test timeout, threshold or loosened assertion without the owner; a slow test is a HOLD.
- Gates later run at the exact head on a quiet machine through `C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs` only; never write a new wrapper or runner.

Then HOLD once with C:/Users/Admin/.t3/local-drafts/p7c-prC3/STEP0-HOLD.md (UTF-8, no `?` in place of non-ASCII characters) plus STEP0-byte-inventory.json, README.md and SHA256SUMS.txt (LF, every file in the folder except itself) in the same folder. Write evidence files in parts, each command under about 8 KB. Put any owner decision in one numbered section at the top with options and your recommendation. Reply with the model and effort used, a short summary and the path. Anti-loop: anything still failing after 2 attempts is a HOLD; a queued message never overrides a HOLD.
