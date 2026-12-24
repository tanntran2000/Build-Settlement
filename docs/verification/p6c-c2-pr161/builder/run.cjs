const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const dir = __dirname;
const wt = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const base = 'c19d4a1889cac0bcc6ce1a8e4c21889c3ec77004';
const redTree = '910d04ead3f8902d0cc96ee56c6e5752aac5e0ed';
const greenTree = '709d595c5b3f08ce76ab44be87d27d1b1488d754';
const ledger = path.join(dir, 'progress.md');
const env = { ...process.env, NO_COLOR: '1' }; delete env.FORCE_COLOR;
const npmCli = path.join(path.dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npm-cli.js');
const processOptions = { cwd: wt, env, shell: false, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, windowsHide: true };
const git = (...args) => {
  const result = cp.spawnSync('git', args, processOptions);
  if (result.error || result.status !== 0) throw Error(`git ${args.join(' ')} exited ${result.status}: ${result.error || result.stderr}`);
  return result.stdout.trim();
};
const gitCommand = (...args) => ({ executable: 'git', args, display: 'git ' + args.join(' ') });
const npmCommand = (...args) => ({ executable: process.execPath, args: [npmCli, ...args], display: 'npm ' + args.join(' ') });
const nodeCommand = (...args) => ({ executable: process.execPath, args, display: 'node ' + args.join(' ') });
const writeJson = (name, value) => fs.writeFileSync(path.join(dir, name), JSON.stringify(value, null, 2) + '\n');
const note = value => fs.appendFileSync(ledger, new Date().toISOString() + ' ' + value + '\n', 'utf8');
const ensure = (condition, message) => { if (!condition) throw Error(message); };
function run(name, command, expectedExit = 0) {
  const utcStart = new Date().toISOString(), head = git('rev-parse', 'HEAD'), tree = git('write-tree');
  console.log(`${name}: START ${command.display}`);
  const logPath = path.join(dir, `${name}.txt`);
  const descriptor = fs.openSync(logPath, 'wx');
  const start = { command: command.display, executable: command.executable, args: command.args, shell: false, cwd: wt, head, testedTree: tree, utcStart, state: 'running' };
  fs.writeSync(descriptor, JSON.stringify(start, null, 2) + '\n\n');
  let r;
  try {
    r = cp.spawnSync(command.executable, command.args, { ...processOptions, stdio: ['ignore', descriptor, descriptor] });
  } finally {
    fs.closeSync(descriptor);
  }
  const output = fs.readFileSync(logPath, 'utf8');
  const result = { command: command.display, executable: command.executable, args: command.args, shell: false, cwd: wt, head, testedTree: tree, utcStart, utcEnd: new Date().toISOString(), exitCode: r.status, signal: r.signal, error: r.error ? String(r.error) : null };
  fs.appendFileSync(logPath, '\n\nEND RESULT\n' + JSON.stringify(result, null, 2) + '\n', 'utf8');
  writeJson(`${name}.result.json`, result);
  console.log(output.split(/\r?\n/).slice(-28).join('\n'));
  console.log(`${name}: EXIT ${r.status}`);
  ensure(!r.error && r.status === expectedExit, `${name} expected exit ${expectedExit}, got ${r.status}; see ${name}.txt`);
  note(`${name}: ${command.display} -> exit ${r.status}; HEAD ${head}; tree ${tree}; log ${name}.txt`);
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
const focused = npmCommand('test', '--', ...files);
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
    ]) {
      const result = cp.spawnSync('git', ['show', `${ref}:${source}`], { ...processOptions, encoding: null });
      ensure(!result.error && result.status === 0, 'Binding document export failed');
      fs.writeFileSync(path.join(dir, target), result.stdout);
    }
    run('branch', gitCommand('switch', '-c', 'feat/p6c-c2', base));
    ensure(git('rev-parse', 'HEAD') === base && git('branch', '--show-current') === 'feat/p6c-c2', 'Branch/base mismatch');
    run('install', npmCommand('ci'));
    ensure(git('status', '--porcelain') === '', 'Install changed tracked or untracked source');
  } else if (mode === 'red') {
    ensure(fs.existsSync(npmCli), 'npm-cli.js was not found beside the Node installation');
    note('Owner released repeated quoting HOLD, verbatim: "Cho T3 làm tiếp C2". All helper Git/Node processes now use spawnSync with argument arrays and shell:false; npm runs through process.execPath plus npm-cli.js. Setup and npm ci are not repeated. Previous HOLD packets and failed apply-tests log preserved.');
    ensure(git('rev-parse', 'HEAD') === base && git('status', '--porcelain') === '', 'RED start differs from clean base');
    run('apply-tests-r2', gitCommand('apply', '--index', path.join(dir, 'p6c-c2-tests.patch')));
    ensure(git('write-tree') === redTree, 'Tests tree mismatch');
    const output = run('red', focused, 1);
    ensure(/Tests\s+44 failed\s*\|\s*248 passed\s*\(292\)/.test(output), 'RED totals differ from 44 failed / 248 passed (292)');
    ensure(/Test Files\s+3 failed\s*\|\s*3 passed\s*\(6\)/.test(output), 'RED file totals differ from six expected files');
    writeJson('red-proof.json', { base, testedTree: git('write-tree'), files, exitCode: 1, failed: 44, passed: 248, total: 292 });
    run('commit-test', gitCommand('commit', '-m', 'test: P6-C C2 weekly rules of worn items'));
    ensure(git('rev-parse', 'HEAD^{tree}') === redTree, 'Committed tests tree mismatch');
    writeJson('test-commit.json', { head: git('rev-parse', 'HEAD'), tree: git('rev-parse', 'HEAD^{tree}'), parent: git('rev-parse', 'HEAD^') });
    note('RED complete: exact six files, 44 failed / 248 passed (292); tests committed.');
  } else if (mode === 'green') {
    ensure(git('status', '--porcelain') === '' && git('rev-parse', 'HEAD^{tree}') === redTree, 'GREEN start differs from tests commit');
    run('apply-product', gitCommand('apply', '--index', path.join(dir, 'p6c-c2-product.patch')));
    ensure(git('write-tree') === greenTree, 'Combined tree mismatch');
    const output = run('green-focused', focused);
    ensure(/Tests\s+292 passed\s*\(292\)/.test(output) && /Test Files\s+6 passed\s*\(6\)/.test(output), 'Focused GREEN totals differ');
    run('precommit-diff-check', gitCommand('diff', '--cached', '--check'));
    const diff = git('diff', '--cached', '--no-ext-diff', '--unified=0');
    const added = diff.split('\n').filter(line => line.startsWith('+') && !line.startsWith('+++'));
    const patterns = [ /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/, /\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16})\b/, /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i ];
    const matches = added.flatMap((line, i) => patterns.map((p, kind) => p.test(line) ? { addedLine: i + 1, kind } : null).filter(Boolean));
    writeJson('secret-scan.json', { utc: new Date().toISOString(), tree: git('write-tree'), scope: 'staged added lines', checkedAddedLines: added.length, checks: ['private key markers', 'common credential token forms', 'email addresses'], matches, limitation: 'Targeted pattern scan plus manual diff review; not a universal secret detector.' });
    ensure(matches.length === 0, 'Sensitive-content scan found a match');
    note('Ruling: commit the verified product tree before gates 1–7 so all seven logs identify the exact final HEAD as binding AGENTS §6 requires; push immediately after gate 7.');
    run('commit-product', gitCommand('commit', '-m', 'feat: weekly effects of worn intimate items'));
    ensure(git('rev-parse', 'HEAD^{tree}') === greenTree && git('status', '--porcelain') === '', 'Final committed tree/status mismatch');
    writeJson('product-commit.json', { head: git('rev-parse', 'HEAD'), tree: git('rev-parse', 'HEAD^{tree}'), parent: git('rev-parse', 'HEAD^') });
  } else if (mode === 'gates-push') {
    ensure(git('status', '--porcelain') === '' && git('rev-parse', 'HEAD^{tree}') === greenTree, 'Gate start differs from clean final tree');
    const head = git('rev-parse', 'HEAD');
    ensure(head === '531be7584f855c38418598f672630e1fe44fcd92', 'Gate HEAD differs from approved resume HEAD');
    note('Read-only diagnostic HOLD released by relay under standing approval. Diagnostic dropped. Rerunning all seven gates at the exact existing HEAD, with stdout and stderr written directly to each log file during execution. Existing logs and all HOLD packets retained.');
    const commands = [gitCommand('diff', '--check', 'origin/main...HEAD'), npmCommand('run', 'lint'), npmCommand('run', 'typecheck'), npmCommand('run', 'check:architecture'), npmCommand('run', 'test:architecture'), npmCommand('test'), npmCommand('run', 'build')];
    for (const [i, command] of commands.entries()) {
      const output = run(`gate-${i + 1}-r2`, command);
      if (i === 5) ensure(/Tests\s+5576 passed\s*\(5576\)/.test(output) && /Test Files\s+236 passed\s*\(236\)/.test(output), 'Full unit totals differ from 5576 tests in 236 files');
      ensure(git('rev-parse', 'HEAD') === head && git('status', '--porcelain') === '', `Gate ${i + 1} changed source or HEAD`);
    }
    run('push', gitCommand('push', '--set-upstream', 'origin', 'feat/p6c-c2'));
    const remote = git('ls-remote', '--heads', 'origin', 'refs/heads/feat/p6c-c2').split(/\s+/)[0];
    ensure(remote === head, 'Pushed remote HEAD differs');
    writeJson('push-proof.json', { utc: new Date().toISOString(), head, tree: greenTree, remoteHead: remote, branch: 'feat/p6c-c2', status: git('status', '--porcelain') });
    note('Gates 1–7 complete at final HEAD; branch pushed immediately after gates, remote HEAD verified.');
  } else if (mode === 'timing-1' || mode === 'timing-2') {
    const proof = JSON.parse(fs.readFileSync(path.join(dir, 'push-proof.json'), 'utf8'));
    ensure(git('rev-parse', 'HEAD') === proof.head && git('status', '--porcelain') === '', 'Timing HEAD/status differs from pushed result');
    run(mode, nodeCommand(path.join(dir, 'end-week-timing.mjs'), wt, path.join(dir, mode + '.json')));
  } else {
    throw Error('Unknown mode: ' + mode);
  }
}
main().catch(error => {
  const packet = { status: 'HOLD', utc: new Date().toISOString(), mode: process.argv[2], error: String(error), stack: error.stack, head: git('rev-parse', 'HEAD'), tree: git('write-tree'), branch: git('branch', '--show-current'), gitStatus: git('status', '--porcelain'), worktree: wt, delivery: dir, action: 'Stopped without retry or out-of-scope edits. Preserve all artifacts; review named log.' };
  writeJson('HOLD-current.json', packet); note('HOLD: ' + error.message); console.error(error.message); process.exitCode = 1;
});
