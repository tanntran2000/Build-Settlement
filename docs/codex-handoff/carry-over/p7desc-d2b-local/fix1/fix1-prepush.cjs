'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const root = __dirname;
const gitRaw = (...args) => cp.execFileSync('git', args, { windowsHide: true });
const git = (...args) => gitRaw(...args).toString('utf8').trim();
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const json = file => JSON.parse(read(file));
const write = (file, value) => fs.writeFileSync(path.join(root, file), typeof value === 'string' || Buffer.isBuffer(value) ? value : JSON.stringify(value, null, 2) + '\n');
const cfg = json('runner-config.json'), tested = json('runner/tested-head.json');
const head = git('rev-parse', 'HEAD'), tree = git('rev-parse', 'HEAD^{tree}');
const fixBase = '0c57d0d6a260e349d98b7c181cab8458d9656001';
assert.equal(head, tested.head); assert.equal(tree, 'd416b77031a0d9967ad5642798bb8e6cf267e396');
assert.equal(git('rev-parse', 'HEAD^'), fixBase);
assert.equal(git('status', '--porcelain=v1', '--untracked-files=all'), '');
assert.equal(git('branch', '--show-current'), cfg.branch);
assert.equal(git('rev-parse', 'origin/' + cfg.branch), fixBase);
const paths = git('diff', '--name-only', cfg.base + '..' + head).split(/\r?\n/);
assert.equal(paths.length, 17); assert(paths.every(file => cfg.allowlist.includes(file)));
const fixPaths = git('diff', '--name-only', fixBase + '..' + head).split(/\r?\n/);
assert.deepEqual(fixPaths, ['packages/simulation/src/__tests__/npc-horny-week.test.ts', 'packages/simulation/src/npc-interaction-week.ts']);
function passed(label, count) {
  const text = read('runner/' + label + '.txt');
  assert(text.startsWith('HEAD: ' + head + '\n') && text.includes('\nPhase completed: ' + label + '\n'), label + ' completed at current head');
  assert.deepEqual([...text.matchAll(/^Exit code: (.*)$/gm)].map(match => match[1]), Array(count).fill('0'));
  return text;
}
const gates = passed('fix1-gates-inner', 7), smoke = passed('fix1-smoke-inner', 1);
assert(/Tests\s+5149 passed \(5149\)/.test(gates)); assert(/pass 154/.test(gates)); assert(/\b613 passed\b/.test(smoke));
passed('fix1-timing', 1); passed('fix1-size', 1);
const size = json('first-download.json'), timing = json('end-week-timing.json');
for (const data of [size, timing]) { assert.equal(data.head, head); assert.equal(data.tree, tree); assert.equal(data.met, true); }
assert.equal(size.capBytes, 250000); assert(size.gzipBytes < 250000);
assert.equal(timing.status, ''); assert.equal(timing.capMedianMs, 50); assert.equal(timing.rows.length, 2);
assert.deepEqual(timing.rows.map(row => row.label), ['ordinary', 'all-horny-neglected']);
for (const row of timing.rows) { assert.equal(row.npcs, 100); assert.equal(row.count, 200); assert.equal(row.warmups, 32); assert.equal(row.samples.length, 200); assert(row.median < 50); }
assert.equal(timing.rows[1].strayed, 68);
const balanceLog = passed('fix1-balance', 1);
const balance = [...balanceLog.matchAll(/^D2_BALANCE (\{.*\})$/gm)].map(match => JSON.parse(match[1]));
assert.equal(balance.length, 2); assert.equal(balance[0].name, 'D2_B01'); assert(balance[0].mean < 10);
assert.equal(balance[1].name, 'D2_B02'); assert(balance[1].mean >= 30 && balance[1].mean <= 55);
const email = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const secret = /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\b(?:gh[pousr]_[A-Za-z0-9]{30,}|(?:AKIA|ASIA)[A-Z0-9]{16})\b/;
const source = paths.map(file => {
  const bytes = gitRaw('show', head + ':' + file), text = bytes.toString('utf8');
  assert(Buffer.from(text).equals(bytes), file + ': valid UTF-8');
  assert(!text.startsWith('\ufeff') && !/\n\n$/.test(text), file + ': no BOM or blank EOF line');
  assert(!email.test(text) && !secret.test(text), file + ': email and secret scan clear');
  return { path: file, bytes: bytes.length, sha256: crypto.createHash('sha256').update(bytes).digest('hex') };
});
write('FINAL.patch', gitRaw('diff', '--binary', cfg.base + '..' + head));
write('FIX1.patch', gitRaw('diff', '--binary', fixBase + '..' + head));
write('DIFF-STAT.txt', gitRaw('diff', '--stat', cfg.base + '..' + head));
write('FIX1-DIFF-STAT.txt', gitRaw('diff', '--stat', fixBase + '..' + head));
assert(fs.readFileSync(path.join(root, 'end-week-timing.mjs')).equals(gitRaw('show', 'b4f2f27e1ef2616b69d98db0424300707dbe3539:docs/codex-handoff/carry-over/p7desc-d2b-local/end-week-timing.mjs')));
fs.mkdirSync(path.join(root, 'guard-bot'), { recursive: true });
write('guard-bot/STATUS.json', { head, tree, status: 'moved to the cloud', localCampaignStarted: false, localPassClaimed: false, owner: 'Orchestrator', cloudResultAtThisHead: 'pending', seeds: [1000, 1499], weeks: 104, difficulties: ['normal', 'hard'], releasedLimitMs: 3600000, note: 'Per r2a and Fix-1, no local 500-seed campaign. No guard test, assertion, fixture, timeout or cap was changed by Fix-1.' });
write('SOURCE-CHECKS.json', { utc: new Date().toISOString(), head, tree, fixBase, mainBase: cfg.base, clean: true, allowlistTotal: 17, fixPaths, releasedPatchesUnchanged: true, emailMatches: [], secretMatches: [], source });
write('EVIDENCE-SUMMARY.json', { head, tree, fixBase, mainBase: cfg.base, gates: { passed: 7, total: 7, unit: 5149, unitFiles: 222, architecture: 154 }, smoke: { passed: 613, total: 613, ci: '1', workers: 1, durationMinutes: 27.9 }, focused: { redFailed: 2, redPassed: 32, greenPassed: 34, total: 34 }, size: { bytes: size.gzipBytes, cap: 250000, met: true }, timing: { mediansMs: timing.rows.map(row => ({ label: row.label, median: row.median })), capMedianMs: 50, met: true }, balance, guardBot: { localCampaignStarted: false, result: 'pending Orchestrator cloud run at this head' }, productDraftDifferences: [] });
let files = 0, bytes = 0;
function scan(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) scan(file);
    else { const data = fs.readFileSync(file); assert(data.length < 5000000, file + ': below 5 MB'); assert(entry.name !== 'trace.zip'); assert(!email.test(data.toString('utf8')), file + ': no email'); files++; bytes += data.length; }
  }
}
scan(root); assert(bytes < 5000000);
fs.appendFileSync(path.join(root, 'progress-fix1.md'), 'Step 3: complete — timing medians ' + timing.rows.map(row => row.median).join(', ') + ' ms <50, balance ' + balance.map(row => row.mean).join(', ') + ' within bounds.\nStep 4 pre-push: clean, exact released tree, 17 main-base paths and only 2 Fix-1 paths; source and delivery scans clear.\n');
console.log(JSON.stringify({ head, tree, clean: true, mainBasePaths: paths.length, fixPaths, gates: 7, unit: 5149, smoke: 613, firstDownloadGzipBytes: size.gzipBytes, mediansMs: timing.rows.map(row => row.median), balanceMeans: balance.map(row => row.mean), guard: 'cloud pending', deliveryFilesBeforePackaging: files, deliveryBytesBeforePackaging: bytes, emailMatches: 0, secretMatches: 0 }));
