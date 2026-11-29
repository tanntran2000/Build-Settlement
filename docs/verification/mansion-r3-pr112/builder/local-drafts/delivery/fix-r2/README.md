# Mansion R3 Astra round 2 fix

## Exact-head delivery complete

Branch feat/mansion-needs was pushed to origin and its remote ref resolves to 238712456afa98c4cb9aff5925f264162e59ca58. Tree 2809ad0ecab5d01de194ce1ee618cc97c5558f07. [Push and remote ref proof](regular-push-first.txt)

| Verification | Exact-head result |
|---|---|
| Gates 1–7 | 7 passed |
| Architecture | 154 passed |
| Unit | 3,618 passed in 169 files |
| Full smoke | 459 passed in 38.7m, CI=1, 1 worker |

The gate log records UTC start and end times, exit codes, full command output, host CPU, top processes, free ports 4173/4174 and Windows keep-awake through the smoke run. [Full gate and smoke log](exact-head-gates-first.txt) | [Test summary](exact-head-gate-summary.json) | [Runner](run-exact-head-gates.ps1)

Correction 18 fixes Character Life Planning at zero stress penalty. R-026 remains open under Correction 17. The Curfew reproduction, city-only report and exact byte proof follow below.

Owner Tân, verbatim, “Sửa theo A”. This is review fix round 2 of 2. Binding plan SHA-256 16132239ca2133a2a22c23c49ca7865be548ece2acb28633fb21fcb308bbc7d1. Astra report SHA-256 a903766d4040a68a92f400389449abbcdd2693e8293a7bb9318ba1911798724b. [Correction 18](../../binding-plan-90b9d6b.md) | [Round 2 finding](../../astra-review/astra-round2.md)

- Parent eda80e703862a8b38eb4936526c9ba82ef7c52bf, tree 1adada14a1fa96ba494246f04c7297db99fce6db. Fix commit 238712456afa98c4cb9aff5925f264162e59ca58, tree 2809ad0ecab5d01de194ce1ee618cc97c5558f07.
- Scope is two UI paths. The Character Life Information view runs the existing weekly projection on its draft city at zero penalty as it does for positive penalties. The projection inherits the closing-week grace rules, funded law terms and target offsets. End Week dispatch keeps the existing simulation and report code. R-026 stays open under Correction 17. [Exact scope and byte proof](scope-and-curfew-proof.txt) | [Review round 1 R-026 evidence](../fix-r1/README.md)

| Finding | RED at eda80e7 | Fix | GREEN |
|---|---|---|---|
| F3 P2 | At opening Stress 40 and 45, Planning showed Security 10 versus End Week 20. The other five cases passed, including the no-law and grace controls. [Exact RED log](F3-curfew-RED.txt) | Remove the zero-penalty early return from Character Life Planning. | 15 focused tests passed on the proposed code. The exact-head probe matched all four Curfew target rows and preserved the input portable bytes. [Focused GREEN](F3-curfew-GREEN-precommit.txt) and [exact-head probe](curfew-probe-exact-head.txt) |

## Curfew targets

All values are Security / Crime / Authority. The test builds and staffs Town Hall, enacts Curfew through the Free pay lobby, exports and imports the Character Life state, then checks Planning and dispatch on that same imported state. [Base probe](curfew-probe-base.txt) | [Exact-head probe](curfew-probe-exact-head.txt)

| Opening Stress | Planning at eda80e7 | Planning at 2387124 | End Week targets |
|---:|---|---|---|
| 40 | 10 / 0 / 50 | 20 / 0 / 50 | 20 / 0 / 50 |
| 45 | 10 / 0 / 50 | 20 / 0 / 50 | 20 / 0 / 50 |
| 46 | 19 / 0 / 49 | 19 / 0 / 49 | 19 / 0 / 49 |
| 100 | 10 / 0 / 40 | 10 / 0 / 40 | 10 / 0 / 40 |

Correction 18 items 1 and 2 add four exact assertions for a law save. The two zero-penalty rows now show Security 20. The original seed-42 no-law rows and city-only controls are preserved. Existing expectation changes in this commit: zero. The prior catalog, golden and approved expectation paths have identical Git blobs. [Test additions](correction-18-test-additions.diff)

## City-only finding

The city-only forecast also omits law terms. Its fallback calls orderFacts without funded law terms. On the imported Curfew city, the forecast shows 10 / 0 / 50, and city-only End Week with Curfew in force reports 20 / 0 / 50. Both values reproduced at both heads. Correction 18 item 3 keeps this path report-only. [Base comparison](curfew-probe-base.txt) | [After comparison](curfew-probe-exact-head.txt)
