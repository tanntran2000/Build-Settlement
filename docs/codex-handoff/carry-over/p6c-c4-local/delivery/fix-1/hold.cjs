const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const git = args => { const r = spawnSync('git', args, { cwd, shell: false, encoding: 'utf8', windowsHide: true, maxBuffer: 16 * 1024 * 1024 }); if (r.status !== 0) throw Error(r.stderr); return r.stdout.trim(); };
const state = {
  status: 'HOLD', utc: new Date().toISOString(), localHead: git(['rev-parse', 'HEAD']), headTree: git(['rev-parse', 'HEAD^{tree}']),
  candidateTree: git(['write-tree']), remoteHead: git(['ls-remote', 'origin', 'refs/heads/feat/p6c-c4']).split(/\s/)[0], statusPorcelain: git(['status', '--porcelain=v1']),
  implementationAttempts: 1, browserRuns: 1, browserExit: 1, browserPassed: 111, browserFailed: 2,
  failures: ['C4_E13 at 1280px', 'C4_E13 at 1600px'], location: 'tests/e2e/npc-items.spec.ts:138', expected: 'Weekly shelf heading focused', received: 'inactive',
  observedBeforeFailure: '3 offers remain; original row count retained; bought button aria-disabled=true with Sold description. Final exported-state and debit assertions were not reached.',
  limitation: 'The single authorized browser run is spent. No second product fix or browser retry was made. Two viewport failures are one implementation attempt, not two fix iterations.',
};
fs.writeFileSync(path.join(__dirname, 'hold-state.json'), JSON.stringify(state, null, 2) + '\n', 'utf8');
fs.writeFileSync(path.join(__dirname, 'staged-product.patch'), git(['diff', '--cached', '--binary']) + '\n', 'utf8');
fs.writeFileSync(path.join(__dirname, 'gates-1-7.txt'), ['gate-1', 'gate-1-candidate', 'gate-2', 'gate-3', 'gate-4', 'gate-5', 'gate-6', 'gate-7'].map(name => `FILE: ${name}.txt\n${fs.readFileSync(path.join(__dirname, name + '.txt'), 'utf8')}`).join('\n'), 'utf8');
function walk(relative = '') { return fs.readdirSync(path.join(__dirname, relative), { withFileTypes: true }).flatMap(entry => { const file = path.posix.join(relative, entry.name); return entry.isDirectory() ? walk(file) : file === 'SHA256SUMS.txt' ? [] : [file]; }); }
const files = walk().sort(), sums = files.map(file => createHash('sha256').update(fs.readFileSync(path.join(__dirname, file))).digest('hex') + '  ' + file).join('\n') + '\n';
fs.writeFileSync(path.join(__dirname, 'SHA256SUMS.txt'), sums, 'utf8');
for (const line of sums.trimEnd().split('\n')) { const [hash, file] = line.split('  '); if (createHash('sha256').update(fs.readFileSync(path.join(__dirname, file))).digest('hex') !== hash) throw Error('Checksum mismatch: ' + file); }
console.log(JSON.stringify({ ...state, verifiedFiles: files.length }, null, 2));
