const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const [root, name, program, ...args] = process.argv.slice(2), out = __dirname;
const scrub = s => String(s).replace(/\x1b\[[0-9;]*m/g, '').split(root).join('<worktree>').split(root.replaceAll('\\', '/')).join('<worktree>')
  .split(out).join('<packet>').split(out.replaceAll('\\', '/')).join('<packet>').replace(/\b[A-Za-z]:[\\/][^\r\n"'<>]*/g, '<local-path>');
const git = (...argv) => spawnSync('git', argv, {cwd: root, shell: false, encoding: 'utf8'}).stdout.trim();
const command = program === 'npm' ? process.execPath : program;
const argv = program === 'npm' ? [path.join(path.dirname(process.execPath), 'node_modules/npm/bin/npm-cli.js'), ...args] : args;
const start = new Date().toISOString();
const result = spawnSync(command, argv, {cwd: root, shell: false, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024,
  env: {...process.env, CI: '1', NO_COLOR: '1', FORCE_COLOR: '0', P7H_PACKET: out}});
const log = `UTC: ${start}\nHEAD: ${git('rev-parse', 'HEAD')}\nTree: ${git('rev-parse', 'HEAD^{tree}')}\nDirty: ${git('status', '--porcelain') !== ''}\nCommand: ${program} ${args.join(' ')}\n\n${result.stdout}${result.stderr}\nExit: ${result.status}\nEnd UTC: ${new Date().toISOString()}\n`;
fs.writeFileSync(path.join(out, name + '.txt'), scrub(log), 'utf8');
console.log(scrub(log).split('\n').slice(-24).join('\n'));
process.exitCode = result.status ?? 1;
