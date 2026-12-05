# DEPS-02B PR #119 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/119 — remove the root `overrides.minimatch` (`11.0.10`) by moving to `eslint` 10.16.0 and `@typescript-eslint/parser` 8.74.0; the lockfile follows with 9 bumps (`eslint`; `@eslint/config-array` 0.23.5 → 0.23.7; seven `@typescript-eslint/*` 8.71.2 → 8.74.0). `minimatch` stays one copy, 11.0.10. 2 files, +55/−52.
- **Tested head:** `1687631768e9840e8c696a0bd6015447d07ee210`, tree `42107c45ce922aa6494403103b51d64301ace0fe`.
- **Base:** `main` `a00a1a0db5e7d2fb26997731831687e0905a039e` (PR #118 merge), tree `0badc84fc430d7e42a464786d0675fe454a572db`.
- **WP:** `docs/superpowers/plans/2026-12-05-deps-02b-drop-minimatch-override.md` on `docs/deps-02b` at `7d540b9` (G1 `c421a2c`, plus Correction 1; SHA-256 `778f1ce670446872e8ba700cd86c6156092be7f1983a741f5fa23e280012ea2a`). Owner decisions, verbatim, in `owner-approval-record.md`.
- **Tester:** Claude (Orchestrator/Tester), 2026-12-05. **Builder:** Codex Sol 6.1 xhigh priority (T3 thread `mcp:6ac3855c-b68b-4024-ac38-90f0ebc9359a`). **Reviewer:** Astra 6.2 high priority (round 1 `mcp:6f193de8-f9a2-4e99-9edc-abd9d10522a7`).

## Results at `1687631`

| Check | Who | Result |
|---|---|---|
| Gate 1 `git diff --check origin/main...HEAD` | Claude | exit 0 |
| Gate 2 `npm run lint` | Claude | exit 0 |
| Gate 3 `npm run typecheck` | Claude | exit 0 |
| Gate 4 `npm run check:architecture` | Claude | exit 0 |
| Gate 5 `npm run test:architecture` | Claude | exit 0, 154/154 |
| Gate 6 `npm test` | Claude | exit 0, 3,719/3,719 tests, 179 files |
| Gate 7 `npm run build` | Claude | exit 0 |
| `CI=1 npm run test:smoke` | Claude | exit 0, 473/473, 39.3 min |
| Bundle comparison | Claude | same head built with this lockfile and with `main`'s `package.json` + lockfile: `diff -r` exit 0, byte-identical (all JS+CSS assets, gzip −9: 213,892 B both) |
| Host sleep check | Claude | 0 Kernel-Power / Power-Troubleshooter events in 11:56:07Z–12:40:39Z |
| Diff, committed-blob checks, `npm ci`, `npm ls minimatch`, `npm audit` | Builder | diff 2 files +55/−52; blobs `84a5ed03…` / `2e338531…`, LF SHA-256 as the WP, 0 CR bytes; one `minimatch@11.0.10`, not overridden; audit 0 vulnerabilities before and after |
| Gates 1–7 + full smoke | Builder | 26 runner phases exit 0; 3,719 unit, 154 architecture; smoke 473/473, 41.0 min; remote equals the tested head |
| Required CI | GitHub | **quality-gate success**, run 47520990537 (job 145677085794; audit pass, smoke 473 passed in 21.5 min); claude-review success, run 47520990493 |
| Independent review | Astra | **round 1 PASS**, 0 P1/P2: diff equals the WP; blob ids and SHA-256 match; all 9 bumps match npm `dist.tarball` and `dist.integrity`; all three minimatch ranges (`^11.0.5`, `^11.0.1`, `^11.0.5`) are met by 11.0.10 with no override; no CI, lint-config or source change; 49/49 Builder checksums OK. 2 P3 notes, below. |

Claude run: quiet record mean CPU 11.2 % (rule mean ≤ 15 %, ports 4173/4174 free, `claude-tester/quiet-machine-before-1687631.txt`); gates + smoke 11:56:07–12:38:58Z on a clean tree; bundle comparison 12:38:59–12:40:39Z, after which the worktree was restored (`git status` clean) and `npm ci` re-run. Astra (read-only, git objects, file reads and `npm view`) ran in parallel and ran no build or test.

## HOLDs (all recorded in `builder/delivery/`)

1. **HOLD 1, 09:44Z, after `git apply`:** the WP said the result files were "LF, 0 CR bytes" but pinned SHA-256 of the CRLF working copy (`core.autocrlf=true` in this machine's system git config; Git Bash `grep` hid the CR bytes in the dry run). Orchestrator error; the patch was right. Fixed by WP Correction 1 (checks on blob ids), restore and fresh apply under new labels. Owner: "Ok vậy làm b".
2. **HOLD 2, 10:33Z:** a Builder tool error (`wpText is not defined`) in its own read-only setup inspection, before any runner command. Worktree unchanged (checked by Claude). Owner: "Duyệt chạy lại".
3. **HOLD 3, 11:47:14Z:** a Builder tool error (REPL kernel reset) after the push, in its own evidence step; all runner phases had exit 0 and the evidence checksums verify. Owner: "Duyệt chạy Tester".

## Astra P3 notes
- `builder/delivery/runner/versions.txt` prints only `eslint`'s version from the combined `npm view`; Astra queried both packages separately and both match the pins (10.16.0, 8.74.0).
- `builder/delivery/README.md:5` keeps an earlier timestamp; cite HOLD 3 as 11:47:14.595Z (its entry at line 37 and `runner-exits.json`).

## Layout
- `builder/` — Builder brief, WP copy, the two HOLD release messages, thread export, `delivery/` (runner logs, `runner-exits.json`, `blob-checks.json`, HOLD records, own `SHA256SUMS.txt`).
- `claude-tester/` — the Claude Tester script, quiet record, gate 1–7 + smoke log, bundle comparison log and build copies (the two `index-*.js` files are kept local), power-event check.
- `review/` — Astra brief, verdict `astra-review/astra-round1.md` (SHA-256 `42f0e0f54f2f692537d58eccd40837d3b8237229f37511e58eeac39296855a80`), thread export.
- `owner-approval-record.md` — every owner decision, verbatim.
- `LOCAL-ONLY-ARTIFACTS.txt` — files kept outside git, by SHA-256.
- `SHA256SUMS.txt` — every file in this folder except itself.
