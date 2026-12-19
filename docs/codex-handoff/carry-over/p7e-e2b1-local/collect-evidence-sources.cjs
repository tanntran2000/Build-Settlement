'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const worktree = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b1';
const delivery = path.join(__dirname, 'delivery');
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const manifest = [];
function save(relative, bytes, source) {
  const destination = path.join(delivery, relative);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.writeFileSync(destination, bytes);
  manifest.push({ file: relative, source, bytes: bytes.length, sha256: sha(bytes) });
}
const releases = [ ['cffa191', 'e2b1-green-tuf.md'], ['b7a41b0', 'e2b1-green-tuf-r2.md'],
  ['d481f35', 'e2b1-green-tuf-r3.md'], ['353d0cf', 'e2b1-green-tuf-r4.md'], ['c089b5cc', 'e2b1-green-tuf-r5.md'] ];
for (const [commit, name] of releases) {
  const source = commit + ':docs/codex-handoff/carry-over/briefs/' + name;
  save('releases/' + name, cp.execFileSync('git', ['show', source], { cwd: worktree }), source);
}
for (const name of ['implement-green.cjs', 'typefix-r5.cjs', 'repair-oracle-r3.ps1', 'install-r5.cjs', 'commit-message-r5.txt'])
  save('provenance/' + name + (name.endsWith('.txt') ? '' : '.txt'), fs.readFileSync(path.join(__dirname, name)), 'local editor or supplied release artifact');
for (const name of ['haven-run.cjs', 'haven-run-before-c48da6f.cjs'])
  save('provenance/' + name + '.txt', fs.readFileSync(path.join(__dirname, '../_shared', name)), 'shared runner');
save('provenance/p7e-e2b1-run.json', fs.readFileSync(path.join(__dirname, 'p7e-e2b1-run.json')), 'r5 runner config');
for (const file of ['packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts', 'packages/simulation/src/__tests__/npc-interaction-simple.test.ts'])
  save('measurement/' + path.basename(file) + '.txt', fs.readFileSync(path.join(worktree, file)), 'unchanged measurement source at bbcdcf3e');
fs.writeFileSync(path.join(delivery, 'provenance/source-sha256.json'), JSON.stringify(manifest, null, 2) + '\n');
process.stdout.write(JSON.stringify({ files: manifest.length, releases: releases.length, destination: delivery }) + '\n');
