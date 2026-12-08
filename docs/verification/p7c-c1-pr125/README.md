# P7-C PR C1 (#125): verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/125
- **Branch:** `feat/p7c-c1-action-points`, five commits:
  - `3648acd` feat(core): npc interaction data, state and ruleset 16
  - `cd41a38` feat(simulation): action points and simple npc actions
  - `f82ad74` fix(simulation): advertise npc action only with npcs
  - `d283e53` fix(simulation): order rest recovery and integer action writes
  - `00e8edb` test(e2e): allow fulfillment report test 180 s on slow runs
- **Head:** `00e8edb0d5f0e84c6b043b4a942591ae782cd33f`, tree `9b163c847ceaf14fd832550e6858b7b15d60b3ee`
- **Base:** `main` `4f31c51572b889b0630cf0df0eef57ce7ff08d65`, tree `be983c000db1429967ddd187a25c2629ff3b284b` (merge base = current `origin/main`; branch is up to date)
- **Diff:** 90 files, +1,911/−139
- **Plan:** `docs/superpowers/plans/2026-12-07-p7c-npc-player.md` on `docs/p7-npc-design`, approved at `5b7bae0`; Correction 1 `98d268a`; Correction 2 `71af311`; Correction 3 `00d0a4a`
- **Spec:** `docs/superpowers/specs/2026-12-07-p7c-npc-player-design.md` (`75bee8f`)
- **Tester:** Claude (Orchestrator/Tester). **Date:** 2026-12-08.

## Result at the exact head (Claude, Tester)

`claude-tester/gates-ci-00e8edb.txt`, runner `claude-tester/run-gates-ci-utc.sh` (exports `CI=1` before the smoke). UTC 2026-12-08T14:24:42Z to 15:15:37Z, clean status at start.

| Gate | Exit | Seconds | Result |
|---|---:|---:|---|
| `git diff --check origin/main...HEAD` | 0 | 0 | PASS |
| `npm run lint` | 0 | 24 | PASS |
| `npm run typecheck` | 0 | 43 | PASS |
| `npm run check:architecture` | 0 | 8 | PASS |
| `npm run test:architecture` | 0 | 50 | 154/154 |
| `npm test` | 0 | 136 | 3,765/3,765 (185 files) |
| `npm run build` | 0 | 34 | main JS 191.48 kB gzip, CSS 6.67 kB; first download under 200,000 B (smoke test) |
| `CI=1 npm run test:smoke` | 0 | 2,760 | 474/474 (45.8 min) |

**Required CI (`quality-gate`):** see the PR checks at `00e8edb`. The repo is private on the free plan, so branch protection is not enforced; the merger checks by hand that CI is green at this exact head and the branch is up to date with `main`.

An earlier Claude Tester run at `f82ad74` (`claude-tester/gates-ci-f82ad74.txt`) was stopped by Claude mid-smoke (257 passed, then cut) when Astra round 1 failed and the head had to change. It is kept for the record and is not a result.

The Builder's own exact-head run (`builder/local-drafts/delivery/runner/gates-c1-3c.txt`, `smoke-c1-3c.txt`) also passed: gates 1–7 exit 0, unit 3,765, smoke 474/474 (46.3 min).

## Measurement: End Week tick, 100 NPCs (Claude)

Script `claude-tester/p7c-c1-tick.mjs` (plan Correction 1 item 7). Two difficulty fixtures, 200 warm samples and 10 cold first ticks per case, raw samples in `tick-*/raw.ndjson`, summaries in `tick-*/summary.json` and `tick-*.txt`.

| Case | Base `4f31c51` median | C1 `f82ad74` median | C1 rerun median |
|---|---:|---:|---:|
| normal/plain | 37.25 ms | 47.13 ms | 39.34 ms |
| easy/plain | 38.12 ms | 42.58 ms | 40.03 ms |

C1 adds about 2 ms to the median; the first C1 run was on a loaded machine. Max and cold-first ticks exceed 50 ms on base and head alike (pre-existing, R-026). The owner accepted this and deferred all performance work to one later pass ("Chấp nhận, ghi vào đợt hiệu năng (Recommended)"). `d283e53` and `00e8edb` change only Order rest recovery, integer writes and test timeouts, so the tick was not re-measured.

## Build and test history

1. Step 0 HOLD packet → Correction 1 (owner: "Duyệt cả 8 (Recommended)").
2. RED and GREEN HOLDs 1–8 (fixtures, test placement, forecast, setup rewrite, allowlist, determinism timeout) → owner rulings in `owner-approval-record.md`; Correction 2 moved tests to the right package. Commits `3648acd`, `cd41a38`, `f82ad74`; Builder gates and smoke 474/474 at `f82ad74`; pushed, PR opened.
3. Astra round 1 at `f82ad74`: **FAIL** (P1 Order rest left a recovered NPC unable to work; P2 fractional relationship stats on an accepted save; two P3 notes) → Correction 3 (`00d0a4a`; owner: "Builder sửa cả 2 (Recommended)").
4. HOLD 9: the Builder's patch context guard stopped on `character-life-command.ts` with no write → owner: "Làm tiếp theo luật patch (Recommended)"; retry succeeded.
5. HOLD 10: the 100-NPC import round-trip unit test took 5.7 s against 5 s under the parallel suite → owner: "Tăng timeout test đó (Recommended)" (60,000 ms for that test only) → commit `d283e53`.
6. Astra round 2 at `d283e53`: **PASS**.
7. HOLD 11: full smoke 473/474 at `d283e53`; "fulfillment states match strip and report" hit the 60 s test budget on a slow run (rows present and valid) → owner: "Tăng timeout test đó rồi chạy lại" (180,000 ms for that test only) → commit `00e8edb`; Builder quiet, gates and smoke 474/474, push.
8. Claude Tester at `00e8edb`: all pass (above). Claude checked the `d283e53..00e8edb` diff: one line, `test.setTimeout(180000);`, no setup or assertion change.

## Independent review

| Round | Reviewer | Head | Verdict |
|---|---|---|---|
| 1 | Astra (gpt-6.2-astra, high), thread `mcp:40bda456-52ba-4dbd-9b8e-3659580daac5` | `f82ad74` | FAIL: P1 ×1, P2 ×1, P3 ×2 |
| 2 | Astra, thread `mcp:8d7e8039-f129-48d0-8956-353a9316e034` | `d283e53` | **PASS**: P1 and P2 closed, P3 notes not worse |

Ledgers in `review/astra-review/`, briefs in `review/`. Round 2 does not cover `00e8edb` (one test-timeout line, reviewed by Claude above).

## Builder

Codex gpt-6.1-sol (xhigh), thread `mcp:98133222-5eed-4575-a449-ef34cf933351`, shared runner `_shared/haven-run.cjs`. `builder/local-drafts/` holds the Step 0 packet, every binding plan/spec copy, every brief and Builder reply, runner configs and `delivery/` (RED/GREEN reports, commit messages, every runner phase log and released HOLD file). One file of 200 KiB or more stays local and is listed with its SHA-256 in `builder/LOCAL-ONLY-ARTIFACTS.txt`.

## Approvals

See `owner-approval-record.md`.

## Limits and open items

- Smoke runs on Chromium only, PC layout.
- Astra reviews are read-only and did not rerun the smoke.
- Open for C2 (spec decision, owner to rule): an Order "rest" followed by unassigning the NPC in the same week still applies −15 Stress.
- Load-related test timeouts (HOLD 10, HOLD 11, the 100-NPC determinism test in `f82ad74`) and the End Week tick are logged for the deferred performance pass.
- `SHA256SUMS.txt` covers every file in this folder except itself.
