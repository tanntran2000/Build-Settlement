# DEPS-03 PR #120 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/120 — add `.github/dependabot.yml`: weekly grouped version updates for npm (minor + patch in one PR, majors ignored, 7-day cooldown, at most 1 open) and GitHub Actions (one grouped PR, at most 1 open). 1 file, +35.
- **Tested head:** `55b1985c09a33e5c7fbbd19202f88b6987b9f187`, tree `c21a22858274a0c57945e209d23f0ff1652fa6e0`.
- **Base:** `main` `96e9432ef18ebcdc5f74a0fdb0eb6f0562646be4` (PR #119 merge), tree `42107c45ce922aa6494403103b51d64301ace0fe`.
- **WP:** `docs/superpowers/plans/2026-12-05-deps-03-dependabot.md` on `docs/deps-03` at `1bc55d6` (SHA-256 `c5ab59c36208be484d3240fffcd30001ac0adbcb8274673547094f0a7d8be970`); dry run `docs/verification/deps-03-dryrun/`. Owner decisions, verbatim, in `owner-approval-record.md`.
- **Tester:** Claude (Orchestrator/Tester), 2026-12-05. **Builder:** Codex Sol 6.1 xhigh priority (T3 thread `mcp:89d679f7-7b59-4ec8-ba18-c18d8a0183f1`). **Reviewer:** Astra 6.2 high priority (round 1 `mcp:1bf220c6-d855-49f5-952c-2371888e05b8`).

## Results at `55b1985`

| Check | Who | Result |
|---|---|---|
| Gate 1 `git diff --check origin/main...HEAD` | Claude | exit 0 |
| Gate 2 `npm run lint` | Claude | exit 0 |
| Gate 3 `npm run typecheck` | Claude | exit 0 |
| Gate 4 `npm run check:architecture` | Claude | exit 0 |
| Gate 5 `npm run test:architecture` | Claude | exit 0, 154/154 |
| Gate 6 `npm test` | Claude | exit 0, 3,719/3,719 tests, 179 files |
| Gate 7 `npm run build` | Claude | exit 0 |
| `CI=1 npm run test:smoke` | Claude | exit 0, 473/473, 40.4 min |
| Host sleep check | Claude | 0 Kernel-Power / Power-Troubleshooter events in 15:57:13Z–16:41:29Z |
| Repository settings (read only) | Claude | Dependabot alerts on (HTTP 204), security updates on (`enabled: true, paused: false`), 0 open alerts (`claude-tester/repo-settings-check.txt`) |
| Patch, blob, tree, commit checks | Builder | patch SHA-256 as the WP; blob `1ca071bd…`; tree `c21a228…`; committed blob SHA-256 `2e377ca4…`, 0 CR bytes; diff 1 file +35 |
| Gates 1–7 + full smoke | Builder | 19 runner phases exit 0; 3,719 unit, 154 architecture; smoke 473/473, 39.0 min; remote equals the tested head |
| Required CI | GitHub | **quality-gate success**, run 47538845039 (job 145732294116; audit pass, smoke 473 passed in 25.4 min); claude-review success, run 47538844949 |
| Independent review | Astra | **round 1 PASS**, 0 P1/P2: one added file, blob and tree as the WP; valid Dependabot v2; D1–D3 checked against GitHub's options reference (ignore update-types and cooldown affect version updates only; groups; limits; schedule and IANA zone; prefixes); `quality-gate` unchanged, no auto-merge; 27/27 Builder checksums OK. 3 P3 notes, below. |

Claude run: quiet record mean CPU 5.2 % (rule mean ≤ 15 %, ports 4173/4174 free, `claude-tester/quiet-machine-before-55b1985.txt`); gates + smoke 15:57:13–16:41:29Z on a clean tree. No bundle comparison: the change is a CI config file that no code, test or build reads (WP step 5). Astra (read-only) ran in parallel and ran no build or test.

## Astra P3 notes
- D4 happened early: the owner turned on Dependabot alerts and security updates before the merge (the WP said after G6). Harmless; recorded here and in `owner-approval-record.md`.
- The Builder ran the standalone `git diff --stat` after the commit, not before; the pre-commit blob and path checks and the commit output already showed the same single file, +35.
- The WP's known issue is confirmed: `claude-review` reads `secrets.CLAUDE_CODE_OAUTH_TOKEN`, which Dependabot-triggered runs cannot read, so it will fail on Dependabot PRs; `quality-gate` needs no secret. Not changed here.

No HOLD in this WP.

## Layout
- `builder/` — Builder brief, WP copy, thread export, `delivery/` (runner logs, `runner-exits.json`, own `SHA256SUMS.txt`; `red/` holds Claude's dry-run file and patch).
- `claude-tester/` — the Claude Tester script, quiet record, gate 1–7 + smoke log, power-event check, repository settings check.
- `review/` — Astra brief, verdict `astra-review/astra-round1.md` (SHA-256 `3df2bb9312079b5ae0805c9fd1d4d5b9f0e72b070dfe3f259b90c6032ca95287`), thread export.
- `owner-approval-record.md` — every owner decision, verbatim.
- `SHA256SUMS.txt` — every file in this folder except itself.
