const cp = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const [name, tool, ...args] = process.argv.slice(2);
const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
let command = tool;
let commandArgs = args;
if (tool === 'npm' || tool === 'npx') {
  const cli = path.join(path.dirname(process.execPath), 'node_modules/npm/bin', tool === 'npm' ? 'npm-cli.js' : 'npx-cli.js');
  if (!fs.existsSync(cli)) throw Error(`Missing ${cli}`);
  command = process.execPath;
  commandArgs = [cli, ...args];
}
const started = new Date();
const head = cp.spawnSync('git', ['rev-parse', 'HEAD'], { cwd, encoding: 'utf8', windowsHide: true }).stdout.trim();
const tree = cp.spawnSync('git', ['rev-parse', 'HEAD^{tree}'], { cwd, encoding: 'utf8', windowsHide: true }).stdout.trim();
const indexTree = cp.spawnSync('git', ['write-tree'], { cwd, encoding: 'utf8', windowsHide: true }).stdout.trim();
const out = fs.createWriteStream(path.join(__dirname, `${name}.log`), { flags: 'wx' });
out.write(`Command: ${tool} ${args.join(' ')}\nHead: ${head}\nTree: ${tree}\nIndex tree: ${indexTree}\nStarted: ${started.toISOString()}\n`);
const child = cp.spawn(command, commandArgs, { cwd, env: { ...process.env, CI: '1', NO_COLOR: '1' }, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] });
let tail = '';
function write(chunk) {
  const s = chunk.toString().replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[redacted-email]');
  out.write(s);
  tail = (tail + s).slice(-14000);
}
child.stdout.on('data', write);
child.stderr.on('data', write);
child.on('error', e => write(String(e)));
child.on('close', (code, signal) => {
  const result = { name, command: `${tool} ${args.join(' ')}`, head, tree, indexTree, exitCode: code, signal, started: started.toISOString(), ended: new Date().toISOString(), seconds: (Date.now() - started.getTime()) / 1000 };
  out.end(`\nResult: ${JSON.stringify(result)}\n`);
  fs.writeFileSync(path.join(__dirname, `${name}.result.json`), JSON.stringify(result, null, 2) + '\n');
  fs.appendFileSync(path.join(__dirname, 'progress.md'), `\n${name}: ${result.command}; head ${head}; exit ${code}; ${result.seconds}s; log ${name}.log.\n`);
  console.log(tail);
  console.log(JSON.stringify(result));
  process.exitCode = code === null ? 1 : code;
});
