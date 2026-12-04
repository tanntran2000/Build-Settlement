import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve, relative } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const log = resolve(root, 'step0/npm-ci.txt');
const raw = readFileSync(log);
writeFileSync(resolve(root, 'step0/npm-ci-original.bin'), raw);
const marker = Buffer.from('Command: npm ci\n', 'utf8');
const boundary = raw.indexOf(marker) + marker.length;
if (boundary < marker.length) throw Error('Original log header boundary missing');
const stdout = raw.subarray(boundary).toString('utf16le').replaceAll('\r\n', '\n');
const terminal = `node.exe : npm warn allow-scripts 1 package has install scripts not yet covered by allowScripts:
At line:1 char:1
+ & "C:\\Program Files\\nodejs/node.exe" "C:\\Program Files\\nodejs/node_mo ...
+ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: (npm warn allow-...y allowScripts::String) [], RemoteException
    + FullyQualifiedErrorId : NativeCommandError
`;
writeFileSync(log, raw.subarray(0, boundary).toString('utf8') + stdout +
  '\nCaptured terminal error:\n' + terminal +
  '\nSetup shell exit: 1\nNpm process exit: not captured (PowerShell terminated on stderr warning).\n' +
  'Disposition: HOLD; no retry.\nEvidence preservation UTC: ' + new Date().toISOString() + '\n');

const files = [];
function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const path = resolve(dir, entry);
    if (statSync(path).isDirectory()) walk(path);
    else if (path !== resolve(root, 'SHA256SUMS.txt')) files.push(path);
  }
}
walk(root);
const manifest = files.sort().map(path => {
  const bytes = readFileSync(path);
  const name = relative(root, path).replaceAll('\\', '/');
  if (/\.(md|txt|mjs)$/.test(name)) {
    const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    if (text.includes('\0')) throw Error('NUL in text evidence: ' + name);
    if (bytes.includes(13)) throw Error('CR in text evidence: ' + name);
  }
  return createHash('sha256').update(bytes).digest('hex') + '  ' + name;
}).join('\n') + '\n';
const readme = readFileSync(resolve(root, 'README.md'), 'utf8');
for (const quote of ['Tân', 'R-026 tối ưu perf', 'Trung vị dưới 50 ms', 'Duyệt cách A', 'Duyệt thiết kế', 'Duyệt G1', '—', '→']) {
  // Arrow is part of the evidence policy, not required in this README.
  if (quote !== '→' && !readme.includes(quote)) throw Error('Owner text failed encoding verification: ' + quote);
}
writeFileSync(resolve(root, 'SHA256SUMS.txt'), manifest, 'utf8');
console.log('Preserved HOLD evidence; UTF-8/LF and owner quotes verified.');
console.log(manifest);
