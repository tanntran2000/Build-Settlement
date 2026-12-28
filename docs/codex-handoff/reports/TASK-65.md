# TASK-65 · PR #169 · P7-H H2 · Independent G4 round 2

- Inspected detached head `ed6677e11f9f5de39b3d88326e5405a9fd1ba540`
- Tree `352bffdcb2c310e243e1ef2b990871dc237cf820`
- Base `e5a11fbb689f17bc386287d978df66de4a5e9847` · previous review `5d830c68c0a3458fa712b2cbf7b7e92f8d454e8d`
- Mailbox `e447bac59275b57a51f22397b53b1e4ca6822cf5` · protocol v1.6
- 2026-12-28 UTC · GPT-6 Codex · launched by T3 Claude on TUF, resumed TASK-64 thread
- Applied the TASK-64 plan and spec at `5c9ba67d`, the fix-2 brief and Claude’s response to TASK-64.

| TASK-64 finding | Independent result at this head |
|---|---|
| P2 simultaneous arrivals | Closed. Two and three arrivals with Go out open and closed displayed every card, focused the first heading and counted down correctly after each answer. |
| P2 prior results and Import | Closed. Threaten, Talk, empty outing and refused Persuade results cleared. Open women, home and part survived the week. The report retained its lines. Quiet Import closed Go out. Consecutive quiet and two-husband imports showed two cards and zero old results. |
| P3 shared gift | Closed. Both selectors returned to the placeholder with Gift blocked and described. Equipping and returning a stored weapon did not restore its old selection. |

| Other checks | Evidence |
|---|---|
| Scope | Git diff --check exited 0. Only the four authorized files, +216/−22. Test commit b8b32922 adds 16 cases and extends two imports. All 29 prior test bodies unchanged. ed6677e1 changes only the three Svelte files. |
| Execution | npm test -- shipped-data outing-view exited 0, 35/35. Production UI build exited 0. Eager JS and CSS 235,383 B gzip, +1,308 against the supplied 234,075 B H2.0 baseline. |
| Chromium | 45/45 outing.spec.ts callbacks passed, exit 0. Ran the original bodies and assertions through an in-memory harness with a fresh Playwright page per case and system Chromium against the production build. No horizontal overflow at 375 or 1280 px. |
| Identity, focus and order | Additional 375 px probes exited 0. Successful Persuade removed the joined woman and cleared the panel result next week. Six-week departure removed a mounted card. Introduction returned focus to The streets. Reimporting that acquaintance with suspicion set to 100 and a visit logged, then closing her card and advancing, opened and focused her husband's card. Tab from closed Go out went to Food requirements. |
| Test sensitivity | The new cases check visible counts after each answer, exact focus, retained choices, absence of result nodes, report content, selected option and refusal. These cover the prior failures. Neither failed panel remount nor synthetic activation while collapsed is asserted. |

## Findings

### P2 · A failed panel download prevents answering even after connectivity returns

`packages/ui/src/CharacterLifeCity.svelte:125–127`, `packages/ui/src/OutingPanel.svelte:85–90`, `packages/ui/src/LazyPanel.svelte:10–16`. New regression since 5d830c68. Previously closing removed the failed loader and reopening retried it. The new conditions retain even a rejected await block. Clearing the loader's pending promise is insufficient because the mounted block never calls load again.

Reproduction using the outing fixtures in fresh Chromium pages:

1. Import acquaintances() with the first woman's suspicion at 100 and one done visit for her. Abort requests matching `**/assets/OutingPanel-*.js`, open Go out and wait for “Could not load this panel.”
2. Restore the route, close and reopen Go out, then End Week, Plan next week, City. Request count stayed 2 from the initial failure through both transitions. The reminder said one husband, zero husband cards rendered and the error remained. Importing acquaintances(1) triggered request 3 and rendered the card.
3. Separately abort `**/assets/AcquaintanceCard-*.js` on importing acquaintances(1). Restore the route and reopen her summary. The same failure persists. With outing-text blocked then restored, levy recovered the reminder but reopening still left the panel failed.

Retain successfully loaded components and their choices. On closing an unsuccessful load, unmount its failed boundary so opening retries, for example by retaining a closed loader only if its panel.current() is populated. Exercise both chunks and the shared text dependency with a restored network. Assert an answer works without Import or reload and healthy drafts survive closing. The existing fix-1 reminder test checks the line and End Week, not access to the card.

### P3 · Collapsed controls can still dispatch via DOM activation

`packages/ui/src/OutingPanel.svelte:48–60,85–90`, `packages/ui/src/AcquaintanceCard.svelte:20–25,34–43`. Newly reachable in closed disclosures since 5d830c68. Native Tab skipped the closed content. This finding requires synthetic activation, with no ordinary pointer or keyboard path observed.

Introduce the woman from reminderState('meeting'), open her card, close it, wait for toggle, then call the hidden Talk button's DOM click() as in the existing repeated-answer test. Export showed a new done visit at seq 2 for npc_w1_city_1. Separately, closing Go out over acquaintances(1) and invoking the hidden Threaten button removed the reminder and husband card.

Guard dispatch by the actual panel and row disclosure state, independently of focus requests. Keep the drafts mounted. Test that invoking hidden controls leaves the exported session unchanged and the same controls work after reopening.

## Limits

No full smoke, CI, timing run or merge. Browser checks used the single outing spec and targeted probes, outside the Playwright CLI. Reviewed the test diff and compared with round-one reproductions without rebuilding the intermediate RED revision or injecting code mutations. No changes to reviewed code or the pinned checkout. Reused the single auxiliary checkout for mailbox publication and retained its dependencies for follow-up. No storage reclaimed.

VERDICT: FAIL
