const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const root = 'C:/Users/ADMIN/Desktop/Thông tin/Build-Settlement';
const out = __dirname;
const logPath = path.join(out, 'INSPECTION-LOG.json');
const sourcePath = path.join(out, 'source-index.json');
const logs = fs.existsSync(logPath) ? JSON.parse(fs.readFileSync(logPath, 'utf8')) : [];
function write(name, value) { fs.writeFileSync(path.join(out, name), typeof value === 'string' ? value.replace(/\n+$/, '') : JSON.stringify(value, null, 2), 'utf8'); }
function git(args, cwd = root) {
  const r = cp.spawnSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, windowsHide: true });
  logs.push({ utc: new Date().toISOString(), cwd, command: ['git', ...args], exitCode: r.status, stdout: r.stdout || '', stderr: r.stderr || '', error: r.error?.message });
  write('INSPECTION-LOG.json', logs);
  if (r.status !== 0) throw new Error(JSON.stringify(logs.at(-1)));
  return r.stdout;
}
const [mode, ...args] = process.argv.slice(2);
if (mode === 'read') {
  const spec = args[0];
  const raw = git(['show', spec]);
  const sources = fs.existsSync(sourcePath) ? JSON.parse(fs.readFileSync(sourcePath, 'utf8')) : {};
  sources[spec] = { blob: git(['rev-parse', spec]).trim(), sha256: crypto.createHash('sha256').update(raw).digest('hex'), text: raw };
  write('source-index.json', sources);
  write('SOURCE-PINS.md', Object.entries(sources).map(([name, s]) => `## ${name}\n\nBlob ${s.blob}; SHA256 ${s.sha256}\n\n` + s.text.split('\n').map((line, i) => `${i + 1}:${line.replace(/\r$/, '')}`).join('\n')).join('\n\n'));
  const lines = raw.split('\n');
  const start = Number(args[1] || 1), end = Number(args[2] || lines.length);
  console.log(spec + '\n' + lines.slice(start - 1, end).map((line, i) => `${start + i}:${line.replace(/\r$/, '')}`).join('\n'));
} else if (mode === 'search') {
  const gitArgs = ['grep', '-n', '-I', '-E', args[0], 'origin/main', '--', ...args.slice(1)];
  const r = cp.spawnSync('git', gitArgs, { cwd: root, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, windowsHide: true });
  logs.push({ utc: new Date().toISOString(), cwd: root, command: ['git', ...gitArgs], exitCode: r.status, stdout: r.stdout || '', stderr: r.stderr || '' });
  write('INSPECTION-LOG.json', logs);
  const name = `SEARCH-${logs.length}.txt`;
  write(name, r.stdout || '(no matches)');
  const rows = (r.stdout || '').trim().split('\n');
  console.log(name + '\n' + (rows.length <= 120 && (r.stdout || '').length < 18000 ? r.stdout : `${rows.length} matches saved; paths:\n` + [...new Set(rows.map(row => row.split(':').slice(1, 2).join(':')))].join('\n')));
} else if (mode === 'tree') {
  console.log(git(['ls-tree', '-r', '--name-only', args[0] || 'origin/main', '--', ...args.slice(1)]));
} else {
  throw new Error('Use read, search or tree');
}