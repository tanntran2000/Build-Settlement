# P7-C PR C3 (#127): verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/127
- **Branch:** `feat/p7c-c3-ui`, three commits:
  - `61ea18c` feat(ui): npc actions panel, refusal and request cards
  - `749ee1b` test(e2e): update player work copy pins
  - `e0cfcd5` fix(simulation,ui): reuse checked ids; Astra r1 P2
- **Head:** `e0cfcd5f9de16131b82af63aa49c3ba90d79da8e`, tree `d24bf286f024008872f03b86c1832f5139171f2e`
- **Base:** `main` `b4f9e6e5b5c7d46f6d765125cc9c9dd0325e2de0`, tree `aeabeef4fca59dca8658ced730deaa58feffe3e8` (merge base = current `origin/main`; branch is up to date)
- **Diff:** 21 files, +720/−91, all inside the C3 allowlist (plan File allowlist + Corrections 10–12)
- **Plan:** `docs/superpowers/plans/2026-12-07-p7c-npc-player.md` on `docs/p7-npc-design`; C3 corrections: 10 `addc2c6`, 11 `ba03ad8`, 12 `b440b2f`
- **Spec:** `docs/superpowers/specs/2026-12-07-p7c-npc-player-design.md` (`75bee8f`)
- **Tester:** Claude (Orchestrator/Tester). **Date:** 2026-12-11.

## Result at the exact head (Claude, Tester)

Gates: `claude-tester/gates-ci-e0cfcd5.txt`, runner `claude-tester/run-gates-ci-utc.sh` (exports `CI=1` before the smoke). UTC 2026-12-11T06:04:27Z–06:52:13Z, clean status at start.

| Gate | Exit | Seconds | Result |
|---|---:|---:|---|
| `git diff --check origin/main...HEAD` | 0 | 0 | PASS |
| `npm run lint` | 0 | 17 | PASS |
| `npm run typecheck` | 0 | 62 | PASS |
| `npm run check:architecture` | 0 | 10 | PASS |
| `npm run test:architecture` | 0 | 48 | 154/154 |
| `npm test` | 0 | 115 | 3,876/3,876 (188 files) |
| `npm run build` | 0 | 27 | main JS 193.48 kB gzip |
| `CI=1 npm run test:smoke` | 0 | 2,586 | **499/499 (42.9 min)** |

No re-run.

**Required CI (`quality-gate`):** run [48725013250](https://github.com/tanntran2000/Build-Settlement/actions/runs/48725013250) at `e0cfcd5`: success (06:01:08Z–06:26:43Z). The repo is private on the free plan, so branch protection is not enforced; the merger checks by hand that CI is green at this exact head and the branch is up to date with `main`.

An earlier Claude Tester run at `749ee1b` (`claude-tester/gates-ci-749ee1b-STOPPED-astra-r1.txt`) passed gates 1–7 and was stopped during the smoke when Astra round 1 failed, because its result would be stale.

The Builder's own exact-head run at `e0cfcd5` (`builder/local-drafts/delivery/ASTRA-FIX1-REPORT.md`, runner logs in `builder/local-drafts/delivery/runner/`) also passed: gates 1–7 exit 0, unit 3,876, architecture 154, smoke 499/499 (43.8 min).

## Measurement: first download

`tests/e2e/first-download.spec.ts`. The budget was 200,000 B gzip; after Astra round 1 the owner set it to 200,250 B (Correction 12 item 3, quote 11 in `owner-approval-record.md`). The test keeps its strict comparison.

| Head | First download (gzip) | Source |
|---|---:|---|
| `b4f9e6e` (base) | 198,142 B | Builder Step 0 base measurement |
| `749ee1b` | 199,993 B | Builder GREEN report (fresh base re-measure 199,995 B) |
| working fix before the cap change | 200,123 B (over 200,000 B) | `builder/local-drafts/ASTRA-FIX1-BUDGET-HOLD.md` |
| `e0cfcd5` | 200,126 B (124 B under 200,250 B) | Builder `astra1-head-size`; the test passes in the Tester smoke |

What the extra bytes buy: the P1 checked-value reuse in both dispatchers and the four P2 accessibility fixes. A separate headroom WP runs before P7-D (Correction 11 item 3).

## Build and test history

1. Step 0 → Correction 10 (owner: "Ok bắt đầu C3 đi", "Duyệt cả 5 theo A (Recommended)").
2. RED written by the Builder; Claude dry-ran it at base `b4f9e6e` (`builder/local-drafts/claude-dryrun/`). A016 fixture fix → Correction 11 item 1.
3. GREEN HOLDs 1–3: E06/E07 oracles, counter contrast, two stale copy pins → Correction 11. Commits `61ea18c`, `749ee1b`; smoke 499/499; PR opened.
4. Astra round 1 at `749ee1b`: **FAIL** (P1: dispatchers re-read raw command fields after the guard; P2 ×4).
5. Fix C3.3 with HOLDs 4–6 (20th file for the regression block, first-download cap, E08 contradiction) → Correction 12 → `e0cfcd5`.
6. Astra round 2 at `e0cfcd5`: **PASS**.
7. Claude Tester at `e0cfcd5`: gates 1–7 and smoke pass. CI green.

## Independent review

| Round | Reviewer | Head | Verdict |
|---|---|---|---|
| 1 | Astra (gpt-6.2-astra, high), thread `mcp:dcae2e51-abd2-42da-b1d4-82a63f7f70af` | `749ee1b` | FAIL: P1 ×1, P2 ×4 |
| 2 | Astra, thread `mcp:ebbae5da-dd4c-43ae-b59b-3d0993f5f123` | `e0cfcd5` | **PASS**: no P1/P2; two P3 notes |

Reports in `review/astra-review/` (SHA-256: r1 `13cd1dc4…bb3e49`, r2 `1d8cc1f8…1cea5`), briefs in `review/`.

Round 2 P3 notes, carried to the playtest risk register (not fixed here):
- Some denied UI rows in `npc-actions-view.test.ts` assert the message alone, not the full dispatcher error.
- The inherited Renew/Lifelong buttons in `HouseholdNotice.svelte` can look available for an NPC with a pending refusal; the simulation rejects the answer (`household-week.ts:111–112`), so state stays correct.

## Builder

Codex gpt-6.1-sol (xhigh), thread `mcp:98133222-5eed-4575-a449-ef34cf933351`, shared runner `_shared/haven-run.cjs`. `builder/local-drafts/` holds the Step 0 packet, binding plan/spec copies, every brief and Builder reply, runner configs and `delivery/` (RED/GREEN/fix reports, HOLD records, commit messages, runner phase logs). Files of 200 KiB or more, and screenshots and traces, stay local and are listed with their SHA-256 in `builder/LOCAL-ONLY-ARTIFACTS.txt`.

## Approvals

See `owner-approval-record.md`.

## Limits and open items

- Smoke runs on Chromium only, PC layout.
- Astra reviews are read-only and did not rerun the smoke.
- First-download headroom is 124 B; the headroom WP comes before P7-D.
