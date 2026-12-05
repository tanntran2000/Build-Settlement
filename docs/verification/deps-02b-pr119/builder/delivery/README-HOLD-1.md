# DEPS-02B Builder evidence — HOLD

Owner (Tân), verbatim, 2026-12-05: "DEPS-02 cách B"; "Duyệt G1".

Builder: Codex, gpt-6.1-sol, xhigh. Evidence recorded UTC: 2026-12-05T09:44:02.760Z.

PR: not opened (Orchestrator responsibility). Branch: `chore/deps-02b-drop-minimatch-override`.
Base and last observed HEAD: `a00a1a0db5e7d2fb26997731831687e0905a039e`. Last observed tree: `0badc84fc430d7e42a464786d0675fe454a572db`. No Builder commit exists; the applied patch is uncommitted, so the HEAD tree does not describe the working files. Gates and smoke were not run.

The approved WP and shared runner checksums matched. Every CLI command was executed through the unchanged shared runner, one at a time. Direct file I/O was used for the required checksum/CR checks and these evidence documents; no scripts, runner or configuration were written or edited.

| Result | Observation |
|---|---|
| Runner SHA-256 | Matched `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9` |
| WP SHA-256 | Matched `cca89732ec876530f4242bdce9ec3638df3c447b68ff11b85be3f33ad750dc85` |
| Patch SHA-256 | Matched `0902146d6efc79e30aafd1dbe497942c2edbbc61151d38d1be32ffb164b9b450` |
| Base audit | Exit 0, found 0 vulnerabilities |
| Version record | Exit 0; stdout `10.16.0` |
| package.json SHA-256 | Matched `faa4d5ba9310b3f25b40515a2e9cca08d6ad7d08b319f6cc77af21d4d8661c92` |
| package.json CR bytes | **HOLD: 38; required 0** |
| package-lock.json SHA-256 | Matched `10c246327326df2c39e52e865deb362d3cf7dded7f63b994e0a16af98b52f3cf` |
| package-lock.json CR bytes | **HOLD: 4,143; required 0** |
| Diff stat | Not run: HOLD occurred before run:diff |
| Post-change audit / unit / smoke | Not run: mandatory HOLD |
| Commit / remote branch SHA | No commit or push; remote SHA not queried |

## Executed runner phases

| Phase | Runner exit | Command exit | UTC start | HEAD |
|---|---:|---:|---|---|
| fetch | 0 | 0 | 2026-12-05T09:42:49.485Z | `edb9af6a19a9d19f699362f6964be3a6b6d8f7a7` |
| status | 0 | 0 | 2026-12-05T09:42:53.513Z | `edb9af6a19a9d19f699362f6964be3a6b6d8f7a7` |
| switch | 0 | 0 | 2026-12-05T09:42:57.152Z | `edb9af6a19a9d19f699362f6964be3a6b6d8f7a7` |
| audit-base | 0 | 0 | 2026-12-05T09:43:01.174Z | `a00a1a0db5e7d2fb26997731831687e0905a039e` |
| versions | 0 | 0 | 2026-12-05T09:43:07.444Z | `a00a1a0db5e7d2fb26997731831687e0905a039e` |
| apply | 0 | 0 | 2026-12-05T09:43:16.172Z | `a00a1a0db5e7d2fb26997731831687e0905a039e` |

Not run after HOLD: `diff`, `ci`, `minimatch`, `audit`, `lint`, `typecheck`, `unit`, `deps02b`, `quiet-gates`, `gates`, `quiet-smoke`, `smoke`, `push`. Full outputs are in `runner/<phase>.txt`; machine-readable phase results are in `runner-exits.json`; exact file checks are in `checks.json`. `runner/HOLD.txt` blocks further runner attempts. No retry or line-ending normalization was attempted.

The original `test/r033-p3-precision` branch was not changed. The assigned worktree is retained on the new branch with the uncommitted approved patch and existing tooling so the failure remains reviewable. No worktree was created or removed; reclaimed storage: 0 bytes.

Independent review, Tester verification, CI, PR creation, bundle comparison and sleep check remain outside this Builder delivery. The Orchestrator must preserve final exact-head evidence in git under AGENTS.md §6 before G5. This HOLD evidence makes no G5 readiness claim.
