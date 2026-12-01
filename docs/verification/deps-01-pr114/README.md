# DEPS-01 PR #114 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/114 — `chore(deps): bump cross-spawn to 7.1.2 for GHSA-ghv9-86vm-4v8m`. Lockfile only: the `node_modules/cross-spawn` entry moves from 7.0.6 to 7.1.2 (`version`, `resolved`, `integrity`).
- **Tested head:** `34db76e2e20773d311e8976fbf29a429a62159d4`, tree `2445212c0a56a456802535ad4970924eebe7891d`.
- **Base:** `main` `3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9`. 1 commit, 1 file (`package-lock.json`, +3/−3).
- **Work package:** `docs/superpowers/plans/2026-12-01-deps-01-cross-spawn.md` on `docs/deps-01` (`9f61335`).
- **Why:** GHSA-ghv9-86vm-4v8m (critical, `>=7.0.0 <7.1.0`, published 2026-12-01T02:58Z) fails the required `npm audit` step on `main` and every PR (first seen on PR #113, run 46601272396). `cross-spawn` is dev-only, via `eslint` 10.12.0 (`^7.0.6`).
- **Tester:** Claude (Orchestrator/Tester), 2026-12-01. **Builder:** Codex Sol 6.1 xhigh (T3 thread `mcp:fda26039-f2f5-4dfd-a838-757e49f8374a`). **Reviewer:** Astra 6.2 high (T3 thread `mcp:7405157a-f9e6-4a7f-8ff2-3048f60ae5ab`).

## Results at `34db76e`

| Check | Who | Result |
|---|---|---|
| Gate 1 `git diff --check origin/main...HEAD` | Claude | exit 0 |
| Gate 2 `npm run lint` | Claude | exit 0 |
| Gate 3 `npm run typecheck` | Claude | exit 0 |
| Gate 4 `npm run check:architecture` | Claude | exit 0 |
| Gate 5 `npm run test:architecture` | Claude | exit 0, 154/154 |
| Gate 6 `npm test` | Claude | exit 0, 3,618/3,618 tests, 169 files |
| Gate 7 `npm run build` | Claude | exit 0 |
| `CI=1 npm run test:smoke` | Claude | exit 0, 459/459 first run, 42.0 min |
| Bundle comparison | Claude | same head built with this lockfile and with `main`'s lockfile: byte-identical (`diff -r` exit 0); JS+CSS gzip −9 197,405 B both |
| `npm audit --audit-level=moderate` | Builder | exit 0, 0 vulnerabilities |
| Gates 1–7 + smoke | Builder | gates 1–7 exit 0 (3,618 unit); smoke 459/459, 42.9 min (`builder/delivery/redo/smoke-rerun/`) |
| Required CI at this head | GitHub | quality-gate run 46646697511 **success** (smoke 459 passed); claude-review run 46646697590 success |
| Independent review | Astra | round 1 **PASS**, 0 findings (`review/astra-review/astra-round1.md`) |

Claude run: 2026-12-01 12:30:59–13:19:42Z, clean tree before and after, ports 4173/4174 free, keep-awake on (`claude-tester/quiet-machine-before-34db76e.txt`). Astra (read-only, git objects only) ran in parallel. No re-run was needed.

## Builder HOLD history (all before any push)

1. HOLD 1: local commit `829e7ef` stored the whole lockfile with CRLF and a truncated subject → "Cho làm lại" → redo commit `34db76e` (3+/3−, LF, full subject).
2. HOLD 2: the laptop slept 09:31:50Z–10:38:17Z during the smoke → "Chạy lại smoke".
3. HOLD 3: smoke re-run 459/459 passed, but the Windows event query failed; Claude's read-only check found 0 power events in the smoke window (`claude-tester/claude-sleep-check.txt`) → "Cho so bundle, push".
4. HOLD 4: the Builder's main-baseline loader rejected a CRLF-filtered checkout file (its own tool) → "Push, Claude so bundle"; the Builder pushed, the bundle comparison moved to the Claude Tester.

## Layout
- `claude-tester/` — gate runner, bundle comparison script and log, quiet-machine record, sleep-event check.
- `builder/` — brief, HOLD answers, Builder thread export, `delivery/` (HOLD 1–4 records, redo and smoke re-run logs, push log, nested `SHA256SUMS.txt`).
- `review/` — Astra brief, verdict and thread export.
- `owner-approval-record.md` — every owner decision, verbatim.
- `LOCAL-ONLY-ARTIFACTS.txt` — files kept local (build outputs, the Playwright trace, files ≥ 200 KiB, the T3 settings backup) by SHA-256; nested Builder manifests that name them cannot be re-checked inside git for those entries.
- `SHA256SUMS.txt` — every file in this folder except itself.

After merge, PR #113 updates from `main` (Mansion plan correction 38, `391796e` on `docs/mansion-design`).
