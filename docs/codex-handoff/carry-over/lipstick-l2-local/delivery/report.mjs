import { readFileSync, writeFileSync } from 'node:fs';
const out = 'C:/Users/ADMIN/.t3/local-drafts/lipstick-l2/delivery/';
const read = name => JSON.parse(readFileSync(out + name, 'utf8'));
const facts = read('release-facts.json'), gates = read('gates-summary.json'), unit = read('gate-6-unit.json'), red = read('red-main.json'), bot = read('bot-results.json');
const base = read('base-measurement.json'), trial = read('trial-measurement.json');
if (!facts.clean || gates.length !== 7 || gates.some(gate => gate.exit !== 0) || unit.numFailedTests || bot.length !== 20 || bot.some(row => row.failure) || trial.equalToBase !== true) throw Error('Incomplete release evidence.');
const prepared = unit.testResults.flatMap(file => file.assertionResults).find(test => test.fullName.includes('prepared-start'));
const newFiles = unit.testResults.filter(file => /[/\\]lipstick-(colours|prints|scenes|scene-block|scene-lifecycle|guard)\.test\.ts$/.test(file.name));
const totalWeeks = bot.reduce((sum, row) => sum + row.weeksPlayed, 0), full = bot.filter(row => row.weeksPlayed === 104).length;
const types = ['APPLY_LIPSTICK', 'BATHE', 'ANSWER_SCENE'];
const rows = facts.files.map(file => `| ${file.path} | ${file.added} | ${file.removed} | ${file.category} |`).join('\n');
const gateNames = ['Diff whitespace', 'Lint', 'Workspace typecheck', 'Architecture scan', 'Architecture tests', 'All unit tests', 'Production build'];
const timing = ['none', 'all100'].map(key => `| ${key === 'none' ? 'Nobody wears lipstick' : 'All 100 wear lipstick (all six colours)'} | ${base.timing[key].medianMs.toFixed(4)} | ${trial.timing[key].medianMs.toFixed(4)} | ${base.timing[key].rawMs.length}/${trial.timing[key].rawMs.length} | ${trial.timing[key].medianMs < 50 ? 'met' : 'FAILED'} |`).join('\n');
const text = `# Lipstick L2 release delivery

Status: the seven local gates and the requested TUF checks passed at the head below. The new branch was pushed; no PR was opened. Cloud Tester still owns the final 500-seed run and the Orchestrator owns the PR.

Base: ${facts.base}; tree ${facts.baseTree}.
Head: ${facts.head}; tree ${facts.tree}; branch ${facts.branch}.
Approved plan: 279473fc6ed04e15141665ec9e2197f8d7a889ce, docs/superpowers/plans/2026-12-25-lipstick.md, including all eight points of “Decision on the L2 Step 0 packet”. Owner quotes: “Duyệt kế hoạch son môi” and “Duyệt file và test L2”.

Delivery is staged only in C:/Users/ADMIN/.t3/local-drafts/lipstick-l2/delivery/. Intended mailbox destination: docs/codex-handoff/carry-over/lipstick-l2-local/delivery/. No files were written into another checkout.

## Commits and RED evidence

| Commit | Subject |
|---|---|
${facts.commits.map(commit => `| ${commit.hash} | ${commit.subject} |`).join('\n')}

The RED commit contains all six new test files plus their shared helper. Against the approved main base: ${red.numTotalTests} cases, ${red.numFailedTests} failed and ${red.numPassedTests} passed controls, with no collection errors (red-main.txt/json). The tests include all three answers with another NPC’s pending refusal: Follow must return REFUSAL_OPEN and preserve the session bytes, while Ask and Silent succeed.

Each of the five requested GREEN commits passed the full workspace typecheck at its exact committed head: core-typecheck.txt, colours-typecheck.txt, prints-typecheck.txt, scenes-typecheck.txt, bot-typecheck.txt. The complete new suite initially passed 112/112 in green-tests.txt/json.

The first full gate run at 04e219c5 passed every existing test, but the new prepared-start game took 14461 ms under full-suite contention and exceeded its unchanged 10000 ms limit (6137/6138 passed). Its evidence is retained in gates-at-04e219c5/. Fix round 1 shortened only that new game from three seeds × eight weeks to two seeds × four weeks. The same random trace already accepted Bath at seed 1/week 2 and Answer at seed 2/week 4. All guard properties, reloads, random choices and the three positive acceptance assertions remain. The extra final commit records this correction; no amend or discarded history was used. A temporary profiler console line was changed once to stdout to capture its coverage positions; no product or test behavior changed for that script correction.

## Exact-head gates and tests

| Gate (run in this order) | Exit | Evidence |
|---|---:|---|
${gates.map((gate, index) => `| ${index + 1}. ${gateNames[index]} | ${gate.exit} | ${gate.gate}.txt |`).join('\n')}

Full unit suite: ${unit.numPassedTests}/${unit.numTotalTests} passed, ${unit.numFailedTests} failed. Architecture tests: 154/154. UI typecheck: zero errors and zero warnings. The production build exits zero with Vite’s large-chunk warning (index JS 232.78 kB gzip); no bundle-size improvement is claimed. The final prepared-start random game passed in ${prepared.duration.toFixed(1)} ms, below 10000 ms; seeds 1–2, eight played weeks, 116 steps; accepted Apply/Bath/Answer = 12/1/1. It skips BUY_NPC, BID_NPC, SELL_NPC and RELEASE_NPC only because the prepared fixture has no market history, as the release explicitly permits. The ordinary guard generator retains all 62 command types.

| New test file | Passed cases |
|---|---:|
${newFiles.map(file => `| ${file.name.split(/[/\\]/).pop()} | ${file.assertionResults.filter(test => test.status === 'passed').length} |`).join('\n')}

No existing test outside the three authorized expectation files failed. No existing assertion or timeout was lowered. The fixed baselines retain 12 weeks and all-type tried-at-least-once assertions, with seeds 1–3 normal/easy and 20000 ms for each fixed run. C3_F12 retains 160 steps and all seven required successes with approved seed 13; no subsequent seed was needed.

## Bot, sameness and TUF End Week

Enabled-scene guard: 20 seeds (0–19) × 104 requested weeks = 2080 requested; ${totalWeeks} actually played; ${full} full-length games and ${bot.filter(row => row.fallen).length} natural falls; zero property violations. Natural falls are not reported as 104 played weeks. See final-bot.txt and every seed row in bot-results.json.

| New command | Random tries | Random accepted |
|---|---:|---:|
${types.map(type => `| ${type} | ${bot.reduce((sum, row) => sum + row.coverage[type].tried, 0)} | ${bot.reduce((sum, row) => sum + row.coverage[type].accepted, 0)} |`).join('\n')}

Rare random acceptance is supplemented by the prepared-start random game above and the generated Apply → Date → Answer → Bath exercise, each under the same independent guard properties. The separate 500-seed cloud test is pending Tester work, not claimed as local evidence.

Sameness: 40 seeds × 30 weeks = ${trial.digests} full command-result/report digests equal the approved base, with no lipstick and no route; only the new lipstick fields are removed. The final run explicitly asserts scene.enabled=true. The base was remeasured at its actual detached commit, then the clean release branch was restored and measured immediately afterward in the same existing worktree. See base-measure-final.txt, trial-measure-final.txt, base-sameness.json and measure.trial.ts.

| 100-NPC case | Base median ms | Final median ms | Base/final samples | TUF median <50 ms |
|---|---:|---:|---:|---|
${timing}

Each case has ten warmups and at least ten seconds of raw samples. A sample runs the complete public END_WEEK, including validation, copying and report construction, on the same valid immutable Planning input with two 50-bed halls. All-wear includes all six colours. No other gate, bot or build ran during these measurements. Raw times are retained in base-timing.json and trial-timing.json. These local measurements establish the TUF threshold; no cloud speed conclusion is inferred.

## Scope and difference from the approved trial

Product size: ${facts.sizes.product.files} files, +${facts.sizes.product.added}/−${facts.sizes.product.removed}, ${facts.sizes.product.added + facts.sizes.product.removed} changed lines. Tests/helpers: ${facts.sizes.tests.files} files, +${facts.sizes.tests.added}/−${facts.sizes.tests.removed}, ${facts.sizes.tests.added + facts.sizes.tests.removed} changed lines. Total ${facts.files.reduce((sum, file) => sum + file.added + file.removed, 0)} changed lines; fixtures excluded = 0. Below the approximate 1500-line split threshold.

All 21 product files on the original L2 list are used. The sole extra product file is the explicitly approved packages/core/src/data/npc-lipstick-text.json, containing the four exact History/Letters lines. Seven new test/helper files cover the planned tests and the trial’s shared helper, lifecycle and guard cases. The two existing guard utility files are on the L2 list. Only three existing expectation files change:

| Existing file | Approved difference |
|---|---|
| packages/simulation/src/__tests__/guard-bot.test.ts | 59→62, seed 3 normal/easy, six baselines; two fixed-3 timeouts use the same 20000 ms as the others; all old coverage assertions retained |
| packages/simulation/src/__tests__/guard-bot-self.test.ts | Add the three names; unique count 59→62 |
| packages/simulation/src/__tests__/npc-gift-command.test.ts | C3_F12 seed 11→13 only |

Against trial d83848c1: Follow with any pending refusal returns REFUSAL_OPEN; SCENE_OPEN moves to a frozen core constant and new imports join existing core imports, removing runtime command import cycles; the Date affection zero floor applies only to Blackberry and the other expression equals main. New tests add the three cross-NPC refusal cases and the short prepared random game; the three approved existing expectations change as listed. The two verification tools move outside the repository. No other product behavior differs from the trial.

The shipped scene switch remains false. No screen, UI product file, dependency manifest, lockfile, archived save, golden file or catalogue pin changes. Fixtures/golden files/pins to regenerate: none. world-npc.ts stays untouched: Character Life validates scene restrictions for post/home commands before dispatch, as approved in Step 0. No browser test or full smoke ran. The Step 0 read-based browser impact list remains applicable because this release adds no UI changes.

| Changed file | Added | Removed | Category |
|---|---:|---:|---|
${rows}

## Reproduction and retained environments

The exact invocations, UTC times, head/tree and exit codes are in the .txt logs. run.mjs launches npm through process.execPath and npm-cli.js using spawnSync argument arrays with shell:false. Verification-only bot and measurement sources/configs are here, outside the repository; they use absolute imports into p6c-c1. Labels starting trial-measure set the explicit enabled-scene measurement mode. release.patch is the complete base-to-head patch; difference-to-trial.patch makes the approved delta reviewable. source-scope.txt records 34 allowed files, no duplicate core imports, no runtime command import cycles and the false shipped switch.

push.txt and remote-head.txt establish publication of the exact head. SHA256SUMS.txt covers every delivered file except itself; verify-delivery.mjs checks digests, the 5 MB ceiling and excluded content. Open report.md, then inspect gate-6-unit.json or the raw per-seed bot data for independent review.

Existing worktrees are retained: main and feat-city-navigation-windows untouched, p6c-c1 retained on the pushed release branch. Protected lipstick-l2, lipstick-state, lipstick-l1 and end-week-speed branches were left unchanged. No worktree/clone was created or removed; dependencies were reused because manifests and lockfile match the installed base. Storage reclaimed: 0 bytes. No merge, amend, reset, stash, clean or force-push occurred. No unresolved rule or tuning question remains in this local run.
`;
writeFileSync(out + 'report.md', text);
console.log('report.md written for ' + facts.head);
