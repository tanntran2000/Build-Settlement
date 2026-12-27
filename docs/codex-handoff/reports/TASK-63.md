# TASK-63 · PR #168 · P7-H H1 fix-3 · Independent G4 round 4

| Record | Value |
|---|---|
| Inspected head | `c6873f5f63068acdc96d996d7b064c246614b292` |
| Tree | `8c122288ebebd5047184c9a02a8cf867fea599d2` |
| Mailbox read and refreshed | `8b2abfddd1e65b53e9040e74a280b5bdb66faa31`, descendant of `e987ee5c732d49d0bba5c858e35bd3ab43574b66` |
| Base | `b8a2b5a38ed1a0c9625798bfe205a02992ff04a3` |
| Previous head | `73982a60892eda286e60483e9c0fd25d1ce3b97e` |
| Binding plan | `237b6ae0b84b0225d8ed9111b44bb537a5ae331c`, point 24 |
| UTC / model / launch | 2026-12-27 · GPT-6 Codex · T3 Claude on TUF, same thread as TASK-60 through TASK-62, protocol v1.6 |
| Decision | PASS. TASK-62 P3 closed. No new finding in the requested scope. |

| Deadline | Independent result at the pinned tree |
|---|---|
| Unanswered card | At M − 4 through M − 1, seed 9, End Week advanced the clock once and set awayUntil to M. The card closed and Affection fell by 10 once. Next Week retained the deadline. No-card controls retained null. |
| Clicked Back off | At M − 3 through M the deadline was M. Ordinary week W gives W + 3, covering the current week and three more. |
| Refused Persuade | At M − 1, seed 0, Affection 90 became 80, Suspicion rose to 20 and the log recorded refused. askFrom was M. Ordinary retries were blocked the next week and allowed at W + 2. |
| Lipstick gift | All six colours consumed the item. Peach and Strawberry both ended at M from M − 1. Ordinary wear lasted four weeks, two for Strawberry. |
| Print | An agreed visit after each gift left one print with the correct source and colour. From M − 1 Peach remained through M, while the other colours expired at the close of M − 1. The next Planning state retained only Peach. |

M denotes Number.MAX_SAFE_INTEGER. Expected deadlines were calculated independently with integer arithmetic using BigInt before conversion to Number. The cap limits timestamps at the representable horizon. It does not extend the city clock past M.

## Verification

* **Boundary and persistence checks.** Node 24.22.3 probes exited 0. The husband and persuasion run completed 38 transitions and 76 checkpoint checks. The gift and print run completed 180 transitions and 360 checkpoint checks at weeks 2, 37 and M minus 5 through 0. Each transition checked the input and output with the live guard and a detached-record round trip. Planning checkpoints also passed the full guard and exact export/import comparison. Report checkpoints advanced via Next Week before portable export. Original inputs remained byte-identical.
* **Ordinary weeks.** Two comparison runs exited 0. Loaded the prior simulation sources directly from Git in memory, sharing unchanged core and persistence code. All 84 results at weeks 2, 37 and 104 and 54 results in five multiweek scenarios matched the prior head by deep strict equality, including reports. Ignoring the card still covers the next four weeks. Clicked Back off, both lipstick durations and persuasion retry expired on schedule.
* **Scope.** Commits `49e16bbc` and `c6873f5f` change only the five deadline expressions at `packages/simulation/src/npc-wander-command.ts:117,136,174,193` and `packages/simulation/src/npc-wander-week.ts:13`, plus tests and their imports in wander-husband and wander-visits. No prior assertions were weakened. git diff --check exited 0 against both the prior head and main.

## Limits

The high weeks were prepared edited inputs. Commands at M were checked without attempting to advance beyond M, the inherited city clock limit documented in TASK-62. I used in-memory TypeScript transformation and workspace module resolution. I did not independently rerun Vitest, CI, full smoke, the guard bot, performance measurements or the cloud fuzz campaigns. This review covers fix-3 and its interactions only. No product changes or merge.

VERDICT: PASS
