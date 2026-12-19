# E2b.2 RED — HOLD at typecheck
**Stop reason: TS2345 at `packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:598`.** Baseline passed; RED has not run. Builder: **gpt-6.1-sol / xhigh**, TUF Windows, 2026-12-19.

## Required release before continuing
The new `empty confrontation text` row at **line 596** has four tuple elements. The callback at line598 requires five, including `remove`. I omitted its fifth element when preparing the table. Concrete proposed fix, **not applied**:
~~~ts
['empty confrontation text', 'text.confrontation', '', 'npc-ntr.json#text.confrontation: expected nonempty string', false],
~~~
The authorized brief's step6 says **"Either one non-zero is a HOLD, with the output."** The runner wrote `runner/HOLD.txt`; it refuses another run until an owner release. No code/test fix, lint or RED command followed the failure. This is one failed typecheck attempt, not two repair attempts.

## Authority and pinned environment
Brief: `85e5d43b:docs/codex-handoff/carry-over/briefs/e2b2-red-tuf.md`. Owner relay: **"Duyệt gửi RED"**. Correction17 approval: **"A đi"**; timing comparison base is now settled at000cf974, not an open Step0 question.

Plan e54faba1 / blob0239e78b5a3db1268b4e355924bc60a2d9c23118 / raw SHA-25654483fd853530257baa9a81db390b9607c70fc086044699ea23cdf90bcfd35bb matched. C16.3–5 and C17 were read. The three binding Step0 files and allowlist at f753efe3 match the retained local copies exactly.

Worktree: `C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2`, branch `feat/p7e-e2b2-ntr-behaviour`.
HEAD/base: `000cf9744f44da28df01acddae0e29151889d37e`.
Tree: `3874891e8cffe9586fbbb1c42a69490280edc64f`.
No commit, push or PR. The assigned main clone remains clean on docs/worktree-storage-rules; unrelated checkouts and the old E2b.1 evidence were not changed.

The native worktree handoff tool cannot take the brief's exact path and ends the live session; the explicitly requested Git worktree creation was used at that exact path. Worktrees and assigned environment were listed first. This branch was created from the required pinned base, then clean HEAD/tree/status checked.

Runner r5 from c48da6f3 matched raw SHA-256 `91b4c0a4f9f2261dbdf05f77921cdb59c0ef142ce4a21dad1515124fb480c2aa`. Step0 config is unchanged:19 paths, product base000cf974, quiet30/50. Delivery was absent/empty before runner use. No quiet/timing run.

## Commands and actual outcomes
| Phase | Expected | Actual | UTC / raw log |
|---|---|---|---|
| npm ci | exit0 | exit0;181 packages installed | 05:28:53.632–05:28:57.667; runner/e2b2-install.txt |
| Six-file baseline | all pass | **268/268**,6 files,0 failures; exit0;74.49s | 05:29:12.066–05:30:27.855; runner/e2b2-baseline.txt |
| Write RED tests/support | no product edit |8 approved test/support paths, exit0 | runner/e2b2-write-red.txt |
| npm run typecheck | exit0 | **command exit2 / runner exit1**, TS2345 at598; core stopped the workspace chain | 05:40:37.902–05:40:41.145; runner/e2b2-red-typecheck.txt |
| npm run lint | exit0 | **NOT RUN**, mandatory HOLD | No lint log |
| Focused red: run | target failures; controls pass | **NOT RUN**, mandatory HOLD | No RED runtime log |
| Timing/build/gates/smoke | out of this RED stage | Not run | None |

Baseline command (shared runner only):
~~~text
R run:e2b2-baseline -- npx vitest run packages/core/src/ntr/__tests__/npc-ntr-data.test.ts packages/simulation/src/__tests__/npc-ntr-week.test.ts packages/simulation/src/__tests__/npc-ntr-c14.test.ts packages/simulation/src/__tests__/npc-interaction-simple.test.ts packages/simulation/src/__tests__/guard-bot.test.ts packages/simulation/src/__tests__/guard-bot-self.test.ts
~~~
R is the unchanged shared haven-run.cjs plus p7e-e2b2-run.json. Full outputs, exits, HEAD/tree and UTC times are in runner/*.txt. The install emitted its existing esbuild allowScripts notice and exited0; no dependency policy/config was changed.

## Compiler failure, expected versus actual
Expected: the table compiles and all workspace typecheck stages exit0.
Actual: core tsc exits2; later workspace stages do not run. This is a compiler diagnostic, **not a failing Vitest assertion**.
~~~text
590: });
591: 
592: it.each([
593:   ['missing unidentified text', 'text.unidentifiedMan', null, 'npc-ntr.json#text.unidentifiedMan: expected nonempty string', true],
594:   ['empty unidentified text', 'text.unidentifiedMan', '', 'npc-ntr.json#text.unidentifiedMan: expected nonempty string', false],
595:   ['missing confrontation text', 'text.confrontation', null, 'npc-ntr.json#text.confrontation: expected nonempty string', true],
596:   ['empty confrontation text', 'text.confrontation', '', 'npc-ntr.json#text.confrontation: expected nonempty string'],
597:   ['confrontation without name', 'text.confrontation', 'An unanswered confrontation.', 'npc-ntr.json#text.confrontation: expected {name}', false],
598: ] as const)('E2B2_DATA_TEXT rejects %s with its exact path and rule', (_name, path, value, message, remove) => {
599:   const raw = structuredClone(currentData()); put(raw, path, value, remove);
600:   exactError(() => validator()(raw), message);
601: });
602: 
~~~
Full diagnostic and runner stack are in `runner/e2b2-red-typecheck.txt` and RED-RESULTS.json/typecheck.fullOutput. No assertion line/result can truthfully be supplied for an unexecuted RED test.

## Intended new/changed cases — all unrun
The static inventory contains **72 added cases +12 changed catalog/report cases =84 planned cases**, across34 templates. RED-RESULTS.json records each template, its parameter rows, exact assertion source and line numbers, actual=null and failingAssertionLine=null. This inventory was parsed as source; it did not execute tests.

| Test template | Cases | Current test location | Actual |
|---|---:|---|---|
| `D001 exports the complete approved catalog including all five Peek views` | 1 | `packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:472` | NOT RUN — typecheck gate |
| `D002 validates the real JSON data to the complete approved value` | 1 | `packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:479` | NOT RUN — typecheck gate |
| `D003 freezes the exported catalog and nested Peek data` | 1 | `packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:484` | NOT RUN — typecheck gate |
| `E2B2_DATA_TEXT rejects %s with its exact path and rule` | 5 | `packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:592` | NOT RUN — typecheck gate |
| `E2B2_LOSS applies each tier and stops at the integer-mean bond gate without affecting closed/Pure/letGo controls` | 1 | `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:87` | NOT RUN — typecheck gate |
| `E2B2_STYLE Mind %i preference %s flaw %s caught %i gives score %i/public %s` | 12 | `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:105` | NOT RUN — typecheck gate |
| `E2B2_COVER Light caught %i roll %s covered %s at the exact threshold` | 4 | `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:119` | NOT RUN — typecheck gate |
| `E2B2_VIEW %s clear %s part %s yields %s identified %s arousal %i` | 7 | `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:136` | NOT RUN — typecheck gate |
| `E2B2_CAUGHT old %i draw %s becomes %i and does not change this events cover input` | 3 | `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:147` | NOT RUN — typecheck gate |
| `E2B2_PUBLIC forces a clear Peek, keeps its draw-2 position, shows off and clamps Player arousal` | 1 | `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:158` | NOT RUN — typecheck gate |
| `E2B2_HIDDEN Leave uses excuse %i with no view, identity or card` | 3 | `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:166` | NOT RUN — typecheck gate |
| `E2B2_APPROVED %s is open and never caught or confronted` | 2 | `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:176` | NOT RUN — typecheck gate |
| `E2B2_LET_GO is open, keeps lane growth instead of Sharing, and has no relationship loss or card` | 1 | `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:188` | NOT RUN — typecheck gate |
| `E2B2_GOSSIP closeness %i draw %s discovers %s once per event` | 3 | `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:198` | NOT RUN — typecheck gate |
| `E2B2_GOSSIP reads the closing bond threshold after drift, with legacy rivalry and Mind pulls retained` | 1 | `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:212` | NOT RUN — typecheck gate |
| `E2B2_CARDS caps at five, drops the oldest and deduplicates Peek plus gossip` | 1 | `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:224` | NOT RUN — typecheck gate |
| `E2B2_REGULAR discovery uses the new effective lane while retaining face/class/name draw positions` | 1 | `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:236` | NOT RUN — typecheck gate |
| `E2B2_INTERVENE success suppresses visibility while failure still resolves an unseen event` | 1 | `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:249` | NOT RUN — typecheck gate |
| `E2B2_TIER_UP reports only increases, persists the observed tier and preserves closed historical lastTier` | 1 | `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:262` | NOT RUN — typecheck gate |
| `E2B2_JEALOUSY halves final Willing gains and leaves ordinary decay and bond drift unchanged` | 1 | `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:272` | NOT RUN — typecheck gate |
| `E2B2_POST excludes due/event-free absence and floors equipped skills once, retaining working traits` | 1 | `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:285` | NOT RUN — typecheck gate |
| `E2B2_WORKSHOP raw and prepared contexts match the hand-authored absent/distracted outputs without double scaling` | 1 | `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:315` | NOT RUN — typecheck gate |
| `E2B2_ROUTE Mansion moves suppress only the moved NPCs new report rows` | 1 | `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:332` | NOT RUN — typecheck gate |
| `E2B2_OWNERSHIP active discovery and body writes isolate aliased NPC records through the real dispatcher` | 1 | `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:345` | NOT RUN — typecheck gate |
| `E2B2_RELOAD persists identified and unidentified cards through both v18 ingress paths and repeats complete results with reversed storage` | 1 | `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:356` | NOT RUN — typecheck gate |
| `E2B2_CHECKPOINT exercises 100 eligible NPCs with bounded cards/Peek/letGo and unique valid posts` | 1 | `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:372` | NOT RUN — typecheck gate |
| `E2B2_GUARD_INVARIANT independently rejects %s` | 14 | `packages/simulation/src/__tests__/guard-bot-self.test.ts:519` | NOT RUN — typecheck gate |
| `E2B2_GUARD_BODY rejects a broken sum independently and accepts an unidentified historical card` | 1 | `packages/simulation/src/__tests__/guard-bot-self.test.ts:546` | NOT RUN — typecheck gate |
| `E2B2_GUARD_WIRING catches a valid-shaped body partner with no NTR lane through checkStep` | 1 | `packages/simulation/src/__tests__/guard-bot-self.test.ts:556` | NOT RUN — typecheck gate |
| `E2B2_GUARD_TIERS counts unique threshold crossings through week 40 without mutating or counting week 41` | 1 | `packages/simulation/src/__tests__/guard-bot-self.test.ts:568` | NOT RUN — typecheck gate |
| `E2B2_GUARD_REPORT carries partial week-40 tier diagnostics without changing fixed baselines or command selection` | 1 | `packages/simulation/src/__tests__/guard-bot.test.ts:248` | NOT RUN — typecheck gate |
| `E2A_WARNING uses the actual post name, never a selected regular name` | 1 | `packages/simulation/src/__tests__/npc-ntr-week.test.ts:150` | NOT RUN — typecheck gate |
| `E2A_VENUE Brothel built %s draw %s selects %s` | 6 | `packages/simulation/src/__tests__/npc-ntr-week.test.ts:273` | NOT RUN — typecheck gate |
| `C14_F2 all outcomes precede planning with reversed storage %s` | 2 | `packages/simulation/src/__tests__/npc-ntr-c14.test.ts:96` | NOT RUN — typecheck gate |

The remaining previously existing cases are protected controls. All passed in the pre-edit268-case baseline, including four complete no-route scenarios, E2a and E2b.1 draw pins, C16_/E2B1_ cases, the independent30% extra-act edges, fixed guard baselines and across60. **Their post-edit status is unverified.** No protected assertion was loosened or replaced.

## Collected static fixture interaction for the next release
`npc-ntr-data.test.ts:570–576` has the two protected C16 divisor acceptance cases (1 and100), both cloning EXPECTED at571. The approved two-key EXPECTED extension means the old base's closed text schema will reject these otherwise valid inputs. This was identified during source review; no runtime failure is claimed because RED did not run.

The control code/assertions were left unchanged. Before a resumed RED, the Orchestrator should resolve how these positive controls receive a baseline-valid catalog while retaining the exact divisor1/100 acceptance assertions and the final two-key catalog contract. One possible explicit fixture-only adjustment is to read currentData() for these two inputs, leaving expected divisor values and assertions intact. This adjustment is **not in this patch** and is not treated as approved by this report.

## Changes and size
Eight test/test-support paths only; zero product edits. Added coverage includes tier loss/style/Peek/cover/catch/views, gossip/cards/tier-up, Willing jealousy, both post contexts, Mansion/ownership/load/replay controls, independent guard checks/diagnostics and a bounded100-NPC behaviour checkpoint. Measurement support names the approved base and carries identical checkpoint input bytes; it was not timed or executed after the edit.

Actual `git diff --stat` (tracked files):
~~~text
 .../core/src/ntr/__tests__/npc-ntr-data.test.ts    | 13 ++++
 .../src/__tests__/fixtures/p7e-e2-path-diff.ts     | 65 ++++++++++++++++----
 .../src/__tests__/guard-bot-self.test.ts           | 70 ++++++++++++++++++++++
 .../simulation/src/__tests__/guard-bot.test.ts     | 11 ++++
 .../src/__tests__/npc-interaction-simple.test.ts   |  2 +-
 .../simulation/src/__tests__/npc-ntr-c14.test.ts   |  6 +-
 .../simulation/src/__tests__/npc-ntr-week.test.ts  | 10 +++-
 7 files changed, 162 insertions(+), 15 deletions(-)
~~~
The new untracked behaviour test adds **378 lines** and is included in RED.patch. Total including it: **540 insertions +15 deletions =555 changed lines** (tests490, fixture/measurement support65). Product implementation estimate remains **305**; indicative combined range at this point is860 before any released test corrections/additions. It is below the approximately1500-line split signal; no split selected. This smaller actual RED diff does not establish coverage acceptance or GREEN correctness.

## Current git status
~~~text
 M packages/core/src/ntr/__tests__/npc-ntr-data.test.ts
 M packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts
 M packages/simulation/src/__tests__/guard-bot-self.test.ts
 M packages/simulation/src/__tests__/guard-bot.test.ts
 M packages/simulation/src/__tests__/npc-interaction-simple.test.ts
 M packages/simulation/src/__tests__/npc-ntr-c14.test.ts
 M packages/simulation/src/__tests__/npc-ntr-week.test.ts
?? packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts
~~~
Every listed path is inside the exact19-path allowlist; all are under __tests__. HEAD and tree remain the baseline values. Nothing is staged, committed or pushed. RED.patch preserves both tracked edits and the untracked new test.

## Oracle and preservation
Checkout initially showed i/lf w/crlf. The two authorized r4 commands ran directly and sequentially; no .ps1, config or execution-policy change. Current w/lf SHA-256 remains `010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834`; committed blob remains `ae891b43371614e912e3f4bac7454bff5266feb3`. No recapture. Edited existing test files retained their BOM status (none) and CRLF; new test uses CRLF. The write log pins committed blob IDs and before/after raw hashes.

Worktree/dependencies are retained because the uncommitted RED patch needs correction and review. The main clone and unrelated city worktree are retained; no cleanup was requested or performed in this stage; **0 bytes reclaimed**. Original Step0 files are preserved; the root manifest is extended to include delivery. No archive whitespace check or other unlisted quality gate was added.

Next action (under two minutes): review the proposed line596 tuple fix and issue a released brief before clearing runner/HOLD.txt or rerunning.
