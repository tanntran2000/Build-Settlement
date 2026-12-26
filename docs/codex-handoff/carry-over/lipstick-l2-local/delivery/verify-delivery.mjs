import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
const out = dirname(fileURLToPath(import.meta.url));
function files(dir) { return readdirSync(dir).flatMap(name => { const path = join(dir, name); return statSync(path).isDirectory() ? files(path) : [path]; }); }
const rows = [];
for (const path of files(out).filter(path => !['SHA256SUMS.txt', 'delivery-check.json'].includes(relative(out, path))).sort()) {
  const data = readFileSync(path), name = relative(out, path).replaceAll('\\', '/'), text = data.toString('utf8');
  if (data.length > 5_000_000 || /trace\.zip$/i.test(name)) throw Error('Excluded size or file: ' + name);
  if (/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text)) throw Error('Email address in ' + name);
  if (/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|gh[pousr]_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16}/.test(text)) throw Error('Secret pattern in ' + name);
  rows.push({ name, bytes: data.length, sha256: createHash('sha256').update(data).digest('hex') });
}
const evidence = { files: rows.length, totalBytes: rows.reduce((sum, row) => sum + row.bytes, 0), largestFile: rows.reduce((largest, row) => row.bytes > largest.bytes ? row : largest, { bytes: 0 }), emails: 0, secretPatterns: 0, oversizedFiles: 0, traceArchives: 0 };
if (process.argv.includes('--write')) {
  writeFileSync(join(out, 'delivery-check.json'), JSON.stringify(evidence, null, 2) + '\n');
  const check = readFileSync(join(out, 'delivery-check.json'));
  rows.push({ name: 'delivery-check.json', sha256: createHash('sha256').update(check).digest('hex') });
  writeFileSync(join(out, 'SHA256SUMS.txt'), rows.map(row => row.sha256 + '  ' + row.name).join('\n') + '\n');
} else {
  const expected = readFileSync(join(out, 'SHA256SUMS.txt'), 'utf8').trim().split('\n');
  for (const line of expected) { const [hash, name] = line.split('  '); if (createHash('sha256').update(readFileSync(join(out, name))).digest('hex') !== hash) throw Error('Checksum mismatch: ' + name); }
  if (expected.length !== rows.length + 1) throw Error('Checksum coverage mismatch.');
}
console.log(JSON.stringify(evidence));
