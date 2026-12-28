# P7-H PR H2 (#169), fix-2 after TASK-64

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, **same thread "P7-H H2"**, branch `feat/wander-screens`, head `5d830c68c0a3458fa712b2cbf7b7e92f8d454e8d`.

TASK-64 (`docs/codex-handoff/reports/TASK-64.md`, `f7fc8dc5`): **FAIL**, two P2 and one P3. I traced all three in the code; they are right. Routine correction inside the approved files under Tân's standing approval. First correction after a review of this PR.

## Wanted behaviour

**1. Every husband at the gate is shown.** With the panel already mounted, each card that newly arrives opens, not only the first. Focus goes to the first one. After one answer the other husband's card is still there. A card the Player closed by hand stays closed at updates that bring no new husband for that woman.

**2. A new week shows nothing of the old one.** When the week changes, the result lines go: `data-outing-result` in the panel and `data-visit-result` in each card, also the result of Persuade. What stays: which women are open, the chosen home and the chosen part. The report keeps its own lines.

**3. The outer "Go out" follows the save.** After an Import the panel is open when the new session has an open meeting or a husband's card, otherwise closed. Within a session it opens when a **new** meeting or a **new** husband arrives. An update that brings neither leaves it as the Player left it, also while an older matter is still open. Import must not carry `seenWanderCards`, the focus request or the open state of the former save.

**4. The gift box never points at an item that is gone.** When the chosen item leaves the list, for whatever reason (given to another woman or to a household NPC, sold, used, equipped, Import), the box shows "Choose an item" and Gift is blocked with its usual reason. An item that comes back is not chosen again by itself.

Please look through `CharacterLifeCity.svelte`, `OutingPanel.svelte` and `AcquaintanceCard.svelte` once for the same kind of fault: local state that outlives its woman, week, item or save. Fix what you find within these four points; report anything beyond them and leave it.

## Tests (RED first, seen to fail)

- Two and three husbands arriving in one End Week, panel already open: all cards visible, focus on the first; after each answer the rest are still visible and the reminder's count agrees with the cards shown.
- The same with the panel closed before End Week.
- Threaten, Talk, an empty outing and a refused Persuade, then End Week, Plan next week, City: no old result; the women's open state and the chosen home are as before; the previous report still has its lines.
- Closed by hand, then an unrelated command (levy): panel and card stay closed.
- Import: matter → quiet (closed), quiet → matter (open), matter → another matter (no old focus or result).
- The same item chosen on two cards, given on one; and an item that leaves the storage in another way. Both boxes show the placeholder, Gift is blocked with its reason.

Existing tests stay as they are. If one of them contradicts a point above, stop and report it.

## Limits

- Only files of the approved H2 list. No rule, number, text, core or simulation change.
- First download: at most 1,500 B above the commit of Task H2.0. Fix-1 used 1,243 of them on TUF, so put the work into the lazy panel and card and keep `CharacterLifeCity.svelte` small.
- AGENTS §4 applies.

## Then

1. RED commit, GREEN commit, normal push to `feat/wander-screens`. Send me the new head at once; I start the full gates and smoke.
2. At that head: gates 1 to 7, `outing.spec.ts`, `first-download.spec.ts`, `lipstick.spec.ts`, `character-life-navigation.spec.ts`, first download, and then, alone on the machine, the End Week timing for both towns as asked before (main `e5a11fbb`). A timing already taken at `5d830c68` may be kept as an extra; the one that counts is at the final head.
3. One packet for everything: `carry-over/p7h-h2-local/final-head/`, with `packet.md` and `SHA256SUMS.txt`.

No merge, no reset, no amend, no new worktree.
