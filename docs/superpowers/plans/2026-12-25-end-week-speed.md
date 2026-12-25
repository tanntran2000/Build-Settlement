# End Week Speed Implementation Plan

> **For agentic workers:** the Builder (T3 on TUF) implements this plan task by task and writes the code. Steps use checkbox (`- [ ]`) syntax.

**Goal:** End Week with 100 NPCs takes at least 20 % less time than on `main`, with exactly the same game result.

**Architecture:** Two costs lead the profile at `main` `49a29409`: the key check of every record (`hasWeeklyKeys`, which reads the keys of one record two or three times) and `structuredClone` of the NPCs. The check reads the keys once. A small `copyData` replaces `structuredClone` where a validated game state is copied. No rule, number, text or save format changes.

**Tech Stack:** TypeScript, Vitest. No new dependency.

**Spec:** none. The owner approved the place of this PR after P6-C C4; this file is the G1 plan.

**Status:** approved. Asked on 2026-12-25 whether he approves variant A (about 30 % faster; four product files, two test files, three existing tests changed, two of which were added in C3 to hold the old key check) or the safe variant B (about 15 %), the owner Tân answered, verbatim: "Duyệt tăng tốc End Week". The button of that name stood for variant A, which is this plan.

## Global Constraints

- Base: `main` at `49a294090c3bef92bfc2778b3f812ea4ab4c9601`. Branch `feat/end-week-speed`. One PR.
- LAW-02 and LAW-03: `core` and `simulation` stay pure and deterministic. The same state and commands give the same result, byte for byte.
- LAW-04: a refused command changes nothing. The full validation before and after a command stays; no check is skipped or cached.
- Ruleset 20 and save format v20 stay.

## Files

| File | Change |
|---|---|
| `packages/core/src/domain/canonical-state.ts` | one read of the keys; new `copyData` |
| `packages/simulation/src/world-npc-apply.ts` | `copyData` for NPCs, bonds and the outside map |
| `packages/simulation/src/npc-life-week.ts` | `copyData` for `npc.life` |
| `packages/simulation/src/society-week.ts` | `copyData` for the three society copies |
| `packages/core/src/domain/__tests__/canonical-state.test.ts` | tests C3_F02 and C3_F09 changed; new tests |
| `packages/simulation/src/__tests__/end-week-checks.test.ts` | the expected number of `structuredClone` calls |

Nothing else. `character-life-command.ts` and `tile-trial-apply.ts` keep `structuredClone`: two older tests use it to prove that a failed copy leaves the original alone, and the gain there was small.

## What changes in behaviour

Only for an object that answers differently each time it is asked for its keys, which a JavaScript `Proxy` can do and a save file, a game state or a click in the game cannot:

- before: read two or three times, refused when the answers differ;
- after: read once, judged by that answer.

C3 tried a leaner check, a review objected to exactly this case, and C3 went back to the text of `main` (Corrections 5.3, 6.3 and their replacement). Tests C3_F02 and C3_F09 were added then to hold the old reads. The owner was told this and gave it up with the approval above. The state that a command returns is validated in full either way.

A second case of the same kind: `structuredClone` throws on a `Proxy` inside a session, `copyData` copies what it reads.

## Task 1: one read of the keys

**Interfaces:** `hasWeeklyKeys(value: unknown, keys: readonly string[], ordered = false)` keeps its signature. A private helper returns the own keys of a plain record, or null.

- [ ] **RED.** In `canonical-state.test.ts`:
  - C3_F02 becomes "reads the keys once and judges that answer": a counting `Proxy` around `{ a: 1 }` gives `true` and exactly 1 `ownKeys` call, ordered and not ordered.
  - C3_F09 keeps its second half (`hasWeeklyKeys({ a: 1 }, Array(1))` is `true`); in the first half a symbol key that is there at the first read is refused.
  - C3_K01 and C3_K02 stay as they are and pass before and after.
- [ ] **GREEN.** Implement; the whole test file passes.

## Task 2: `copyData`

**Interfaces:** `export function copyData<T>(value: T): T` in `canonical-state.ts`: plain records, dense arrays and simple values. A record without a prototype becomes an ordinary one, as with `structuredClone`. An own key `__proto__` stays an own key.

- [ ] **RED.** New tests in `canonical-state.test.ts`:
  - S_C01: for a world of 20 NPCs with worn pieces, `copyData(state)` equals `structuredClone(state)` strictly and serializes to the same string.
  - S_C02: no object of the copy is an object of the original, at any depth; changing the copy leaves the original alone; a frozen original gives a copy that can be changed.
  - S_C03: `null`, `undefined`, `-0`, an empty list, a record without a prototype and an own `__proto__` key come out as with `structuredClone`.
  - In `end-week-checks.test.ts`, "End Week makes no extra copy" counts the `structuredClone` calls that remain. The trial counted 7 for its three NPCs. The number no longer grows with the NPCs, and the test states that with a second town.
- [ ] **GREEN.** Implement and use it in the three simulation files.

If S_C01 needs a fixture that `core` tests cannot import, put S_C01 into `end-week-checks.test.ts`.

## Task 3: proof

- [ ] Builder: gates 1–7; End Week timing on TUF at the head and at `main`.
- [ ] Tester (cloud): gates 1–7 and the full smoke; eight alternating timing pairs against `main`; the result hashes of the three timing cases equal those of `main`; old and new key check compared on 400,000 random plain values; 500-seed guard bot in both difficulties.
- [ ] Codex Cloud review, then evidence under `docs/verification/end-week-speed-pr<N>/`.

**Accepted when:** each of the three cases has a median at least 20 % below `main` over the eight cloud pairs, every case is below 50 ms on TUF, all hashes are equal, and no other existing test changed.

## Review Focus

- A record with the right number of keys but one wrong name is refused, in both modes.
- A key list with a hole (`Array(1)`) answers as on `main`.
- No part of the new state is shared with the old one after End Week.
- A loaded save, whose outside map has records without a prototype, plays the same next week as before.
- A failure in the middle of End Week still returns the old session.

## Trial (2026-12-25, cloud, thrown away afterwards)

Median in ms, 100 NPCs, 100 samples per case, runs in turn on one host:

| Version | ordinary | all neglected | 14 worn pieces |
|---|---|---|---|
| `main`, three runs | 54.9 / 59.0 / 55.1 | 51.1 / 62.5 / 51.1 | 81.9 / 76.1 / 71.1 |
| this plan, two runs | 39.8 / 38.4 | 35.8 / 41.1 | 50.9 / 54.0 |
| copies only, key check untouched, two runs | 46.3 / 42.2 | 50.2 / 48.7 | 61.7 / 70.6 |

All runs gave the same result hashes as `main`. With this plan's version 5,732 of 5,735 unit tests passed; the three others are the ones named above. Typecheck and lint passed.

**Not chosen:** "copies only" keeps C3_F02 and C3_F09 as they are, but gains about half as much.

## Correction 1 (after TASK-49, 2026-12-25)

TASK-49 at `9bdf30d2` found two P1 and one P2 (report `c2087675`). The Tester reproduced all three. The owner was told in Vietnamese: the three findings; that the earlier statement "only for data that changes its answer" was incomplete; and that variant A of the fix needs three approvals (one more product file, `world-npc.ts`; the new behaviour of finding 3; the 20 % limit counted on TUF). He answered, verbatim: **"Duyệt sửa PR 164"**. The button of that name stood for variant A.

1. **`copyData` trusts nothing of its input.** It reads every entry from its own data descriptor, as the check does, and builds fresh records and lists. It never calls a method, an iterator or a getter of the input. An entry that is an accessor or is missing makes it throw. The command then refuses as before.
2. **Entry of a city command** (`world-npc-apply.ts`): `outside` and `bonds` use `structuredClone` again, as on `main`; only the NPCs use `copyData`. They cost most of the time, the other two almost none.
3. **`world-npc.ts` joins the file list.** `executeWorldNpcCityCommand`, which returns its result without a last full check, passes on `structuredClone(session.npcs)`. So it refuses a `Proxy` anywhere in a session with `EXECUTION_ERROR`, as on `main`. No product code calls this function; the game uses `executeCharacterLifeCommand`, which checks the whole result.
4. **Shared records become separate records.** When one record stands in two places of a state, `copyData` makes two. On `main` such a state refuses End Week, but the same state plays on after a save and a load, because a save cannot hold a shared record. Now both give the same result. The game does not make such states: 183 states from 30 weeks in each of three towns held none.
5. **Behaviour that differs from `main`,** complete list, replaces the section "What changes in behaviour": (a) an object whose key list changes between reads is judged by the first answer; (b) `executeCharacterLifeCommand` may accept an NPC that holds a `Proxy`, and then returns a detached plain copy that passed the full check; (c) point 4.
6. **Accepted when** (replaces the old rule): on TUF each of the three cases has a pooled median at least 20 % below `main` and is below 50 ms; in the cloud, over eight alternating pairs, each case has a lower median than `main`; all hashes are equal; the 500-seed guard bot gives the same summaries as the C3 run, because no rule changed.
7. **Tests** (all in the two test files of this plan): S_C05 `copyData` calls nothing of its input and throws for an accessor and for a hole; S_F01 the case of finding 1 is refused by `executeWorldNpcCityCommand`, and so is a `Proxy` in its NPC list; S_F02 the case of finding 2 on END_WEEK and SET_WORKERS shares no object with the input; S_F03 the case of finding 3 gives the same `next` as the same state after `JSON.parse(JSON.stringify(state))`. The number in "End Week makes no extra copy" becomes 9 when `outside` and `bonds` are cloned again.
8. **Tried and not chosen** (cloud, medians against `main`, noisy host): keeping shared records shared costs most of the gain (5 to 19 % left); `structuredClone` for all NPCs at the entry leaves 9 to 23 %.

## Correction 2 (after TASK-50, 2026-12-25)

TASK-50 at `2c8cf904` found one P1 and one P2 (report `23840f20`), both on the subject of TASK-49: a `Proxy` in the session reaches the fast copy at the entry of a city command. Work stopped under AGENTS §4. The owner was told the findings, why they came back, and the root fix with its measured cost, and answered, verbatim: **"Sửa tận gốc PR 164"**.

1. **The rule:** data from outside a command never reaches `copyData`. At the entry `structuredClone` copies it, as on `main`, and refuses a `Proxy` anywhere. `copyData` is used only inside End Week, on what `structuredClone` has already made plain.
2. **Files.** `world-npc-apply.ts` and `world-npc.ts` go back to the exact text of `main` `49a29409`. The product files of this PR are `canonical-state.ts`, `npc-life-week.ts` and `society-week.ts`. This replaces points 2 and 3 of Correction 1.
3. **Behaviour that differs from `main`,** complete list, replaces point 5 of Correction 1: (a) `hasWeeklyKeys` judges an object whose key list changes between reads by the first answer; a session that holds such a `Proxy` is still refused by the copy at the entry; (b) a state in which one record stands in two places **inside `society` or inside one NPC's `life`** plays End Week as it does after a save and a load (point 4 of Correction 1).
4. **Tests.** S_F02 (END_WEEK and SET_WORKERS) now expects `EXECUTION_ERROR` and an unchanged input, as on `main`. New: S_F04, a contract whose `wageMilli` reads 1 through a `Proxy` is refused on END_WEEK; S_F05, the four refusals of the P2 (`STALE_COMMAND`, `WEEK_MISMATCH`, `FORBIDDEN`, `INVALID_COMMAND`) come from the direct command with a `Proxy` in an NPC. S_F01, S_F03 and S_C05 stay. "End Week makes no extra copy": the entry clones each NPC once again, so the number is a constant plus the number of NPCs; expected 9 + 3 and 9 + 20, to be measured.
5. **Acceptance** stays as in point 6 of Correction 1.
6. **Measured in a scratch copy** (cloud, five runs in turn, medians, below `main`): fix-1 19 / 21 / 16 %, root fix 17 / 18 / 18 %, equal hashes. All hostile cases of both reports then answer as on `main`; the shared record is the only difference.

## Correction 3 (speed limit, 2026-12-25)

At the root fix `5d60c358` the pooled medians on TUF are 19.9 % (ordinary), 19.0 % (all neglected) and 23.7 % (14 worn pieces) below `main`: 25.0, 25.9 and 33.3 ms. Two of the three miss the limit of 20 % by up to one point. The owner was shown the table and asked whether he accepts 19 to 24 % in place of the limit. He answered, verbatim: **"Nhận mức 19%"**. So point 6 of Correction 1 now reads: on TUF each case at least 19 % below `main` and below 50 ms; the rest of the point stays.

## Correction 4 (after TASK-51, 2026-12-25)

TASK-51 at `5d60c358` found two P1 and one P3 (report `63edb5e8`), again on the subject of TASK-49 and TASK-50. Work stopped under AGENTS §4. Claude ran each case on `main` and on the head. The two P1 also exist on `main` with a slightly different `Proxy`: the roster case without the inner `Proxy` changes the input there too, and the `type` case succeeds when the field is hidden from the fifth read on instead of the fourth. Claude then measured the parts of the PR one by one, which should have been done first:

| Cloud, five runs in turn, below `main` | ordinary | all neglected | 14 worn pieces |
|---|---|---|---|
| head `5d60c358` | 16 % | 15 % | 17 % |
| only the single key read | 18 % | 13 % | 19 % |
| the same, with both holes of TASK-51 closed | 20 % | 14 % | 18 % |

The fast copy brings nothing that can be measured. The owner was shown the findings, the state of `main`, the table and the list below, and answered, verbatim: **"Duyệt sửa PR 164 lượt 3"**.

1. **`copyData` goes away** with its tests S_C01, S_C02, S_C03 and S_C05. `npc-life-week.ts` and `society-week.ts` go back to the exact text of `main` `49a29409`. Decision 2 of this plan and the points of Corrections 1 and 2 on `copyData` no longer apply.
2. **`canonical-state.ts`** keeps only the single key read of `hasWeeklyKeys`.
3. **`world-npc.ts`, `executeWorldNpcCommand`:** after the first check of the input's keys the command is copied once into a plain record; the type check, all later checks and the dispatch, `expectedRevision` included, read only that record.
4. **`world-npc-apply.ts`:** the roster is copied entry by entry by index, each with `structuredClone`; no method of the input builds the result. The copy stays where it is, after the city command, so the refusals of S_F05 stay.
5. **Product files of the PR:** `canonical-state.ts`, `world-npc.ts`, `world-npc-apply.ts`.
6. **Tests.** "End Week makes no extra copy" gets its text of `main` back, constant included. S_C04, S_F01, S_F02, S_F04 and S_F05 stay. S_F03 changes: a shared debt record is refused on END_WEEK with an unchanged input, as on `main`. New: S_F06, the roster whose `map` returns the original, with and without an inner `Proxy` (with: `EXECUTION_ERROR`; without: success; both: input unchanged, no object of the input in `next`); S_F07, an ASSIGN_NPC whose `type` is hidden from read *n* on, for *n* = 1 to 8, never succeeds and never clears the post.
7. **Behaviour that differs from `main`,** complete list, replaces all earlier ones: (a) `hasWeeklyKeys` judges an object whose key list changes between reads by the first answer; (b) the two cases of points 3 and 4, where `main` accepted a damaged command or changed its input.
8. **Acceptance on TUF:** pooled median of each case at least **15 %** below `main` and below 50 ms (replaces 19 %; approved in the same answer). In the cloud each case below `main`. Equal result hashes. Guard bot summaries equal to the run of C3.
9. If the next review fails on this subject again, Claude recommends closing the PR.

## Correction 5 (after the HOLD of fix-3, 2026-12-25)

Fix-3 (`d92716669556efa19f679caec40ef5899620df2c`, tree `d579bbd75f7343046a8cadaa4b58f6d228c144be`) holds Correction 4 and passes gates 1 to 7. Its audit found one more case outside the allowed files and stopped: a session `Proxy` that counts the reads of its `player` descriptor and then returns another player.

Claude ran the case on `main` and on fix-3, with SET_WORKERS and END_WEEK and the switch after read 0 to 6. On each version and for each command exactly **one** of the seven positions lets the other player into the result: read 2 (SET_WORKERS) and 3 (END_WEEK) on `main`, read 1 and 2 on fix-3. Fewer reads move the position; they do not add one. The only general cure is one copy of the whole session at the entry of a command. Claude tried it: it refuses every case, `main`'s included, and costs the whole gain (0 to 5 % slower than `main` in the cloud, while fix-3 is 15 to 17 % faster).

The owner was shown this, the choice to close the PR, and the consequence of point 3 below, and answered, verbatim: **"Chấp nhận, làm tiếp"**.

1. **Accepted, added to the list of Correction 4 point 7:** (c) an object handed to a command in memory whose answers change between two reads of the same command may be judged by one answer and used with another, as on `main`, though at another read. A save file cannot do this: it is parsed into plain data. Not accepted: a changed input, an object shared between input and result, or any difference for plain data.
2. **No further product or test change.** What remains: timing on TUF (Correction 4 point 8), the full Tester pass, one review.
3. If that review fails on this subject, the PR is closed and not fixed again.

## Outcome (2026-12-25): PR #164 closed, not merged

The fourth review (TASK-52, `4270b8eb`) failed on the same subject: with a hostile roster a direct city command returns one NPC twice on the head, while `main` refuses it. Claude reproduced it. The game's own entry refuses the case on both versions. The owner asked, verbatim: "hỏi Codex xem có hướng giải quyết ko?". Codex Cloud answered `ANSWER: NO` (TASK-53, `ffd31a07`) and recommended closing. The owner decided, verbatim: **"Đóng PR 164"**.

What a later attempt should know:

| Variant | End Week against `main` | Why it was dropped |
|---|---|---|
| fast copy and single key read | 19 to 24 % faster (TUF) | the copy let hostile data through and brought nothing measurable |
| single key read, entry fixes (`d9271666`) | 16 to 19 % faster (TUF) | TASK-52 |
| the same plus one more clone at the entry | 0 to 5 % slower (cloud, Claude) | the gain is gone |
| existing clones moved to the entry | 8 to 19 % faster (Codex's cloud) | 40 unit tests fail; accepts hidden fields; shared contracts count down twice |
| moved clones with a full shape check | 10 % faster to 6 % slower (Codex's cloud) | 17 unit tests fail and the class is still not closed |

- `main` stays within the owner's limit: 42 to 44 ms in the heaviest case on TUF, limit 50 ms. Every later PR that adds work to End Week measures this.
- If the limit comes close, the way that is left is a project of its own: the engine owns the session from creation or import and accepts commands that are decoded once.
- The branch `feat/end-week-speed` stays.
