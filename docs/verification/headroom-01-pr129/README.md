# HEADROOM-01 PR #129: verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/129
- **Branch:** `feat/headroom-01-report-on-demand`, three commits:
  - `380834d` feat(ui): load the week report on first open
  - `637e91d` fix(ui): keep base focus when the report opens from the city
  - `83b409a` test(e2e): wait for the lazy report before reading it
- **Head:** `83b409a0aec21b1e4501a2ff71b5e33678da5e3a`, tree `fc7fa60deca3c1dcf247f3d8cda1bbb4e4319a69`
- **Base:** `main` `ca6afd9410df451b68a6904d62a14ff9e5c6b85d`, tree `5ee600386e3f92b593e396980b17987d97cb63dc` (current `origin/main`; branch is up to date)
- **Diff:** 12 files, +225/−41, all inside the WP path list (Correction 1 item 4 + Correction 7)
- **WP:** `docs/superpowers/plans/2026-12-11-headroom-01-report-on-demand.md` on `docs/headroom-01`: G1 `b45a9ff`; Corrections 1 `88d19e9`, 2 `15b2e33`, 3 `a17d396`, 4 `c6435e6`, 5 `17e0fcb`, 6 `b7e9701`, 7 `4a40db9`
- **Tester:** Claude (Orchestrator/Tester). **Date:** 2026-12-12.

## Result at the exact head (Claude, Tester)

Gates: `claude-tester/gates-ci-83b409a.txt`, runner `claude-tester/run-gates-ci-utc.sh` (exports `CI=1` before the smoke). UTC 2026-12-12T04:31:27Z–05:23:44Z, clean status at start.

| Gate | Exit | Seconds | Result |
|---|---:|---:|---|
| `git diff --check origin/main...HEAD` | 0 | 0 | PASS |
| `npm run lint` | 0 | 50 | PASS |
| `npm run typecheck` | 0 | 70 | PASS |
| `npm run check:architecture` | 0 | 10 | PASS |
| `npm run test:architecture` | 0 | 76 | 154/154 |
| `npm test` | 0 | 127 | 3,876/3,876 (188 files) |
| `npm run build` | 0 | 32 | main JS 183.16 kB gzip |
| `CI=1 npm run test:smoke` | 0 | 2,770 | **504/504 (46.0 min)** |

No re-run.

**Required CI (`quality-gate`):** run [48930873517](https://github.com/tanntran2000/Build-Settlement/actions/runs/48930873517) at `83b409a`: success (04:28:06Z–04:56:19Z), smoke 504 passed (25.1 min). The repo is private on the free plan, so branch protection is not enforced; the merger checks by hand that CI is green at this exact head and the branch is up to date with `main`.

The earlier required CI run [48919582911](https://github.com/tanntran2000/Build-Settlement/actions/runs/48919582911) at `637e91d` **failed**: smoke 502/504, `tests/e2e/household.spec.ts:23` at 1280 and 1600 px via `character-life-navigation.helpers.ts:377`. Cause: `expectReport()` read the report before the lazy chunk mounted. Fixed by `83b409a` under Correction 7. The full log (314 KB) stays local (`builder/LOCAL-ONLY-ARTIFACTS.txt`).

A Claude Tester run at `637e91d` passed gates 1–7 and was stopped during the smoke because the CI failure made the head stale. Its log (270 KB) is local-only.

The Builder's own exact-head run at `83b409a` (`builder/local-drafts/delivery/GREEN-REPORT.md`, runner logs `builder/local-drafts/delivery/runner/ci1-*.txt`) also passed: gates 1–7 exit 0, unit 3,876, architecture 154, smoke 504/504 (47.7 min), plus 153 targeted browser cases.

## Measurement: first download

`tests/e2e/first-download.spec.ts`, cap **200,000 B** gzip (owner quote 3; it was 200,250 B after P7-C C3).

| Head | First download (gzip) | Source |
|---|---:|---|
| `ca6afd9` (base) | 200,123 B | Builder Step 0 / RED measurement |
| `637e91d` | 189,032 B | `builder/local-drafts/delivery/first-download-green4-pushed-head.json` |
| `83b409a` | **189,023 B** (10,977 B under the cap; 11,100 B saved) | `builder/local-drafts/delivery/first-download-ci1-pushed-head.json`; the test passes in the Tester smoke |

## Build and test history

1. Step 0 → HOLD 1 → Correction 1 (quotes 6–9).
2. RED → HOLD 2 → Correction 2 (quotes 10–11); file-reading HOLD → Correction 3 (quotes 12–14).
3. Claude dry-run of RED at base `ca6afd9` (`builder/local-drafts/claude-dryrun/dryrun-ca6afd9.txt`): 7 failed / 2 passed, at the predicted lines.
4. GREEN HOLD 3 (H005 counted the Vite modulepreload and the import as two requests) → Correction 4.
5. GREEN HOLD 4 (home-robbery focus) → Correction 5; HOLD 5 (Open Report in the hidden City destination lost focus) → Correction 6. Commits `380834d`, `637e91d`; PR opened.
6. Astra round 1 at `637e91d`: PASS.
7. Required CI at `637e91d` failed (above) → Correction 7 → `83b409a`.
8. Astra round 2 at `83b409a`: PASS. Claude Tester at `83b409a`: gates 1–7 and smoke pass. CI green.

HOLD records: `builder/local-drafts/delivery/runner/HOLD-1…5-*-released.txt`.

## Independent review

| Round | Reviewer | Head | Verdict |
|---|---|---|---|
| 1 | Astra (gpt-6.2-astra, high), thread `mcp:76f82b4a-11e2-4174-9200-133007efbaa9` | `637e91d` | **PASS**: no P1; P2 ×1, P3 ×2 |
| 2 | Astra, thread `mcp:04ebfd41-f631-4530-a9f7-00288bfd06da` | `83b409a` | **PASS**: no P1; P2 ×1, P3 ×2 |

Reports in `review/astra-review/` (SHA-256: r1 `39256d39…8b3c4e`, r2 `0f6ef269…0c0746`), briefs in `review/`.

Round 1 P2 (ledger sampled before mount) and the round 1 ledger P3 are closed by `83b409a` (round 2 confirms). Open notes, carried to the playtest risk register as a test follow-up (not fixed here, outside the 12 approved paths):
- P2: `character-life-navigation-accessibility.spec.ts:21–23` and `:318–320` can enumerate report disclosures before the lazy report mounts.
- P3: the urgent-letter layout check `ledger.spec.ts:128–135` can measure the loading state.
- P3: no test opens a modal or advances a week while the report load is held.

## Builder

Codex gpt-6.1-sol (xhigh), thread `mcp:98133222-5eed-4575-a449-ef34cf933351`, shared runner `_shared/haven-run.cjs`. `builder/local-drafts/` holds the Step 0 packet, binding WP copies, every brief and Builder reply, runner configs and `delivery/` (RED/GREEN reports, HOLD records, commit messages, runner phase logs, measurements). Files of 200 KiB or more, build output maps, and one runner log that contains a git author email (personal data) stay local and are listed with their SHA-256 in `builder/LOCAL-ONLY-ARTIFACTS.txt`.

## Approvals

See `owner-approval-record.md`.

## Limits and open items

- Smoke runs on Chromium only, PC layout.
- Astra reviews are read-only and did not rerun the smoke.
- The test follow-up above is not in this PR.
