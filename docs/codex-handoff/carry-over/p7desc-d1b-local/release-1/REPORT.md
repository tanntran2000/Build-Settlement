# P7-DESC D1b Release1 — HOLD in path-diff evidence helper

Head/base: 118ab4ff6ac91b7fc6c10ddea3069debed41632e
Committed tree: 20de3b763215721c27fd126a8cc599f8f7492331
Local branch: feat/p7desc-d1b-condition-state
Requested remote ref: refs/heads/feat/p7desc-d1b-condition-state; not created (ls-remote returned no matching ref).
Builder: gpt-6.1-sol, xhigh.
Release: e7941b65c441a88a338b275926cb85394432fcb4, extending d482f518066f279a0cf979f3cfee65a8a74d21de.
Delivery: C:/Users/ADMIN/.t3/local-drafts/p7desc-d1/delivery-d1b/release-1/.

## Cause and concrete next release

R run:d1b-r1-path-diff exited1. The newly authored packages/simulation/src/__tests__/fixtures/p7desc-d1-path-diff.ts:16 uses execFileSync('git',...) with its default output buffer. At line73 it reads the existing E2 oracle (1642610 bytes); Node reports spawnSync git ENOBUFS. This is an evidence-helper buffer error, not a fixture hash mismatch. The runner created release-1/runner/HOLD.txt. Release1 allows another same-kind current shape/version pin without HOLD; this infrastructure error is outside that exception, so no retry or code edit followed.

1. proposed-buffer-fix.patch is the exact un-applied one-line change: add maxBuffer:5000000 to that execFileSync call. It changes only the Git-read buffer, no assertion, timeout, measurement cap or source fixture. A next release can apply it and resume verification in a new runner directory, preserving both existing HOLD.txt files. Do not regenerate society-v19, golden or the snapshot; all are already generated once. The failed verifier writes the proof/manifest only at its end, so neither output exists yet.

The helper mistake is mine. The production draft remains byte-identical to the draft the Orchestrator reviewed in the cloud (21 product files checked against the preceding HOLD packet). It was not changed during Release1.

## What actually ran

| Stage | Actual result | Evidence |
|---|---|---|
| Retained draft preflight | All77 prior working files matched; snapshot2285088 B unchanged; original HOLD preserved; proper91-entry runner allowlist | preflight.json; prepare-d1b-r1.cjs |
| Released cloud patch | Five test-only files applied, exit0; original BOM/line endings retained | cloud-fix.patch; runner/d1b-r1-cloud-fix.txt |
| society-v19 generator | Ten files created once; ten released hashes matched during generation, exit0 | runner/d1b-r1-fixtures.txt |
| Golden preservation | Old golden moved intact into base-catalog-golden.json; no data deleted | runner/d1b-r1-preserve-golden.txt |
| Repository production golden generator/test | New golden produced once by make-catalog-golden.ts;4/4 tests, exit0 | runner/d1b-r1-golden.txt |
| Path-diff verify | exit1, ENOBUFS reading the existing E2 oracle; no proof/manifest written | runner/d1b-r1-path-diff.txt; runner/HOLD.txt |
| Existing generated-file hashes | 11/11 expected LF-normalized hashes match, recorded by packet inventory only | fixture-hashes.json |
| Focused GREEN, typecheck, lint, gates, full smoke, first-download and D306 bytes | NOT RUN after HOLD | No PASS claim |
| Commit / push / PR | NOT RUN | Head remains base; new remote branch absent |

The previous ordinary HOLD is unchanged at delivery-d1b/runner/HOLD.txt (SHA256 ef9ca89b44af053828756a2ad6cd8a924df66b5898b212803563b4889e32bd3d); the new HOLD is retained in this folder's runner/. The captured snapshot was not rerun or rewritten: 452bc0dd1a811f2d061ff299ede6000c62e4faaf8f41ee6c8ec30553e121b5ab. Its full raw witness and manifest are included for relay. Generation followed the repository's version-only generator pattern from p7e-e1-path-diff.ts for society fixtures; the repository's own runCatalogScenario generator produced the refreshed golden. Old v1..v18 input fixtures and prior generator/E2 oracles were not edited.

## Post-RED edits explicitly released by Release1

1. packages/ui/src/__tests__/v16-load.test.ts:12,62: old13-key E1_NTR -> append strayed:false; expected NPC with ntr/body -> append the independently allocated fresh condition literal. The analogous drafted v17-load.test.ts:12,34 additions are now released. Historical inputs stay historical.
2. packages/simulation/src/__tests__/npc-interaction-imports.test.ts:160: envelope(candidate,18) -> envelope(candidate,19) for malformed CURRENT player action logs; exact INVALID assertion retained.
3. packages/core/src/world/__tests__/npc-generator.test.ts:217: retain old ad57befafbe267dd2d858310d530ac670c5eef8c4d90432be2f750803b37ca14 hash by restoring only old appearance lists; add new ffd3d216d249816c552bf9418caa1a1d310f88a5afc9f48859a00d60c4cbc361 hash. No old hash was removed.
4. Type-only changes: fixtures/p7e-e2-path-diff.ts:119 const input -> const input:string; v18-load.test.ts:31 result.next.npcs -> result.next.npcs as core.WorldNpc[]. No assertion changed. No RED rerun occurred, as instructed.

These pin changes occurred after RED under the exact release above. No additional same-kind pin was changed during Release1. cloud-fix.patch provides byte-exact before/after context. The malformed previous runner config had a PowerShell-wrapped allowlist; the newly required config uses the same91 paths as a proper array, without touching the original config/HOLD.

FINAL.patch is the entire current incomplete working delta from base, including untracked allowed files. RED.patch is the preserved pre-product evidence from the original attempt. Current non-fixture changed lines: 1230 (added+removed, excluding fixture JSON/text). No result beyond the actual runs above is asserted. No install, new branch/worktree, cleanup, force push or merge occurred; old branches/environments retained, reclaimed0 B. Every delivery file is below5000000 B; no trace.zip is included. SHA256SUMS.txt covers this packet.