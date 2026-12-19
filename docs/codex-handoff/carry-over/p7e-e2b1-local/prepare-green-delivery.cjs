'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const worktree = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b1';
const delivery = path.join(__dirname, 'delivery');
const runner = path.join(delivery, 'runner');
const evidence = 'C:/Users/ADMIN/.t3/local-drafts/p7e-e2b1-evidence-bbcdcf3e';
const [smokeCount, firstDownloadBytes, sizeCount] = process.argv.slice(2).map(Number);
assert([smokeCount, firstDownloadBytes, sizeCount].every(value => Number.isSafeInteger(value) && value > 0));
assert(firstDownloadBytes < 250000);
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const git = (...args) => cp.execFileSync('git', args, { cwd: worktree, encoding: 'utf8' }).trim();
const tested = JSON.parse(fs.readFileSync(path.join(runner, 'tested-head.json'), 'utf8'));
assert.equal(tested.head, 'bbcdcf3e203af1c5c77bb33fd4280da0b1bc7bb1');
assert.equal(git('rev-parse', 'HEAD'), tested.head);
assert.equal(git('rev-parse', 'HEAD^{tree}'), tested.tree);
assert.equal(git('status', '--porcelain'), '');
const phases = {};
for (const [label, expected] of [['e2b1-green-r5', 1], ['e2b1-timing-r5', 1], ['e2b1-gates-r5', 7], ['e2b1-smoke-r5', 1], ['e2b1-size-r5', 1], ['e2b1-push', 2]]) {
  const raw = fs.readFileSync(path.join(runner, label + '.txt'), 'utf8');
  const exits = [...raw.matchAll(/^Exit code: (.*)$/gm)].map(match => Number(match[1]));
  assert(raw.includes('\nPhase completed: ' + label + '\n'), label);
  assert.deepEqual(exits, Array(expected).fill(0), label + ' exit codes');
  phases[label] = { commands: [...raw.matchAll(/^Command: (.*)$/gm)].map(match => match[1]), exits,
    utcStart: raw.match(/^UTC start: (.*)$/m)?.[1], utcEnd: [...raw.matchAll(/^UTC end: (.*)$/gm)].at(-1)?.[1], sha256: sha(Buffer.from(raw)) };
}
const timing = JSON.parse(fs.readFileSync(path.join(runner, 'e2b1-timing-r5.json'), 'utf8'));
assert.equal(timing.sourceCommit, tested.head); assert.equal(timing.sourceTree, tested.tree); assert.equal(timing.met, true);
const edit = JSON.parse(fs.readFileSync(path.join(delivery, 'green-edit.json'), 'utf8'));
for (const pin of edit.product) assert.equal(sha(fs.readFileSync(path.join(worktree, pin.file))), pin.after, pin.file);
const sourcePins = [
  { file: 'packages/core/src/ntr/__tests__/npc-ntr-data.test.ts', sha256: '378467736f9389e811725508cf28586426c037411da2786b301f29a84ae246d5' },
  { file: 'packages/simulation/src/__tests__/npc-ntr-week.test.ts', sha256: '7828d5c9a4ee1bc0b15ff41468560de83468c880e8c61922a064a07b5c9acf35' },
];
for (const pin of sourcePins) assert.equal(sha(fs.readFileSync(path.join(worktree, pin.file))), pin.sha256, pin.file);
const oracle = 'packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json';
const oracleSha256 = sha(fs.readFileSync(path.join(worktree, oracle)));
assert.equal(oracleSha256, '010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834');
const summary = { utc: new Date().toISOString(), builder: 'gpt-6.1-sol / xhigh', ...tested,
  commits: git('rev-list', '--reverse', tested.base + '..HEAD').split('\n'), focused: { passed: 197, total: 197 },
  gates: { passed: 7, total: 7, unitTests: 4561, unitFiles: 209, architectureTests: 154 },
  quiet: { label: 'e2b1-quiet-r3', round: 1, samples: [11, 7, 13, 14, 10], mean: 11, peak: 14, meanLimit: 30, peakLimit: 50, portsFree: true },
  timing: { label: 'e2b1-timing-r5', attempts: 1, capMedianMs: 50, rows: timing.rows.map(({ label, cold, median, p95, max, resultSha256, week, onRoute, bonds }) => ({ label, cold, median, p95, max, resultSha256, week, onRoute, bonds })) },
  smoke: { passed: smokeCount, ci: '1', label: 'e2b1-smoke-r5' }, size: { testsPassed: sizeCount, firstDownloadBytes, capBytes: 250000 },
  sourcePins, productUnchangedSince5024b400: edit.product, oracleSha256, phases,
  codeRemoteRef: 'refs/heads/feat/p7e-e2b1-long-contact', evidenceRemoteRef: 'refs/heads/evidence/p7e-e2b1-tuf',
  owner: ['Duyệt cả 5 theo A', 'Duyệt gửi r5', 'Duyệt ngưỡng 30/50'],
  scope: git('diff', '--name-only', tested.base + '..HEAD').split('\n'), diffStat: git('diff', '--stat', tested.base + '..HEAD'),
  worktrees: git('worktree', 'list', '--porcelain'), reclaimedBytesThisRelease: 0, prCreated: false, testerReview: 'pending Orchestrator handoff' };
fs.writeFileSync(path.join(delivery, 'GREEN-RESULTS.json'), JSON.stringify(summary, null, 2) + '\n');
const rows = summary.timing.rows;
const report = `# P7-E E2b.1 TUF GREEN delivery\n\nHead: \`${tested.head}\`  \nTree: \`${tested.tree}\`  \nBase: \`${tested.base}\`  \nBranch: \`${tested.branch}\`  \nBuilder: gpt-6.1-sol / xhigh; ${summary.utc}\n\nLong contact uses pre-outcome Strangers Live, the own-post bonus, and the approved population-weighted manager-post rows. Venue/Slum weights and regular draws 1/2/3 remain unchanged.\n\nOwner decisions, verbatim: "Duyệt cả 5 theo A"; "Duyệt gửi r5"; "Duyệt ngưỡng 30/50". Releases r2–r5 and the initial GREEN brief are in releases/.\n\n## Results\n\n| Check | Result | Raw evidence |\n|---|---|---|\n| Focused GREEN | 197/197 | runner/e2b1-green-r5.txt |\n| Gates 1–7 at final head | all seven exit 0 | runner/e2b1-gates-r5.txt |\n| Unit suite | 4,561/4,561 in 209 files | runner/e2b1-gates-r5.txt |\n| Architecture tests | 154/154 | runner/e2b1-gates-r5.txt |\n| Full smoke | ${smokeCount} passed, CI=1 | runner/e2b1-smoke-r5.txt |\n| First-download checks | ${sizeCount} passed; ${firstDownloadBytes} B gzip < 250,000 B | runner/e2b1-size-r5.txt |\n| Quiet | round 1; samples 11/7/13/14/10%; mean 11%, peak 14%; limits 30/50; ports free | runner/e2b1-quiet-r3.txt |\n| Code push | remote equals final head | runner/e2b1-push.txt |\n\n## Timing (ms)\n\n32 warm-ups and 200 measured samples per checkpoint. Both warmed medians are below 50 ms; first attempt passed. The existing helper and frozen oracle were retained.\n\n| Checkpoint | Cold | Median | p95 | Max |\n|---|---:|---:|---:|---:|\n${rows.map(row => `| ${row.label} | ${row.cold.toFixed(3)} | ${row.median.toFixed(3)} | ${row.p95.toFixed(3)} | ${row.max.toFixed(3)} |`).join('\n')}\n\n${rows.map(row => `${row.label} result SHA-256: \`${row.resultSha256}\``).join('  \n')}\n\nRaw samples and inputs: runner/e2b1-timing-r5.json and its S1/S12-input.json siblings.\n\n## Scope and history\n\nTwo commits: ${summary.commits.map(value => '`' + value + '`').join(', ')}. The final range changes exactly the seven allowed paths. The second commit changes only the approved D001 read through unknown; its assertion is unchanged. That is the sole test edit after accepted RED. Focused tests ran before the second commit; the complete unit suite, gates, smoke and timing ran at the final committed head.\n\nThe original editor HOLD, CRLF oracle diagnostic, blocked PowerShell script, r4 oracle-repair transcript and failed r4 typecheck log are retained. The r4 repair restored only the tracked oracle bytes from Git with a one-command autocrlf override; Git config and the committed oracle blob did not change. Oracle SHA-256: \`${oracleSha256}\`. Earlier timing and quiet logs remain historical evidence.\n\nThe build emitted a chunk-size warning and exited 0; first-download bytes satisfy the separately measured cap. No dependency, timeout, performance cap, frozen fixture, or E2b.2 behavior changed.\n\nCode ref: \`${summary.codeRemoteRef}\`. Evidence is to be committed/pushed to \`${summary.evidenceRemoteRef}\`; its commit is reported separately to avoid a self-reference. No PR was opened; independent Tester review is pending.\n\nExecution worktree is retained for review and follow-up. The original docs checkout and unrelated retained city worktree are untouched. No storage was reclaimed in this release.\n\nFull machine-readable results: GREEN-RESULTS.json. Logs record commands, output, UTC times and exits.\n`;
fs.writeFileSync(path.join(delivery, 'GREEN-REPORT.md'), report);
fs.writeFileSync(path.join(__dirname, 'README.md'), '# P7-E E2b.1 delivery\n\nFinal head: `' + tested.head + '`.\n\nSee [GREEN-REPORT.md](delivery/GREEN-REPORT.md) and [GREEN-RESULTS.json](delivery/GREEN-RESULTS.json). RED and HOLD history are retained.\n');
assert(!fs.existsSync(evidence), 'Fresh evidence directory');
fs.mkdirSync(evidence);
const localOnly = [];
function copy(directory, relative = '') {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const child = path.join(directory, entry.name), rel = path.posix.join(relative, entry.name);
    if (entry.isDirectory()) { copy(child, rel); continue; }
    if (!entry.isFile() || entry.name === 'HOLD.txt' || !/\.(txt|json|md)$/.test(entry.name)) continue;
    const bytes = fs.readFileSync(child);
    if (bytes.length > 5000000) { localOnly.push({ file: rel, bytes: bytes.length, sha256: sha(bytes) }); continue; }
    const target = path.join(evidence, rel);
    fs.mkdirSync(path.dirname(target), { recursive: true }); fs.writeFileSync(target, bytes);
  }
}
copy(delivery);
fs.writeFileSync(path.join(evidence, 'README.md'), report);
fs.writeFileSync(path.join(evidence, 'LOCAL-ONLY-ARTIFACTS.txt'), localOnly.length ? localOnly.map(row => `${row.sha256}  ${row.bytes} B  ${row.file}`).join('\n') + '\n' : 'No delivery artifact exceeds 5,000,000 B; no artifact was omitted for size.\n');
function checksums(directory) {
  const files = [];
  function walk(at, rel = '') {
    for (const entry of fs.readdirSync(at, { withFileTypes: true })) {
      if (entry.name === '.git') continue;
      const name = path.posix.join(rel, entry.name), full = path.join(at, entry.name);
      if (entry.isDirectory()) walk(full, name);
      else if (entry.isFile() && name !== 'SHA256SUMS.txt') files.push([name, sha(fs.readFileSync(full))]);
    }
  }
  walk(directory); files.sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0);
  fs.writeFileSync(path.join(directory, 'SHA256SUMS.txt'), files.map(([file, hash]) => hash + '  ' + file).join('\n') + '\n');
  return files.length;
}
const evidenceFiles = checksums(evidence);
process.stdout.write(JSON.stringify({ head: tested.head, tree: tested.tree, evidence, evidenceFiles, localOnly, report: path.join(delivery, 'GREEN-REPORT.md') }) + '\n');
