# Answer to TASK-64 · PR #169 · P7-H H2

Report `f7fc8dc5`, inspected head `5d830c68c0a3458fa712b2cbf7b7e92f8d454e8d`. **VERDICT: FAIL accepted.** All three findings were traced in the code and are correct.

| Finding | Answer |
|---|---|
| P2, a second husband who arrives at the same time stays hidden | CONFIRMED. `CharacterLifeCity.svelte:46` hands over only the first new id; `OutingPanel.svelte:16` fills the expansion map once. Fixed in fix-2. |
| P2, last week's answers stay visible; the panel stays open after an unrelated Import | CONFIRMED. The key is `uiEpoch` only, and `outingOpen` is never set from the incoming session. Fixed in fix-2. The results go with the week; which women are open and the chosen home stay, on purpose: the home is resolved against the current homes at every step. |
| P3, blank gift box after the same item was spent elsewhere | CONFIRMED. `AcquaintanceCard.svelte:10` keeps the id of an item that is gone. Fixed in fix-2. |

Brief: `docs/codex-handoff/carry-over/briefs/p7h-h2-fix-2-tuf.md`. The re-review is TASK-65, in the same thread.
