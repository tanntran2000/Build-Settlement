const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const dir = __dirname;
const wt = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const base = '531be7584f855c38418598f672630e1fe44fcd92';
const redTree = '1b38c254fab62075b028bf821ec07c24243597d2';
const greenTree = '163e55926a16de267816da47984427733f65e896';
const npmCli = path.join(path.dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npm-cli.js');
const env = { ...process.env, NO_COLOR: '1' }; delete env.FORCE_COLOR;
const options = { cwd: wt, env, shell: false, encoding: 'utf8', windowsHide: true, maxBuffer: 64 * 1024 * 1024 };
const save = (name, value) => fs.writeFileSync(path.join(dir, name), JSON.stringify(value, null, 2) + '\n', 'utf8');
const ensure = (condition, message) => { if (!condition) throw Error(message); };
const note = value => fs.appendFileSync(path.join(dir, 'progress.md'), new Date().toISOString() + ' ' + value + '\n', 'utf8');
function git(...args) {
  const r = cp.spawnSync('git', args, options);
  ensure(!r.error && r.status === 0, `Git command failed (${r.status}): ${args.join(' ')}; ${r.error || r.stderr}`);
  return r.stdout.trim();
}
const g = (...args) => ({ executable: 'git', args, display: 'git ' + args.join(' ') });
const npm = (...args) => ({ executable: process.execPath, args: [npmCli, ...args], display: 'npm ' + args.join(' ') });
const node = (...args) => ({ executable: process.execPath, args, display: 'node ' + args.join(' ') });
function run(name, command, expected = [0]) {
  const start = { command: command.display, executable: command.executable, args: command.args, shell: false, cwd: wt, head: git('rev-parse', 'HEAD'), tree: git('write-tree'), utcStart: new Date().toISOString(), state: 'running' };
  console.log(`${name}: START ${command.display}`);
  const log = path.join(dir, name + '.txt'), fd = fs.openSync(log, 'wx');
  fs.writeSync(fd, JSON.stringify(start, null, 2) + '\n\n');
  let r;
  try { r = cp.spawnSync(command.executable, command.args, { ...options, stdio: ['ignore', fd, fd] }); }
  finally { fs.closeSync(fd); }
  const output = fs.readFileSync(log, 'utf8');
  const result = { ...start, state: 'finished', utcEnd: new Date().toISOString(), exitCode: r.status, signal: r.signal, error: r.error ? String(r.error) : null };
  fs.appendFileSync(log, '\nEND RESULT\n' + JSON.stringify(result, null, 2) + '\n', 'utf8');
  save(name + '.result.json', result);
  console.log(output.split(/\r?\n/).slice(-26).join('\n'));
  console.log(`${name}: EXIT ${r.status}`);
  ensure(!r.error && expected.includes(r.status), `${name} exited ${r.status}, expected ${expected.join('/')}; see ${name}.txt`);
  note(`${name}: exit ${r.status}; HEAD ${start.head}; tree ${start.tree}; ${name}.txt`);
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
const focus = npm('test', '--', ...files);
function main() {
  const mode = process.argv[2];
  if (mode === 'red') {
    ensure(git('rev-parse', 'HEAD') === base && git('status', '--porcelain') === '' && git('branch', '--show-current') === 'feat/p6c-c2', 'RED base/branch/clean state differs');
    ensure(!fs.existsSync(path.join(dir, 'progress.md')), 'Fix-1 ledger already exists; do not restart blindly');
    fs.writeFileSync(path.join(dir, 'progress.md'), '# P6-C C2 fix-1 — brief 5eca89324cd66ee34e535e941bc73e4202d91536\n', 'utf8');
    note('Step 0 reviewed both patches: four test files (+23/-2), two existing product files (+17/-17). Only approved C2_W08 expected expiry changes; checkGear oracle saturates the count, C2_G02 adds boundary assertions, one new bot-self test. Owner approval verbatim: "Duyệt đổi test C2_W08". No other changed assertion or product file. Reuse existing branch/worktree; no setup/install.');
    note('Helper uses spawnSync argument arrays and shell:false; npm via Node/npm-cli.js; logs stream directly to files. Any helper typing/quoting/path error may be corrected and noted, per latest brief. Scope/tree/test deviations require HOLD.');
    save('environment-before.json', { utc: new Date().toISOString(), worktree: wt, branch: git('branch', '--show-current'), head: base, tree: git('rev-parse', 'HEAD^{tree}'), status: git('status', '--porcelain'), worktrees: git('worktree', 'list', '--porcelain') });
    run('apply-tests', g('apply', '--index', path.join(dir, 'p6c-c2-fix1-tests.patch')));
    ensure(git('write-tree') === redTree, 'Tests-only Git tree differs');
    const output = run('red', focus, [1]);
    ensure(/Tests\s+3 failed\s*\|\s*290 passed\s*\(293\)/.test(output), 'RED count differs from 3 failed / 290 passed (293)');
    ensure(/Test Files\s+3 failed\s*\|\s*3 passed\s*\(6\)/.test(output), 'RED file totals differ');
    for (const label of ['C2_G02', 'C2_W08', 'C2_GUARD_GEAR a loaded week count at its limit']) ensure(output.includes(label), 'RED failure name missing: ' + label);
    save('red-proof.json', { base, tree: redTree, files, failed: 3, passed: 290, total: 293, exitCode: 1, expectedFailures: ['C2_G02', 'C2_W08', 'C2_GUARD_GEAR a loaded week count at its limit'] });
    run('commit-tests', g('commit', '-m', 'test: P6-C C2 storage weeks and week count limit'));
    ensure(git('rev-parse', 'HEAD^{tree}') === redTree, 'Tests commit tree differs');
    save('test-commit.json', { head: git('rev-parse', 'HEAD'), tree: redTree, parent: git('rev-parse', 'HEAD^') });
  } else if (mode === 'green') {
    ensure(git('status', '--porcelain') === '' && git('rev-parse', 'HEAD^{tree}') === redTree, 'GREEN start differs from tests commit');
    run('apply-product', g('apply', '--index', path.join(dir, 'p6c-c2-fix1-product.patch')));
    ensure(git('write-tree') === greenTree, 'Combined Git tree differs');
    const output = run('green-focused', focus);
    ensure(/Tests\s+293 passed\s*\(293\)/.test(output) && /Test Files\s+6 passed\s*\(6\)/.test(output), 'Focused GREEN count differs');
    run('precommit-diff-check', g('diff', '--cached', '--check'));
    const added = git('diff', base, '--no-ext-diff', '--unified=0').split('\n').filter(line => line.startsWith('+') && !line.startsWith('+++'));
    const patterns = [/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/, /\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16})\b/, /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i];
    const matches = added.flatMap((line, index) => patterns.flatMap((pattern, kind) => pattern.test(line) ? [{ addedLine: index + 1, kind }] : []));
    save('secret-scan.json', { utc: new Date().toISOString(), scope: 'All added lines since approved fix-1 base', checkedAddedLines: added.length, matches, limitation: 'Targeted patterns for private keys, credential tokens and email addresses, plus manual patch review.' });
    ensure(matches.length === 0, 'Sensitive-content scan found a match');
    note('Product committed after focused GREEN and before gates, so every gate log names the exact final HEAD per binding AGENTS §6. Push follows gate 7 immediately.');
    run('commit-product', g('commit', '-m', 'fix: storage weeks and week count of worn items'));
    ensure(git('rev-parse', 'HEAD^{tree}') === greenTree && git('status', '--porcelain') === '', 'Product commit tree/status differs');
    save('product-commit.json', { head: git('rev-parse', 'HEAD'), tree: greenTree, parent: git('rev-parse', 'HEAD^') });
  } else if (mode === 'gates-push') {
    const product = JSON.parse(fs.readFileSync(path.join(dir, 'product-commit.json'), 'utf8'));
    ensure(git('rev-parse', 'HEAD') === product.head && git('rev-parse', 'HEAD^{tree}') === greenTree && git('status', '--porcelain') === '', 'Gate HEAD/tree/status differs');
    const commands = [g('diff', '--check', 'origin/main...HEAD'), npm('run', 'lint'), npm('run', 'typecheck'), npm('run', 'check:architecture'), npm('run', 'test:architecture'), npm('test'), npm('run', 'build')];
    for (const [i, command] of commands.entries()) {
      const output = run(`gate-${i + 1}`, command);
      if (i === 5) ensure(/Tests\s+5577 passed\s*\(5577\)/.test(output) && /Test Files\s+236 passed\s*\(236\)/.test(output), 'Unit totals differ from 5577 in 236 files');
      ensure(git('rev-parse', 'HEAD') === product.head && git('status', '--porcelain') === '', `Gate ${i + 1} changed source/HEAD`);
    }
    run('push', g('push', 'origin', 'feat/p6c-c2'));
    const remoteHead = git('ls-remote', '--heads', 'origin', 'refs/heads/feat/p6c-c2').split(/\s+/)[0];
    ensure(remoteHead === product.head, 'Remote HEAD differs after push');
    save('push-proof.json', { utc: new Date().toISOString(), ...product, remoteHead, branch: 'feat/p6c-c2', status: git('status', '--porcelain') });
  } else if (mode === 'timing-1' || mode === 'timing-2') {
    const pushed = JSON.parse(fs.readFileSync(path.join(dir, 'push-proof.json'), 'utf8'));
    ensure(git('rev-parse', 'HEAD') === pushed.head && git('status', '--porcelain') === '', 'Timing checkpoint differs from pushed HEAD');
    run(mode, node(path.join(dir, 'end-week-timing.mjs'), wt, path.join(dir, mode + '.json')), [0, 1]);
    const timing = JSON.parse(fs.readFileSync(path.join(dir, mode + '.json'), 'utf8'));
    ensure(timing.head === pushed.head && timing.tree === greenTree && timing.rows.length === 3, 'Timing evidence identity differs');
    if (!timing.met) note(`${mode}: timing median cap miss recorded as a finding; no product changes.`);
  } else throw Error('Unknown mode: ' + mode);
}
try { main(); } catch (error) {
  save('HOLD.json', { status: 'HOLD', utc: new Date().toISOString(), mode: process.argv[2], error: String(error), stack: error.stack, head: git('rev-parse', 'HEAD'), tree: git('write-tree'), branch: git('branch', '--show-current'), gitStatus: git('status', '--porcelain'), worktree: wt, delivery: dir });
  if (fs.existsSync(path.join(dir, 'progress.md'))) note('Stopped: ' + error.message);
  console.error(error.message); process.exitCode = 1;
}
