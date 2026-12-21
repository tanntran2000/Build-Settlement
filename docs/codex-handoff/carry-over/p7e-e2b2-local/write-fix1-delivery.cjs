'use strict';
// Format existing fix-1 evidence only; no product/test edits or additional test runs.
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const root = 'C:/Users/ADMIN/.t3/local-drafts/p7e-e2b2';
const delivery = path.join(root, 'delivery');
const worktree = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2';
const parent = 'ff34a58db1945ea26bbd87db3ede0a7718396cc2';
const read = file => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const json = file => JSON.parse(read(path.join(delivery, file)));
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const write = (file, text) => fs.writeFileSync(path.join(delivery, file), text.replace(/\n*$/, '') + '\n', 'utf8');
const git = (...args) => cp.execFileSync('git', args, { cwd: worktree, encoding: 'utf8', windowsHide: true });
const cleanAnsi = text => text.replace(/\u001b\[[0-9;]*m/g, '');
const phases = ['apply', 'typecheck', 'lint', 'focused', 'commit', 'quiet', 'timing', 'gates', 'smoke', 'size', 'push'];
const logs = phases.map(phase => {
  const file = 'runner/e2b2-fix1-' + phase + '.txt';
  const text = read(path.join(delivery, file));
  const commands = [...text.matchAll(/UTC start: ([^\n]+)\nCommand: ([^\n]+)\nSTDOUT:\n([\s\S]*?)\nSTDERR:\n([\s\S]*?)\nExit code: ([^\n]+)\nUTC end: ([^\n]+)/g)].map(m => ({ start: m[1], command: m[2], stdout: m[3], stderr: m[4], exitCode: Number(m[5]), end: m[6] }));
  return { phase, file, head: text.match(/^HEAD: (.+)$/m)?.[1], tree: text.match(/^Tree: (.+)$/m)?.[1], completed: text.includes('\nPhase completed: e2b2-fix1-' + phase + '\n'), commands };
});
const phase = name => logs.find(row => row.phase === name);
const focused = json('fix1-vitest.json');
const base = json('e2b2-timing-base.json');
const candidate = json('e2b2-fix1-timing.json');
const quiet = read(path.join(delivery, 'runner/e2b2-fix1-quiet.txt')).match(/Round (\d+)\/\d+: quiet=true; mean ([\d.]+) %.*?, max ([\d.]+) %/);
const gateCommands = phase('gates').commands;
const unit = cleanAnsi(gateCommands.find(row => row.command === 'npm test').stdout);
const architecture = cleanAnsi(gateCommands.find(row => row.command === 'npm run test:architecture').stdout);
const smoke = cleanAnsi(phase('smoke').commands[0].stdout);
const size = JSON.parse(phase('size').commands[0].stdout.trim());
write('fix1-first-download.json', JSON.stringify(size, null, 2));
const sizeText = JSON.stringify(size);
const gzip = sizeText.match(/(\d+) B gzip: [^"\n]*/);
const tested = json('runner/tested-head.json');
const stat = git('diff', '--stat', parent, tested.head).trimEnd();
const numstat = git('diff', '--numstat', parent, tested.head).trim().split('\n').map(row => {
  const [added, removed, file] = row.split('\t'); return { file, added: Number(added), removed: Number(removed) };
});
const patch = cp.execFileSync('git', ['diff', '--binary', parent, tested.head], { cwd: worktree, windowsHide: true });
fs.writeFileSync(path.join(delivery, 'FIX1.patch'), patch);
const remote = phase('push').commands.find(row => row.command.startsWith('git ls-remote')).stdout.trim();
const summary = {
  release: 'e2b2-fix1-tuf.md at 87dbb0eac7ded5f2c7a8fc9d3dbf6292cd4fc2cf',
  pullRequest: 'https://github.com/tanntran2000/Build-Settlement/pull/146',
  builder: 'gpt-6.1-sol, xhigh', generatedUtc: new Date().toISOString(),
  ownerResume: 'tiep tuc di', stepsCompleted: '1-10; TASK-12 launch reserved to T3 Claude on TUF',
  head: tested.head, tree: tested.tree, parent: git('rev-parse', tested.head + '^').trim(), base: tested.base,
  initialHead: '1db3bf9ee9ce2e31dcc02e6592f22bd3769692ba', branch: tested.branch,
  scriptSha256: sha(fs.readFileSync(path.join(root, 'fix1-card-id.cjs'))),
  focused: { passed: focused.numPassedTests, total: focused.numTotalTests, failed: focused.numFailedTests, pending: focused.numPendingTests, files: focused.testResults.map(row => ({ file: row.name, count: row.assertionResults.length, status: row.status })) },
  typecheckExit: phase('typecheck').commands[0].exitCode, lintExit: phase('lint').commands[0].exitCode,
  diff: { stat, files: numstat, added: numstat.reduce((n, row) => n + row.added, 0), removed: numstat.reduce((n, row) => n + row.removed, 0) },
  quiet: { rounds: Number(quiet[1]), mean: Number(quiet[2]), peak: Number(quiet[3]), meanLimit: 30, peakLimit: 50 },
  timing: { baselineSource: 'Existing pinned GREEN baseline measured 2026-12-19; reused byte-identical input files. Baseline was not rerun for fix-1.', base, candidate, reruns: 0 },
  gates: { passed: gateCommands.filter(row => row.exitCode === 0).length, total: gateCommands.length, unit: unit.match(/Tests\s+(\d+) passed/)?.[1], unitFiles: unit.match(/Test Files\s+(\d+) passed/)?.[1], architecture: architecture.match(/(?:Tests\s+|pass )(\d+)/)?.[1] },
  smoke: { passed: smoke.match(/(\d+) passed/)?.[1], summary: smoke.split('\n').filter(row => /\d+ (passed|failed|skipped|flaky)/.test(row)).map(row => row.trim()) },
  firstDownload: { gzipBytes: Number(gzip[1]), annotation: gzip[0], stats: size.stats },
  remote, logs,
  retainedEnvironment: worktree + ' retained with dependencies for review; no checkout or evidence removed.',
};
write('FIX1-RESULTS.json', JSON.stringify(summary, null, 2));
const n = value => Number(value).toFixed(3);
const timingRows = base.rows.flatMap((b, i) => [b, candidate.rows[i]].map((row, index) => '| ' + [row.label, index === 0 ? 'base 000cf974' : 'fix-1 ' + tested.head.slice(0, 8), n(row.cold), n(row.median), n(row.p95), n(row.max)].join(' | ') + ' |'));
const hashes = base.rows.map((row, index) => '| ' + [row.label, row.inputSha256, row.resultSha256, candidate.rows[index].resultSha256].map(value => '`' + value + '`').join(' | ') + ' |');
const commandRows = logs.flatMap(log => log.commands.map(command => '| ' + [log.phase, '`' + command.command + '`', command.exitCode, command.start, command.end].join(' | ') + ' |'));
const report = [
  '# E2b.2 fix-1: TASK-11 P2 delivery', '',
  'Steps 1-10 completed. The PR branch was fast-forward pushed; TASK-12 launch remains with T3 Claude on TUF.', '',
  '- PR: https://github.com/tanntran2000/Build-Settlement/pull/146',
  '- Builder: gpt-6.1-sol, xhigh; owner resumed with "tiep tuc di".',
  '- Commit: `' + tested.head + '`; tree: `' + tested.tree + '`.',
  '- Parent: `' + summary.parent + '`; pinned timing base: `' + tested.base + '`.', '',
  '## Change', '',
  'A valid historical card with an id matching a later event no longer suppresses the later confrontation. The existing same-week card prevents duplicates; a new event uses the first unused id. The supplied hash-guarded script added two save/reload regression cases and preserved CRLF. No existing assertion or expected value changed, and no draw or threshold changed.', '',
  'Initial W was clean on the required branch at `1db3bf9ee9ce2e31dcc02e6592f22bd3769692ba`; remote was `ff34a58db1945ea26bbd87db3ede0a7718396cc2`. The authorized `--ff-only` moved W to that remote head/tree `327e0f85072483db1e9c01e98c359db6688d4bd4`. Main remained `6183641ebbb7b2d5ee1e166b462cf6eda01eba44`.', '',
  'Script SHA-256: `' + summary.scriptSha256 + '` (matches the release). Per-file pre/post LF hashes and CRLF detection are recorded in `runner/e2b2-fix1-apply.txt`.', '',
  '```text', stat, '```', '',
  '## Results', '',
  '| Check | Result |', '| --- | --- |',
  '| Typecheck / lint | exit ' + summary.typecheckExit + ' / ' + summary.lintExit + ' |',
  '| Focused | ' + focused.numPassedTests + '/' + focused.numTotalTests + ' in 7 files; 0 failed, 0 pending; behaviour 51/51 |',
  '| Gates | ' + summary.gates.passed + '/' + summary.gates.total + ' exit 0; architecture ' + summary.gates.architecture + '/154; unit ' + summary.gates.unit + '/4635 in ' + summary.gates.unitFiles + ' files |',
  '| Full CI=1 smoke | ' + summary.smoke.passed + '/554; ' + summary.smoke.summary.join('; ') + ' |',
  '| First-download | ' + summary.firstDownload.gzipBytes + ' B gzip; cap 250000 B; Playwright expected=' + size.stats.expected + ', unexpected=' + size.stats.unexpected + ', skipped=' + size.stats.skipped + ', flaky=' + size.stats.flaky + ' |',
  '| Quiet | round ' + quiet[1] + '; mean ' + quiet[2] + '%, peak ' + quiet[3] + '%; limits 30/50; ports 4173/4174 free |', '',
  '## Timing (milliseconds)', '',
  'Full END_WEEK dispatch, 100 eligible NPCs per checkpoint, one cold sample, 32 warm-ups and 200 measured samples. Candidate timing passed on the first run with every warmed median strictly below 50 ms. No rerun, new timeout or threshold. The existing pinned base measurement (UTC ' + base.utcStart + ' to ' + base.utcEnd + ') was reused; candidate measurement UTC ' + candidate.utcStart + ' to ' + candidate.utcEnd + '. All three checkpoint input files were reused byte-for-byte by the unchanged measurement helper.', '',
  '| Checkpoint | Build | Cold | Median | p95 | Max |', '| --- | --- | ---: | ---: | ---: | ---: |', ...timingRows, '',
  '| Checkpoint | Input SHA-256 (both) | Base result SHA-256 | Fix-1 result SHA-256 |', '| --- | --- | --- | --- |', ...hashes, '',
  'Oracle SHA-256 before/after: `' + candidate.oracleSha256Before + '` / `' + candidate.oracleSha256After + '`. The frozen oracle was not recaptured. Raw samples and full precision are in `e2b2-timing-base.json` and `e2b2-fix1-timing.json`; corresponding checkpoint input files are alongside them.', '',
  '## Commands and full logs', '',
  'Every implementation, test, commit, quiet, timing, gate, smoke, size and push command ran through the unchanged shared runner. Each log names its HEAD/tree, commands, full output, exit codes and UTC timestamps.', '',
  '| Phase | Command | Exit | UTC start | UTC end |', '| --- | --- | ---: | --- | --- |', ...commandRows, '',
  '## Push and handoff', '',
  'Verified remote ref after regular push:', '', '```text', remote, '```', '',
  'W is retained at the tested head with dependencies for review. No deletion, cleanup, force push, rebase, stash, reset or extra merge was performed. The earlier owner HOLD had stopped before fix-1 began; execution resumed only after the relayed "tiep tuc di".', '',
  'T3 Claude on TUF relays these files add/overwrite only into `carry-over/p7e-e2b2-local/` and handles the independent review launch separately. This Builder stops at step 10; no TASK-12 launch, merge or separate evidence branch.', '',
  'Current fix-1 entry files: `FIX1-REPORT.md`, `FIX1-RESULTS.json`, `FIX1.patch`, `fix1-vitest.json`, `fix1-first-download.json`, `e2b2-fix1-timing.json` plus its three input files, and `runner/e2b2-fix1-*.txt`. Complete retained file inventory is in `FIX1-FILES.txt`. Existing GREEN and RED evidence is retained.', '',
].join('\n');
write('FIX1-REPORT.md', report);
const previousReadme = read(path.join(delivery, 'README.md'));
write('README.md', [
  '# E2b.2 fix-1 delivery', '',
  'Current entry: [FIX1-REPORT.md](FIX1-REPORT.md). Commit `' + tested.head + '`; tree `' + tested.tree + '`.', '',
  'Steps 1-10 completed. Focused ' + focused.numPassedTests + '/' + focused.numTotalTests + '; typecheck/lint exit 0; gates ' + summary.gates.passed + '/' + summary.gates.total + '; unit ' + summary.gates.unit + '/4635; smoke ' + summary.smoke.passed + '/554; first-download ' + summary.firstDownload.gzipBytes + ' B gzip.', '',
  'Raw results: `FIX1-RESULTS.json`, `fix1-vitest.json`, `fix1-first-download.json`, `e2b2-fix1-timing.json` plus inputs, `FIX1.patch`, and `runner/e2b2-fix1-*.txt`. See `FIX1-FILES.txt` for the full retained inventory and `SHA256SUMS.txt` for hashes.', '',
  'T3 Claude on TUF relays add/overwrite only and handles the review launch separately. W is retained for review. This Builder stopped after step 10.', '',
  '## Preserved prior GREEN handback', '', previousReadme,
].join('\n'));
function filesAt(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? filesAt(path.join(dir, entry.name)) : entry.isFile() ? [path.join(dir, entry.name)] : []).sort();
}
const localOnly = filesAt(root).filter(file => fs.statSync(file).size > 5000000).map(file => sha(fs.readFileSync(file)) + '  ' + path.relative(root, file).replace(/\\/g, '/') + '  ' + fs.statSync(file).size + ' bytes');
write('LOCAL-ONLY-ARTIFACTS.txt', localOnly.length ? localOnly.join('\n') : 'No files over 5,000,000 bytes.');
const inventoryPaths = filesAt(delivery).filter(file => path.basename(file) !== 'FIX1-FILES.txt');
write('FIX1-FILES.txt', ['Delivery: ' + delivery, 'Retained historical evidence is included. File hashes are in SHA256SUMS.txt.', 'FIX1-FILES.txt', ...inventoryPaths.map(file => path.relative(delivery, file).replace(/\\/g, '/'))].join('\n'));
console.log(JSON.stringify({ head: tested.head, tree: tested.tree, focused: summary.focused.total, gates: summary.gates, smoke: summary.smoke, firstDownload: summary.firstDownload, timingMedians: candidate.rows.map(row => ({ label: row.label, median: row.median })), remote, files: filesAt(delivery).map(file => path.relative(delivery, file).replace(/\\/g, '/')) }, null, 2));
