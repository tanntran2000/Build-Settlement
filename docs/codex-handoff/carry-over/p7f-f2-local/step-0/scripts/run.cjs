const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const [logName, kind, ...args] = process.argv.slice(2);
const root = process.cwd();
const npm = path.join(path.dirname(process.execPath), 'node_modules/npm/bin/npm-cli.js');
const executable = kind === 'npm' || kind === 'node' ? process.execPath : kind;
const parameters = kind === 'npm' ? [npm, ...args] : args;
const start = new Date().toISOString();
const identity=spawnSync('git',['rev-parse','HEAD','HEAD^{tree}'],{shell:false,encoding:'utf8'}).stdout?.trim().split('\n')??[];
const result = spawnSync(executable, parameters, { shell: false, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, env: { ...process.env, NO_COLOR: '1', FORCE_COLOR: '0' } });
function redact(text) {
  return text.replace(/\x1b\[[0-9;]*m/g, '').split(root).join('<local-path>')
    .replace(/\b[A-Z]:[\\/][^\r\n]*?(?=\s|$)/gi, '<local-path>')
    .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, '<redacted-email>')
    .replaceAll(process.env.USERNAME || '<no-user>', '<local-user>');
}
const output = redact(`${result.stdout || ''}${result.stderr || ''}${result.error ? '\n' + result.error.message : ''}`);
const status = result.signal ? `killed (${result.signal})` : String(result.status);
fs.writeFileSync(path.join(__dirname, logName), `UTC ${start}\nHEAD ${identity[0]??'unknown'}\nTree ${identity[1]??'unknown'}\nCommand: ${kind} ${args.join(' ')}\n${output}\nExit: ${status}\nEnd UTC ${new Date().toISOString()}\n`);
console.log(output.split('\n').slice(-32).join('\n'));
console.log(`Exit: ${status}; log: ${logName}`);
process.exitCode = result.status ?? 1;
