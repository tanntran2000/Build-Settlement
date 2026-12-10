VERDICT: PASS

# Haven PR #126 · P7-C C2 · Astra independent review, round 3

Reviewed head `df56612e630f5e49e1471806ba42562b7d160c40`, tree `aeabeef4fca59dca8658ced730deaa58feffe3e8`, against base `95b4a544a229e2608cf0c3ddf414f57d860bd068`. The PR GET confirmed both SHAs. The sole parent is the round-2 head, `0fd54aba6f2207f05886a711e9b6ee0d8b056c22`.

## Findings by severity

- **P1** — None in C2.7.
- **P2** — The round-2 focus finding is fixed. At `packages/ui/src/CharacterLifeCity.svelte:74`, the handler saves the active element before awaiting the panel. On rejection, line 77 focuses the management heading only on identity equality, then line 78 returns. On success, after the Svelte tick, line 80 returns on identity mismatch, before the heading focus at line 83. Neither continuation has a body or detached-element exception.
- **P3** — None in C2.7.

## Regression coverage

At `tests/e2e/acquisition.spec.ts:28`, one test iterates over resolve and reject. Each iteration registers a route, navigates afresh, and keyboard-activates the Guild tile. Lines 33–37 hold the actual acquisition module request until release, then continue or abort it. Lines 45–54 wait for the intercepted request and loading indicator, verify that the Guild tile owns focus, click page text, and verify that the body owns focus while the original tile is still connected. Only then does the test release the request.

Lines 57–65 distinguish a rendered Guild heading from a visible panel-load error, wait a frame, check the corresponding heading did not take focus, and require the body still to own focus and the original tile still to be connected. The resolve iteration cannot satisfy the abort iteration's error assertion.

**Would it fail on the parent? Yes.** At `0fd54ab:packages/ui/src/CharacterLifeCity.svelte:80`, body focus bypassed the success guard and line 83 moved focus to a heading. That violates the resolve assertions at the reviewed test's lines 62 and 64. On abort, the parent's line 77 explicitly focused the management heading, violating lines 63 and 64 if reached. Resolve runs first, so its failure would stop that parent run before abort. The Builder reported a RED failure at the intended focus assertion. The parent behavior described here was independently checked from the diff.

## Scope and verification

Correction 9 at `docs/superpowers/plans/2026-12-07-p7c-npc-player.md:268`–273, commit `4659e89bebab82cbd7b9c3c33b211a873178fd97`, records Tân's decision of 2026-12-10 verbatim: "Builder sửa 2 dòng + 1 test (Recommended)".

The base-to-head name/status comparison retains all 21 earlier paths and their statuses, adding only `tests/e2e/acquisition.spec.ts` to the changed-path list (22 total). C2.7 changes two files, +52/−2. The component replaces two guard lines. The spec adds a single 50-line hunk before the existing tests, preserving every existing test and assertion. The base-to-head whitespace check exited 0. No new defect or scope deviation was found in the delta.

This verdict covers the independent source review. The Builder reported acquisition 7/7, gates 1–7 exiting 0, unit 3,843/3,843, architecture 154/154, smoke 475/475, and first download 198,141 B gzip. The independent Tester's rerun was in progress at handoff. The Reviewer did not run tests, builds, or project scripts.

## Inspection commands

All commands exited 0. The report write and SHA-256 read concern only the requested external file.

```text
git fetch origin
git show -s --format='%H %T %P %s' df56612e630f5e49e1471806ba42562b7d160c40
git diff --no-ext-diff --name-status 95b4a54 df56612
git diff --no-ext-diff --stat 0fd54ab df56612
git diff --no-ext-diff 0fd54ab df56612 -- packages/ui/src/CharacterLifeCity.svelte tests/e2e/acquisition.spec.ts
Get-Content -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC2/astra-review/astra-round2.md' -Raw -Encoding UTF8
git grep -n -i -e 'Correction 9' -e '22 paths' -e 'Builder sửa 2 dòng' 4659e89bebab82cbd7b9c3c33b211a873178fd97 -- docs/superpowers/plans/2026-12-07-p7c-npc-player.md
git diff --no-ext-diff --name-status 95b4a54 0fd54ab
git grep -n -A 6 '### Correction 9' 4659e89b -- docs/superpowers/plans/2026-12-07-p7c-npc-player.md
git grep -n -A 20 -B 3 'export async function focusManage' df56612 -- packages/ui/src/CharacterLifeCity.svelte
git grep -n -A 51 'acquisition loading respects' df56612 -- tests/e2e/acquisition.spec.ts
git show df56612:packages/ui/src/lazy-panel.ts
git grep -n -e 'keyActivate' -e 'importLife' -e 'function go(' df56612 -- tests/e2e/acquisition.spec.ts tests/e2e/*helper*.ts
git diff --check 95b4a54 df56612
gh api --method GET repos/tanntran2000/Build-Settlement/pulls/126 --jq '[.number,.state,.head.ref,.head.sha,.base.ref,.base.sha]'
git grep -n -e 'AcquisitionPanel' -e 'managementHeading' -e 'focusManage' df56612 -- packages/ui/src/CharacterLifeCity.svelte packages/ui/src/InsideCity.svelte
Get-FileHash -Algorithm SHA256 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC2/astra-review/astra-round3.md'
```
