# Mansion R4 correction 38, step 2

Completed on 2026-12-01 UTC by the Mansion R4 Builder. The merge of main into `feat/mansion-furniture` and the regular push succeeded. This delivery covers the merge, immediate tree checks, dependency installation and audit. Claude Tester runs gates 1–7 and the full smoke at the new head next.

- PR: https://github.com/tanntran2000/Build-Settlement/pull/113
- Delivered HEAD: `11f68138d4a0985565c35b30d129e5c272d455c7`
- Delivered tree: `de2ba9e372320c0ace3f4b0b37d728f896da747a`
- First parent / previous feature head: `4f0c3935e365ab8d3f4ab607bb9719e170807fc7`
- Second parent / merged main: `27ea1c99f37add27c1a33168bcf88e32891a7091`
- Previous main base used to verify the dependency delta: `3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9`
- Merge subject: `Merge main (DEPS-01 cross-spawn update) into feat/mansion-furniture`
- Binding plan: `binding-plan-391796e.md`, SHA-256 `62eaadbde718c6858d346f360e6909bae8c9b7204fdbc57e16374f262e89bc9b`. The local plan was verified byte-identical to `docs/superpowers/plans/2026-11-28-mansion-rooms.md` at `391796e54402e2ed66766231df7942e737b7ea76`.

## Owner authorization

Owner (Tân), verbatim: "Mở PR deps riêng", then "Dot đã merg và xanh".

The orchestrator directed the main-to-feature merge after DEPS-01 PR #114 was merged and its main CI was green. No PR metadata was edited and no PR was merged in this step.

## Immediate checks after the merge

These checks ran immediately after the merge in the same process, before npm or any other post-merge action. [step3-checks.txt](step3-checks.txt) contains commands, full output, exit codes and UTC. [step3-checks.json](step3-checks.json) records the assertions.

| Check | Observed result |
| --- | --- |
| Merge / unmerged index entries | Merge exit 0; no conflicts; unmerged entries empty |
| Changed paths from `4f0c393` | Exactly `package-lock.json` |
| Diff size | Exactly 3 removed lines and 3 added lines |
| Approved delta equality | Raw zero-context diff equals old main `3c956f7` → merged main `27ea1c9` |
| Merge tree | Exactly `de2ba9e372320c0ace3f4b0b37d728f896da747a`, matching the orchestrator's dry run |
| Ordered parents | Exactly `4f0c3935e365ab8d3f4ab607bb9719e170807fc7`, then `27ea1c99f37add27c1a33168bcf88e32891a7091` |
| Committed lockfile CR bytes | 0 |
| Committed lockfile SHA-256 | `24740ab485b6a351edc1e733ddc90dcfdecf54e5224fd8f223e8aa52de350b15` |
| Worktree | Clean |

The complete delta is the cross-spawn version, resolved tarball and integrity lines: 7.0.6 → 7.1.2. [actual-deps-only.patch](actual-deps-only.patch) and [expected-deps-only.patch](expected-deps-only.patch) are byte-identical. [lockfile-committed.json](lockfile-committed.json) is the raw committed blob used for the CR and SHA-256 checks. No line-ending setting or `core.autocrlf` override was used.

## Installation, audit and push

| Command | Exit | Result / evidence |
| --- | --- | --- |
| `git merge --no-ff origin/main --file …/merge-message.txt` | 0 | [merge.txt](merge.txt) |
| `npm ci` | 0 | 190 packages added, 196 audited; [npm-ci.txt](npm-ci.txt) |
| `npm audit --audit-level=moderate` | 0 | 0 vulnerabilities; [npm-audit.txt](npm-audit.txt) |
| `git push -u origin feat/mansion-furniture` | 0 | Regular fast-forward `4f0c3935..11f68138`; [push.txt](push.txt) |

`npm ci` emitted an `allow-scripts` warning for esbuild 0.25.12. Its full text is retained in the install log; no script approval or configuration was changed. Installed cross-spawn was verified as 7.1.2. The committed lockfile stayed byte-identical after installation.

[pre-push-checks.json](pre-push-checks.json) records a clean worktree, unchanged head/tree and the exact approved diff before pushing. [remote-verification.json](remote-verification.json) records the successful remote query showing `refs/heads/feat/mansion-furniture` at the delivered HEAD, a clean local worktree and both exact parents after the push.

No gate, unit, build, smoke or performance run was performed in this step, as explicitly directed. No force push was used. The required local gates and smoke remain Claude Tester's next step; this delivery makes no claim about their result at the new head.

## Retained environment

The assigned worktree is retained on `feat/mansion-furniture`. The merged `chore/deps-01-cross-spawn` branch is retained unchanged at `34db76e2e20773d311e8976fbf29a429a62159d4`. No worktree, output or cache cleanup was performed; reclaimed storage: 0 bytes.

## Evidence integrity

All text is UTF-8. `SHA256SUMS.txt` uses LF and covers every file in this directory except itself, including the evidence helper. No nested manifest is needed because there are no nested directories. The manifest is checked with Git for Windows `sha256sum -c` after writing it.

An evidence-only console display encountered a CP1252 encoding error when printing the already-saved Vietnamese correction text. The remote checks and their JSON write had already succeeded. A subsequent ASCII-escaped display preserved and showed the UTF-8 text. [evidence-console-note.txt](evidence-console-note.txt) records this reporting issue; no setup, merge, audit or push command was repeated.

## Correction 38, verbatim

### Correction 38 (R4 PR #113 required CI npm audit failure, 2026-12-01)

Owner (Tân), verbatim: "Chạy lại khi máy rảnh", then "Mở PR deps riêng". The Builder re-ran correction 37 at the same head `4f0c393` on a quiet machine (gates 1–7 exit 0, `CI=1` smoke 469/469) and pushed. Required `quality-gate` run 46601272396 then failed only at "Verify dependencies (npm audit)", before any test: GHSA-ghv9-86vm-4v8m (cross-spawn, critical, `>=7.0.0 <7.1.0`, published 2026-12-01T02:58Z) matches `cross-spawn` 7.0.6, a dev-only dependency of `eslint`. `main` has the same lockfile, so every PR is blocked.

1. A separate work package, DEPS-01 (`docs/superpowers/plans/2026-12-01-deps-01-cross-spawn.md` on `docs/deps-01`), lands the lockfile-only fix on `main` first. PR #113 carries no dependency change of its own.
2. After DEPS-01 is merged, the Builder merges `origin/main` into `feat/mansion-furniture` (merge commit, regular push, no force; `main` protection requires an up-to-date branch and does not require linear history). Any merge conflict, or any change from `main` other than the DEPS-01 lockfile delta, is a HOLD.
3. Then Claude Tester gates 1–7 and the full `CI=1` smoke at the new head, Astra round 5 limited to the correction 37 line and the merge of `main`, the evidence refresh, and G5 once required CI is green. Any setup, gate, smoke, CI or review failure is a HOLD for the owner; no further attempt.
