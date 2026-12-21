const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const checks = [];
function git(cwd, args) {
  const r = cp.spawnSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024, windowsHide: true });
  const result = { utc: new Date().toISOString(), cwd, command: ['git', ...args], exitCode: r.status, stdout: r.stdout || '', stderr: r.stderr || '', error: r.error?.message };
  checks.push(result); return result;
}
const root = 'C:/Users/ADMIN/Desktop/Thông tin/Build-Settlement';
const targets = [
  ['p7e-e3a', 'feat/p7e-e3a-ntr-commands'],
  ['p7e-e3b', 'feat/p7e-e3b-ntr-consent-body'],
];
const results = targets.map(([name, branch]) => {
  const folder = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/' + name;
  const commands = [
    ['status', '--porcelain'], ['status', '--ignored', '--porcelain'],
    ['diff', '--name-only'], ['diff', '--cached', '--name-only'],
    ['ls-files', '--others', '--exclude-standard'], ['ls-files', '--others', '-i', '--exclude-standard'],
    ['merge-base', '--is-ancestor', 'HEAD', 'origin/main'], ['log', '--format=%H %s', 'origin/main..HEAD'],
    ['rev-parse', 'HEAD', 'HEAD^{tree}'], ['symbolic-ref', '--short', 'HEAD'], ['submodule', 'status'],
  ];
  const local = commands.map(args => git(folder, args));
  const branchChecks = [git(root, ['merge-base', '--is-ancestor', branch, 'origin/main']), git(root, ['log', '--format=%H %s', 'origin/main..' + branch]), git(root, ['for-each-ref', '--format=%(refname) %(objectname) %(upstream) %(worktreepath)', 'refs/heads/' + branch])];
  const inventory = { regularBytes: 0, regularFiles: 0, directories: 0, nestedRepositories: [], links: [], errors: [], topLevel: {} };
  function visit(dir) {
    let rows; try { rows = fs.readdirSync(dir, { withFileTypes: true }); } catch (e) { inventory.errors.push({ path: dir, error: e.message }); return; }
    for (const row of rows) {
      const full = path.join(dir, row.name), rel = path.relative(folder, full).replaceAll('\\', '/');
      if (row.name === '.git' && dir !== folder) inventory.nestedRepositories.push(rel);
      try {
        const stat = fs.lstatSync(full);
        if (stat.isSymbolicLink()) { inventory.links.push({ path: rel, target: fs.readlinkSync(full) }); continue; }
        if (stat.isDirectory()) { inventory.directories++; visit(full); }
        else if (stat.isFile()) { inventory.regularFiles++; inventory.regularBytes += stat.size; const top = rel.split('/')[0]; inventory.topLevel[top] = (inventory.topLevel[top] || 0) + stat.size; }
      } catch (e) { inventory.errors.push({ path: rel, error: e.message }); }
    }
  }
  visit(folder);
  return { name, branch, folder, local, branchChecks, inventory };
});
const output = { utc: new Date().toISOString(), mode: 'CHECK-ONLY; no deletion authorization', bytesReclaimed: 0, sizeMethod: 'logical regular-file bytes, without following junctions; physical allocation not measured', checks, results };
fs.writeFileSync(path.join(__dirname, 'HOUSEKEEPING.json'), JSON.stringify(output, null, 2), 'utf8');
console.log(JSON.stringify(results.map(r => ({ name: r.name, branch: r.branch, checks: r.local.filter(c => !c.command.includes('-i')).map(c => ({ command: c.command, exitCode: c.exitCode, output: c.stdout.slice(0, 1800), stderr: c.stderr })), branchChecks: r.branchChecks, inventory: r.inventory })), null, 2));