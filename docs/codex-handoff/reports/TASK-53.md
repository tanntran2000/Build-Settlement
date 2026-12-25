# TASK-53 · Can PR #164 meet all four conditions?

| Field | Value |
| --- | --- |
| Purpose | Design follow-up only, protocol v1.6. No G4 verdict or release. |
| Inspected detached head | `d92716669556efa19f679caec40ef5899620df2c` |
| Tree | `d579bbd75f7343046a8cadaa4b58f6d228c144be` |
| Base | `49a294090c3bef92bfc2778b3f812ea4ab4c9601` |
| Mailbox read | `b30f5aca0ab65e6d7b0c7603cf0a1b52b08a6b6c` |
| Plan | `27c981834825f21483542e3e1896221f8dc6d6eb`, Corrections 4 and 5 |
| Run | 2026-12-25 UTC · GPT-6 Codex Cloud · T3 Claude on TUF · PR #164 thread |

**No. I recommend closing PR #164.** Moving copies to the entry can isolate execution, but neither small trial preserved behavior and saved 15% in every workload. The owner’s baseline already meets 50 ms. I would keep the direct API defects on main as a separate correctness issue.

## Measured results

| Version | Ordinary | All neglected | 14 worn pieces |
| --- | ---: | ---: | ---: |
| Main, first / reverse | 20.87 / 19.10 | 20.23 / 19.30 | 26.09 / 26.05 |
| PR head, first / reverse | 15.69 / 15.49 | 15.47 / 15.41 | 22.53 / 21.59 |
| Move only, first | 16.97 | 18.07 | 24.10 |
| Guarded move, first / reverse | 18.92 / 17.99 | 18.25 / 18.33 | 26.40 / 27.72 |
| Guarded savings vs corresponding main | 9.3% / 5.8% | 9.8% / 5.0% | −1.2% / −6.4% |

The supplied fix-3 timing script ran unchanged on this cloud host with 100 NPCs, one cold iteration, 32 warmups and 200 timed samples per case. Times are medians in ms. Order was main, head, move, guarded, then guarded, head, main. All runs exited 0 against the script’s 50 ms check. All three next-plus-report hashes matched main throughout. The 15% relative target is separate.

## Where the last read must be

For ordinary data, a sufficient rule is to acquire an owned snapshot of **all** arguments, validate that exact snapshot, then give only owned values to every check, delegate, mutation and report. The last caller read must finish before any game decision. For Character Life this includes the command and its nested lobby, the session and opening facts used for wages, posts and weekly reports. For the direct NPC entry it includes pendingNpcId. For the direct city entry it includes context, levy and mansion data. A later comparison against the original reopens the problem.

A dense roster snapshot only fixes TASK-52 if both loops use it. Its entries still refer to caller objects. It says nothing about the other inputs. Moving separate member clones also misses the outer proxy. A proxy can present an ordinary roster when the session is read and never itself reach structuredClone.

A single structuredClone of the argument tuple rejects proxies it traverses. It also invokes enumerable getters, drops hidden and symbol keys and normalizes prototypes. A malformed input and a valid one can therefore yield the same clone. Validating only the clone cannot recover which one main would have refused. Checking the source first needs another traversal. Descriptor traps can run during that traversal, so the precheck cannot certify what a later copy will contain. Arbitrary caller code can even change its own input during a trap. The engine can guarantee isolation of its own writes on owned data. It cannot prevent those side effects.

## What the trials showed

**Move only.** I cloned at the three public entries and reused the owned state on the End Week path. I retained opening roles, post information and access to the opening city. The trial passed 5,720 tests and failed 40 (exit 1). Its initial TypeScript narrowing also failed. A hidden session key and a symbol command field both became successful commands. A player getter ran once and was accepted. Main rejected all three without running the getter. Two NPCs sharing one contract went from 20 weeks to **18 each** instead of **19 each**. One graph clone preserves that alias, while main clones each NPC independently.

**Guarded move.** The attached diagnostic patch adds descriptor checks and detects repeated objects. For shared graphs it retains downstream copies, including independent NPC clones. The hidden fields, getter, shared contract and S_F03 shared debt probes now matched main. The simulation typecheck passed. Vitest passed 5,743 and failed 17 (exit 1).

| Guarded trial failures | Count | Observed effect |
| --- | ---: | --- |
| Character Life error precedence | 7 | Early shape rejection displaced unsupported or load-command responses. |
| Fallen city | 1 | A null command returned INVALID_COMMAND before CITY_FALLEN. |
| Player clone fault injection | 1 | The separate player clone no longer ran at the expected point. |
| Clone count | 1 | 11 instead of 18. Fewer calls did not make the traversal cheap. |
| S_F05 | 4 | Early proxy rejection masked STALE_COMMAND, WEEK_MISMATCH, FORBIDDEN and INVALID_COMMAND. |
| S_F06 | 1 | The outer roster proxy without an inner proxy was refused instead of detached. |
| Direct revision read and C3_F12 | 2 | A proxy command and nested lobby no longer followed the original paths. |

The guarded variant still makes its reuse decision from a pre-clone traversal. For example a command descriptor trap could change the session’s aliasing after that check. Only facts established on the owned graph should authorize mutation. A full solution also needs a defined order for reporting failed captures versus invalid commands. The current errors and the timings rule out shipping this patch even without that further work.

## Paired probes

I bundled main, head and each trial separately and swept both SET_WORKERS and END_WEEK. For the TASK-52 length/index switches, n = 0–9 and m = 0–3, main produced 28 single-NPC successes and 12 errors per command. The head produced 20 single, five duplicate and 15 errors. Each trial refused all 40. With type hidden from descriptor read 1–8, main wrongly succeeded at 5 and 6. Head and both trials never did.

For wage, actor index, hobbies map, roster map and roster map with an inner proxy, I switched after 0–12 matching reads. Both trials refused every case. Main shared a household in three SET_WORKERS positions and changed the underlying roster in three End Week positions without the inner proxy. The head detached those cases. Refusing more cases alone does not establish compatibility.

## Recommendation and limits

Close this PR. If a separate project becomes worthwhile, give the engine exclusive ownership of session data at creation and import. Keep the mutable graph private, expose detached views, and accept bounded commands decoded once into owned primitives. That would remove the need to recapture a caller-owned world every week. Keeping the existing arbitrary-object APIs would still require a checked compatibility path and separate measurements.

[TASK-53.patch](TASK-53.patch) is the **failed guarded experiment** against the pinned head, four simulation files, +66/−17. It passed `git apply --check`. Do not release it. Neither trial changed tests or a product branch. These cloud measurements do not certify TUF performance. I did not run smoke or the guard campaign. The conclusion covers the small designs tested. Other implementations may have different costs.

ANSWER: NO
