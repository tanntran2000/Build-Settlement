const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { spawnSync } = require('node:child_process');
const root = process.argv[2], out = __dirname;
function git(args) {
  const result = spawnSync('git', args, {cwd: root, shell: false, encoding: 'utf8'});
  if (result.status !== 0) throw Error('Verification failed: git ' + args.join(' '));
  return result.stdout;
}
if (git(['status', '--porcelain']) !== '') throw Error('Final worktree is not clean');
if (git(['rev-parse', 'HEAD']).trim() !== 'b8a2b5a38ed1a0c9625798bfe205a02992ff04a3') throw Error('Final HEAD changed');
if (git(['branch', '--show-current']).trim() !== '') throw Error('HEAD is not detached');
git(['apply', '--check', path.join(out, 'trial.patch')]);
const proofPath = path.join(out, 'main-source-proof.txt');
let proof = fs.readFileSync(proofPath, 'utf8');
if (!proof.includes('\npackages/core/src/trial/acquisition.ts\n')) {
  const lines = git(['show', 'b8a2b5a38ed1a0c9625798bfe205a02992ff04a3:packages/core/src/trial/acquisition.ts']).split('\n');
  proof += '\npackages/core/src/trial/acquisition.ts\n';
  for (const [first, last] of [[10, 43], [95, 108]]) for (let n = first; n <= last; n++) proof += `${n}: ${lines[n - 1]}\n`;
  fs.writeFileSync(proofPath, proof, 'utf8');
}
const retainedEnvironments = git(['worktree', 'list', '--porcelain']).trim().split(/\r?\n\r?\n/).map(block => ({
  environment: block.includes('p6c-c1') ? 'assigned auxiliary' : block.includes('feat-city-navigation-windows') ? 'other pre-existing auxiliary' : 'primary checkout',
  head: /^HEAD (.+)$/m.exec(block)?.[1], branch: /^branch (.+)$/m.exec(block)?.[1] || null,
  reason: block.includes('p6c-c1') ? 'Retained detached at base as requested' : 'Outside this task; untouched',
}));
fs.writeFileSync(path.join(out, 'final-state.json'), JSON.stringify({utc: new Date().toISOString(), head: git(['rev-parse', 'HEAD']).trim(),
  tree: git(['rev-parse', 'HEAD^{tree}']).trim(), detached: true, statusPorcelain: '', statusExit: 0,
  patchApplyCheckExit: 0, noCommitPushOrPr: true, storageReclaimedClaimBytes: 0, retainedEnvironments}, null, 2) + '\n');
const scrub = text => text.replace(/\x1b\[[0-9;]*m/g, '').split(root).join('<worktree>').split(root.replaceAll('\\', '/')).join('<worktree>')
  .split(out).join('<packet>').split(out.replaceAll('\\', '/')).join('<packet>')
  .replace(/[A-Za-z]:[\\/][^\r\n"'<>]*/g, '<local-path>');
function values(value) {
  if (typeof value === 'string') return scrub(value);
  if (Array.isArray(value)) return value.map(values);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, child]) => [scrub(key), values(child)]));
  return value;
}
function filesAt(folder) { return fs.readdirSync(folder, {withFileTypes: true}).flatMap(entry => entry.isDirectory() ? filesAt(path.join(folder, entry.name)) : [path.join(folder, entry.name)]); }
for (const file of filesAt(out)) {
  if (file.endsWith('.json')) fs.writeFileSync(file, JSON.stringify(values(JSON.parse(fs.readFileSync(file, 'utf8'))), null, 2) + '\n', 'utf8');
  else if (file.endsWith('.txt') || file.endsWith('.md')) fs.writeFileSync(file, scrub(fs.readFileSync(file, 'utf8')), 'utf8');
}
// Keep the two raw market snapshots byte-identical and compact after privacy sanitisation.
for (const name of ['market-main.json', 'market-trial.json']) {
  const file = path.join(out, name), data = JSON.parse(fs.readFileSync(file, 'utf8'));
  fs.writeFileSync(file, JSON.stringify(data) + '\n');
}
const marketMain = fs.readFileSync(path.join(out, 'market-main.json')), marketTrial = fs.readFileSync(path.join(out, 'market-trial.json'));
if (!marketMain.equals(marketTrial)) throw Error('Raw market bytes differ');
const market = JSON.parse(fs.readFileSync(path.join(out, 'market-comparison.json'), 'utf8'));
if (marketMain.length !== market.bytes || createHash('sha256').update(marketMain).digest('hex') !== market.sha256) throw Error('Market record no longer matches raw bytes');
const problems = [];
const items = filesAt(out).filter(file => path.basename(file) !== 'SHA256SUMS.txt');
for (const file of items) {
  const bytes = fs.readFileSync(file), text = bytes.toString('utf8'), name = path.relative(out, file).replaceAll('\\', '/');
  if (bytes.length > 5_000_000) problems.push(name + ': over 5 MB');
  if (!Buffer.from(text, 'utf8').equals(bytes)) problems.push(name + ': not UTF-8');
  if (/\b[A-Za-z]:[\\/]/.test(text)) problems.push(name + ': machine path');
  if (/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(text)) problems.push(name + ': email');
  if (/github_pat_[A-Za-z0-9_]+|ghp_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9]{24,}|AKIA[A-Z0-9]{16}|-----BEGIN [A-Z ]*PRIVATE KEY/.test(text)) problems.push(name + ': secret pattern');
  if (/(^|\/)trace\.zip$|(^|\/)(dist|build|node_modules)\//.test(name)) problems.push(name + ': forbidden artifact');
}
const trialInfo = fs.readFileSync(path.join(out, 'tree.txt'), 'utf8').split('\n').filter(line => line.includes(': ')).reduce((object, line) => ({...object, [line.slice(0, line.indexOf(': '))]: line.slice(line.indexOf(': ') + 2)}), {});
const patchHash = createHash('sha256').update(fs.readFileSync(path.join(out, 'trial.patch'))).digest('hex');
if (patchHash !== trialInfo['Patch SHA256']) problems.push('Patch hash changed');
if (problems.length) throw Error('Packet validation: ' + problems.join('; '));
fs.writeFileSync(path.join(out, 'packet-validation.json'), JSON.stringify({utc: new Date().toISOString(), utf8: true, allFilesBelow5MB: true,
  machinePaths: 0, emails: 0, secretPatternMatches: 0, forbiddenArtifacts: 0, patchHashVerified: patchHash,
  rawMarketBytesEqual: true, note: 'Logs/report path strings redacted; raw patch and code artifacts unchanged.'}, null, 2) + '\n');
const all = filesAt(out).filter(file => path.basename(file) !== 'SHA256SUMS.txt').sort();
fs.writeFileSync(path.join(out, 'SHA256SUMS.txt'), all.map(file => `${createHash('sha256').update(fs.readFileSync(file)).digest('hex')}  ${path.relative(out, file).replaceAll('\\', '/')}`).join('\n') + '\n');
console.log(JSON.stringify({status: 'HOLD packet ready', hashedFiles: all.length, bytes: all.reduce((n, file) => n + fs.statSync(file).size, 0),
  largestFileBytes: Math.max(...all.map(file => fs.statSync(file).size)), worktreeClean: true, detachedAtBase: true, patchHash}));
