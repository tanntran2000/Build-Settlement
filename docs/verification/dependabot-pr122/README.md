# Dependabot PR #122 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/122 — "chore(deps): bump the npm-minor-patch group with 6 updates" (author Dependabot). 3 files: `package.json` (+4/−4), `packages/ui/package.json` (+2/−2), `package-lock.json` (+1041/−1737).
- **Tested head:** `3ea70509d04bb6b667bf7a6f7c5905cb1d368deb`, tree `9a08fac85df3c9399a074b491e25e03476c66f2e`.
- **Base:** `main` `73694fdae8c08db7e19f4148131d658c7b248ebb` (PR #120 merge), tree `c21a22858274a0c57945e209d23f0ff1652fa6e0`.
- **Rule:** DEPS-03 WP decision D5 (`docs/superpowers/plans/2026-12-05-deps-03-dependabot.md` on `docs/deps-03` at `1bc55d6`): owner go, scope check, Claude Tester gates 1–7 + full `CI=1` smoke + bundle comparison, Astra review, evidence here, G5. Owner decisions, verbatim, in `owner-approval-record.md`.
- **Tester:** Claude (Orchestrator/Tester), 2026-12-05 UTC. **Reviewer:** Astra 6.2 high priority (round 1 `mcp:f8cd8de8-4918-48a6-86c6-27f1e50674d8`). No Builder: Dependabot wrote the change.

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

## Results at `3ea7050`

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

## HOLD 1 and its release
Astra round 1 found the non-required `claude-review` check fails first because the action rejects bot actors, not only because Dependabot runs cannot read the secret, as DEPS-03 WP "Known, not fixed here" says. Owner, verbatim: "Ghi nhận, đi tiếp". The corrected cause is recorded here; making `claude-review` work on (or skip) Dependabot PRs needs a `.github/` change and is a separate owner decision. `HOLD-1.md`.

## Notes for the owner
- First-download headroom drops from 10,680 B to 6,362 B with this Svelte update.
- Astra P3: Playwright 1.64/1.65 change screen emulation, inert-subtree waits and some accessible names; the full smoke passed. Lint parser updates (svelte-eslint-parser 1.13.0, postcss-selector-parser 7.2.1) can change diagnostics; lint passed with 0 warnings.

## Layout
- `claude-tester/` — Tester script, setup log, quiet record, gate 1–7 + smoke log, bundle comparison (log + JSON), sleep check, scope check, PR checks.
- `review/` — Astra brief, verdict `astra-round1.md` (SHA-256 `64fd10089d7437ec0cbaf83e08673d4cb045dd7269548be8f173c6b7d2ca48eb`), thread export.
- `HOLD-1.md`, `owner-approval-record.md`, `LOCAL-ONLY-ARTIFACTS.txt`.
- `SHA256SUMS.txt` — every file in this folder except itself.
