import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
const out = 'C:/Users/ADMIN/.t3/local-drafts/lipstick-l1/step-0/';
const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const walk = dir => readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)]);
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const git = args => { const result = spawnSync('git', args, { cwd, shell: false, encoding: 'utf8' }); if (result.status !== 0) throw Error(result.stderr); return result.stdout.trim(); };
const meta = JSON.parse(readFileSync(out + 'metadata.json', 'utf8'));
if (git(['rev-parse', 'HEAD']) !== meta.head || git(['rev-parse', 'HEAD^{tree}']) !== meta.tree || git(['status', '--short'])) throw Error('Trial moved or worktree is dirty.');
if (git(['rev-parse', 'feat/end-week-speed']) !== meta.base) throw Error('End Week branch moved.');
const baseline = JSON.parse(readFileSync(out + 'baseline-unit.json', 'utf8'));
const focused = JSON.parse(readFileSync(out + 'final-focused.json', 'utf8'));
const suite = JSON.parse(readFileSync(out + 'final-unit.json', 'utf8'));
const failures = JSON.parse(readFileSync(out + 'unit-failures.json', 'utf8'));
const packet = readFileSync(out + 'step-0.md', 'utf8');
if (baseline.numFailedTests || focused.numTotalTests !== 34 || focused.numFailedTests || suite.numFailedTests !== failures.length || failures.some(row => !row.existing)) throw Error('Test totals or failure classification disagree.');
const escape = text => text.replaceAll('|', '\\|').replaceAll('\n', '<br>').replaceAll('\r', '');
for (const failure of failures) if (!packet.includes(escape(failure.test))) throw Error('Missing case ' + failure.id);
if (new Set(failures.map(row => row.id)).size !== 510) throw Error('Failure IDs are not unique.');
const changedExistingTests = meta.files.filter(file => file.file.endsWith('.test.ts')).filter(file => spawnSync('git', ['cat-file', '-e', meta.base + ':' + file.file], { cwd, shell: false, encoding: 'utf8' }).status === 0);
if (changedExistingTests.length) throw Error('An existing test was edited.');
const limit = 5 * 1024 * 1024;
const violations = [];
for (const file of walk(out).filter(file => !file.endsWith('SHA256SUMS.txt') && !file.endsWith('delivery-check.json'))) {
  const bytes = readFileSync(file), text = bytes.toString('utf8');
  if (bytes.length > limit || path.basename(file) === 'trace.zip') violations.push(path.basename(file) + ': size or prohibited archive');
  if (/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text)) violations.push(path.basename(file) + ': email address');
  if (/\b(?:sk-[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{25,}|github_pat_[A-Za-z0-9_]{30,}|AKIA[A-Z0-9]{16})\b/.test(text)) violations.push(path.basename(file) + ': secret-like token');
  if (text.includes('\uFFFD')) violations.push(path.basename(file) + ': invalid UTF-8 replacement');
}
if (violations.length) throw Error(violations.join('\n'));
const result = { utc: new Date().toISOString(), head: meta.head, tree: meta.tree, clean: true, existingTestsEdited: 0,
  newTests: focused.numTotalTests, newTestsPassed: focused.numPassedTests, unitTotal: suite.numTotalTests, unitPassed: suite.numPassedTests,
  existingFailures: failures.length, filesWithFailures: new Set(failures.map(row => row.file)).size,
  emailMatches: 0, secretLikeMatches: 0, invalidUtf8Files: 0, filesAbove5MiB: 0, traceZipFiles: 0,
  maxFileBytes: Math.max(...walk(out).map(file => statSync(file).size)), storageReclaimedBytes: 0, pushed: false };
writeFileSync(out + 'delivery-check.json', JSON.stringify(result, null, 2) + '\n');
const files = walk(out).filter(file => !file.endsWith('SHA256SUMS.txt')).sort();
writeFileSync(out + 'SHA256SUMS.txt', files.map(file => digest(readFileSync(file)) + '  ' + path.relative(out, file).replaceAll('\\', '/')).join('\n') + '\n');
for (const row of readFileSync(out + 'SHA256SUMS.txt', 'utf8').trim().split('\n')) {
  const [sum, file] = row.split('  '); if (digest(readFileSync(out + file)) !== sum) throw Error('Checksum mismatch: ' + file);
}
console.log(JSON.stringify({ ...result, checksumsVerified: files.length }, null, 2));
