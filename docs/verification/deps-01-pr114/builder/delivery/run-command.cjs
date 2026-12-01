const fs = require('node:fs');
const cp = require('node:child_process');
const path = require('node:path');
const cwd = 'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01';
const [name, command, mode] = process.argv.slice(2);
function git(arg) { return cp.execFileSync('git', arg, { cwd, encoding: 'utf8', windowsHide: true }).trim(); }
const head = git(['rev-parse', 'HEAD']);
const tree = git(['rev-parse', 'HEAD^{tree}']);
const started = new Date().toISOString();
const file = path.join(__dirname, name);
fs.writeFileSync(file, `HEAD: ${head}\nTREE: ${tree}\nBASE: 3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9\nUTC START: ${started}\nCOMMAND: ${command}\n\n`, 'utf8');
const env = { ...process.env, NO_COLOR: '1' };
if (mode === 'ci') env.CI = '1';
const fd = fs.openSync(file, 'a');
const result = cp.spawnSync(command, { cwd, shell: true, env, stdio: ['ignore', fd, fd], windowsHide: true });
fs.closeSync(fd);
if (result.error) fs.appendFileSync(file, `\nEXECUTION ERROR: ${result.error.stack}\n`, 'utf8');
const code = result.status === null ? 1 : result.status;
fs.appendFileSync(file, `\nUTC END: ${new Date().toISOString()}\nEXIT CODE: ${code}\nSIGNAL: ${result.signal || 'none'}\n`, 'utf8');
const output = fs.readFileSync(file, 'utf8');
process.stdout.write(output.length > 15000 ? output.slice(0, 650) + '\n[full output preserved in evidence file]\n' + output.slice(-12000) : output);
if (code !== 0) {
  fs.writeFileSync(path.join(__dirname, 'HOLD.txt'), `HEAD: ${head}\nTREE: ${tree}\nUTC: ${new Date().toISOString()}\nHOLD: ${command}\nEXIT CODE: ${code}\nFULL OUTPUT: ${file}\nNo retry or dependent step is authorized.\n`, 'utf8');
}
process.exit(code);
