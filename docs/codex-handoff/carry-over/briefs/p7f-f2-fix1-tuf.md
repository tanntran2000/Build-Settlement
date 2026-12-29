# P7-F F2: fix-1 after TASK-70 (first review FAIL)

**Released** under Tân's standing approval for in-scope fixes, verbatim: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy". No rule, number or save of the game changes. Recorded in the plan under "Fix-1 after TASK-70".

- PR #171, same Builder thread "P7-F F2", same worktree, branch `feat/work-slots-screens`, from head `43dfb620c3aff27c9b2b1299ff56af4525931fea`.
- Report: `docs/codex-handoff/reports/TASK-70.md` at `e759a60a`. The Orchestrator reproduced all four findings.
- One root: the cards read the Planning state and a coarse "is it funded" set. End Week first settles an open scene, a Love Potion and the wages, and each building type has its own condition.

## Files

Product: `packages/simulation/src/character-life-command.ts`, `packages/ui/src/{society-view,items-view,posts-view}.ts`, `packages/ui/src/PostTeam.svelte`, `packages/ui/src/posts-text.json`. Tests: `packages/ui/src/__tests__/{posts-view,barracks-view}.test.ts`, `tests/e2e/work-slots.spec.ts`. Any other file, or a change to another existing assertion, is a HOLD.

## 1. One opening for End Week and every forecast

- `character-life-command.ts` exports one function, for example `openWeek(session)`, that does what End Week does before it reads who works: `closeOpenScene`, then `settleLove`, then `payNpcWages`, in this order. End Week calls it itself, under the same conditions as today, and still gets the scene lines and the wage report from it.
- `forecastWorkshopOperation` and `planningOrderCity` in `society-view.ts`, and `workshopForecast` in `items-view.ts`, use it in place of `payNpcWages` alone.
- `barracksView`, `postTeamView` and `postChoices` take the NPCs, the context and the operation from that opening, also for the posting she might get. The commands' own locks (`leadReason`, free places, counts of the garrison) keep reading the session.
- The weekly preview stays cached by session. No view changes the session.

## 2. Each building's own condition

One helper in `posts-view.ts` says why a post gives nothing this week, or that it does. Both the team card and the post list use it:

- paused: the existing line, first;
- **Market:** as `resolveItemWeek`, an enabled Market lowers prices even when its upkeep is not paid. No upkeep line, and the number is shown;
- **Smithy, Hospital, Drug Store:** the operation's own `byTile` row. For too few workers and missing Herbs use the sentences the crafting forecast has today ("Idle this week: no workers.", "Idle this week: Hospital is not fully staffed.", "Idle this week: not enough Herbs."). Both places read them from one function; they are not written twice;
- everything else: the funded set and the upkeep line, as now.

What she would add to a **Market** is the change of the best enabled Market in the city, because only the best one counts. The team total of a Market stays its own.

## 3. A draft for a post that is gone

`PostTeam.svelte`: when the chosen tile is no longer in the list, the list and the line below it both read "Unavailable — {building}", with the building that stands there now and its tile, or the tile alone when it is empty. The text goes into `posts-text.json`. "Every place there is taken." stays for a post that exists and is full. The refusal after Assign stays as it is.

## Tests

`p7f-f2-fix1-tests.patch` beside this brief, blob `407afdcecc115bb92ab1627666661196c65bce3b`, applies to `43dfb620`. It adds 11 unit tests and one browser test, and gives the existing "shows the shared weekly sum" test the workers and Herbs that a Smithy and a Hospital need; its expected numbers stay.

Trial in the cloud on `43dfb620`:

- Without the fix 9 of the new unit tests fail; the Smithy with one worker and the Drug Store pass on both.
- With it: unit 6,706 of 6,706, type check, lint and architecture clean, 84 related browser tests pass. First download 239,257 B (+1,435 B over F1; the cap stays +2,000 B).
- 832 random weeks: every Barracks card gave the volunteers, the graduates and the reason that End Week then reported.

## Order

1. RED commit `test(ui): ...`, GREEN commit `fix(ui): ...` (the simulation export may be its own commit).
2. Gates 1-7, push, report the new head at once. The Tester and TASK-71 start there.
3. At that head: the browser files of the delivery, sameness 40 × 30, the ordinary bot 500 × 2 and the prepared bot 250 × 2, first download, End Week timing alone. Measurements at `43dfb620` no longer count; stop any that still run.
4. Packet to `carry-over/p7f-f2-local/fix-1/`, scanned as before. Any other failing test, or two failed rounds on one point: HOLD, to `hold-2/`.
