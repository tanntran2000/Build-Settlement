import { spawnSync, execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const root = 'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01';
const [name, command] = process.argv.slice(2);
if (!name || !command) throw Error('Usage: node run-command.mjs <log-stem> <command>');
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
const header = `UTC ${new Date().toISOString()}\nHEAD ${git('rev-parse', 'HEAD')}\nTREE ${git('rev-parse', 'HEAD^{tree}')}\nCOMMAND ${command}\n`;
const result = spawnSync('cmd.exe', ['/d', '/s', '/c', command], { cwd: root, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024,
  env: { ...process.env, NO_COLOR: '1', FORCE_COLOR: '0' } });
const output = (result.stdout ?? '') + (result.stderr ?? '') + (result.error ? String(result.error) : '');
const exit = result.status ?? 1;
writeFileSync(new URL(name + '.txt', import.meta.url), header + output + `\nEXIT_CODE ${exit}\nUTC_END ${new Date().toISOString()}\n`);
console.log(header + output.split(/\r?\n/).slice(-65).join('\n') + '\nEXIT_CODE ' + exit);
process.exitCode = exit;
