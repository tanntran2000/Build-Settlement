# E4a GREEN HOLD: runner contract conflicts

Release: f8bb8b4e313d3f39a186fdaf5adbfb68fdfe4057, docs/codex-handoff/carry-over/briefs/e4a-green-tuf.md.
Model: gpt-6.1-sol; effort: xhigh.

Step 1 repository and frozen-file checks passed. Implementation has not started. The existing RED runner HOLD and RED delivery files remain in place pending clarification of the release commands.

## Successful checks

Both requested fetches exited 0:

```
git fetch origin docs/codex-handoff
From https://github.com/tanntran2000/Build-Settlement
 * branch              docs/codex-handoff -> FETCH_HEAD

git fetch origin main docs/p7-npc-design docs/codex-handoff
From https://github.com/tanntran2000/Build-Settlement
 * branch              main       -> FETCH_HEAD
 * branch              docs/p7-npc-design -> FETCH_HEAD
 * branch              docs/codex-handoff -> FETCH_HEAD
```

Worktree: C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4a.

```
git rev-parse origin/main
f2f0227d15939bf5ff252e469b48282f17339d89

git rev-parse HEAD HEAD^{tree}
f2f0227d15939bf5ff252e469b48282f17339d89
df062e6d5118213d96fb3c999c4e23c7f9d64862

git branch --show-current
feat/p7e-e4a-ntr-relationship

git status --porcelain
 M packages/ui/src/__tests__/npc-sheet-view.test.ts
 M tests/e2e/character-life-navigation.helpers.ts
 M tests/e2e/npc-actions.spec.ts
 M tests/e2e/npc-bonds.spec.ts
 M tests/e2e/npc-sheet.spec.ts
?? packages/ui/src/__tests__/npc-ntr-view.test.ts
?? tests/e2e/npc-ntr.helpers.ts
?? tests/e2e/npc-ntr.spec.ts

git diff --cached --name-only
(empty)
```

Every repository check exited 0. All eight LF-normalised SHA-256 prefixes match the release. Full digests:

```
a3f4576a09e5e660af4dad5c567c2be8b6bf3c8a37c9f61e55f5af6e0769c91c  packages/ui/src/__tests__/npc-sheet-view.test.ts
d6801d65e72cde14f0a08eb45d3a6f23669836345f5d927930b8c320cf6dbef2  tests/e2e/character-life-navigation.helpers.ts
a08dac2c918c89dec49998bc20f852f35f392722b821bac0d8cf58e5d4b86a6d  tests/e2e/npc-actions.spec.ts
607da428debef86beefa96c24342a228582e92f9a683e577399779a764c7f05b  tests/e2e/npc-bonds.spec.ts
43ffc63df0afe29507dd7cec255d0f58c337c010108423844389b3e2aab45f66  tests/e2e/npc-sheet.spec.ts
ad4b051f948f579b334d6f1593f95e7fe9277f13bd51a0bc88464023a1a182cd  packages/ui/src/__tests__/npc-ntr-view.test.ts
862df385ff10322cc570164fca8991791ca44c5a14aa0eaf3abe68cf7086a776  tests/e2e/npc-ntr.helpers.ts
a00b197439a6a8568ac545a4645cd81265c7e2413c3bbf6d995b9d7e51ca328a  tests/e2e/npc-ntr.spec.ts
```

## Blocking runner contracts

The Claude-owned shared runner was read without edits at C:/Users/ADMIN/.t3/local-drafts/_shared/haven-run.cjs. There has been no failing GREEN execution; these are deterministic command conflicts found before execution.

1. GREEN step 2 prescribes `R red:e4a-green-unit -- npx vitest run <the 2 focused unit files>` and requires 38/38. The runner documents `red` as passing only on nonzero exit, and its implementation says:

```
if (expectFail) { check(r.status !== 0, 'RED: command exits non-zero'); return r.stdout; }
```

A successful 38/38 run exits 0 and would therefore create a runner HOLD. Requested correction: `R run:e4a-green-unit -- npx vitest run packages/ui/src/__tests__/npc-ntr-view.test.ts packages/ui/src/__tests__/npc-sheet-view.test.ts`.

2. GREEN step 4 passes the commit message directly as the argument. The runner accepts a message FILE path, checks that it exists, then uses `git commit -F <file>`:

```
const msg = path.resolve(rest[0] || '');
check(fs.existsSync(msg), 'Commit message file ' + msg);
```

Requested correction: write the exact approved message to a draft text file and pass that absolute file path to `R commit:e4a-commit`.

No product or test edit, new commit, timing, GREEN test, gate, smoke, size measurement or push was made in this turn. No PR was opened. The two GREEN screenshots are pending implementation and the focused browser run. Existing RED evidence and changes remain intact.

Next action: relay approval of these two runner-syntax corrections; then resume release step 1 at the RED archival moves and continue GREEN.
