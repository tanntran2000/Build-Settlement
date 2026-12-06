VERDICT: PASS

# Independent review of Dependabot PR #122, round 5

Astra · 2026-12-06 · [PR #122](https://github.com/tanntran2000/Build-Settlement/pull/122)

| Reviewed object | Git identity |
|---|---|
| PR head | `3ea70509d04bb6b667bf7a6f7c5905cb1d368deb` |
| Tested tree | `9a08fac85df3c9399a074b491e25e03476c66f2e` |
| PR base, head parent and fetched main | `73694fdae8c08db7e19f4148131d658c7b248ebb` |
| Evidence commit on fetched docs branch | `4535d581a186578c21abbb83cdfa9175ffef0d05` |
| Evidence tree | `9ec8ec39721f0c58a0500a7f92785b4419cd8cc4` |
| Evidence parent | `deaad8ba0d6c475147dfedf9a4424fdc31e0d4cb` |

**P1 — Round 4’s finding is closed.** The corrected snapshot contains an explanatory header followed by the historical Haven section. The retained section matches the old section byte for byte through its final line, with one trailing LF removed. The following digests were calculated independently from the Git blob and the decoded GitHub body. The two prefixes also passed a direct byte comparison using the first byte of the unique heading `## Haven verification (DEPS-03 D5)` as the boundary. [Corrected snapshot](https://github.com/tanntran2000/Build-Settlement/blob/4535d581a186578c21abbb83cdfa9175ffef0d05/docs/verification/dependabot-pr122/claude-tester/pr122-body-after-hold3.md)

| Input | Bytes | SHA-256 |
|---|---:|---|
| Full snapshot at `deaad8b` | 53,694 | `4c711c1e0db323acdb6230dd1d0db0c1726eb6cb582677f8cccfb7983f62bf47` |
| Prefix of that snapshot | 51,731 | `c548428430df8005b4e3a2461128d85b58ea402ac127ce1632a800ea63f4ad6d` |
| Prefix of the live PR body | 51,731 | `c548428430df8005b4e3a2461128d85b58ea402ac127ce1632a800ea63f4ad6d` |

Both values in the corrected header match. The full copy remains accessible at the parent commit, as disclosed in HOLD 4. Across all 41 current evidence files, I found zero occurrences of the ten contributor account identifiers drawn from the 33 archived credits, zero GitHub profile links, and no third-party email address. The at-sign matches are package scopes or versions. Credential checks covered private keys, common token formats, authenticated URLs and credential assignments. The OAuth value quoted in HOLD 1 is empty. I found no exposed secret or other merge blocker at the reviewed head. [HOLD 4](https://github.com/tanntran2000/Build-Settlement/blob/4535d581a186578c21abbb83cdfa9175ffef0d05/docs/verification/dependabot-pr122/HOLD-4.md)

**P2 — None.**

**P3 — Verification notes.**

- The live Haven section pins the full evidence commit, states 40/40, and contains these eight decisions in the same order as the committed owner record. Both texts matched the supplied strings exactly. [Owner record](https://github.com/tanntran2000/Build-Settlement/blob/4535d581a186578c21abbb83cdfa9175ffef0d05/docs/verification/dependabot-pr122/owner-approval-record.md)

  1. “Dependabot trước rồi tới R-032”
  2. “b đi”
  3. “Duyệt G1”
  4. “Duyệt #122”
  5. “Ghi nhận, đi tiếp”
  6. “A: test lại có giờ”
  7. “Duyệt sửa body”
  8. “Duyệt sửa bản sao”

- All eight changed paths belong to the PR evidence folder. Test logs and scripts retain their earlier Git objects. README and HOLD-4 accurately describe the prior verdict, owner decision, snapshot chronology and correction. The included round-4 verdict hashes to `532ec69e7a02b409c02a84ac189baec3c0ed336c198f04b2a9ab4151e022a379`. The manifest lists every other file exactly once. All 40 raw blob streams matched, and all 41 files decoded as strict UTF-8 without a replacement character. [Manifest](https://github.com/tanntran2000/Build-Settlement/blob/4535d581a186578c21abbb83cdfa9175ffef0d05/docs/verification/dependabot-pr122/SHA256SUMS.txt)
- The live section agrees with the README on the three package files, six direct updates, Vite resolution, transitive devalue update and Tester results. Gates 1–7 exited 0, with 154 architecture tests, 3,719 unit tests and 473/473 full smoke tests (40.1 minutes on rerun). The Tester recorded zero host power events. First download rose from 189,320 to 193,638 B gzip, leaving 6,362 B under the 200,000 B budget. Those results belong to the earlier Tester runs at this same head. Round 5 used committed evidence and read-only GitHub queries. [Evidence README](https://github.com/tanntran2000/Build-Settlement/blob/4535d581a186578c21abbb83cdfa9175ffef0d05/docs/verification/dependabot-pr122/README.md)
- GitHub reports OPEN, MERGEABLE and UNSTABLE. The sole required check passed at this head on attempt 1. The sole failed check is the non-required Claude review on attempt 1, released by the owner in HOLD 1. G5 remains with dot or Tân. [Quality gate](https://github.com/tanntran2000/Build-Settlement/actions/runs/47545018362) · [Claude review](https://github.com/tanntran2000/Build-Settlement/actions/runs/47545018415)

## Commands and exit codes

The following groups repeated object reads. `E` means the evidence commit above, `P` its parent and `D` the directory `docs/verification/dependabot-pr122`. Git and GitHub reads exited 0 unless indicated.

```text
git fetch origin
git show -s --format='%H %T %P' E P 3ea7050 73694fd origin/main origin/docs/dependabot-pr122
git show -s --format='%H' origin/main
git show -s --format='%H' origin/docs/dependabot-pr122
git diff --stat P E
git diff --name-status P E
git diff --name-only 73694fd...3ea7050
git diff --check 73694fd...3ea7050
git grep -n -F 'Evidence never contains' 3ea7050 -- AGENTS.md
git ls-tree -r --name-only E D
git ls-tree -rl E D
git ls-tree -r E:D
git show E:D/FILE
git cat-file blob E:D/FILE
git cat-file blob P:D/FILE
git cat-file blob BLOB
git cat-file blob BLOB | sha256sum
gh pr view 122 --json body,headRefOid
gh pr view 122 --json baseRefOid,headRefOid
gh pr view 122 --json headRefOid,baseRefName,state,isDraft,mergeStateStatus,mergeable,reviewDecision,statusCheckRollup
gh pr checks 122
gh pr checks 122 --required
gh api repos/tanntran2000/Build-Settlement/actions/runs/47545018362 --jq '[.head_sha,.conclusion,.run_attempt]'
gh api repos/tanntran2000/Build-Settlement/actions/runs/47545018415 --jq '[.head_sha,.conclusion,.run_attempt]'
```

Each of the 40 manifest comparisons piped standard output from Git directly to sha256sum. Both processes exited 0 for every entry. In-memory comparisons used the raw Git bytes, UTF-8 bytes of the JSON body string, strict UTF-8 decoding, SHA-256, ordered quote matching and a folder-wide identifier and credential scan. The all-checks command exited 1 for the released failure. The required-checks command exited 0. An initial shell probe exited 1 before hashing, and a secondary CLI context lacked authentication. The successful raw pipelines and the authenticated read-only CLI supplied the results above.