const cp = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const stage = process.argv[2];
const data = {
  test: ['89c71ce12f09879d6ffaff66852f76478ee155d7', 'test: P6-C C1 items, npc gear state and ruleset 20'],
  feat: ['c6a0bbeff5971302e58caa2f79a1b2f2ea0edd6f', 'feat: ruleset 20 with adult items, npc gear state and drug shelf'],
  fix: ['bd664c60f6efc1bdd73b5175298b494fd3cde7e1', 'fix(persistence): check the item list once when a game loads'],
  fix2: ['c9975d0874be9349ab0720d5241069e3dddad7e5', 'fix: refuse impossible ruleset 20 state and end potion effects']
};
assert.ok(data[stage], 'Unknown stage');
function git(args) {
  const r = cp.spawnSync('git', args, { cwd, encoding: 'utf8', windowsHide: true, maxBuffer: 1_000_000 });
  assert.equal(r.status, 0, `${args.join(' ')}: ${r.stderr}`);
  return r.stdout;
}
assert.equal(git(['branch', '--show-current']).trim(), 'feat/p6c-c1');
assert.equal(git(['write-tree']).trim(), data[stage][0]);
assert.equal(git(['diff', '--name-only']).trim(), '');
const file = path.join(__dirname, `commit-${stage}.txt`);
fs.writeFileSync(file, data[stage][1] + '\n', 'utf8');
const bytes = fs.readFileSync(file);
assert.ok(!bytes.includes(13), 'CR in message');
assert.ok(!(bytes[0]===0xef&&bytes[1]===0xbb&&bytes[2]===0xbf), 'BOM in message');
console.log(git(['commit', '-F', file]));
const result = { stage, head: git(['rev-parse', 'HEAD']).trim(), tree: git(['rev-parse', 'HEAD^{tree}']).trim(), parent: git(['rev-parse', 'HEAD^']).trim(), message: git(['show', '-s', '--format=%B', 'HEAD']).trim() };
assert.equal(result.message, data[stage][1]);
fs.writeFileSync(path.join(__dirname, `${stage}-commit.json`), JSON.stringify(result, null, 2) + '\n', 'utf8');
fs.appendFileSync(path.join(__dirname, 'progress.md'), '\nCommit: ' + JSON.stringify(result) + '\n', 'utf8');
console.log(JSON.stringify(result));
