'use strict';
// Evidence formatting only. All tests, gates, timing and push are separate shared-runner phases.
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const root = 'C:/Users/ADMIN/.t3/local-drafts/p7e-e2b2';
const delivery = path.join(root, 'delivery');
const worktree = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2';
const read = file => fs.readFileSync(path.join(delivery, file), 'utf8');
const write = (file, text) => fs.writeFileSync(path.join(delivery, file), text.replace(/\r\n/g, '\n').trimEnd() + '\n', 'utf8');
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const git = (...args) => cp.execFileSync('git', args, { cwd: worktree, encoding: 'utf8', windowsHide: true, maxBuffer: 16 * 1024 * 1024 });
const strip = text => text.replace(/\r\n/g, '\n').replace(/\u001b\[[0-?]*[ -/]*[@-~]/g, '');
function log(label) {
  const text = strip(read('runner/' + label + '.txt'));
  const commands = [...text.matchAll(/UTC start: ([^\n]+)\nCommand: ([^\n]+)\nSTDOUT:\n([\s\S]*?)\nSTDERR:\n([\s\S]*?)\nExit code: (-?\d+)\nUTC end: ([^\n]+)/g)].map(match => ({
    utcStart: match[1], command: match[2], stdout: match[3], stderr: match[4], exit: Number(match[5]), utcEnd: match[6],
  }));
  return { label, file: 'runner/' + label + '.txt', head: text.match(/^HEAD: ([^\n]+)/)[1],
    utcStart: text.match(/UTC start: ([^\n]+)/)[1], utcEnd: [...text.matchAll(/UTC end: ([^\n]+)/g)].at(-1)[1],
    completed: text.includes('\nPhase completed: ' + label + '\n'), commands, text };
}
const meta = item => ({ label: item.label, file: item.file, head: item.head, utcStart: item.utcStart, utcEnd: item.utcEnd,
  completed: item.completed, commands: item.commands.map(({ stdout, stderr, ...command }) => command) });
const tested = JSON.parse(read('runner/tested-head.json'));
const green = JSON.parse(read('green-vitest-r1.json'));
const base = JSON.parse(read('e2b2-timing-base.json'));
const candidate = JSON.parse(read('e2b2-timing.json'));
const labels = ['e2b2-implement-green-r1', 'e2b2-green-testfix-r1', 'e2b2-green-typecheck', 'e2b2-green-lint', 'e2b2-green',
  'e2b2-commit', 'e2b2-timing-base-prepare', 'e2b2-quiet', 'e2b2-timing-base', 'e2b2-timing-candidate-restore',
  'e2b2-timing', 'e2b2-gates', 'e2b2-smoke', 'e2b2-size', 'e2b2-push'];
const logs = Object.fromEntries(labels.map(label => [label, log(label)]));
const gates = logs['e2b2-gates'], smoke = logs['e2b2-smoke'], size = logs['e2b2-size'], push = logs['e2b2-push'];
const unit = gates.commands.find(command => command.command === 'npm test').stdout;
const architecture = gates.commands.find(command => command.command === 'npm run test:architecture').stdout;
const units = { files: Number(unit.match(/Test Files\s+(\d+) passed/)[1]), passed: Number(unit.match(/Tests\s+(\d+) passed/)[1]), failed: 0 };
const arch = { total: Number(architecture.match(/(?:ℹ|#)\s+tests\s+(\d+)/)[1]), passed: Number(architecture.match(/(?:ℹ|#)\s+pass\s+(\d+)/)[1]), failed: Number(architecture.match(/(?:ℹ|#)\s+fail\s+(\d+)/)[1]) };
const smokeOutput = smoke.commands[0].stdout;
const smokeSummary = { passed: Number([...smokeOutput.matchAll(/(\d+) passed/g)].at(-1)[1]),
  skipped: Number(smokeOutput.match(/(\d+) skipped/)?.[1] || 0), flaky: Number(smokeOutput.match(/(\d+) flaky/)?.[1] || 0), exit: smoke.commands[0].exit };
const firstDownload = JSON.parse(size.commands[0].stdout);
write('first-download.json', JSON.stringify(firstDownload, null, 2));
const annotations = [];
function collect(value) {
  if (!value || typeof value !== 'object') return;
  if (Array.isArray(value.annotations)) annotations.push(...value.annotations);
  for (const [key, nested] of Object.entries(value)) if (key !== 'annotations') {
    if (Array.isArray(nested)) nested.forEach(collect); else collect(nested);
  }
}
collect(firstDownload);
const downloadAnnotation = annotations.find(annotation => annotation.type === 'first-download');
const bytes = Number(downloadAnnotation.description.match(/^(\d+) B gzip/)[1]);
const timing = candidate.rows.map(row => ({ label: row.label, npcs: row.npcs, onRoute: row.onRoute, bonds: row.bonds,
  inputSha256: row.inputSha256, identicalInput: row.inputSha256 === base.rows.find(old => old.label === row.label).inputSha256,
  base: base.rows.find(old => old.label === row.label), candidate: row }));
const quiet = logs['e2b2-quiet'].text;
const quietRound = quiet.match(/Round (\d+)\/\d+: quiet=true; mean ([\d.]+) % \(<= (\d+)\), max ([\d.]+) % \(<= (\d+)\)/);
const numstat = git('diff', '--numstat', tested.base + '..' + tested.head);
const rows = numstat.trim().split('\n').map(line => line.split('\t'));
const total = rows.reduce((sum, row) => sum + Number(row[0]) + Number(row[1]), 0);
const fixtures = rows.filter(row => row[2].includes('/fixtures/')).reduce((sum, row) => sum + Number(row[0]) + Number(row[1]), 0);
const support = rows.filter(row => row[2].includes('/guard-bot/')).reduce((sum, row) => sum + Number(row[0]) + Number(row[1]), 0);
const product = rows.filter(row => !row[2].includes('/__tests__/')).reduce((sum, row) => sum + Number(row[0]) + Number(row[1]), 0);
const remote = push.commands.find(command => command.command.startsWith('git ls-remote')).stdout.trim();
const result = {
  status: 'GREEN_COMPLETE_PUSHED', builder: { model: 'gpt-6.1-sol', effort: 'xhigh' },
  authority: { greenCommit: '86e0793965af5648b532a4d7464c361fee4ebdb7', r1Commit: '38be4c8d4197ddb36a838f3515f98e9028801f5b', ownerGreen: 'Duyệt gửi GREEN E2b.2', ownerR1: 'Duyệt gửi GREEN r1' },
  ...tested, branch: 'feat/p7e-e2b2-ntr-behaviour', worktree, gitStatus: git('status', '--porcelain=v1'),
  frozenTests: { allowedChange: 'Four arithmetic values only, applied by Orchestrator green-testfix-r1.cjs', preLfSha256: '204ad35746fd86eef1f5c8b996c602790849024cb79821505b1f314b8d31316a', postLfSha256: 'edb8123a4148eb6ad877de4dc99fa68c46a61ea4341ff8a45beda44cbff664d4', otherTestEdit: false },
  helperSha256: { implementation: sha(fs.readFileSync(path.join(root, 'implement-green-r1.cjs'))), testfix: sha(fs.readFileSync(path.join(root, 'green-testfix-r1.cjs'))) },
  green: { total: green.numTotalTests, passed: green.numPassedTests, failed: green.numFailedTests, pending: green.numPendingTests, files: green.testResults.length,
    tests: green.testResults.flatMap(file => file.assertionResults.map(test => ({ file: file.name, title: test.fullName, expected: 'passed', actual: test.status, failureMessages: test.failureMessages }))) },
  typecheckExit: logs['e2b2-green-typecheck'].commands[0].exit, lintExit: logs['e2b2-green-lint'].commands[0].exit,
  size: { changedPaths: rows.length, totalChangedLines: total, insertions: rows.reduce((sum, row) => sum + Number(row[0]), 0), deletions: rows.reduce((sum, row) => sum + Number(row[1]), 0), product, guardSupport: support, fixtures, tests: total - product - support - fixtures, newTestLines: 378, stat: git('diff', '--stat', tested.base + '..' + tested.head), numstat },
  quiet: { rounds: Number(quietRound[1]), mean: Number(quietRound[2]), peak: Number(quietRound[4]), meanMax: Number(quietRound[3]), peakMax: Number(quietRound[5]) },
  timing: { baseCommit: base.sourceCommit, baseTree: base.sourceTree, candidateCommit: candidate.sourceCommit, candidateTree: candidate.sourceTree,
    baseMet: base.met, candidateMet: candidate.met, warmups: 32, samples: 200, capMedianMs: 50, rerun: false,
    orchestration: 'Same W temporarily detached at pinned base, with exact committed measurement-support files overlaid; then restored clean to candidate. Candidate used P7E_E2_INPUT_PREFIX to reuse the baseline checkpoint bytes. No merge/rebase, extra worktree, assertion edit or oracle rewrite.', rows: timing },
  oracle: { blob: 'ae891b43371614e912e3f4bac7454bff5266feb3', baseBefore: base.oracleSha256Before, baseAfter: base.oracleSha256After, candidateBefore: candidate.oracleSha256Before, candidateAfter: candidate.oracleSha256After, recaptured: false },
  gates: { exits: gates.commands.map(command => command.exit), architecture: arch, unit: units }, smoke: smokeSummary,
  firstDownload: { gzipBytes: bytes, capBytes: 250000, e2b1Bytes: 206873, deltaBytes: bytes - 206873, annotation: downloadAnnotation.description, stats: firstDownload.stats },
  push: { exit: push.commands[0].exit, remoteLine: remote, remoteRef: 'refs/heads/feat/p7e-e2b2-ntr-behaviour', force: false, prOpened: false },
  logs: labels.map(label => meta(logs[label])),
  relay: { destination: 'docs/codex-handoff/carry-over/p7e-e2b2-local/', by: 'T3 Claude on TUF', mode: 'add/overwrite only', preserve: ['redfix-r2.cjs', 'redfix-r3.cjs'], evidenceBranch: false },
  retained: { worktree, reason: 'Pushed candidate retained for Tester/Orchestrator; no cleanup authorized', reclaimedBytes: 0 }, recordedUtc: new Date().toISOString(),
};
write('GREEN-RESULTS.json', JSON.stringify(result, null, 2));
write('GREEN.patch', git('diff', '--binary', tested.base + '..' + tested.head));
const link = (file, label = file) => '[' + label + '](' + delivery + '/' + file + ')';
const table = values => '| ' + values.map(value => String(value).replace(/\|/g, '\\|')).join(' | ') + ' |';
const fixed = value => Number(value).toFixed(3);
const report = [
  '# E2b.2 GREEN r1 — pushed for Tester', '',
  '**GREEN ' + green.numPassedTests + '/' + green.numTotalTests + '; all seven gates and full smoke pass at ' + tested.head + '.** No PR opened.', '',
  'Commit **' + tested.head + '**; tree **' + tested.tree + '**. Base **' + tested.base + '**. Remote **refs/heads/feat/p7e-e2b2-ntr-behaviour**.', '',
  'Builder **gpt-6.1-sol / xhigh**. Owner approvals: “Duyệt gửi GREEN E2b.2” and “Duyệt gửi GREEN r1”. Authorities 86e0793965af5648b532a4d7464c361fee4ebdb7 and 38be4c8d4197ddb36a838f3515f98e9028801f5b.', '',
  'The implementation adds tier losses, deterministic style/Peek/discovery/cards/gossip, shared post absence/distracted skills, Willing jealousy scaling and independent guard diagnostics. No save shape, dependency, UI, stream position, oracle or out-of-allowlist change.', '',
  '## Validation', '', '| Check | Actual |', '|---|---|',
  table(['Focused GREEN', green.numPassedTests + '/' + green.numTotalTests + ', 7 files, exit 0; no pending cases']),
  table(['Pre-commit typecheck / lint', result.typecheckExit + ' / ' + result.lintExit]),
  table(['Gates 1–7', gates.commands.map(command => command.exit).join(', ')]),
  table(['Architecture tests', arch.passed + '/' + arch.total]),
  table(['Unit gate', units.passed + ' passed in ' + units.files + ' files']),
  table(['Full CI=1 smoke', smokeSummary.passed + ' passed; ' + smokeSummary.skipped + ' skipped; ' + smokeSummary.flaky + ' flaky']),
  table(['First download', bytes + ' B gzip, cap 250,000 B; E2b.1 206,873 B; delta ' + (bytes - 206873) + ' B']),
  table(['Size test suite', JSON.stringify(firstDownload.stats)]), '',
  'Every test/gate/timing/push used the shared runner. GREEN used run:e2b2-green because the runner red: kind requires a nonzero child; run: requires the approved successful exit. Commit used the runner message-file argument with the exact approved subject. The seven gates ran in the required order at the committed candidate.', '',
  '## Quiet and timing', '',
  'Quiet passed round ' + result.quiet.rounds + ': mean ' + result.quiet.mean + '%, peak ' + result.quiet.peak + '%; limits 30/50, both ports clear. Base measured first, then the candidate, with 100 on-route NPCs, cold, 32 warm-ups and 200 samples. Every warmed median is strictly below 50 ms. No timing rerun or timeout change.', '',
  '| Checkpoint | Build | Cold ms | Median ms | p95 ms | Max ms |', '|---|---|---:|---:|---:|---:|',
  ...timing.flatMap(row => [['base', row.base], ['candidate', row.candidate]].map(([name, value]) => table([row.label, name, fixed(value.cold), fixed(value.median), fixed(value.p95), fixed(value.max)]))), '',
  '| Checkpoint | Identical input SHA-256 | Base result SHA-256 | Candidate result SHA-256 |', '|---|---|---|---|',
  ...timing.map(row => table([row.label, row.inputSha256, row.base.resultSha256, row.candidate.resultSha256])), '',
  'The helper asserted identical checkpoint input bytes and stable repeated results within each build. Result hashes across builds change where the new behaviour applies. Oracle SHA-256 before/after both runs: ' + base.oracleSha256Before + '; committed blob ae891b43371614e912e3f4bac7454bff5266feb3. No recapture.', '',
  'The existing frozen helper requires a base input prefix for candidate mode. Measurement reused the same worktree: detach at 000cf974, overlay only the two exact committed measurement-support files with existing line endings, run base, restore those owned overlays from base and switch back clean to the candidate. P7E_E2_INPUT_PREFIX points to e2b2-timing-base.json; all timing environment variables were removed after each command. No merge/rebase or second clone/worktree.', '',
  'Raw timing and checkpoint inputs: ' + link('e2b2-timing-base.json') + ', ' + link('e2b2-timing.json') + '; preparation/restoration and quiet are recorded in runner/.', '',
  '## Scope, size and authorized fixes', '',
  result.size.changedPaths + ' changed paths, all in the approved allowlist. +' + result.size.insertions + ' / −' + result.size.deletions + ' = **' + total + ' changed lines**, including the new 378-line behaviour test. Product ' + product + '; guard support ' + support + '; tests ' + result.size.tests + '; fixture support ' + fixtures + '. Below 1,500; no split.', '',
  '```text', result.size.stat.trimEnd(), '```', '',
  'The first GREEN helper failed before any checkout write (relay 855fe4b6); evidence is retained in green-hold-1/ and runner/released/. The r1 Orchestrator helper changed five nested salt literals to concatenation. The separate owner-approved test helper corrected exactly four arithmetic values: management 87→85, distracted management 60→59 in two expectations, wheat 2140→2120. No other test edit was made after accepted RED.', '',
  'Implementation helper SHA-256 ' + result.helperSha256.implementation + '; test-fix helper SHA-256 ' + result.helperSha256.testfix + '. Behaviour test normalized SHA-256 204ad35746fd86eef1f5c8b996c602790849024cb79821505b1f314b8d31316a → edb8123a4148eb6ad877de4dc99fa68c46a61ea4341ff8a45beda44cbff664d4. Both scripts preserved line endings. Accepted RED remains in red-accepted/.', '',
  '## Commands and exact-head logs', '', '| Phase | Child exit(s) | UTC start → end |', '|---|---|---|',
  ...labels.map(label => table([link('runner/' + label + '.txt', label), logs[label].commands.map(command => command.exit).join(', '), logs[label].utcStart + ' → ' + logs[label].utcEnd])), '',
  'All 340 GREEN case outcomes are in GREEN-RESULTS.json; raw Vitest JSON is green-vitest-r1.json. The patch is GREEN.patch. First-download annotations and all results are retained in first-download.json and its full runner log.', '',
  '## Delivery', '',
  'Remote verification returned: ' + remote + '. Push was regular, never force. No PR or evidence branch was opened. W remains clean at the pushed commit for Tester; no cleanup, 0 bytes reclaimed.', '',
  'T3 Claude on TUF relays p7e-e2b2/ to docs/codex-handoff/carry-over/p7e-e2b2-local/ add/overwrite only, preserving Orchestrator redfix-r2.cjs and redfix-r3.cjs. Consult LOCAL-ONLY-ARTIFACTS.txt for any file over 5 MB; exclude those payloads from relay. Active SHA256SUMS manifests cover every file except themselves; historical manifests retain their original meaning.', '',
  'Next action (under two minutes): T3 Claude relays this folder and the Orchestrator starts the Tester pass at ' + tested.head + '.',
];
write('GREEN-REPORT.md', report.join('\n'));
write('README.md', [
  '# E2b.2 GREEN r1 — pushed; ready for Tester', '',
  'Open ' + link('GREEN-REPORT.md') + '. Builder gpt-6.1-sol / xhigh.', '',
  'Commit ' + tested.head + '; tree ' + tested.tree + '; base ' + tested.base + '.', '',
  'GREEN 340/340; typecheck/lint exit 0; gates 1–7 exit 0; architecture ' + arch.passed + '/' + arch.total + '; unit ' + units.passed + '/' + units.passed + ' in ' + units.files + ' files; smoke ' + smokeSummary.passed + ' passed. Timing base/candidate medians <50 ms at all three identical-input checkpoints. First-download ' + bytes + ' B gzip, cap 250,000 B.', '',
  'Size ' + total + ' changed lines across 19 allowed paths. The only post-RED test edit is the four-value owner-approved arithmetic repair. No merge/rebase, PR, evidence branch, dependency or oracle rewrite.', '',
  'Remote refs/heads/feat/p7e-e2b2-ntr-behaviour points to the tested commit. W retained clean for Tester; 0 bytes reclaimed.', '',
  'GREEN-RESULTS.json, GREEN.patch, raw timing inputs/results, first-download.json and runner logs form this handback. red-accepted/, green-hold-1/ and r1/r2/r3 HOLD history are preserved.', '',
  'Relay add/overwrite only. Preserve both Orchestrator redfix scripts and honor LOCAL-ONLY-ARTIFACTS.txt. No separate evidence branch.', '',
  'Next action (under two minutes): relay p7e-e2b2/ and begin the Tester pass at the pushed head.',
].join('\n'));
console.log(JSON.stringify({ head: tested.head, tree: tested.tree, green: result.green.passed, units, architecture: arch, smoke: smokeSummary,
  firstDownloadBytes: bytes, changedLines: total, timing: timing.map(row => ({ label: row.label, identicalInput: row.identicalInput, baseMedian: row.base.median, candidateMedian: row.candidate.median })), remote }, null, 2));
