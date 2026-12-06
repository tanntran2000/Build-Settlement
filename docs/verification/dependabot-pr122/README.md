# Dependabot PR #122 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/122 — "chore(deps): bump the npm-minor-patch group with 6 updates" (author Dependabot). 3 files: `package.json` (+4/−4), `packages/ui/package.json` (+2/−2), `package-lock.json` (+1041/−1737).
- **Tested head:** `3ea70509d04bb6b667bf7a6f7c5905cb1d368deb`, tree `9a08fac85df3c9399a074b491e25e03476c66f2e`.
- **Base:** `main` `73694fdae8c08db7e19f4148131d658c7b248ebb` (PR #120 merge), tree `c21a22858274a0c57945e209d23f0ff1652fa6e0`.
- **Rule:** DEPS-03 WP decision D5 (`docs/superpowers/plans/2026-12-05-deps-03-dependabot.md` on `docs/deps-03` at `1bc55d6`): owner go, scope check, Claude Tester gates 1–7 + full `CI=1` smoke + bundle comparison, Astra review, evidence here, G5. Owner decisions, verbatim, in `owner-approval-record.md`.
- **Tester:** Claude (Orchestrator/Tester), run 1 2026-12-05 UTC, re-run 2 2026-12-06 UTC (HOLD 2). **Reviewer:** Astra 6.2 high priority (round 1 `mcp:f8cd8de8-4918-48a6-86c6-27f1e50674d8`, round 2 `mcp:814e5769-40b2-4b93-bbaf-0cd79a6320ec`, round 3 `mcp:bdca0d37-d075-4ece-86fa-c907c81ba616`, round 4 `mcp:2e13923e-d0aa-4d1a-9595-a82311a16c93`, round 5 `mcp:64ce409f-0ebf-4e32-9301-ca5e910132d0`). No Builder: Dependabot wrote the change.

## Direct updates (all minor or patch)

| Package | Where | Before → after |
|---|---|---|
| @playwright/test | root | ^1.63.0 → ^1.65.1 |
| @types/node | root | ^26.6.3 → ^26.6.11 |
| eslint-plugin-svelte | root | 3.23.1 → 3.24.1 |
| svelte-check | root | ^4.7.6 → ^4.7.8 |
| svelte | packages/ui | ^5.0.0 → ^5.59.2 (locked 5.57.1 → 5.59.2) |
| vite | packages/ui | 6.4.5 → 6.4.6 (security fix) |

Lockfile side effects (all checked): 28 entries added, 61 removed, 11 external versions changed. esbuild 0.25.12 and vite move from `packages/ui/node_modules` to the root; vitest 4.1.12's nested vite 8.3.4 (with rolldown, lightningcss, @oxc-project/types) is gone and vitest now uses the root vite 6.4.6, inside its declared range `^6.0.0 || ^7.0.0 || ^8.0.0`; svelte pulls devalue 5.9.4 → 6.0.4 (no Haven code uses devalue). Every external entry resolves from registry.npmjs.org with an integrity hash; install scripts only on esbuild and fsevents, as on main. `claude-tester/scope-check-3ea7050.txt`.

## Results at `3ea7050`, run 1 (2026-12-05)

| Check | Who | Result |
|---|---|---|
| Setup: `npm ci`, `npx playwright install chromium` (Playwright 1.65.1) | Claude | exit 0 each (`setup-3ea7050.txt`; npm's allow-scripts notice on esbuild's existing postinstall) |
| Gate 1 `git diff --check origin/main...HEAD` | Claude | exit 0 |
| Gate 2 `npm run lint` | Claude | exit 0 |
| Gate 3 `npm run typecheck` | Claude | exit 0 |
| Gate 4 `npm run check:architecture` | Claude | exit 0 |
| Gate 5 `npm run test:architecture` | Claude | exit 0, 154/154 |
| Gate 6 `npm test` | Claude | exit 0, 3,719/3,719 tests, 179 files |
| Gate 7 `npm run build` | Claude | exit 0 |
| `CI=1 npm run test:smoke` | Claude | exit 0, 473/473, 38.8 min (incl. the first-download budget test) |
| Bundle comparison, main `73694fd` vs head | Claude | first download (index.html module script + stylesheet, gzip) **189,320 → 193,638 B (+4,318)**, budget < 200,000 B: pass, 6,362 B left. All 16 JS + CSS files: 214,618 → 218,941 B (+4,323). The CSS is identical; the change is in the entry JS (182,646 → 186,964 B), from the Svelte runtime/compiler update. |
| Host sleep check | Claude | 0 Kernel-Power / Power-Troubleshooter events in 18:20:17Z–19:03:27Z |
| Required CI | GitHub | **quality-gate success**, run 47545018362 (audit pass attempt 1/3, 3,719 unit, 473 smoke) |
| `claude-review` (not required) | GitHub | **fail**, run 47545018415: the action refuses the bot actor ("Workflow initiated by non-human actor: dependabot … Add bot to allowed_bots"), before it would use the secret, which is also empty on Dependabot runs. See HOLD 1. |
| Independent review | Astra | round 1 **FAIL → HOLD 1**: one P1 on the `claude-review` cause only (the WP named only the missing secret); no P2; scope, lockfile, release notes and compatibility passed. Released by the owner. |

Claude run: quiet record mean CPU 10 % (rule mean ≤ 15 %, ports 4173/4174 free); gates + smoke 18:20:17–19:02:40Z on a clean tree. Astra (read-only, git objects only) ran in parallel with no build or test.

## Re-run 2 at `3ea7050` (2026-12-06, HOLD 2)

Same head and tree, same steps (`claude-tester/tester-run-r2.sh`), with the gate runner `claude-tester/run-gates-ci-utc.sh`, which prints UTC start and end, exit code and seconds for every command. Run 1's files are kept unchanged; re-run 2's files end in `-r2`. Quiet record: mean CPU 7 %, ports free.

| Check | UTC start → end | Result |
|---|---|---|
| Setup: `npm ci`, `npx playwright install chromium` (Playwright 1.65.1) | → 02:41:46Z | exit 0 each (`setup-3ea7050-r2.txt`) |
| Gate 1 `git diff --check origin/main...HEAD` | 02:43:31Z → 02:43:31Z | exit 0 |
| Gate 2 `npm run lint` | 02:43:31Z → 02:43:44Z | exit 0 |
| Gate 3 `npm run typecheck` | 02:43:44Z → 02:44:32Z | exit 0 |
| Gate 4 `npm run check:architecture` | 02:44:32Z → 02:44:44Z | exit 0 |
| Gate 5 `npm run test:architecture` | 02:44:44Z → 02:45:25Z | exit 0, 154/154 |
| Gate 6 `npm test` | 02:45:25Z → 02:46:42Z | exit 0, 3,719/3,719 tests, 179 files |
| Gate 7 `npm run build` | 02:46:42Z → 02:47:10Z | exit 0 |
| `CI=1 npm run test:smoke` | 02:47:10Z → 03:27:31Z | exit 0, 473/473, 40.1 min |
| Bundle comparison, main `73694fd` vs head, script `claude-tester/compare-bundles.mjs` | 03:27:31Z → | first download **189,320 → 193,638 B (+4,318)**, all 16 JS + CSS 214,618 → 218,941 B: same as run 1 |
| Host sleep check | 02:43:30Z → 03:28:18Z | 0 Kernel-Power / Power-Troubleshooter events |
| PR checks at the head (`pr-checks-3ea7050-r2.txt`) | | quality-gate pass (run 47545018362), claude-review fail (run 47545018415, HOLD 1) |

Scripts committed with the evidence: `compare-bundles.mjs` (SHA-256 `d9e7ed34ad55cdd00a860694784f88936e41b7bb1ec70a44319ff01145950f0e`; last changed 2026-12-05T01:31:07Z, before run 1's comparison at 19:02:40Z, so run 1 used this same file), `run-gates-ci.sh` (run 1's gate runner, unchanged), `run-gates-ci-utc.sh` (re-run 2's gate runner).

## HOLD 2 and its release
Astra round 2 (same head) closed round 1's P1 and found two §6 evidence gaps: the bundle comparison script was not committed, and the gate log had no UTC time per command. Owner, verbatim: "A: test lại có giờ". Fix: commit the script and re-run the Tester at the same head with per-command UTC times (above). `HOLD-2.md`, `review/astra-round2.md` (SHA-256 `8be53dc102be97fc84c68c6408ec4d91f93033b97e0d26d1ececc4946221b792`).

## HOLD 3 and its release
Astra round 3 (same head, evidence `3dabeb1`) confirmed both HOLD 2 gaps closed and re-verified all results and 31/31 hashes. Its only P1: the live PR body still linked evidence `187b8f7` and lacked the HOLD 2 quote (AGENTS.md §6.3). Owner, verbatim: "Duyệt sửa body". The body's verification section was updated to this evidence and every owner decision (read back from GitHub after the first update, when it pointed to `3dabeb1`: `claude-tester/pr122-body-after-hold3.md`, Haven section only since HOLD 4; the body was refreshed again to later evidence commits). `HOLD-3.md`, `review/astra-round3.md` (SHA-256 `a3ac3b5d117134651748c39b23c1a9f6c88457827e08fd1e7f3682fd0915e461`).

## HOLD 4 and its release
Astra round 4 (evidence `deaad8b`) confirmed round 3's P1 closed (live body links `deaad8b`, 36/36, all seven owner decisions) and found one P1: `claude-tester/pr122-body-after-hold3.md`, as committed in `deaad8b`, was a full copy of the PR body, including Dependabot's upstream release notes with third-party contributor credits (AGENTS.md §6.6). Owner, verbatim: "Duyệt sửa bản sao". The file now keeps only the Haven verification section; the omitted Dependabot text (51,731 bytes) is identified by its SHA-256 `c548428430df8005b4e3a2461128d85b58ea402ac127ce1632a800ea63f4ad6d`, which equals the same bytes in the live PR body checked on 2026-12-06. The earlier full copy remains in git history at `deaad8b` (no force-push). `HOLD-4.md`, `review/astra-round4.md` (SHA-256 `532ec69e7a02b409c02a84ac189baec3c0ed336c198f04b2a9ab4151e022a379`).

## Astra round 5: PASS
Astra 6.2 high round 5 (thread `mcp:64ce409f-0ebf-4e32-9301-ca5e910132d0`, same head `3ea7050`, evidence `4535d58`): **VERDICT: PASS**, no P1 or P2. Round 4's P1 is closed: the trimmed body copy keeps only the Haven section; the omitted 51,731 bytes match the live PR body byte for byte (SHA-256 `c548428430df8005b4e3a2461128d85b58ea402ac127ce1632a800ea63f4ad6d`); no third-party handles, profile links, emails or secrets in the 41 evidence files; 40/40 hashes; the live PR body pins `4535d58` and quotes all eight owner decisions in order; checks unchanged. `review/astra-round5.md` (SHA-256 `2b9dc8fbdda01002d1d818825af2bc6ddee66304c04e4f3feac11f8a64ca0ae6`).

## HOLD 1 and its release
Astra round 1 found the non-required `claude-review` check fails first because the action rejects bot actors, not only because Dependabot runs cannot read the secret, as DEPS-03 WP "Known, not fixed here" says. Owner, verbatim: "Ghi nhận, đi tiếp". The corrected cause is recorded here; making `claude-review` work on (or skip) Dependabot PRs needs a `.github/` change and is a separate owner decision. `HOLD-1.md`.

## Notes for the owner
- First-download headroom drops from 10,680 B to 6,362 B with this Svelte update.
- Astra P3: Playwright 1.64/1.65 change screen emulation, inert-subtree waits and some accessible names; the full smoke passed. Lint parser updates (svelte-eslint-parser 1.13.0, postcss-selector-parser 7.2.1) can change diagnostics; lint passed with 0 warnings.

## Layout
- `claude-tester/` — run 1 and re-run 2 (`-r2`): Tester scripts, gate runners, bundle comparison script, setup logs, quiet records, gate 1–7 + smoke logs, bundle comparisons (log + JSON), sleep checks, scope check, PR checks.
- `review/` — Astra briefs, verdicts `astra-round1.md` (SHA-256 `64fd10089d7437ec0cbaf83e08673d4cb045dd7269548be8f173c6b7d2ca48eb`), `astra-round2.md`, `astra-round3.md`, `astra-round4.md` and `astra-round5.md` (PASS), thread exports.
- `HOLD-1.md`, `HOLD-2.md`, `HOLD-3.md`, `HOLD-4.md`, `owner-approval-record.md`, `LOCAL-ONLY-ARTIFACTS.txt`.
- `SHA256SUMS.txt` — every file in this folder except itself.
