VERDICT: PASS

# DEPS-03 independent review, round 1

Astra reviewed [PR #120](https://github.com/tanntran2000/Build-Settlement/pull/120) on 2026-12-05 UTC. There are no P1 merge blockers or P2 findings in the reviewed change. The verdict covers the implementation and the Builder evidence. At review time the required GitHub check was still running.

| Identity | Verified value |
| --- | --- |
| Branch | `ci/deps-03-dependabot` |
| Head | `55b1985c09a33e5c7fbbd19202f88b6987b9f187` |
| Head tree | `c21a22858274a0c57945e209d23f0ff1652fa6e0` |
| Parent and live main | `96e9432ef18ebcdc5f74a0fdb0eb6f0562646be4` |
| Binding WP and dry run | `docs/deps-03` at `1bc55d6efea3a79e5506627a9d92f027b370f9d1` |
| Owner decisions, in order | “Dependabot trước rồi tới R-032” · “b đi” · “Duyệt G1” |

## P3 notes

- **D4 happened early.** The WP schedules activation after G6 (WP lines 20 and 42). With main still at the base and PR #120 open, the alerts endpoint returned HTTP 204 (response dated 15:54:56 UTC). Repository metadata returned `security_and_analysis.dependabot_security_updates.status = enabled`, and the automated-security-fixes endpoint returned `{"enabled":true,"paused":false}`. This confirms both settings were enabled before merge. Attribution to Tân comes from the review brief. The GETs establish current state.
- **The standalone diff-stat check ran after commit.** WP lines 37–38 place it before commit. The pre-commit log verified the blob and the single allowed path. The commit output recorded the 35 additions, and the later standalone stat independently recorded the same result before gates. The recorded runner phases are chronological and unique. The distinction matters when citing literal compliance with the WP sequence. Evidence: `runner/blob.txt:9`, `runner/deps03.txt:9–10,22–26`, `runner/committed-diff.txt:9–16`.
- **The known Claude review limitation is accurate.** The workflow listens to PR events and reads `secrets.CLAUDE_CODE_OAUTH_TOKEN` (`.github/workflows/claude-code-review.yml:4–5,34–38`). A Dependabot-triggered PR run can obtain this credential only from a same-named Dependabot secret. With only the Actions secret, the Claude step will lack its credential. The required `quality-gate` uses read-only contents permission and needs no custom repository secret (`.github/workflows/ci.yml:13–25,68–73,171–201`). This conclusion follows from the workflows and GitHub's event rules. PR #120 is the implementation PR, so its successful Claude check does not exercise a Dependabot-triggered run. [GitHub Docs on secret access for Dependabot events](https://docs.github.com/en/code-security/reference/supply-chain-security/troubleshoot-dependabot/dependabot-on-actions#accessing-secrets)

## Scope and configuration

The parent-to-head raw diff contains exactly one addition, mode `100644`, at `.github/dependabot.yml:1–35`. The committed blob is `1ca071bd33d02ad4190d5456bb9a1e111713a4c1`. Its 917 raw bytes hash to SHA-256 `2e377ca4d05174f488f304f012f57b79c65a6a8305636bd44f55d4f680897ecd`, with 35 LF and zero CR bytes. The blob and result tree match the approved dry run. Its recorded YAML parse exited 0 (`docs/verification/deps-03-dryrun/dryrun.txt:4–7`). This satisfies LAW-01 and LAW-08 scope. The diff adds no workflow, manifest, lockfile, source, test, settings mutation or merge automation.

| Decision | File evidence and behavior |
| --- | --- |
| Valid v2 and root directories | Lines 2–7 and 23–26 supply each required key. The npm workspace root declares `packages/*` in `package.json:7–9`. The only npm lockfile is at the root and records the five workspace packages (`package-lock.json:11,3506–3528`). The Actions entry uses GitHub's prescribed `/` for workflow discovery. [Required keys](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference#required-keys) · [Directory rules](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference#directories-or-directory) |
| D1 and D3, major updates | Lines 14–16 ignore routine npm major upgrades through the update type alone. A security fix requiring a major bump remains eligible when Dependabot can resolve it. [Ignore rule](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference#ignore) · [GitHub's explanation of update types and security updates](https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/manage-your-dependency-security/controlling-dependencies-updated#allowing-specific-semantic-versioning-levels-for-updates) |
| D1 and D3, cooldown | Lines 11–12 set a seven-day release age for npm version updates. Security fixes bypass this delay. [Cooldown](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference#cooldown) |
| D1 and D2, groups | Lines 17–20 collect all eligible npm minor and patch updates into one grouped PR. Lines 31–33 collect all eligible action version updates, including majors, into one separate grouped PR. Both wildcard groups default to version updates. [Groups](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference#groups) |
| D1–D3, open PR limits | Lines 13 and 30 each permit one open version-update PR for that ecosystem. Security-update PRs have GitHub's separate fixed limit of ten. [Open PR limits](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference#open-pull-requests-limit) |
| D1 and D2, schedules | Lines 6–10 and 25–29 specify Monday at 03:00 local time for both ecosystems. Weekly interval, lowercase weekday, 24-hour time and the IANA zone are valid. The runtime recognized `Asia/Ho_Chi_Minh` at UTC+07:00. [Schedule](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference#schedule) |
| D1 and D2, commit prefixes | Lines 21–22 and 34–35 use valid prefixes `chore(deps)` and `ci(deps)`. Each is within 50 characters. GitHub appends a colon after the closing parenthesis. [Commit message prefix](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference#commit-message) |

## CI and merge authority

Main branch protection lists only `quality-gate` as required, with enforcement for everyone. Repository auto-merge is disabled, and PR #120 has `auto_merge: null`. The implementation leaves CI intact. D5 at WP line 21 requires the owner's go-ahead per bot PR, scope inspection, Claude Tester's seven gates and full smoke at the PR head, bundle comparison, independent Astra review and evidence in Git before G5 goes to dot. D2 at WP line 18 specifically requires the owner's words for Actions workflow changes. The owner or dot retains merge authority. The separate Tester run and G5 are outside this verdict.

## Builder evidence

The final manifest covers all 27 other files in the delivery directory. Independent SHA-256 reads matched every entry, including the final README, phase index and verification log. The log's earlier count of 26 describes the inventory immediately before its own verification log was added (`README.md`, final paragraph, and `SHA256SUMS.txt:1–27`).

I matched the 19 phase records in `runner-exits.json` to the individual logs' HEAD, tree, base, UTC boundaries, child exits and completion markers. The commit phase also prints its new tree at `runner/deps03.txt:33–34`. All phases and child commands exited 0. No runner phase, gate or smoke run repeats. The CPU sampler took a second reading within the single quiet phase after the first peak exceeded the threshold (`runner/quiet-gates.txt:18,30`).

| Recorded result | Evidence in delivery |
| --- | --- |
| Gates 1–7 ran in order at the reviewed head, each exit 0 | `runner/gates.txt:1–11,20,33,74,1200,1375,1397,1452` |
| 154 architecture tests and 3,719 unit tests passed | `runner/gates.txt:1360–1365,1385–1386` |
| Full CI=1 smoke passed all 473 tests | `README.md:31–32`, `runner/smoke.txt:1–11,531,551` |
| Regular push followed smoke and remote matched head | `runner/push.txt:9–14,30–38`, corroborated by the live branch-ref GET |
| GitHub status at review | PR #120 open, required `quality-gate` in progress, `claude-review` successful, no submitted GitHub review |

## Review commands and sources

Commands below identify the objects and GET endpoints used. Repeated file reads and display-only filters are consolidated. All Builder commands quoted in the evidence above were read from logs.

```text
git show 1bc55d6:docs/superpowers/plans/2026-12-05-deps-03-dependabot.md
git show 1bc55d6:docs/verification/deps-03-dryrun/
git show 1bc55d6:docs/verification/deps-03-dryrun/d.patch
git show 1bc55d6:docs/verification/deps-03-dryrun/dependabot.yml
git show 1bc55d6:docs/verification/deps-03-dryrun/dryrun.txt
git grep -n (decisions, known issue, steps) 1bc55d6 -- docs/superpowers/plans/2026-12-05-deps-03-dependabot.md
git diff --stat 96e9432 55b1985
git diff --raw --no-abbrev 96e9432 55b1985
git diff --name-status 96e9432 55b1985
git cat-file -p 55b1985
git show --format= --name-only 55b1985 --
git cat-file -s 55b1985:.github/dependabot.yml
git cat-file -s 1bc55d6:docs/verification/deps-03-dryrun/dependabot.yml
git cat-file blob 55b1985:.github/dependabot.yml | sha256sum
git cat-file blob 55b1985:.github/dependabot.yml | tr -cd "\015" | wc -c
git cat-file blob 55b1985:.github/dependabot.yml | wc -l
git grep -n '^' 55b1985 -- .github/dependabot.yml
git show 55b1985:package.json
git grep --name-only -e lockfileVersion 55b1985 -- ':(glob)**/package-lock.json' package-lock.json
git grep -n -e 'packages/' 55b1985 -- package-lock.json
git show 55b1985:.github/workflows/claude-code-review.yml
git grep -n -e '^' 55b1985 -- .github/workflows/ci.yml .github/workflows/claude-code-review.yml
gh api repos/tanntran2000/Build-Settlement --jq '{security_and_analysis,allow_auto_merge,default_branch}'
gh api -i repos/tanntran2000/Build-Settlement/vulnerability-alerts
gh api repos/tanntran2000/Build-Settlement/automated-security-fixes
gh api repos/tanntran2000/Build-Settlement/rules/branches/main
gh api repos/tanntran2000/Build-Settlement/branches/main --jq .protection
gh api repos/tanntran2000/Build-Settlement/git/ref/heads/main --jq .object.sha
gh api repos/tanntran2000/Build-Settlement/git/ref/heads/ci/deps-03-dependabot --jq .object.sha
gh api 'repos/tanntran2000/Build-Settlement/pulls?state=open&head=tanntran2000:ci/deps-03-dependabot'
gh api repos/tanntran2000/Build-Settlement/pulls/120
gh api repos/tanntran2000/Build-Settlement/commits/55b1985c09a33e5c7fbbd19202f88b6987b9f187/check-runs
gh api repos/tanntran2000/Build-Settlement/pulls/120/reviews
```

Local evidence reads used `Get-ChildItem`, `Get-Content -Encoding UTF8`, `Select-String` and `Get-FileHash -Algorithm SHA256` under `C:/Users/Admin/.t3/local-drafts/deps03-dependabot/delivery/`. Binary blob checks used native byte pipes. The documentation links in the table point to the GitHub.com reference inspected during this review.
