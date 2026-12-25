const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const git = args => { const r = spawnSync('git', args, { cwd, shell: false, encoding: 'utf8', windowsHide: true }); if (r.status !== 0) throw Error(r.stderr); return r.stdout.trim(); };
const head = git(['rev-parse', 'HEAD']), tree = git(['rev-parse', 'HEAD^{tree}']), status = git(['status', '--porcelain=v1']), remote = git(['ls-remote', 'origin', 'refs/heads/feat/p6c-c4']).split(/\s/)[0];
if (head !== remote || status) throw Error('Push proof mismatch or dirty worktree');
const candidate = fs.readFileSync(path.join(__dirname, 'resume-1-gate-2.txt'), 'utf8').match(/"indexTree": "([0-9a-f]+)"/)[1];
if (tree !== candidate) throw Error('Final tree differs from gated candidate');
const proof = { utc: new Date().toISOString(), head, tree, gatedCandidateTree: candidate, remoteHead: remote, clean: true, branch: 'feat/p6c-c4' };
fs.writeFileSync(path.join(__dirname, 'push-proof.json'), JSON.stringify(proof, null, 2) + '\n', 'utf8');
fs.writeFileSync(path.join(__dirname, 'resume-1-gates-1-7.txt'), ['gate-1', 'gate-1-candidate', 'gate-2', 'gate-3', 'gate-4', 'gate-5', 'gate-6', 'gate-7'].map(name => `FILE: resume-1-${name}.txt\n${fs.readFileSync(path.join(__dirname, 'resume-1-' + name + '.txt'), 'utf8')}`).join('\n'), 'utf8');
fs.appendFileSync(path.join(__dirname, 'report.md'), `\n\n## Final delivery proof\n\nHead ${head}; tree ${tree}. Remote equals this head and worktree is clean. The final committed tree equals the candidate recorded by gates 1–7. Commands ran before the product commit, per the brief; the relay must still run exact-head review and full smoke. No final-head full-smoke or CI PASS is claimed.\n\nRetained p6c-c1 with the pushed fix and tooling for the next relay stage. No new worktree, dependency install, merge, force, amend, stash, reset, clean or deletion. Storage reclaimed: 0 bytes.\n`, 'utf8');
function walk(relative = '') { return fs.readdirSync(path.join(__dirname, relative), { withFileTypes: true }).flatMap(entry => { const file = path.posix.join(relative, entry.name); return entry.isDirectory() ? walk(file) : file === 'SHA256SUMS.txt' ? [] : [file]; }); }
const files = walk().sort(), sums = files.map(file => createHash('sha256').update(fs.readFileSync(path.join(__dirname, file))).digest('hex') + '  ' + file).join('\n') + '\n';
fs.writeFileSync(path.join(__dirname, 'SHA256SUMS.txt'), sums, 'utf8');
for (const line of sums.trimEnd().split('\n')) { const [hash, file] = line.split('  '); if (createHash('sha256').update(fs.readFileSync(path.join(__dirname, file))).digest('hex') !== hash) throw Error('Checksum mismatch: ' + file); }
console.log(JSON.stringify({ ...proof, verifiedFiles: files.length }, null, 2));
