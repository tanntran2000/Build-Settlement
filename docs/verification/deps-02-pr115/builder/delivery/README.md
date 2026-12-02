# DEPS-02 Builder delivery

Status: Builder WP steps 0–4 completed. The regular push was verified against the tested head.

Owner (Tân), verbatim: "Duyệt cách A".

Binding WP: `docs/superpowers/plans/2026-12-02-deps-02-minimatch.md` on `docs/deps-02` at `23bf0c73186ef1164e77befa2483fbb897e0c870`.
The binding local WP SHA-256 was verified as `c194901fe1036896b463392cce24fa3bc1341a35ab96b5c43e886d5fdd7fecf4`.

- Builder: Codex, 2026-12-02 UTC.
- Repository: `tanntran2000/Build-Settlement`.
- Branch: `chore/deps-02-minimatch`.
- Base: `78b663228a977c623943fb7466db5d30ac4ba6a3`.
- Base tree: `de2ba9e372320c0ace3f4b0b37d728f896da747a`.
- Tested HEAD: `a0b8f2729b27fc4df44a9fb9a1c576f60056b07b`.
- Tested tree: `74af591e4a9567559b543e47b4054546bb145730`.
- Commit subject: `chore(deps): bump minimatch override to 11.0.10 for GHSA-cf2h-pxjq-68xw`.
- Tooling observed: Node `v24.19.0`, npm `11.17.0`, gh `2.96.0`.

Preflight confirmed the clean original worktree at `feat/mansion-furniture` / `11f68138d4a0985565c35b30d129e5c272d455c7`, fetched `origin`, verified the binding base and tree, and created the authorized new branch in the existing worktree.
All three advisory `withdrawn_at` fields were null at 2026-12-02 09:34 UTC: [GHSA-cf2h-pxjq-68xw](https://github.com/advisories/GHSA-cf2h-pxjq-68xw), [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4), [GHSA-hqmv-qgp3-jx75](https://github.com/advisories/GHSA-hqmv-qgp3-jx75).
The required `gh api ... --jq .withdrawn_at` commands exited 0 with empty output (gh's null rendering); raw API JSON confirmed explicit null values. The raw responses in preflight.txt are projected to ghsa_id and withdrawn_at, omitting public contributor profile data and advisory descriptions under AGENTS.md §6.6. Full gate, audit and smoke output is preserved.

The exact committed patch is in `committed-diff.patch`; it is byte-for-byte equal to `expected-diff.patch`.
Only the root override and the eight approved lockfile lines changed. Both integrity values match the WP. No line-ending setting was changed.

| Step 2 committed check | Result |
| --- | --- |
| `git diff --stat origin/main HEAD` | PASS: 2 files, 9 insertions, 9 deletions |
| `git diff origin/main HEAD` | PASS: exact expected patch |
| `git show HEAD:package.json` and `git show HEAD:package-lock.json` | PASS: both blobs have 0 CR bytes; exact expected content |
| `git log -1 --format=%s` | PASS: exact required subject |

`npm install --package-lock-only --ignore-scripts`, `npm ci`, and `npm audit --audit-level=moderate` each exited 0. Audit reported `found 0 vulnerabilities`.
`npm ci` emitted an allow-scripts warning for esbuild; the complete warning is retained in `install-audit.txt`.

Quiet-machine sample 1 (`quiet-01.json`, `quiet-01.txt`): five CPU samples 2%, 0%, 2%, 0%, 3%; mean 1.4%, maximum 3%; ports 4173 and 4174 free. No quiet-machine wait was needed. The measurement script is `quiet-machine.ps1`.

Quiet-machine sample 2 before smoke (`quiet-02.json`, `quiet-02.txt`): CPU 5%, 0%, 11%, 0%, 0%; mean 3.2%, maximum 11%; ports 4173 and 4174 free. Both quiet records passed immediately, so the five-minute wait/recheck and 60-minute HOLD limit were not invoked.

| Gate | Command | Exit |
| --- | --- | --- |
| 1 | `git diff --check origin/main...HEAD` | 0 |
| 2 | `npm run lint` | 0 |
| 3 | `npm run typecheck` | 0 |
| 4 | `npm run check:architecture` | 0 |
| 5 | `npm run test:architecture` | 0 |
| 6 | `npm test` | 0 |
| 7 | `npm run build` | 0 |
| Full smoke | `CI=1 npm run test:smoke` | 0 |

Unit: **177 files passed; 3,701 tests passed**, no failures. Architecture: **154 passed**, 0 failed, 0 skipped.
Full smoke: **469 passed (41.1m)**. The unabridged result is in `smoke.txt`; the smoke command includes the repository's normal regression prebuild.
No commands or tests were rerun.

Regular push: `git push -u origin chore/deps-02-minimatch` exited 0. `git ls-remote --heads origin chore/deps-02-minimatch` exited 0 and confirmed `a0b8f2729b27fc4df44a9fb9a1c576f60056b07b`. The original `feat/mansion-furniture` branch remains at `11f68138d4a0985565c35b30d129e5c272d455c7`; the worktree is clean. No PR was opened. See `push.txt`.

All delivery files are UTF-8. `SHA256SUMS.txt` uses LF and covers every delivery file except itself. It was verified against the delivered bytes. The runner and binding WP are included as `builder-runner.cjs` and `binding-wp.md`.

The Builder scope leaves the PR opening, independent Claude Tester sleep check and bundle comparison, Astra review, CI, and the later git evidence publication to the Orchestrator workflow. This local delivery alone is not G5 evidence publication.
The existing worktree is retained for the Tester handoff; no worktree/clone was created or removed and no storage reclamation is claimed.
