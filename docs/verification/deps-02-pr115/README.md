# DEPS-02 PR #115 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/115 — raise the root `overrides.minimatch` from `11.0.3` to `11.0.10`; the lockfile follows (`minimatch` 11.0.10, `@isaacs/nonrecursive-glob-match` 1.0.3 → 1.1.0). 2 files, +9/−9.
- **Tested head:** `a0b8f2729b27fc4df44a9fb9a1c576f60056b07b`, tree `74af591e4a9567559b543e47b4054546bb145730`.
- **Base:** `main` `78b663228a977c623943fb7466db5d30ac4ba6a3` (PR #113 merge), tree `de2ba9e372320c0ace3f4b0b37d728f896da747a`.
- **WP:** `docs/superpowers/plans/2026-12-02-deps-02-minimatch.md` on `docs/deps-02` at `23bf0c7` (SHA-256 `c194901fe1036896b463392cce24fa3bc1341a35ab96b5c43e886d5fdd7fecf4`). Owner (Tân), verbatim: "Duyệt cách A".
- **Why:** `main` CI run 46797513040 failed at "Verify dependencies (npm audit)": GHSA-cf2h-pxjq-68xw (high), GHSA-c859-jr93-m5j4 and GHSA-hqmv-qgp3-jx75 (moderate), published 2026-12-01, cover `minimatch` 11.0.3, pinned by the `overrides` entry from `335e7a7`. `minimatch` is dev-only (lint tools).
- **Tester:** Claude (Orchestrator/Tester), 2026-12-02. **Builder:** Codex Sol 6.1 xhigh (T3 thread `mcp:51586c48-1013-4fbc-be98-9c68b0ac5c24`). **Reviewer:** Astra 6.2 high (round 1 `mcp:8e74a71f-4e0e-417b-9611-83de76721e53`).

## Results at `a0b8f27`

| Check | Who | Result |
|---|---|---|
| Gate 1 `git diff --check origin/main...HEAD` | Claude | exit 0 |
| Gate 2 `npm run lint` | Claude | exit 0 |
| Gate 3 `npm run typecheck` | Claude | exit 0 |
| Gate 4 `npm run check:architecture` | Claude | exit 0 |
| Gate 5 `npm run test:architecture` | Claude | exit 0, 154/154 |
| Gate 6 `npm test` | Claude | exit 0, 3,701/3,701 tests, 177 files |
| Gate 7 `npm run build` | Claude | exit 0 |
| `CI=1 npm run test:smoke` | Claude | exit 0, 469/469, 39.7 min |
| Bundle comparison | Claude | same head built with this lockfile and with `main`'s `package.json` + lockfile: `diff -r` exit 0, byte-identical (JS+CSS gzip −9 204,775 B both) |
| Host sleep check | Claude | 0 Kernel-Power / Power-Troubleshooter events in 10:29:20Z–11:14:52Z |
| Diff, committed-blob checks, `npm ci`, `npm audit` | Builder | diff equals the WP's expected diff; 2 files +9/−9; 0 CR bytes in both blobs; subject as in the WP; audit 0 vulnerabilities |
| Gates 1–7 + full smoke | Builder | exit 0; 3,701 unit; smoke 469/469, 41.1 min |
| Required CI | GitHub | **quality-gate success**, run 46860767325 (job 143389141520; audit pass, smoke 469 passed); claude-review success, run 46860767243 |
| Independent review | Astra | **round 1 PASS, 0 findings**: diff equals the WP; tarball URLs and SHA-512 integrity match npm; all three advisories active, cover 11.0.3 and exclude 11.0.10; the override covers all three lint consumers; no path into the game bundle; no CI weakening |

Claude run: 2026-12-02 10:29:20–11:13:09Z (gates + smoke), then the bundle comparison until 11:14:52Z; clean tree; ports 4173/4174 free; keep-awake on; quiet record mean CPU 4 % (`claude-tester/quiet-machine-before-a0b8f27.txt`, rule mean ≤ 15 %). Astra (read-only, no build or test) finished at 10:29:22Z. After the comparison the worktree was restored (`git status` clean) and `npm ci` re-run.

An earlier wake event at 09:13Z (Power-Troubleshooter Id 1) came before the Builder thread started (~09:29Z) and before every run recorded here.

## Lessons applied (WP)
DEPS-01 HOLDs 1–4 and the Mansion R4 runs: no line-ending override, message from a file and committed-blob checks; laptop plugged in with the lid open; the Builder ran no event-log or baseline-build tooling (Claude did the sleep check and the bundle comparison); quiet-machine wait before gates and smoke; advisories checked for withdrawal first. No HOLD was needed.

## After merge (G6)
The first green `main` CI after this merge also closes Mansion R4 G6 (PR #113, merged as `78b6632`; its tree `de2ba9e` equals the tested R4 head `11f6813`).

## Layout
- `builder/` — Builder brief, thread export, WP copy, Builder helper scripts, `delivery/` (preflight, diff and expected diff, commit checks, install and audit, quiet records, gate and smoke logs, push, own SHA256SUMS).
- `claude-tester/` — the Claude Tester script, quiet record, gate 1–7 + smoke log, bundle comparison log and build copies (the two `index-*.js` files are kept local), power-event check.
- `review/` — Astra brief, verdict `astra-review/astra-round1.md` (SHA-256 `bbf3f82254e32dfb9eb5001cba7dc192465cf9258a50cf4f935d3e0e4aaa6126`), thread export.
- `owner-approval-record.md` — every owner decision, verbatim.
- `LOCAL-ONLY-ARTIFACTS.txt` — files kept outside git, by SHA-256.
- `SHA256SUMS.txt` — every file in this folder except itself.

Approach B (remove the override by moving to `eslint` 10.16.0 and `@typescript-eslint/parser` 8.74.0) stays queued as the planned exit.
