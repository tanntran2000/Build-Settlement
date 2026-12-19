# TASK-12 · review · PR #146 · re-review after fix-1 (TASK-11 P2, confrontation card id)

- Kind: review (official independent G4 re-review, protocol v1.6). A review task never authorises a merge.
- PR: https://github.com/tanntran2000/Build-Settlement/pull/146, branch `feat/p7e-e2b2-ntr-behaviour`
- Commit to inspect: the pushed PR head, which the launch prompt names.
  - It must be the single commit "fix(simulation): unique confrontation card id (E2b.2 TASK-11 P2)".
  - Its only parent must be `ff34a58db1945ea26bbd87db3ede0a7718396cc2`, the head you reviewed in TASK-11.
  - Record the head's SHA and tree. If the head does not match this description, stop and report `VERDICT: FAIL` with the reason.
- Base: `main` `6183641ebbb7b2d5ee1e166b462cf6eda01eba44`.
- Binding: as TASK-11. The fix release is `carry-over/briefs/e2b2-fix1-tuf.md`, and its script is `carry-over/p7e-e2b2-local/fix1-card-id.cjs`, both in this mailbox.
- Thread: the PR #146 thread `6b2642a4-2420-83ec-8cd9-8334f1d0612b` (resume).
- Time budget: 45 min
- Output: `docs/codex-handoff/reports/TASK-12.md`

## Context

- TASK-11 (`b7dcede4`) passed checks 1–4 and 6–9. It failed on one P2: an older card whose id is `ntr-<week>` suppressed the new confrontation.
- Claude's review of TASK-11 (`reviews/TASK-11.md`) confirmed that P2.
- Fix-1 follows your suggested direction:
  - a card is skipped only when a card for the same event week exists;
  - the new id is the first unused of `ntr-<week>`, `ntr-<week>-2`, …;
  - discovery and oldest-first eviction are unchanged.
- Fix-1 adds the two save/reload cases from your reproduction, `E2B2_CARD_ID (collide)` and `(other)`.
- Claude's cloud results:
  - on the old code, `collide` fails and `other` passes;
  - with the fix, focused 342 / 342 and `npm test` 4,635 / 4,635, with typecheck and lint at 0.
- The Builder's results at the pushed head are in the relay under `carry-over/p7e-e2b2-local/`: timing, gates, smoke and first download.

Owner decision (Tân), verbatim, standing approval (mailbox v1.6): "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy". This fix and this launch fall under it.

## Checks

1. **Scope of fix-1.** `git diff --stat ff34a58d <head>` covers exactly `packages/simulation/src/npc-ntr-week.ts` and `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts`, +16 / −2. No existing test line is changed; only the new `it.each` is added.
2. **P2 closed.**
   - Rerun your TASK-11 reproduction, with both the `ntr-101` and the `old` variants.
   - Both must keep the week-100 card, add exactly one new card for week 101, and emit exactly one confrontation line.
   - The new ids must be `ntr-101-2` and `ntr-101`.
3. **No regression.**
   - A second resolved event in the same week still adds no second card.
   - Card fields are unchanged: `id`, `laneId`, `kind`, `week`.
   - Oldest-first eviction at `confrontationsMax` is unchanged.
   - No draw stream or draw position is added, and the id loop terminates.
   - The generated ids pass the v18 validator, including after save/reload.
4. **Timing and gates.** The relayed timing for the new head has every warmed median under 50 ms, with base `000cf974` and the same inputs. The relayed gates and smoke exit 0, with unit 4,635 and smoke 554.

The review is read-only on code. You may run unit tests, typecheck and lint in the cloud; do not run the full smoke. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
