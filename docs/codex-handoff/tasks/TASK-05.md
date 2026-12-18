# TASK-05 · review · PR #142 · P7-E E2a round 3

- Kind: review (official independent G4 review, protocol v1.3)
- PR: https://github.com/tanntran2000/Build-Settlement/pull/142, branch `feat/p7e-e2a-ntr-week`
- Commit to inspect: `8975226fd3f960b596375a576acec263fcd46045` · tree `f837c758c9c4b284ebe63e7e1d438ab4d3a4336f` (pushed PR head, 2026-12-18T17:20Z)
- Base: `main` `e762c9d0ca3025347f17b38caba02ae9addec0d8`
- Binding plan/spec: `docs/superpowers/plans/2026-12-17-p7e-ntr-route.md` and `docs/superpowers/specs/2026-12-17-p7e-ntr-route-design.md` on `origin/docs/p7-npc-design` at `d9960503` (corrections 11, 13, 14 + scope note, 15)
- Time budget: 90 min
- Output: `docs/codex-handoff/reports/TASK-05.md`

## Context

Earlier rounds: Astra r1 at `1018fdf` FAIL (4 P2 + 1 P3) → correction 14; Astra r2 at `c193d31` FAIL (2 P2) → correction 15; your TASK-01 at `c193d31` reproduced both P2 and found one P3 (direct raw callers), see `reviews/TASK-01.md`. New since `c193d31`: `git diff c193d314 8975226fd3f960b596375a576acec263fcd46045`.

Owner decisions (Tân), verbatim:
- "Duyệt cả 5 theo A (Recommended)" (C11)
- "Sửa ở đầu E2, E1 gửi merge (Recommended)" (C10)
- "Thêm file 14, sửa 2 kỳ vọng (Recommended)" (C13)
- "Sửa cả 5, Astra lần 2 (Recommended)" (C14)
- "Sửa cả 2, Astra lần 3 (Recommended)" (C15)
- Process only: "Tắt game, chạy lần 3 (Recommended)", "Chạy riêng 5 lần (Recommended)", "Để tôi chuyển T3 qua máy TUF để làm mạnh hơn"
- Reviewer: "bỏ astra ở T3 đi cho thay vào đó giao trực tiếp trên cloud"

Results at the head so far:
- Claude Tester (cloud), gates 1–7 at this head: all exit 0; unit 4,532 / 4,532 (209 files); architecture 154 / 154; worktree clean before and after. Supplementary cloud smoke 554 / 554 (Chromium override, not evidence).
- Builder (TUF, shared runner): gates 7/7 exit 0; timing r2 S1 median 22.674 ms (p95 25.512), S12 median 29.208 ms (p95 31.684), cap 50 ms; S1/S12 result hashes equal the cloud A/B run (C15 does not change End Week). TUF smoke and first-download size: in the Builder's evidence branch `evidence/p7e-e2a-c15-tuf` once pushed; not needed for this code review.
- Required CI at this head: running (Quality Gate CI run 50348077409).

## Checks

1. C15.1: a successful `ANSWER_REFUSAL` force that closes the route gate clears `planned` and `choice` on the detached NPC before final validation, through the shared helper (no copy of the C14.1 logic). Test `C15_F1` must fail at `c193d31` (not vacuous).
2. C15.2: `recordsToSession` recovers a stored v18 NPC with an incompatible part on a detached copy before the strict list check; source records unchanged; a second malformed field still rejects (LAW-06). The test must fail at `c193d31`.
3. C15.3 sweep: no third route that changes a gate input (affection, attraction, household status, residence) without cleanup, and no third v18 load path without recovery. Re-use your TASK-01 tables; mark only what changed.
4. TASK-01 P3 (direct raw callers `packages/ui/src/character-life-session.ts:51`, `packages/ui/src/world-npc-session.ts:14`): Claude confirmed at `8975226` that both reject a raw v18 object with an incompatible part, while the decoder path recovers and loads; the only product caller passes decoder results. Weigh it: P3 to record, or a blocker? A fix would add UI paths outside the 21; that needs Tân, so do not ask the Builder for it.
5. Regression of C14: items 1–5 still hold; no-route contract still byte-identical to the `p7e-e2-main-baseline.json` oracle.
6. Scope: exactly the 21 paths of C15 (list: `git diff --name-only e762c9d0 8975226fd3f960b596375a576acec263fcd46045`); no dependency, `.github`, timeout, threshold or CI change; nothing from E2b.
7. Determinism: no new salt, save key or catalog field beyond C14.

Probe note: `mainFixture('hall-39', n)` sits one point under the route gate (bond 39 < 40). Raise affection/attraction (see `fixture()` in `npc-ntr-c14.test.ts`) before placing a plan, or every plan fails validation for an unrelated reason.

Read-only on code. You may run unit tests and typecheck in the cloud; do not run the full smoke (not evidence). Report P1/P2/P3 with `file:line`, reproduction and fix. Last line `VERDICT: PASS` or `VERDICT: FAIL`.
