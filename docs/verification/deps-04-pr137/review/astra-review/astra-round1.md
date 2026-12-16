VERDICT: PASS

# DEPS-04 · PR #137 · Astra independent review, round 1

Reviewed 2026-12-16 against the approved WP at `9a3c00dfa2f801d06ab741e4f34e8ff5dcbfafc6`. GitHub PR #137 and the fetched branch both identify head `004cd4a6bc83751d5c6fc198a4a495e35390f0af`, tree `016613f2af868eab3a50bf03121bdfb9fac943e1`. Its sole parent is the specified main base `2878e4d486afef1f4e3367dc7b40839ae58ce6e6`. [PR diff](https://github.com/tanntran2000/Build-Settlement/pull/137/files)

## Findings by severity

**P1 and P2** — None against the reviewed change. The approved lockfile can stand as committed.

- **P3 · Registry maintainer change.** Both version records name GitHub Actions as the publisher, point to `npm/node-semver`, advertise SLSA provenance v1 and declare Node `>=10`. Three maintainer handles carry over (`saquibkhan`, `npm-cli-ops`, `reggi`). The fourth changes from `owlstronaut` to `martinrrm`. The publisher and engine match. The maintainer lists overlap but are not identical. [7.8.5 registry record](https://registry.npmjs.org/semver/7.8.5) · [7.8.6 registry record](https://registry.npmjs.org/semver/7.8.6)
- **P3 · WP dependant versions.** The WP gives earlier versions of all three lint packages. Both committed locks agree on the versions and ranges in the table below. This discrepancy affects the WP narrative only.
- **P3 · G6 rerun of PR #136.** Retrying the old Actions run would reuse its original checkout. That run’s audit recorded vulnerable semver, and PR #136’s head has the same lockfile as the DEPS-04 base. G6 evidence needs a fresh PR run whose checkout includes the merged DEPS-04 lockfile. Verify the checkout from the workflow’s Git evidence manifest before attributing a result to the fix. This requires no change to PR #137. [Original audit run](https://github.com/tanntran2000/Build-Settlement/actions/runs/49696842718) · [Workflow at reviewed head](https://github.com/tanntran2000/Build-Settlement/blob/004cd4a6bc83751d5c6fc198a4a495e35390f0af/.github/workflows/ci.yml)

## Acceptance evidence

| Check | Observed |
| --- | --- |
| File and subject | The unfiltered base-to-head diff reports exactly `4\t4\tpackage-lock.json`. The subject is exactly `chore(deps): bump semver to 7.8.6 for GHSA-rfgr-cjwv-66j6`. |
| Committed bytes | The full-index diff identifies blob `e53161b3b1e70cf31df8f8c830331140468b9f5c`. Its Git size is 115,665 bytes. The captured blob output has 115,665 ASCII characters and zero CR characters. The Builder’s raw-byte log independently records zero CR bytes and SHA-256 `42a2d1327620f023af706a5aff3c507a573fc91833318991ae5d6ea0dc0397e5`. |
| Patched release | The repository’s original npm audit output identifies GHSA-rfgr-cjwv-66j6 and the affected 7.x range `>=7.0.0 <7.8.6`. The committed update moves from affected 7.8.5 to the first patched 7.x release, 7.8.6. The Builder’s advisory check recorded `withdrawn_at == null`. [Advisory](https://github.com/advisories/GHSA-rfgr-cjwv-66j6) · [Audit output](https://github.com/tanntran2000/Build-Settlement/actions/runs/49696842718) |
| Registry match | The registry, WP and head lockfile agree on `https://registry.npmjs.org/semver/-/semver-7.8.6.tgz` and `sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==`. The registry records publication on 2026-11-02. |
| Vite | **Keep the line.** The lockfile’s `packages/ui.devDependencies.vite` changes from `^6.4.6` to `6.4.6`, exactly matching the UI manifest already on main. Both locks contain the same single `node_modules/vite` installation record, version 6.4.6, with identical tarball URL and integrity. The WP explicitly permits this metadata correction. |

Both lockfiles contain one semver installation, at `node_modules/semver`, marked dev-only. Inspection of all dependency, dev dependency, optional dependency and peer dependency declarations found exactly three consumers. Each caret range has an exclusive upper bound of 8.0.0 and includes 7.8.6.

| Locked dependant on base and head | Declared semver range |
| --- | --- |
| `@typescript-eslint/typescript-estree@8.74.0` | `^7.7.3` |
| `eslint-plugin-svelte@3.24.1` | `^7.6.3` |
| `svelte-eslint-parser@1.13.0` | `^7.7.2` |

## Verification status

This verdict covers the independent review at the named head. The Builder report records npm ci and audit success (zero vulnerabilities), gates 1–7 at exit 0, 4,090 unit tests and 554/554 smoke tests. Those results are attributed to the Builder. The independent Tester run and bundle comparison were pending at handoff. At review time GitHub showed PR #137’s required quality-gate in progress. [Required CI](https://github.com/tanntran2000/Build-Settlement/actions/runs/49716616826)

## Review commands

All commands below exited 0 except the explicitly marked first jq filter. The corrected repository alert query returned zero rows. The advisory finding above uses the original npm audit output from CI. Lockfile inspection used the complete Git object output. Registry checks used published metadata.

```powershell
git fetch origin
git show 9a3c00d:docs/superpowers/plans/2026-12-16-deps-04-semver.md
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/deps-04/delivery/BUILDER-REPORT.md'
git show -s --format='%H%n%T%n%P%n%s' 004cd4a6bc83751d5c6fc198a4a495e35390f0af
git diff --numstat 2878e4d486afef1f4e3367dc7b40839ae58ce6e6 004cd4a6bc83751d5c6fc198a4a495e35390f0af
git diff --full-index 2878e4d486afef1f4e3367dc7b40839ae58ce6e6 004cd4a6bc83751d5c6fc198a4a495e35390f0af
git show 2878e4d486afef1f4e3367dc7b40839ae58ce6e6:packages/ui/package.json
# Exit 1: the shell stripped quotes from the jq string; corrected query below.
gh api --method GET repos/tanntran2000/Build-Settlement/dependabot/alerts -f package=semver --jq '.[] | select(.security_advisory.ghsa_id == "GHSA-rfgr-cjwv-66j6") | {ghsa: .security_advisory.ghsa_id, withdrawn: .security_advisory.withdrawn_at, package: .dependency.package.name, affected: .security_vulnerability.vulnerable_version_range, patched: .security_vulnerability.first_patched_version.identifier}'
npm view semver@7.8.5 version _npmUser maintainers engines dist.integrity dist.tarball --registry=https://registry.npmjs.org --json
npm view semver@7.8.6 version _npmUser maintainers engines dist.integrity dist.tarball --registry=https://registry.npmjs.org --json
git show 004cd4a6bc83751d5c6fc198a4a495e35390f0af:package-lock.json
git show -s --format='%H %T' origin/chore/deps-04-semver origin/main
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/deps-04/delivery/runner/d4-committed-bytes.txt'
git cat-file -s 004cd4a6bc83751d5c6fc198a4a495e35390f0af:package-lock.json
gh api --method GET repos/tanntran2000/Build-Settlement/dependabot/alerts -f package=semver --jq '.[] | {ghsa: .security_advisory.ghsa_id, withdrawn: .security_advisory.withdrawn_at, package: .dependency.package.name, affected: .security_vulnerability.vulnerable_version_range, patched: .security_vulnerability.first_patched_version.identifier}'
git show 2878e4d486afef1f4e3367dc7b40839ae58ce6e6:package-lock.json
git show 004cd4a6bc83751d5c6fc198a4a495e35390f0af:.github/workflows
gh api --method GET repos/tanntran2000/Build-Settlement/pulls/137 --jq '{number, head: .head.sha, base: .base.sha, head_ref: .head.ref, base_ref: .base.ref}'
npm view semver@7.8.5 repository.url dist.attestations --registry=https://registry.npmjs.org --json
npm view semver@7.8.6 repository.url dist.attestations --registry=https://registry.npmjs.org --json
gh run view 49696842718 --repo tanntran2000/Build-Settlement --log-failed | Select-String -Pattern 'GHSA-rfgr-cjwv-66j6|semver  |semver@|range parsing' -Context 1,1
git show 004cd4a6bc83751d5c6fc198a4a495e35390f0af:.github/workflows/ci.yml
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/deps-04/delivery/runner/d4-preflight-advisory-2.txt'
gh api --method GET repos/tanntran2000/Build-Settlement/actions/runs/49696842718 --jq '{event, head_sha, conclusion, html_url}'
git cat-file blob 004cd4a6bc83751d5c6fc198a4a495e35390f0af:package-lock.json
npm view semver time --registry=https://registry.npmjs.org --json
gh api --method GET repos/tanntran2000/Build-Settlement/commits/004cd4a6bc83751d5c6fc198a4a495e35390f0af/check-runs --jq '.check_runs[] | {name,status,conclusion,html_url}'
git show -s --format='%H' 9a3c00d
git show -s --format='%H %T' d642dda2e649e425a6e1a3ebd7b6cd3952ea0b25
git diff --numstat 2878e4d486afef1f4e3367dc7b40839ae58ce6e6 d642dda2e649e425a6e1a3ebd7b6cd3952ea0b25 -- package-lock.json
```
