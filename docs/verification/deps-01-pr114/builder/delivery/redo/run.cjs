const fs = require('node:fs');
const cp = require('node:child_process');
const path = require('node:path');
const assert = require('node:assert/strict');
const cwd = 'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01';
const base = '3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9';
const bad = '829e7efd2e4663736738d94d6421e3179e60b978';
const message = 'chore(deps): bump cross-spawn to 7.1.2 for GHSA-ghv9-86vm-4v8m';
const dir = __dirname;
const git = (...args) => cp.execFileSync('git', args, { cwd, encoding: 'utf8', windowsHide: true }).trim();
function header() { return `HEAD: ${git('rev-parse', 'HEAD')}\nTREE: ${git('rev-parse', 'HEAD^{tree}')}\nBASE: ${base}\n`; }
function hold(error) {
  fs.writeFileSync(path.join(dir, 'HOLD.txt'), header() + `UTC: ${new Date().toISOString()}\nHOLD: ${error.stack || error}\nNo further attempt; no dependent command run.\n`, 'utf8');
  console.error(error.stack || error);
  process.exit(1);
}
function run(name, executable, args, options = {}) {
  assert(!fs.existsSync(path.join(dir, 'HOLD.txt')), 'Existing HOLD blocks commands');
  const file = path.join(dir, name + '.txt');
  assert(!fs.existsSync(file), 'Command record already exists: ' + name);
  const command = options.shell ? executable : [executable, ...args].join(' ');
  fs.writeFileSync(file, header() + `UTC START: ${new Date().toISOString()}\nCOMMAND: ${command}\nARGV: ${JSON.stringify(args)}\n\n`, 'utf8');
  const fd = fs.openSync(file, 'a');
  const result = cp.spawnSync(executable, args, { cwd, windowsHide: true, shell: !!options.shell, env: { ...process.env, NO_COLOR: '1', ...options.env }, stdio: ['ignore', fd, fd] });
  fs.closeSync(fd);
  const code = result.status === null ? 1 : result.status;
  fs.appendFileSync(file, `\nUTC END: ${new Date().toISOString()}\nEXIT CODE: ${code}\n${result.error ? 'ERROR: ' + result.error.stack + '\n' : ''}`, 'utf8');
  console.log(`${name}: exit ${code}; ${file}`);
  const output = fs.readFileSync(file, 'utf8');
  console.log(output.length > 16000 ? output.slice(0, 500) + '\n[Full output retained]\n' + output.slice(-12000) : output);
  if (code !== 0) hold(new Error(`Command failed: ${command}; exit ${code}; output ${file}`));
  return output;
}
function npm(name, command, env) { return run(name, command, [], { shell: true, env }); }
function checkDiff(ref) {
  const before = JSON.parse(cp.execFileSync('git', ['show', base + ':package-lock.json'], { cwd, encoding: 'utf8' }));
  const after = JSON.parse(fs.readFileSync(cwd + '/package-lock.json', 'utf8'));
  const entry = 'node_modules/cross-spawn';
  assert.equal(before.packages[entry].version, '7.0.6');
  assert.equal(after.packages[entry].version, '7.1.2');
  assert.equal(after.packages[entry].resolved, 'https://registry.npmjs.org/cross-spawn/-/cross-spawn-7.1.2.tgz');
  assert.equal(after.packages[entry].integrity, 'sha512-8BPK2r+sKWC8sDinRwLwrFMq2lXTBBwzYYEB9LiCznfMurOi4FOvQflq3XOLGG+HPdMSVpe+k/s96+AtDEOgPg==');
  for (const key of ['version', 'resolved', 'integrity']) before.packages[entry][key] = after.packages[entry][key];
  assert.deepEqual(before, after);
  const args = ref ? [base, ref] : [base];
  assert.equal(git('diff', '--name-only', ...args), 'package-lock.json');
  assert.equal(git('diff', '--numstat', ...args), '3\t3\tpackage-lock.json');
  assert.equal(git('diff', ...args, '--', 'package.json', ':(glob)**/package.json'), '');
}
module.exports = { run, npm, git, header, hold, cwd, base, dir };
if (require.main === module) try {
  assert(!fs.existsSync(path.join(dir, 'HOLD.txt')), 'Existing HOLD blocks redo');
  const action = process.argv[2];
  if (action === 'setup') {
    assert.equal(git('rev-parse', '--show-toplevel').replaceAll('\\', '/'), cwd);
    assert.equal(git('branch', '--show-current'), 'chore/deps-01-cross-spawn');
    assert.equal(git('rev-parse', 'HEAD'), bad);
    assert.equal(git('rev-parse', 'origin/main'), base);
    assert.equal(git('status', '--porcelain=v1'), '');
    const delivery = path.dirname(dir);
    fs.copyFileSync(path.join(delivery, 'README.md'), path.join(delivery, 'README-HOLD-1.md'), fs.constants.COPYFILE_EXCL);
    fs.copyFileSync(path.join(delivery, 'SHA256SUMS.txt'), path.join(delivery, 'SHA256SUMS-HOLD-1.txt'), fs.constants.COPYFILE_EXCL);
    run('00-remote-branch', 'git', ['ls-remote', '--heads', 'origin', 'refs/heads/chore/deps-01-cross-spawn']);
    assert.equal(git('ls-remote', '--heads', 'origin', 'refs/heads/chore/deps-01-cross-spawn'), '', 'Dependency branch already published');
    run('01-preserve-hold', 'git', ['branch', 'hold/deps-01-829e7ef', bad]);
    run('02-reset', 'git', ['reset', '--hard', 'origin/main']);
    assert.equal(git('status', '--porcelain=v1'), '');
    assert.equal(git('rev-parse', 'HEAD'), base);
    run('03-clean-state', 'git', ['status', '--short', '--branch']);
    run('04-advisory', 'gh', ['api', 'advisories/GHSA-ghv9-86vm-4v8m', '--jq', '{ghsa_id: .ghsa_id, withdrawn_at: .withdrawn_at, updated_at: .updated_at}']);
    const text = fs.readFileSync(path.join(dir, '04-advisory.txt'), 'utf8');
    const data = JSON.parse(text.split('\n').find(line => line.startsWith('{')));
    assert.equal(data.withdrawn_at, null, 'Advisory was withdrawn');
  } else if (action === 'update') {
    npm('05-lockfile-update', 'npm update cross-spawn --package-lock-only --ignore-scripts');
    checkDiff();
    run('06-working-diff', 'git', ['diff', '--', 'package-lock.json']);
    npm('07-npm-ci', 'npm ci');
    npm('08-audit', 'npm audit --audit-level=moderate');
    checkDiff();
    fs.writeFileSync(path.join(dir, 'commit-message.txt'), message + '\n', 'utf8');
    run('09-add', 'git', ['add', '--', 'package-lock.json']);
    run('10-commit', 'git', ['commit', '-F', path.join(dir, 'commit-message.txt')]);
    // These are the first commands after the commit.
    const stat = run('11-committed-stat', 'git', ['diff', '--stat', 'origin/main', 'HEAD']);
    assert(stat.includes('1 file changed, 3 insertions(+), 3 deletions(-)'));
    run('12-committed-diff', 'git', ['diff', 'origin/main', 'HEAD']);
    checkDiff('HEAD');
    const blob = cp.execFileSync('git', ['show', 'HEAD:package-lock.json'], { cwd, windowsHide: true });
    assert.equal(blob[0], 123);
    assert.equal(blob[1], 10);
    assert(!blob.includes(13), 'Committed blob contains CR');
    fs.writeFileSync(path.join(dir, '13-committed-lf.txt'), header() + `UTC: ${new Date().toISOString()}\nCOMMAND: git show HEAD:package-lock.json (raw Buffer; first two bytes and full CR count)\nFIRST TWO BYTES: 7b 0a ({ \\n)\nCR BYTE COUNT: 0\nBLOB BYTES: ${blob.length}\nLF VERDICT: PASS\nEXIT CODE: 0\n`, 'utf8');
    const subject = run('14-committed-subject', 'git', ['log', '-1', '--format=%s']);
    assert.equal(git('log', '-1', '--format=%s'), message);
    assert(subject.includes(message));
    fs.writeFileSync(path.join(dir, '15-committed-checks.txt'), header() + `UTC: ${new Date().toISOString()}\nFour committed-result checks PASS: stat 1 file / +3 -3; exact three-field diff; raw blob all LF, starts 7b 0a; exact required subject.\nWorking tree clean: ${git('status', '--porcelain=v1') === ''}\nFeature branch: ${git('rev-parse', 'feat/mansion-furniture')}\nHOLD-1 preserved locally: ${git('rev-parse', 'hold/deps-01-829e7ef')}\n`, 'utf8');
  } else {
    throw new Error('Unknown action: ' + action);
  }
} catch (error) { hold(error); }
