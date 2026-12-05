VERDICT: PASS

# DEPS-02B independent review, round 1

Astra · 2026-12-05 · `chore/deps-02b-drop-minimatch-override`  
Head `1687631768e9840e8c696a0bd6015447d07ee210` · tree `42107c45ce922aa6494403103b51d64301ace0fe` · parent/base `a00a1a0db5e7d2fb26997731831687e0905a039e`.  
Binding WP and Claude dry run at `7d540b955a69c18843ab1705e23eb733508d801b` on `docs/deps-02b`. The verdict covers this diff and the Builder evidence. The Tester’s independent re-run and bundle comparison are separate deliverables.

## Findings by severity

**P1 — None. P2 — None.**

**P3 — The Builder’s version preflight prints only ESLint’s version.** The combined npm query at `delivery/runner/versions.txt:9` prints only `10.16.0` at line 11. Independent, single-package registry queries confirmed that the latest tags for ESLint and the parser matched the approved pins, 10.16.0 and 8.74.0 respectively. This closes the evidence gap for WP line 37. Future preflights can record one query per package.

**P3 — Use the final timestamp when citing HOLD 3.** The Builder README retains an earlier timestamp at `delivery/README.md:5`. Its HOLD 3 entry at line 37 and `delivery/runner-exits.json:3` both give 11:47:14.595Z, after the remote check completed at 11:44:57Z in `delivery/runner/push.txt:37`.

## Scope and committed bytes

The complete base-to-head diff contains `package.json` (+2/−5) and `package-lock.json` (+53/−47), totaling +55/−52. The manifest changes the two devDependency pins at `package.json:30–31` and removes the base override at `package.json:38–40` (base lines). All scripts, including the zero-warning lint command at `package.json:19`, are identical. The diff touches no workspace manifest, lint rule or config, CI workflow, security exception, source, or test. The commit subject matches the WP. The whitespace check exited 0.

| Committed file | Git blob ID | SHA-256 of raw blob | Bytes | CR bytes |
|---|---|---|---:|---:|
| package.json | `84a5ed036f036fd3e5d08607ba6e22bb095e087a` | `b92af617cc420d473f453e2e18e8eb69a8992f54d3ae60f04b56da4bf7f4a096` | 1,590 | 0 |
| package-lock.json | `2e3385314cbd65441dd6744b9c29e0d5be8cb431` | `a4029c78bd8dcdcfa5836cde29283ec5cb110cadc1e3439dab4b851fdcb1bea1` | 137,439 | 0 |

The full-index diff identifies both blobs. SHA-256 and CR counts were computed from binary `git cat-file blob` output. Both match Correction 1 at WP line 19 and `delivery/blob-checks.json:8–20`.

## Lockfile and registry

Both lockfiles have the same 270 package keys, including the root. Only the root and the nine entries below differ. Every field represented at the root (name, version, workspaces, and all devDependencies) matches the manifest at the reviewed head, including both pins at `package-lock.json:16–17`. For each release, the registry’s `dist.tarball` and `dist.integrity` exactly matched the lockfile’s `resolved` and `integrity`.

| Package | Base → head | Lock entry at head |
|---|---|---|
| `@eslint/config-array` | 0.23.5 → 0.23.7 | package-lock.json:91 |
| `@typescript-eslint/parser` | 8.71.2 → 8.74.0 | package-lock.json:1114 |
| `@typescript-eslint/project-service` | 8.71.2 → 8.74.0 | package-lock.json:1139 |
| `@typescript-eslint/scope-manager` | 8.71.2 → 8.74.0 | package-lock.json:1161 |
| `@typescript-eslint/tsconfig-utils` | 8.71.2 → 8.74.0 | package-lock.json:1179 |
| `@typescript-eslint/types` | 8.71.2 → 8.74.0 | package-lock.json:1196 |
| `@typescript-eslint/typescript-estree` | 8.71.2 → 8.74.0 | package-lock.json:1210 |
| `@typescript-eslint/visitor-keys` | 8.71.2 → 8.74.0 | package-lock.json:1244 |
| `eslint` | 10.12.0 → 10.16.0 | package-lock.json:1598 |

All three minimatch requests are ordinary dependencies. Config-array requests `^11.0.5` at `package-lock.json:100`, typescript-estree requests `^11.0.1` at line 1222, and ESLint requests `^11.0.5` at line 1635. The only installed entry is `node_modules/minimatch` at lines 2457–2458, version 11.0.10. It meets both lower bounds and is below 12.0.0. There is no minimatch peer range or remaining root override.

The typescript-estree release declares a new optional peer, `@typescript/native`, at `package-lock.json:1235–1240`. Its registry peer range and optional flag both match, and the package set contains no installed entry for it. ESLint also raises its `@humanfs/node` range to `^0.16.8` at line 1614. Both trees already lock 0.16.8 at lines 189–190. These upstream metadata changes are in the approved dry-run patch.

## Builder evidence

All 49 entries in `delivery/SHA256SUMS.txt:1–49` matched the SHA-256 of their files, including the approved patch at line 11. The final phase ledger and raw logs agree on 26 distinct phase names and 34 command executions. All exits were zero. The UTC intervals are ordered and nonoverlapping, and the per-command times and head/tree headers match their logs. The commit separates pre-commit checks from exact-head verification at `delivery/runner-exits.json:354–400`.

| Event | Evidence |
|---|---|
| HOLD 1, 09:44Z | The original working-copy CR check stopped after apply. Correction 1 prescribes restore, clean check and a fresh apply under new labels. The ledger records that authorized sequence once. See `delivery/runner/HOLD-1.txt:2–4`, WP line 53 and `delivery/README.md:48–52`. |
| HOLD 2, 10:33Z | The setup tool reported `wpText is not defined` before any resumed runner command. See `delivery/runner/HOLD-2.txt:2–4` and `delivery/correction-1-setup.txt:4–8`. |
| Gates and tests | Base and post-change audits each reported zero vulnerabilities at `delivery/runner/audit-base.txt:11` and `delivery/runner/audit.txt:11`. The seven gate commands appear in order at `delivery/runner/gates.txt:11,20,33,74,1200,1375,1397`. Lint and typecheck exited 0. Architecture passed 154 at line 1362 and unit passed 3,719 at line 1386. The pre-commit unit run at `delivery/runner/unit.txt:20` is a separate required check. |
| Smoke and push | The shared runner sets `CI=1` at `_shared/haven-run.cjs:117`. Its file hash matches `delivery/README.md:7`. The one smoke phase reports 473 passed and exit 0 at `delivery/runner/smoke.txt:531,546`. The recorded remote lookup returns the reviewed SHA at `delivery/runner/push.txt:30–36`. |
| HOLD 3, 11:47Z | The post-push tool reported a kernel reset before its code executed. Push is the last runner phase. See `delivery/runner/HOLD.txt:2–4`, `delivery/hold-3-finalization.txt:3–6` and `delivery/runner-exits.json:563–595`. |

The logs show no failed-phase retry or out-of-order phase. The second patch application was the explicitly authorized Correction 1 restart. Owner decisions supplied with the review, in order: “DEPS-02 cách B”, “Duyệt G1”, “Ok vậy làm b”, “Duyệt chạy lại”, “Duyệt chạy Tester”.

## Commands and evidence reads

The commands below use BASE, HEAD and WP for the immutable commits above and FILE for the indicated paths. Git and registry verification commands completed with exit 0. All build, audit, gate and smoke results above are attributed to existing Builder logs.

```text
git show WP:docs/superpowers/plans/2026-12-05-deps-02b-drop-minimatch-override.md
git show WP:docs/verification/deps-02b-dryrun/
git show WP:docs/verification/deps-02b-dryrun/FILE  (dryrun.sh, dryrun.txt, lock-changes.txt, b.patch)
git cat-file -p HEAD
git diff --stat BASE HEAD
git diff --numstat BASE HEAD
git diff --full-index BASE HEAD
git diff --check BASE HEAD
git show HEAD:package.json
git show BASE:package-lock.json
git show HEAD:package-lock.json
git cat-file blob HEAD:package.json
git cat-file blob HEAD:package-lock.json
git grep -n -e '"minimatch"' -e 'node_modules/minimatch"' -e '"@typescript/native"' -e 'node_modules/@humanfs/node"' HEAD -- package-lock.json
git grep -n -F -e 'Exact result' -e 'Preflight HOLD' -e 'Restart (owner chose' WP -- docs/superpowers/plans/2026-12-05-deps-02b-drop-minimatch-override.md
npm view 'PACKAGE@VERSION' dist.tarball dist.integrity --json  (each release in the table)
npm view '@typescript-eslint/typescript-estree@8.74.0' dist.tarball dist.integrity peerDependencies peerDependenciesMeta --json
npm view 'eslint@10.16.0' dist-tags.latest dependencies.minimatch version --json
npm view '@typescript-eslint/parser@8.74.0' dist-tags.latest dependencies.@typescript-eslint/typescript-estree version --json
```

Local evidence reads used PowerShell `Get-ChildItem`, `Get-Content -Encoding UTF8`, `Select-String` and `Get-FileHash -Algorithm SHA256` on the delivery records listed above. The shared runner was read and hashed as a file. Preliminary paged lockfile reads used `Select-Object -Skip/-First`, which closed some Git output pipes early (exit 1). Both complete lockfiles were subsequently read directly with exit 0 and matched the assembled pages. Package keys, metadata, registry responses and runner records were compared in memory.
