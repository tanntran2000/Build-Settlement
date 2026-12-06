VERDICT: FAIL

# Independent review of Dependabot PR #122, round 4

Astra · 2026-12-06 · PR head `3ea70509d04bb6b667bf7a6f7c5905cb1d368deb` · evidence `deaad8ba0d6c475147dfedf9a4424fdc31e0d4cb`

Round 3's P1 is closed. One new P1 in the evidence added for HOLD 3 blocks G5.

## P1 — The archived PR body includes third-party account identifiers

The newly added `claude-tester/pr122-body-after-hold3.md` copies Dependabot's upstream release notes into the evidence folder. Beginning on line 97, 33 contributor credits link to 10 distinct GitHub profiles and display the corresponding handles. These are public credits that identify individual contributor accounts. Section 6.6 says evidence may contain personal data only within the owner's quoted decisions. The credits are outside those decisions. A credential-pattern search found no token or private-key match. [Snapshot, line 97](https://github.com/tanntran2000/Build-Settlement/blob/deaad8ba0d6c475147dfedf9a4424fdc31e0d4cb/docs/verification/dependabot-pr122/claude-tester/pr122-body-after-hold3.md#L97) · [AGENTS.md §6.6](https://github.com/tanntran2000/Build-Settlement/blob/3ea70509d04bb6b667bf7a6f7c5905cb1d368deb/AGENTS.md#L111)

To close this finding, store the Haven verification excerpt and a SHA-256 of the omitted Dependabot text in the evidence snapshot. Update the README and manifest, pin the resulting evidence commit in the live verification section, and verify that pin and the manifest. The correction concerns the evidence folder. The existing test results apply to the same PR head.

## P2

None.

## P3 — Verified closure and unchanged checks

- **Live PR body.** The Haven section links directly to the evidence folder at the full `deaad8b` commit, reports 36/36, and reproduces all seven supplied decisions verbatim in order. I independently compared the quoted strings with the owner record, including “A: test lại có giờ” and “Duyệt sửa body”. The 51,731 UTF-8 bytes before the Haven heading match the committed readback from the first HOLD 3 edit, including its line endings. That readback still names `3dabeb1` and has six decisions, as expected for the intermediate copy. The repository events and timeline GETs did not provide the body from before the first edit. The direct equality comparison therefore covers the archived readback and the live body. [PR #122](https://github.com/tanntran2000/Build-Settlement/pull/122) · [Owner record](https://github.com/tanntran2000/Build-Settlement/blob/deaad8ba0d6c475147dfedf9a4424fdc31e0d4cb/docs/verification/dependabot-pr122/owner-approval-record.md)
- **Results.** The PR body agrees with the README for gates 1–7 (all exit 0), 154 architecture tests, 3,719 unit tests, 473/473 smoke tests in 40.1 minutes on rerun, and zero recorded host power events. First download increased by 4,318 B gzip, from 189,320 to 193,638 B, leaving 6,362 B under the 200,000 B budget. The PR changes two manifests and the lockfile. Its six direct updates and transitive Vite and devalue outcomes agree with the README. These are the Tester's previously verified results. [Evidence README](https://github.com/tanntran2000/Build-Settlement/blob/deaad8ba0d6c475147dfedf9a4424fdc31e0d4cb/docs/verification/dependabot-pr122/README.md)
- **Git evidence.** The tested tree is `9a08fac85df3c9399a074b491e25e03476c66f2e`. Its parent, fetched main and live PR base are `73694fdae8c08db7e19f4148131d658c7b248ebb`. The evidence tip has tree `8d3e730fb1ffa7b176a27727f1dafa71e0789932` and parent `3dabeb13c2335af6001c8481d7de69764ca3a94b`. All eight changed paths are in the evidence folder. Prior test logs and scripts have identical Git objects. README and HOLD-3 accurately record the previous verdict, the owner's release, and the intermediate body update. The round-3 verdict blob matches the supplied SHA-256. The 36 unique manifest paths cover every other file exactly once. All 36 raw blob hashes match, and all 37 files decode as UTF-8. [HOLD 3](https://github.com/tanntran2000/Build-Settlement/blob/deaad8ba0d6c475147dfedf9a4424fdc31e0d4cb/docs/verification/dependabot-pr122/HOLD-3.md) · [Manifest](https://github.com/tanntran2000/Build-Settlement/blob/deaad8ba0d6c475147dfedf9a4424fdc31e0d4cb/docs/verification/dependabot-pr122/SHA256SUMS.txt)
- **CI and merge status.** The sole required check, `quality-gate`, passed in run 47545018362. The sole failed check, `claude-review`, is run 47545018415. Both report attempt 1 at the reviewed head. HOLD 1 records the bot-actor rejection and the owner's release. GitHub reports OPEN, MERGEABLE and UNSTABLE. The PR-head whitespace check exited 0. The separate evidence-delta whitespace check flagged three inherited carriage returns and a terminal blank line in the body snapshot, plus a Markdown line break in the thread export. Those diagnostics are confined to the copied records. [Quality gate](https://github.com/tanntran2000/Build-Settlement/actions/runs/47545018362) · [Claude review](https://github.com/tanntran2000/Build-Settlement/actions/runs/47545018415) · [HOLD 1](https://github.com/tanntran2000/Build-Settlement/blob/deaad8ba0d6c475147dfedf9a4424fdc31e0d4cb/docs/verification/dependabot-pr122/HOLD-1.md)

## Commands and exit codes

Below, E is `deaad8b`, D is `docs/verification/dependabot-pr122`, and REPO is `tanntran2000/Build-Settlement`. Repeated object and GET reads are grouped. All evidence came from committed blobs and read-only GitHub queries. No project script, build or test was run.

```text
git fetch origin
git show -s --format='%H %T %P' 3ea7050 deaad8b 3dabeb1 origin/main origin/docs/dependabot-pr122
git show -s --format='%H' origin/docs/dependabot-pr122
git show -s --format='%H %T' 494e1df 187b8f7
git diff --stat 3dabeb1 deaad8b
git diff --name-status 3dabeb1 deaad8b
git diff --no-ext-diff 3dabeb1 deaad8b -- D/README.md D/owner-approval-record.md D/HOLD-3.md
git diff --check 3dabeb1 deaad8b
git diff --name-only 73694fd...3ea7050
git diff --check 73694fd...3ea7050
git ls-tree -r --name-only E D
git ls-tree -r E:D
git show E:D/FILE
git cat-file blob E:D/claude-tester/pr122-body-after-hold3.md
git cat-file blob BLOB | "C:\Program Files\Git\usr\bin\sha256sum.exe"
git cat-file blob BLOB | "C:\Program Files\Git\usr\bin\iconv.exe" -f UTF-8 -t UTF-8 >NUL
git grep -n -F 'Evidence never contains' 3ea7050 -- AGENTS.md
git grep -n -F 'The PR body links' 3ea7050 -- AGENTS.md
git grep -n -F 'Thanks <a href=' E -- D/claude-tester/pr122-body-after-hold3.md
git grep -l -I -E CREDENTIAL_PATTERN E -- D
gh pr view 122 --repo REPO --json body,headRefOid
gh pr view 122 --repo REPO --json state,isDraft,mergeable,mergeStateStatus,reviewDecision,baseRefOid,headRefOid
gh pr checks 122 --repo REPO
gh pr checks 122 --repo REPO --required
gh api repos/REPO/actions/runs/RUN --jq '[.head_sha,.conclusion,.run_attempt]'
gh api 'repos/REPO/issues/122/timeline?per_page=100' --jq '[.[].event]'
gh api 'repos/REPO/events?per_page=100' --jq FILTER
gh api --method GET graphql -f QUERY
```

The Git show reads covered the manifest, README, owner record, HOLD 1, and round-3 brief, verdict and thread export. The raw-byte pipelines ran through cmd.exe, with 36 successful sha256sum invocations and 37 successful iconv invocations. The credential search checked private-key headers and common GitHub, AWS, OpenAI and Slack token formats and returned 1 for zero matches. The all-checks query returned 1 for the released failure and the required-checks query returned 0. The evidence-delta whitespace check returned 1. The attribution search and remaining substantive reads and comparisons succeeded. For the historical-body lookup, an initial events filter returned 1 on a quoting error, the corrected GET returned 0 with no opening body, and the GraphQL GET returned the schema. A filename-only read of the local task draft directories found no earlier body in the Tester directory.
