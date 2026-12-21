const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const root = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4a';
const delivery = path.join(__dirname, 'delivery');
const config = JSON.parse(fs.readFileSync(path.join(__dirname, 'p7e-e4a-run.json'), 'utf8'));
const commands = [];
const write = (name, value) => fs.writeFileSync(path.join(delivery, name), typeof value === 'string' ? value : JSON.stringify(value, null, 2), 'utf8');
const sha = value => crypto.createHash('sha256').update(value).digest('hex');
function git(args, input) {
  const r = cp.spawnSync('git', args, { cwd: root, input, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, windowsHide: true });
  commands.push({ utc: new Date().toISOString(), cwd: root, command: ['git', ...args], stdout: r.stdout || '', stderr: r.stderr || '', exitCode: r.status });
  if (r.status !== 0) { write('CLOSEOUT-FAILURE.json', commands); throw Error(JSON.stringify(commands.at(-1))); }
  return r.stdout;
}
const history = path.join(delivery, 'setup-hold-1');
if (!fs.existsSync(history)) {
  fs.mkdirSync(history);
  for (const name of ['RED-REPORT.md', 'RED-RESULTS.json', 'RED.patch', 'RED-EDIT.json', 'README.md', 'SHA256SUMS.txt']) fs.copyFileSync(path.join(delivery, name), path.join(history, name));
}
const vitest = JSON.parse(fs.readFileSync(path.join(delivery, 'red-vitest.json'), 'utf8'));
const unitCases = vitest.testResults.flatMap(suite => suite.assertionResults.map(row => ({ name: row.fullName, status: row.status, errors: row.failureMessages })));
const unexpectedUnit = unitCases.filter(row => row.name.includes('E4A_') ? row.status !== 'failed' || !row.errors.join('\n').includes('E4A_TARGET:') : row.status !== 'passed');
const browserFile = path.join(delivery, 'red-playwright.json');
const playwright = fs.existsSync(browserFile) ? JSON.parse(fs.readFileSync(browserFile, 'utf8')) : null;
const browserCases = [];
function browserRows(suites, inherited = '') {
  for (const suite of suites || []) {
    const file = suite.file || inherited;
    for (const spec of suite.specs || []) for (const test of spec.tests || []) {
      const result = test.results.at(-1), errors = (result?.errors || []).map(error => error.message || error.value || JSON.stringify(error));
      const isNew = file.replaceAll('\\', '/').endsWith('/npc-ntr.spec.ts') || file === 'npc-ntr.spec.ts';
      const isChanged = isNew || /shows the stored intent and next arc gate|keeps every secret choice visible with measured keyboard contrast|shows jealousy bands and exact weeks without attention|NPC sheet has one tab stop and linked keyboard panels|NPC sheet measured accessibility|NPC sheet and NPC life report reflow/.test(spec.title);
      const target = isNew ? errors.join('\n').includes('E4A_TARGET: Relationship tab is available') : errors.join('\n').includes('Relationship');
      browserCases.push({ file, name: spec.title, status: result?.status || 'not-run', expectedFeatureFailure: isChanged, reachedFeatureTarget: target, errors, durationMs: result?.duration });
    }
    browserRows(suite.suites, file);
  }
}
browserRows(playwright?.suites);
const unexpectedBrowser = browserCases.filter(row => row.expectedFeatureFailure ? row.status !== 'failed' || !row.reachedFeatureTarget : row.status !== 'passed');
const globalBrowserErrors = playwright?.errors || [];
const head = git(['rev-parse', 'HEAD']).trim(), tree = git(['rev-parse', 'HEAD^{tree}']).trim();
const stat = git(['diff', '--stat']);
const numstat = git(['diff', '--numstat']);
let patch = git(['diff', '--binary', '--full-index']);
const status = git(['status', '--porcelain=v1', '-z', '--untracked-files=all']);
const edits = [];
for (const part of status.split('\0').filter(Boolean)) {
  const name = part.slice(3), file = path.join(root, name), bytes = fs.readFileSync(file), content = bytes.toString('utf8');
  const isNew = part.startsWith('??'), lines = content.replace(/\r\n/g, '\n').replace(/\n$/, '').split('\n');
  edits.push({ path: name, status: part.slice(0, 2), newFile: isNew, lines: lines.length, bytes: bytes.length, sha256: sha(bytes), bom: bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf, eol: content.includes('\r\n') ? 'CRLF' : 'LF' });
  if (isNew) {
    const canonical = content.replace(/\r\n/g, '\n'), blob = git(['hash-object', '--stdin'], canonical).trim();
    patch += 'diff --git a/' + name + ' b/' + name + '\nnew file mode 100644\nindex ' + '0'.repeat(40) + '..' + blob + '\n--- /dev/null\n+++ b/' + name + '\n@@ -0,0 +1,' + lines.length + ' @@\n' + lines.map(line => '+' + line).join('\n') + '\n';
    if (!canonical.endsWith('\n')) patch += '\\ No newline at end of file\n';
  }
}
const outside = edits.filter(row => !config.allowlist.includes(row.path));
const productEdits = edits.filter(row => !row.path.includes('/__tests__/') && !row.path.startsWith('tests/e2e/'));
const phases = fs.readdirSync(path.join(delivery, 'runner')).filter(name => name.endsWith('.txt')).map(name => {
  const text = fs.readFileSync(path.join(delivery, 'runner', name), 'utf8');
  return { file: 'runner/' + name, head: /^HEAD: (.*)$/m.exec(text)?.[1] || null, commands: [...text.matchAll(/^Command: (.*)$/gm)].map(match => match[1]), exits: [...text.matchAll(/^Exit code: (.*)$/gm)].map(match => match[1]), completed: text.includes('Phase completed:'), hold: text.includes('HOLD:') };
});
const accepted = unexpectedUnit.length === 0 && unexpectedBrowser.length === 0 && globalBrowserErrors.length === 0 && browserCases.length > 0 && outside.length === 0 && productEdits.length === 0;
const result = { utc: new Date().toISOString(), status: accepted ? 'RED_COMPLETE_HOLD' : 'HOLD_UNEXPECTED_RESULT', model: 'gpt-6.1-sol', effort: 'xhigh',
  base: config.base, head, tree, branch: config.branch, worktree: root, allowlistCount: config.allowlist.length,
  oracleRepair: { attempts: 1, commandExits: [0, 0], eol: 'i/lf w/lf', sha256: '010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834' },
  unit: { total: vitest.numTotalTests, passedControls: vitest.numPassedTests, intendedFailures: vitest.numFailedTests, unexpected: unexpectedUnit, cases: unitCases },
  browser: { stats: playwright?.stats || null, total: browserCases.length, passedControls: browserCases.filter(r => r.status === 'passed').length, featureFailures: browserCases.filter(r => r.status === 'failed' && r.expectedFeatureFailure && r.reachedFeatureTarget).length, unexpected: unexpectedBrowser, globalErrors: globalBrowserErrors, cases: browserCases },
  edits, outside, productEdits, gitDiffStat: stat, gitDiffNumstat: numstat, newFileLineCounts: Object.fromEntries(edits.filter(r => r.newFile).map(r => [r.path, r.lines])), phases, commands,
  housekeeping: 'CHECK-ONLY unchanged; see ../HOUSEKEEPING.txt; E3a/E3b and local branches retained; reclaimed 0 B',
  commit: false, push: false, bytesReclaimed: 0,
};
write('RED.patch', patch); write('RED-RESULTS.json', result);
write('RED-EDIT.json', { stage: 'RED', status: result.status, base: config.base, head, tree, branch: config.branch, allowlist: config.allowlist, edits, productEdits, outside, patchBytes: Buffer.byteLength(patch) });
write('UNIT-AUDIT.json', { total: result.unit.total, passedControls: result.unit.passedControls, intendedFailures: result.unit.intendedFailures, unexpected: unexpectedUnit });
write('E2E-AUDIT.json', result.browser);
write('DIFF-STAT.txt', stat + '\nNew files (excluded by ordinary git diff --stat):\n' + Object.entries(result.newFileLineCounts).map(([name, lines]) => name + ': ' + lines + ' lines').join('\n'));
console.log(JSON.stringify({ status: result.status, unit: { total: result.unit.total, passed: result.unit.passedControls, intendedFailures: result.unit.intendedFailures, unexpected: unexpectedUnit.length }, browser: { total: result.browser.total, passed: result.browser.passedControls, featureFailures: result.browser.featureFailures, unexpected: unexpectedBrowser.length, globalErrors: globalBrowserErrors.length }, changedFiles: edits.length, productEdits: productEdits.length, outside: outside.length, newFiles: result.newFileLineCounts, stat }, null, 2));