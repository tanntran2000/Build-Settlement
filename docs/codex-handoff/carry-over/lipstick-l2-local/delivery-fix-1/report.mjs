import { readFileSync, writeFileSync, appendFileSync } from 'node:fs';
const out = 'C:/Users/ADMIN/.t3/local-drafts/lipstick-l2-fix1/delivery/';
const read = name => JSON.parse(readFileSync(out + name, 'utf8'));
const facts = read('facts.json'), red = read('red-tests.json'), unit = read('gate-6-unit.json'), gates = read('gates-summary.json');
const base = read('base-measurement.json'), final = read('trial-measurement.json'), before = read('import-before.json'), after = read('import-after.json'), main = read('import-main.json');
if (gates.length !== 7 || gates.some(gate => gate.exit !== 0) || unit.numFailedTests !== 0 || final.equalToBase !== true || final.digests !== 1200 || after.lipstickInCycle || JSON.stringify(main.cycles) !== JSON.stringify(after.cycles)) throw Error('Incomplete fix-1 evidence.');
const focused = unit.testResults.find(file => file.name.endsWith('lipstick-colours.test.ts'));
const timings = ['none', 'all100'].map(key => {
  const old = base.timing[key], next = final.timing[key];
  if (!(old.medianMs < 50 && next.medianMs < 50)) throw Error('TUF threshold failed.');
  return `| ${key === 'none' ? 'Nobody wears lipstick' : 'All 100 wear lipstick, all six colours'} | ${old.medianMs.toFixed(4)} | ${next.medianMs.toFixed(4)} | ${old.rawMs.length}/${next.rawMs.length} | met |`;
}).join('\n');
const text = `# Lipstick L2 fix-1

PR: https://github.com/tanntran2000/Build-Settlement/pull/166. Pushed branch: ${facts.branch}.
Starting head: ${facts.start}. Final head: ${facts.head}. Final tree: ${facts.tree}.
Comparison base main: ${facts.base}, tree cb5e16ff1369cd556a11811a68cb3cf8c4dbe954.
Review: docs/codex-handoff/reports/TASK-56.md at 0d39172b, plus docs/codex-handoff/reviews/TASK-56.md on the mailbox branch; both P2/P3 confirmed.
Authority: “Duyệt file và test L2”; standing approval, verbatim: “Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy”.

## Changes and commits

| Commit | Purpose |
|---|---|
${facts.commits.map(commit => `| ${commit.hash} | ${commit.subject} |`).join('\n')}

Exactly one RED commit and two GREEN commits. Only three files change: packages/simulation/src/__tests__/lipstick-colours.test.ts, packages/simulation/src/npc-bonds-week.ts, packages/core/src/lipstick/rules.ts. Total +43/−6 lines. The original Lychee tests and all other existing tests remain unchanged. No dependency, fixture, golden file, pin or UI change. Shipped scene.enabled stays false.

Existing bonds add the weekly drift and the one Lychee bonus before a single clamp. New bonds keep the bonus alone. Rivalry, lovers and events are untouched. wornLipstick reads the NPC’s own equipped mouth slot after Object.hasOwn(equipped, id), removing its dependency on condition/gear.ts. isGagged and its other callers are unchanged.

## RED and final verification

RED at the starting product head: ${red.numPassedTests}/${red.numTotalTests} passed, ${red.numFailedTests} failed, exit 1. Exactly the closeness-100 cases with one or both Lychee wearers failed (99 instead of 100). The nine literal dispatcher cases at closeness 98/99/100 use separated homes and different weekly hobbies; they reload before and after the week. Expected rows are 97/98/98, 98/99/99 and 99/100/100. All old 30 cases and the compatibility controls passed.

Eight parity cases check active, expired and absent lipstick for empty gear, gag, another toy, no equipment row, and constructor ids with missing/own/inherited rows. Each checks isGagged and the real wornLipstick result. These are characterization controls, not counted as RED failures.

Final focused file: ${focused.assertionResults.filter(test => test.status === 'passed').length}/${focused.assertionResults.length} passed. Full unit suite: ${unit.numPassedTests}/${unit.numTotalTests} passed, zero failures. See red-tests.txt/json, lychee-green.txt/json, core-green.txt/json and gate-6-unit.txt/json. TDD runs before a GREEN commit name the committed parent in their metadata while testing the uncommitted fix; all seven final gates run with a clean tree at the final head above.

| Ordered gate | Exit | Log |
|---|---:|---|
${gates.map((gate, index) => `| ${index + 1}. ${gate.gate} | ${gate.exit} | ${gate.gate}.txt |`).join('\n')}

Architecture tests: 154/154. UI typecheck: zero errors/warnings. The build exits zero; any Vite bundle warning remains in its complete log. No smoke, browser, separate 20-seed or 500-seed bot run was performed in fix-1, as instructed; ordinary fixed guard unit tests are included in the full suite. No failed fix round or product/test starting-state correction was needed. Two read-only setup mistakes (shorthand mailbox path and shell quoting) were corrected once each and are recorded in progress.md.

## Runtime import walk

The brief’s script fallback is used rather than putting filesystem/TypeScript tooling and a full import/export resolver inside the gameplay test file. import-walk.mjs uses the installed TypeScript parser, omits type-only edges, resolves relative runtime imports/exports and literal dynamic imports, rejects unresolved/computed edges, and finds strongly connected components over every production TypeScript file under packages/core/src. It reads immutable git objects, not the working tree. Scripts and outputs stay outside the repository.

| Source | Production files | Runtime edges | lipstick/rules.ts cyclic | Exit |
|---|---:|---:|---|---:|
| main ${facts.base} | ${main.files} | ${main.edges} | absent on main | 0 |
| Starting ${before.ref} | ${before.files} | ${before.edges} | yes, group of 10 | 1 (RED) |
| Final ${after.ref} | ${after.files} | ${after.edges} | no | 0 (GREEN) |

The final cycle members equal the original nine-file main group exactly; none of those nine files changed. Evidence: base-imports.txt/import-main.json, red-imports.txt/import-before.json, green-imports.txt/import-after.json. The package architecture gate alone does not prove this file-level property; the explicit walk does.

## Sameness and End Week on TUF

40 seeds × 30 weeks without lipstick and without the route: 1200/1200 full result/report digests equal main with only new lipstick fields removed. Final measurement explicitly enables scenes in the test mock; shipped data stays false. Base and final run in turn in the same existing worktree, using a temporary detached base and restoring the unchanged release branch. PC otherwise free during timing.

| 100-NPC End Week | Base median ms | Final median ms | Base/final samples | Median <50 ms |
|---|---:|---:|---:|---|
${timings}

Ten warmups and at least ten seconds of raw samples per case, through the complete public END_WEEK on a valid immutable Planning state with two 50-bed halls. All-wear includes all six colours. Evidence and reproduction: measure.trial.ts, measure.config.mjs, final-measure.mjs, base-measure-final.txt, trial-measure-final.txt, base-sameness.json and both timing/measurement JSON files. No new cloud speed or 500-seed claim is made.

## Delivery and retained state

Delivery exists only at C:/Users/ADMIN/.t3/local-drafts/lipstick-l2-fix1/delivery/, for the Orchestrator to relay to docs/codex-handoff/carry-over/lipstick-l2-local/delivery-fix-1/. facts.json and fix-1.patch record the three-file scope; push.txt and remote-head.txt establish publication. run.mjs uses spawnSync argument arrays, shell:false, and process.execPath/npm-cli.js. SHA256SUMS.txt and verify-delivery.mjs cover all evidence and check the 5 MB cap, email/secret exclusion and absence of trace.zip.

The existing main and feat-city-navigation-windows worktrees remain untouched. p6c-c1 stays on the clean pushed release branch; all protected older branches remain unchanged. No worktree/clone or dependency install was created, no cleanup performed, storage reclaimed 0 bytes. No amend, reset, stash, clean, force-push or merge. Fresh cloud Tester/review at this head remains with the Orchestrator (TASK-57).
`;
writeFileSync(out + 'report.md', text);
appendFileSync(out + 'progress.md', '\nFinal report generated at ' + facts.head + ': full unit ' + unit.numPassedTests + '/' + unit.numTotalTests + ', seven gate exits zero, 1200 sameness digests equal, all four timing medians below 50 ms.\n');
console.log('report.md written for ' + facts.head);
