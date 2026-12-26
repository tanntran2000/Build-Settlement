# P7-H PR H1 (wandering women: state and rules), Step 0

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, a **new thread "P7-H H1"** (gpt-6.1-sol, xhigh).

**Read first**, on `docs/p7-npc-design` at `43da815647106b6353bc34624023ee5ad24b1a2b`:
- plan `docs/superpowers/plans/2026-12-27-p7h-wandering-women.md` (Decisions 1 to 9, PR H1, Text);
- spec `docs/superpowers/specs/2026-12-27-p7h-wandering-women-design.md`.

**Authority (Tân, verbatim, 2026-12-27):** "Duyệt spec P7-H", "Duyệt kế hoạch P7-H".

**Base:** `main` `b8a2b5a38ed1a0c9625798bfe205a02992ff04a3` (tree `95d9a2a3856bd8a6e1a9aee50a099aa5fc2082c9`).

**This release is Step 0 only: no commit, no branch pushed, no PR.** A local throw-away trial is expected, because only a trial shows the real list of tests. Use the one auxiliary worktree that already exists; restore it afterwards and prove that it is clean.

## Deliver to `carry-over/p7h-h1-local/step-0/` on `docs/codex-handoff`

1. **`packet.md`**
   - every existing test file, fixture and golden file that H1 changes: file, test name, old and new value, reason; group the pure ruleset lines (`tile-society-21` to `22`) in one table;
   - every product file outside the H1 allowlist, with the reason and a proof from `main`;
   - the measured size without fixtures and JSON, per slice (H1.1; H1.2 to H1.5);
   - which existing tests fail in the trial, with counts, and that no other test fails;
   - End Week with 100 NPCs, trial against `main`, alternating, on TUF; first download.
2. **`trial.patch`** (`git diff --binary` against the base) and its tree id, so that the Tester can run it in the cloud.
3. **Open points:** each place where the plan does not decide something, or where the code of `main` contradicts it, with your recommendation. Do not settle it silently.
4. The new test files of the trial, the logs, `SHA256SUMS.txt`.

## Please check these closely

- **Decision 7, roster proof:** a `city` NPC who joined, was released, left at the end of her contract or died, in the same and in a later week, through save, load and the detached rows.
- **Decision 6, order in End Week:** which week number each value uses. The step runs before the action log and the prints are cleared; the city has already moved to the new week by then.
- **Decision 2:** what an open refusal of a household NPC does to a new log entry (it must stay the last entry of the week).
- **LAW-03:** the offers of the three markets are byte-identical to `main`; adding `sources.city` must not move any stream.
- **`npcSellMilli`, `npcValueMilli`, the observation and every other reader of `household.source`** with the value `city`.
- **The 40 family names** are unique and appear in no epithet, rival or regular list.
- **Text:** the Orchestrator's copy, unchanged. Say where a line is missing.

If the trial goes over 2,400 changed lines without fixtures, stop and report a split. If something in the plan cannot work, stop and report it; do not design around it.

Report back to this session with the commit of the packet. Questions to Tân are asked by the Orchestrator, in one question for all points.
