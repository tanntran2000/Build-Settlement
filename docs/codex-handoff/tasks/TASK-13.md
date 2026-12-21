# TASK-13 · review · PR #146 · re-review after fix-1 (TASK-11 P2, confrontation card id)

- Kind: review (official independent G4 re-review, protocol v1.6). A review task never authorises a merge.
- Supersedes TASK-12, which you closed as VERDICT: HOLD (`2028abb9`) because no fix SHA existed yet.
- PR: https://github.com/tanntran2000/Build-Settlement/pull/146, branch `feat/p7e-e2b2-ntr-behaviour`
- Commit to inspect: `cba2b674e709cfb26cd7ca76d80d25b40fe41375` · tree `a1132ace5cf36de7ed63fcad214ec5ec3c6b8628` (pushed PR head)
  - It is one commit, "fix(simulation): unique confrontation card id (E2b.2 TASK-11 P2)".
  - Its only parent is `ff34a58db1945ea26bbd87db3ede0a7718396cc2`, the head you reviewed in TASK-11.
  - Its diff is byte-identical to the fix Claude verified in the cloud: `git diff ff34a58d cba2b674` SHA-256 `1a5343c1…`.
- Base: `main` `6183641ebbb7b2d5ee1e166b462cf6eda01eba44` (0 behind).
- Binding:
  - as TASK-11;
  - fix release `carry-over/briefs/e2b2-fix1-tuf.md` (`87dbb0ea`);
  - script `carry-over/p7e-e2b2-local/fix1-card-id.cjs`.
- Thread: the PR #146 thread `6b2642a4-2420-83ec-8cd9-8334f1d0612b` (resume).
- Time budget: 45 min
- Output: `docs/codex-handoff/reports/TASK-13.md`

## Context

- TASK-11 (`b7dcede4`) passed checks 1–4 and 6–9. It failed on one P2, which Claude confirmed (`reviews/TASK-11.md`).
- Fix-1 follows your suggested direction:
  - a card is skipped only when a card for the same event week exists;
  - the new id is the first unused of `ntr-<week>`, `ntr-<week>-2`, …;
  - discovery and oldest-first eviction are unchanged;
  - it adds the two save/reload cases `E2B2_CARD_ID (collide)` and `(other)`.
- Builder results at `cba2b674` (TUF shared runner; raw logs in the relay `3717670a` under `carry-over/p7e-e2b2-local/delivery/`):
  - typecheck and lint exit 0;
  - gates 1–7 exit 0, with unit 4,635 / 4,635 in 210 files;
  - `CI=1` smoke 554 passed;
  - first download 208,218 B gzip.
- Timing (`e2b2-fix1-timing.json`), with base `000cf974`, the same input hashes, cold, 32 warm-ups and 200 samples. Warmed medians:
  - S1 20.116 ms;
  - S12 26.043 ms;
  - B 24.844 ms;
  - oracle hash unchanged.

Owner decisions (Tân), verbatim:
- standing approval (mailbox v1.6): "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy";
- E2b.2 HOLD "Xong Phần này tạm Hold chờ tôi", lifted with "tiep tuc di".

## Checks

1. **Scope of fix-1.**
   - `git diff --stat ff34a58d cba2b674` covers exactly `packages/simulation/src/npc-ntr-week.ts` and `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts`, +16 / −2.
   - No existing test line is changed; only the new `it.each` is added.
2. **P2 closed.**
   - Rerun your TASK-11 reproduction, with both the `ntr-101` and the `old` variants.
   - Both must keep the week-100 card, add exactly one new card for week 101, and emit exactly one confrontation line.
   - The new ids must be `ntr-101-2` and `ntr-101`.
3. **No regression.**
   - A second resolved event in the same week adds no second card.
   - Card fields are unchanged.
   - Oldest-first eviction at `confrontationsMax` is unchanged.
   - No draw stream or draw position is added, and the id loop terminates.
   - The generated ids pass the v18 validator after save/reload.
4. **Timing and gates.**
   - The relayed timing for `cba2b674` has every warmed median under 50 ms, with base `000cf974` and the same input hashes.
   - The relayed gates and smoke exit 0.

The review is read-only on code. You may run unit tests, typecheck and lint in the cloud; do not run the full smoke. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
