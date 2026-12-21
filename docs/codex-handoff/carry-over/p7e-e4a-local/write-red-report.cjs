const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const base = __dirname, delivery = path.join(base, 'delivery');
const results = JSON.parse(fs.readFileSync(path.join(delivery, 'RED-RESULTS.json'), 'utf8'));
const config = JSON.parse(fs.readFileSync(path.join(base, 'p7e-e4a-run.json'), 'utf8'));
const report = `# E4a RED complete — HOLD

Model and effort: **gpt-6.1-sol / xhigh**.

The released setup and RED stage is complete. The oracle restore, install, baseline, typecheck and lint succeeded. Unit RED has **31 intended failures and 7 protected passes**; browser RED has **34 intended failures and 76 protected passes**. Both audits found **0 unexpected results**. Product code is unchanged. Stop here for the Orchestrator's next release.

## Artifact and authority

| Identity | Value |
|---|---|
| Brief | 04f68879ee8127a7914b78b724170d1e5e573b03:docs/codex-handoff/carry-over/briefs/e4a-red-tuf.md |
| Plan release | Correction 19 at docs/p7-npc-design 865ae9a1; owner Tân, verbatim “Duyệt và dọn”. |
| Repair release | Current relay explicitly allowed the one-file r4 oracle restore; worktree/branch/mailbox deletions remain prohibited. |
| Product HEAD/base | f2f0227d15939bf5ff252e469b48282f17339d89 |
| Product tree | df062e6d5118213d96fb3c999c4e23c7f9d64862 |
| Branch | feat/p7e-e4a-ntr-relationship; local only, not pushed |
| Worktree | C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4a |
| Diff | Eight unstaged/untracked test/helper files; no product changes; no path outside the configured16-path subset of the approved21. |
| Evidence | Full runner command/stdout/stderr/UTC/exit logs, raw Vitest/Playwright JSON, case-by-case audits, file hashes and a patch including all three new files. |

The product SHA is the exact base tested; the new RED tests are intentionally uncommitted. RED-EDIT.json pins each working test/helper file by SHA-256, encoding and line count. No implementation/GREEN/CI or independent review PASS is claimed.

## Actual execution

| Phase | Command/result | Evidence |
|---|---|---|
| Oracle repair | Remove-Item of the oracle working copy, then the exact git -c core.autocrlf=false checkout -- one-file restore; both exit0, one attempt | ../ORACLE-REPAIR.txt |
| Oracle verification | i/lf w/lf; SHA-256010BB061277F8E605B58BE59C5A67B2F909A307BBE10A7A092E4956382070834; both verification commands exit0 | ../ORACLE-REPAIR.txt |
| Install | npm ci; exit0 | runner/e4a-install.txt |
| Existing baseline | npx vitest run packages/ui/src/__tests__/npc-sheet-view.test.ts;7/7 passed; exit0 | runner/e4a-baseline.txt |
| RED authoring | Existing test/helper edits preserved their committed base blobs, BOM and CRLF; new files use UTF-8/LF; exit0 | runner/e4a-write-red.txt, ../RED-EDITS-WRITTEN.json |
| Typecheck | npm run typecheck; exit0; Svelte0 errors/0 warnings | runner/e4a-red-typecheck.txt |
| Lint | npm run lint; exit0 | runner/e4a-red-lint.txt |
| Unit RED | Focused two unit files,38 total:31 failed at E4A_TARGET missing-projection assertions,7 existing controls passed; underlying exit1, red-kind runner exit0 | runner/e4a-red-unit.txt, red-vitest.json, UNIT-AUDIT.json |
| Browser prerequisite | npm run build; exit0; needed to supply the preview servers' assets in this new worktree | runner/e4a-red-browser-build.txt |
| Browser RED | CI=1 npm run test:smoke -- the new spec and three edited specs --reporter=list,json;110 total:34 target failures,76 protected passes;7.4 minutes; exit1 | runner/e4a-red-e2e.txt, red-playwright.json, E2E-AUDIT.json |

The browser command used the allowed run kind, so its intended nonzero RED result created runner/HOLD.txt. It remains untouched. No runner command, repair or test was retried after this result; only delivery/source inspection and evidence packaging followed. Playwright's raw stats.unexpected=34 counts these unmarked failing tests; the case audit classifies all34 as intended feature RED and finds zero additional unexpected failures/passes. There were0 skipped and0 flaky cases, no retries or global browser errors. No timeout or threshold changed.

The root build and regression pretest build emitted the existing chunk-size information warning; npm ci emitted its esbuild install-script coverage warning and Playwright emitted color-environment warnings. These did not change successful preparation exits; no configuration was altered to suppress them. The first-download gate and a timing benchmark are GREEN-stage work and were not run here.

## Exact RED acceptance mapping

| Group | Observed base result |
|---|---|
| New NTR projection contracts |30 cases fail only because npcNtrView is absent. Fixtures passed real live-state/codec checks before each target read. Their later exact expectations cover discovered-only level/lead/lanes, Player bond, Sharing tier edges, current warning/actual excuse, choices, Peek context, cards, grid, LetGo, aliases/frozen input and empty roster. |
| Existing sheet cross-projection regression |One new case fails at the missing Relationship projection. All7 original Profile/Skills/adult/History cases pass without changed expectations. |
| New desktop browser cases |All22 cases at1280/1600 reach the explicit missing Relationship-tab assertion. Fixture import/export and relevant real dispatcher preconditions succeed first, including a real Peek→End Week scene, paid choices, Plead/Allow, Boundaries and LetGo. No product hook or RNG mock exists. |
| Changed legacy desktop pins |10 target failures:2 action tab-list pins,2 bond tab-list pins,2 expanded E09 cases,2 sheet keyboard-panel cases and2 desktop accessibility loops. They fail at the added Relationship tab/five-tab expectation. |
| Expanded narrow loop |2 target failures at320/375 because the new Relationship tab is absent. Existing bounds are unchanged. Both separate bonds/secret/road320/375 controls pass. |
| Unchanged browser controls |76 pass, including ordinary actions/refusals/requests, P7-D bands/secrets/arcs/reports, delayed sheet focus, Profile/Skills/18+/History and NPC life report parity. The E4b Una report pin remains untouched and passes. |

E4a's intermediate tab order is exactly Profile, Skills,18+,Relationship,History; hidden sheet panels3→4 and aggregate outer+sheet panels5→6. Screenshot-name mapping has the same five-tab order. E09 keeps the original three secret choices and adds a separate codec-valid Relationship/grid/dialog fixture. The original secret fixture is restored for its unchanged final state assertion. The absence of the new tab blocks deeper browser control assertions and the two new1280 screenshots in RED; their test steps are written, but no Relationship/grid screenshot or working UI feature is claimed. GREEN must reach and pass those later steps.

No Body history view/tab, History counter filtering, report NTR grouping/Una expectation, Brothel venue selector, core/simulation/persistence/catalog/CI/save/golden change is in this diff.

## Scope and exact file size

The configured subset is16 of the owner-approved21. It reserves npc-actions-view.ts for omitting Date/Intimacy after an E4a LetGo confirmation, required by spec§9.3; this is not date-venue work and no product edit was made in RED. All actual changes are the following eight files:

| Path | Change |
|---|---|
| packages/ui/src/__tests__/npc-ntr-view.test.ts | New208-line unit contracts |
| tests/e2e/npc-ntr.helpers.ts | New114-line real-codec fixture/keyboard helper |
| tests/e2e/npc-ntr.spec.ts | New139-line desktop scenarios |
| packages/ui/src/__tests__/npc-sheet-view.test.ts |15 added lines; original7 cases unchanged |
| tests/e2e/character-life-navigation.helpers.ts | Exact five-tab list and aggregate panel count |
| tests/e2e/npc-actions.spec.ts | Exact intermediate five-tab literal only |
| tests/e2e/npc-bonds.spec.ts | Exact five-tab literal and expanded E09 only |
| tests/e2e/npc-sheet.spec.ts | Exact names, hidden-panel count and screenshot names |

Ordinary git diff --stat (untracked files are listed separately above):

~~~text
${results.gitDiffStat.trimEnd()}
~~~

The three new files add461 lines. Total RED diff:486 insertions +7 deletions = **493 changed lines** across8 files. Including roughly450–600 product lines later, E4a is estimated around943–1,093 changed lines, below the approximate1,500-line checkpoint. No additional split is proposed. Actual GREEN size still requires reporting.

## Step 2 and retained environments

The recorded check-only housekeeping results are unchanged; no removal/check retry was run during this resume. Both E3 worktrees and their local branches remain clean in that recorded snapshot and are ancestors of main, with no non-ignored untracked file or nested repository, seven expected ignored roots and five internal workspace junctions each. Process scan found no folder match, with162 unavailable command lines and arbitrary handles/CWD unverified. Logical file sizes: E3a118,257,116 B; E3b118,355,627 B. Full commands/outputs/exits are in ../HOUSEKEEPING.txt and ../HOUSEKEEPING.json. **Actual reclaimed storage:0 B.**

Main clone and unrelated city environment remain for their original work. E3a/E3b and all prior deliveries are retained pending the owner's separate cleanup follow-up. E4a is retained with its eight uncommitted test/helper files and ignored build/test artifacts for Tester review. The prior oracle-authorization HOLD is preserved under setup-hold-1/. The only approved working-file removal was the one oracle copy, immediately restored from Git with the exact required hash. No worktree, branch or mailbox file was deleted.

No product edit, commit, push, stash/reset/clean, PR or merge occurred. Browser traces/error contexts and existing screenshots remain under the E4a test-results folder; LOCAL-ONLY-ARTIFACTS.txt hashes them. Required RED delivery, patch and raw reports are under this folder. No accepted RED assertion was changed or rerun after execution.

Next action (under two minutes): T3 Claude relays this delivery add/overwrite-only and sends its audited RED result for the GREEN release.
`;
const readme = `# E4a RED delivery — HOLD

Model/effort: gpt-6.1-sol /xhigh. Open RED-REPORT.md first.

Product base f2f0227d15939bf5ff252e469b48282f17339d89, tree df062e6d5118213d96fb3c999c4e23c7f9d64862; local branch feat/p7e-e4a-ntr-relationship. Oracle restored once to LF with the exact010BB061… hash. Install, baseline7/7, typecheck and lint exit0.

Unit RED:31 intended failures/7 protected passes. Selected browser RED:34 intended feature failures/76 protected passes,0 skipped/flaky,0 additional unexpected results. The run-kind e2e command exits1 and leaves runner/HOLD.txt; no retry or product edit follows.

| Artifact | Purpose |
|---|---|
| RED-REPORT.md / RED-RESULTS.json | Exact-head commands, outcomes, acceptance matrix, scope, size and limits |
| RED.patch / RED-EDIT.json | All8 test/helper edits, including3 new files; working hashes; no product/outside path |
| red-vitest.json / red-playwright.json / UNIT-AUDIT.json / E2E-AUDIT.json | Raw reports and per-case classification |
| runner/ / DIFF-STAT.txt / LOCAL-ONLY-ARTIFACTS.txt | Full logs, actual diff/new-file counts and hashes of retained browser artifacts |
| SHA256SUMS.txt / setup-hold-1/ | Complete current manifest and preserved earlier setup HOLD |

RED has493 changed lines. Existing files retain CRLF/BOM, new files use UTF-8/LF. No E4b work, product change, dependency/lock change, commit, push, cleanup, stash/reset/clean or new timeout. The16-path config is a subset of the approved21; only8 test/helper paths changed. New screenshots are not reached while Relationship is absent and must be captured at GREEN.

E3a/E3b housekeeping stays check-only; previous results and deliveries are retained; storage reclaimed0 B. E4a worktree C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4a is retained for the next stage. T3 Claude on TUF relays p7e-e4a/ to docs/codex-handoff/carry-over/p7e-e4a-local/, add/overwrite only.

Next action (under two minutes): relay RED-REPORT.md for the separately authorized GREEN stage.
`;
fs.writeFileSync(path.join(delivery, 'RED-REPORT.md'), report.trimEnd(), 'utf8');
fs.writeFileSync(path.join(delivery, 'README.md'), readme.trimEnd(), 'utf8');
fs.writeFileSync(path.join(base, 'README.md'), '# E4a RED handback\n\nStatus: RED complete, HOLD. Model/effort gpt-6.1-sol /xhigh.\n\nRead delivery/RED-REPORT.md. Oracle repair succeeded; install/baseline/typecheck/lint succeeded. Unit31 intended failures/7 passes; browser34 intended failures/76 passes,0 additional unexpected results. Eight test/helper files changed; no product edit, commit or push.\n\nThe16-path config remains within the approved21. HOUSEKEEPING.txt is the unchanged check-only record; both E3 worktrees/branches remain and0 B was reclaimed. The prior setup HOLD is in delivery/setup-hold-1/. All required delivery files, raw reports, patch, hashes and runner logs are retained. runner/HOLD.txt is untouched.\n\nNext action (under two minutes): relay delivery/RED-REPORT.md for GREEN release.', 'utf8');
const artifacts = [];
function walk(folder) {
  for (const row of fs.readdirSync(folder, { withFileTypes: true })) {
    const full = path.join(folder, row.name);
    if (row.isDirectory()) walk(full);
    else if (row.isFile()) artifacts.push(crypto.createHash('sha256').update(fs.readFileSync(full)).digest('hex') + '  ' + full.replaceAll('\\', '/'));
  }
}
walk(path.join(config.worktree, 'test-results'));
fs.writeFileSync(path.join(delivery, 'LOCAL-ONLY-ARTIFACTS.txt'), artifacts.sort().join('\n'), 'utf8');
results.runnerInvoked = true;
results.baseline = { passed: 7, failed: 0, exitCode: 0 };
results.typecheck = { exitCode: 0, svelteErrors: 0, svelteWarnings: 0 };
results.lint = { exitCode: 0 };
results.totalChangedLines = 493;
results.browser.rawRunnerExitCode = 1;
results.browser.rawPlaywrightUnexpectedCount = 34;
results.browser.newScreenshotStatus = 'NOT_REACHED_IN_RED: missing Relationship tab; test capture steps await GREEN';
fs.writeFileSync(path.join(delivery, 'RED-RESULTS.json'), JSON.stringify(results, null, 2), 'utf8');
console.log(JSON.stringify({ status: results.status, reportWritten: true, localBrowserArtifactsHashed: artifacts.length, runnerHoldPreserved: fs.existsSync(path.join(delivery, 'runner/HOLD.txt')), productEdits: results.productEdits.length }, null, 2));