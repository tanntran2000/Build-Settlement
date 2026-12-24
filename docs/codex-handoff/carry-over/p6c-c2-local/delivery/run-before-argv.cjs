const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const dir = __dirname;
const wt = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const base = 'c19d4a1889cac0bcc6ce1a8e4c21889c3ec77004';
const redTree = '910d04ead3f8902d0cc96ee56c6e5752aac5e0ed';
const greenTree = '709d595c5b3f08ce76ab44be87d27d1b1488d754';
const ledger = path.join(dir, 'progress.md');
const env = { ...process.env, NO_COLOR: '1' }; delete env.FORCE_COLOR;
const git = (...args) => cp.execFileSync('git', args, { cwd: wt, encoding: 'utf8' }).trim();
const writeJson = (name, value) => fs.writeFileSync(path.join(dir, name), JSON.stringify(value, null, 2) + '\n');
const note = value => fs.appendFileSync(ledger, new Date().toISOString() + ' ' + value + '\n', 'utf8');
const ensure = (condition, message) => { if (!condition) throw Error(message); };
function run(name, command, expectedExit = 0) {
  const utcStart = new Date().toISOString(), head = git('rev-parse', 'HEAD'), tree = git('write-tree');
  console.log(`${name}: START ${command}`);
  const r = cp.spawnSync(process.env.ComSpec || 'cmd.exe', ['/d', '/s', '/c', command], { cwd: wt, env, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, windowsHide: true });
  const output = (r.stdout || '') + (r.stderr || '');
  const result = { command, cwd: wt, head, testedTree: tree, utcStart, utcEnd: new Date().toISOString(), exitCode: r.status, signal: r.signal, error: r.error ? String(r.error) : null };
  fs.writeFileSync(path.join(dir, `${name}.txt`), JSON.stringify(result, null, 2) + '\n\n' + output + '\n', 'utf8');
  writeJson(`${name}.result.json`, result);
  console.log(output.split(/\r?\n/).slice(-28).join('\n'));
  console.log(`${name}: EXIT ${r.status}`);
  ensure(!r.error && r.status === expectedExit, `${name} expected exit ${expectedExit}, got ${r.status}; see ${name}.txt`);
  note(`${name}: ${command} -> exit ${r.status}; HEAD ${head}; tree ${tree}; log ${name}.txt`);
  return output.replace(/\x1b\[[0-9;]*m/g, '');
}
const files = [
  'packages/core/src/condition/__tests__/gear.test.ts',
  'packages/simulation/src/__tests__/npc-gear-week.test.ts',
  'packages/simulation/src/__tests__/npc-gear-balance.test.ts',
  'packages/simulation/src/__tests__/guard-bot-self.test.ts',
  'packages/simulation/src/__tests__/npc-interaction-consent.test.ts',
  'packages/ui/src/__tests__/report-letters.test.ts',
];
const focused = 'npm test -- ' + files.join(' ');
const q = value => '"' + value + '"';
async function main() {
  const mode = process.argv[2];
  if (mode === 'setup') {
    ensure(!fs.existsSync(ledger), 'Progress ledger already exists; inspect before restarting');
    fs.writeFileSync(ledger, '# SDD ledger — plan: docs/superpowers/plans/2026-12-24-p6c-adult-items.md at f19bba60bb11fa7cc9629c1b4734219448c59de1\n', 'utf8');
    note('HOLD released by relay Claude under owner standing approval. Independent byte integrity confirmed by relay; no repeat comparison. Original HOLD.md and HOLD.json retained.');
    note('Ruling: use local-drafts/p6c-c2 as the ledger/evidence workspace and preserve all artifacts; the explicit brief overrides skill scratch placement, cleanup, extra baseline tests and extra reviewer dispatch. Cloud Tester/Orchestrator owns subsequent independent review and smoke.');
    note('Pre-flight C2.1 -> C2.2: gear functions, week records and shared clamping follow Correction 3. C2.2 -> C2.3: independent checkGear and balance tests exercise those outputs; boredom remains disabled. No interface conflict observed.');
    note('Step 0 complete per reviewed patches and relay: 7 test files (+372/-1), 10 product files (+154/-25), all approved; C033 fixture-only lustOpen alignment, new guard oracle and added test rows; existing expected values unchanged.');
    writeJson('environment-before.json', { utc: new Date().toISOString(), worktrees: git('worktree', 'list', '--porcelain'), worktree: wt, head: git('rev-parse', 'HEAD'), status: git('status', '--porcelain'), originMain: git('rev-parse', 'origin/main'), localMain: git('rev-parse', 'main') });
    ensure(git('status', '--porcelain') === '', 'Reusable worktree is dirty');
    ensure(git('rev-parse', 'HEAD') === '6250e5155c6e822dec4c1ad733cd4b60fa58f44b', 'Reusable worktree HEAD differs');
    ensure(git('rev-parse', 'origin/main') === base, 'origin/main differs from approved base');
    for (const [ref, source, target] of [
      ['8fd7edc107bd347c257ea89a54bbf7c3da4a0d1f', 'docs/codex-handoff/carry-over/briefs/p6c-c2-tuf.md', 'brief.md'],
      ['f19bba60bb11fa7cc9629c1b4734219448c59de1', 'docs/superpowers/plans/2026-12-24-p6c-adult-items.md', 'plan.md'],
      ['f19bba60bb11fa7cc9629c1b4734219448c59de1', 'docs/superpowers/specs/2026-12-24-p6c-adult-items-design.md', 'spec.md'],
      ['f19bba60bb11fa7cc9629c1b4734219448c59de1', 'AGENTS.md', 'binding-AGENTS.md'],
    ]) fs.writeFileSync(path.join(dir, target), cp.execFileSync('git', ['show', `${ref}:${source}`], { cwd: wt }));
    run('branch', `git switch -c feat/p6c-c2 ${base}`);
    ensure(git('rev-parse', 'HEAD') === base && git('branch', '--show-current') === 'feat/p6c-c2', 'Branch/base mismatch');
    run('install', 'npm ci');
    ensure(git('status', '--porcelain') === '', 'Install changed tracked or untracked source');
  } else if (mode === 'red') {
    ensure(git('rev-parse', 'HEAD') === base && git('status', '--porcelain') === '', 'RED start differs from clean base');
    run('apply-tests', `git apply --index ${q(path.join(dir, 'p6c-c2-tests.patch'))}`);
    ensure(git('write-tree') === redTree, 'Tests tree mismatch');
    const output = run('red', focused, 1);
    ensure(/Tests\s+44 failed\s*\|\s*248 passed\s*\(292\)/.test(output), 'RED totals differ from 44 failed / 248 passed (292)');
    ensure(/Test Files\s+3 failed\s*\|\s*3 passed\s*\(6\)/.test(output), 'RED file totals differ from six expected files');
    writeJson('red-proof.json', { base, testedTree: git('write-tree'), files, exitCode: 1, failed: 44, passed: 248, total: 292 });
    run('commit-test', 'git commit -m "test: P6-C C2 weekly rules of worn items"');
    ensure(git('rev-parse', 'HEAD^{tree}') === redTree, 'Committed tests tree mismatch');
    writeJson('test-commit.json', { head: git('rev-parse', 'HEAD'), tree: git('rev-parse', 'HEAD^{tree}'), parent: git('rev-parse', 'HEAD^') });
    note('RED complete: exact six files, 44 failed / 248 passed (292); tests committed.');
  } else if (mode === 'green') {
    ensure(git('status', '--porcelain') === '' && git('rev-parse', 'HEAD^{tree}') === redTree, 'GREEN start differs from tests commit');
    run('apply-product', `git apply --index ${q(path.join(dir, 'p6c-c2-product.patch'))}`);
    ensure(git('write-tree') === greenTree, 'Combined tree mismatch');
    const output = run('green-focused', focused);
    ensure(/Tests\s+292 passed\s*\(292\)/.test(output) && /Test Files\s+6 passed\s*\(6\)/.test(output), 'Focused GREEN totals differ');
    run('precommit-diff-check', 'git diff --cached --check');
    const diff = git('diff', '--cached', '--no-ext-diff', '--unified=0');
    const added = diff.split('\n').filter(line => line.startsWith('+') && !line.startsWith('+++'));
    const patterns = [ /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/, /\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16})\b/, /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i ];
    const matches = added.flatMap((line, i) => patterns.map((p, kind) => p.test(line) ? { addedLine: i + 1, kind } : null).filter(Boolean));
    writeJson('secret-scan.json', { utc: new Date().toISOString(), tree: git('write-tree'), scope: 'staged added lines', checkedAddedLines: added.length, checks: ['private key markers', 'common credential token forms', 'email addresses'], matches, limitation: 'Targeted pattern scan plus manual diff review; not a universal secret detector.' });
    ensure(matches.length === 0, 'Sensitive-content scan found a match');
    note('Ruling: commit the verified product tree before gates 1–7 so all seven logs identify the exact final HEAD as binding AGENTS §6 requires; push immediately after gate 7.');
    run('commit-product', 'git commit -m "feat: weekly effects of worn intimate items"');
    ensure(git('rev-parse', 'HEAD^{tree}') === greenTree && git('status', '--porcelain') === '', 'Final committed tree/status mismatch');
    writeJson('product-commit.json', { head: git('rev-parse', 'HEAD'), tree: git('rev-parse', 'HEAD^{tree}'), parent: git('rev-parse', 'HEAD^') });
  } else if (mode === 'gates-push') {
    ensure(git('status', '--porcelain') === '' && git('rev-parse', 'HEAD^{tree}') === greenTree, 'Gate start differs from clean final tree');
    const head = git('rev-parse', 'HEAD');
    const commands = ['git diff --check origin/main...HEAD', 'npm run lint', 'npm run typecheck', 'npm run check:architecture', 'npm run test:architecture', 'npm test', 'npm run build'];
    for (const [i, command] of commands.entries()) {
      const output = run(`gate-${i + 1}`, command);
      if (i === 5) ensure(/Tests\s+5576 passed\s*\(5576\)/.test(output) && /Test Files\s+236 passed\s*\(236\)/.test(output), 'Full unit totals differ from 5576 tests in 236 files');
      ensure(git('rev-parse', 'HEAD') === head && git('status', '--porcelain') === '', `Gate ${i + 1} changed source or HEAD`);
    }
    run('push', 'git push --set-upstream origin feat/p6c-c2');
    const remote = git('ls-remote', '--heads', 'origin', 'refs/heads/feat/p6c-c2').split(/\s+/)[0];
    ensure(remote === head, 'Pushed remote HEAD differs');
    writeJson('push-proof.json', { utc: new Date().toISOString(), head, tree: greenTree, remoteHead: remote, branch: 'feat/p6c-c2', status: git('status', '--porcelain') });
    note('Gates 1–7 complete at final HEAD; branch pushed immediately after gates, remote HEAD verified.');
  } else if (mode === 'timing-1' || mode === 'timing-2') {
    const proof = JSON.parse(fs.readFileSync(path.join(dir, 'push-proof.json'), 'utf8'));
    ensure(git('rev-parse', 'HEAD') === proof.head && git('status', '--porcelain') === '', 'Timing HEAD/status differs from pushed result');
    run(mode, `node ${q(path.join(dir, 'end-week-timing.mjs'))} ${q(wt)} ${q(path.join(dir, mode + '.json'))}`);
  } else {
    throw Error('Unknown mode: ' + mode);
  }
}
main().catch(error => {
  const packet = { status: 'HOLD', utc: new Date().toISOString(), mode: process.argv[2], error: String(error), stack: error.stack, head: git('rev-parse', 'HEAD'), tree: git('write-tree'), branch: git('branch', '--show-current'), gitStatus: git('status', '--porcelain'), worktree: wt, delivery: dir, action: 'Stopped without retry or out-of-scope edits. Preserve all artifacts; review named log.' };
  writeJson('HOLD-resumed.json', packet); note('HOLD: ' + error.message); console.error(error.message); process.exitCode = 1;
});
