import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = dirname(fileURLToPath(import.meta.url));
const rows = readFileSync(join(dir, 'SHA256SUMS.txt'), 'utf8').trim().split('\n');
const named = new Set();
for (const row of rows) {
  const [expected, file] = row.split('  '), path = join(dir, file); named.add(file);
  if (statSync(path).size > 5_000_000) throw Error('Oversize: ' + file);
  const bytes = readFileSync(path);
  if (createHash('sha256').update(bytes).digest('hex') !== expected) throw Error('Hash mismatch: ' + file);
  if (/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(bytes.toString('utf8'))) throw Error('Email address: ' + file);
  if (/(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9]{20,}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----)/.test(bytes.toString('utf8'))) throw Error('Credential pattern: ' + file);
}
for (const file of readdirSync(dir)) if (file !== 'SHA256SUMS.txt' && !named.has(file)) throw Error('Unlisted file: ' + file);
console.log('Verified ' + named.size + ' files; hashes match, each <= 5 MB, no email addresses or credential patterns.');
