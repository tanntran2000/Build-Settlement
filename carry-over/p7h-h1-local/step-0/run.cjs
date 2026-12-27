const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const [worktree, name, program, ...args] = process.argv.slice(2);
if (!worktree || !name || !program) throw Error('Usage: node run.cjs <worktree> <log-name> <program|npm> [...args]');
const out = __dirname;
const scrub = text => String(text).replace(/\x1b\[[0-9;]*m/g, '').split(worktree).join('<worktree>')
  .split(worktree.replaceAll('\\', '/')).join('<worktree>')
  .replace(/[A-Za-z]:[\\/]Users[\\/][^\s"'<>]+/g, '<local-path>')
  .replace(/[A-Za-z]:[\\/]Program Files[^\r\n]*/g, '<tool-path>');
const git = (...argv) => spawnSync('git', argv, {cwd: worktree, shell: false, encoding: 'utf8'}).stdout.trim();
const command = program === 'npm' ? process.execPath : program;
const argv = program === 'npm' ? [path.join(path.dirname(process.execPath), 'node_modules/npm/bin/npm-cli.js'), ...args] : args;
const start = new Date().toISOString();
const result = spawnSync(command, argv, {cwd: worktree, shell: false, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024,
  env: {...process.env, P7H_PACKET: out, CI: '1', NO_COLOR: '1', FORCE_COLOR: '0'}});
const log = `UTC: ${start}\nBase/HEAD: ${git('rev-parse', 'HEAD')}\nHEAD tree: ${git('rev-parse', 'HEAD^{tree}')}\nCommand: ${program} ${args.join(' ')}\n\n${scrub(result.stdout)}${scrub(result.stderr)}\nExit: ${result.status}\nEnd UTC: ${new Date().toISOString()}\n`;
fs.writeFileSync(path.join(out, name + '.txt'), log, 'utf8');
console.log(log.split('\n').slice(-22).join('\n'));
process.exitCode = result.status === null ? 1 : result.status;
