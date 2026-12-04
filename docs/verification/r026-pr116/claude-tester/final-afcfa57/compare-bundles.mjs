// R-026 bundle delta (Claude Tester): main e2f4b78 build vs head build from Tester gate 7. Method from Mansion R4.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const root = 'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01';
const git = (...a) => execFileSync('git', a, { cwd: root, encoding: 'utf8' }).trim();
const measure = dir => {
  const files = readdirSync(dir).filter(n => /\.(js|css)$/.test(n)).map(name => {
    const b = readFileSync(dir + '/' + name);
    return { name, bytes: b.length, gzipBytes: gzipSync(b).length, sha256: createHash('sha256').update(b).digest('hex') };
  });
  return { files, totalGzipBytes: files.reduce((s, r) => s + r.gzipBytes, 0) };
};
const base = measure(fileURLToPath(new URL('bundle-main-e2f4b78/assets', import.meta.url)));
const head = measure(root + '/packages/ui/dist/assets');
const delta = head.totalGzipBytes - base.totalGzipBytes;
const result = { utc: new Date().toISOString(), node: process.version, zlib: process.versions.zlib,
  method: 'node:zlib gzipSync default options; JS+CSS, no font/html; same installed build tools for both sources',
  base: { sha: 'e2f4b781cde09950458cf92067aad5e317656b64', ...base },
  head: { sha: git('rev-parse', 'HEAD'), tree: git('rev-parse', 'HEAD^{tree}'), ...head },
  deltaGzipBytes: delta, budgetDeltaBytes: 1024, withinBudget: delta <= 1024 };
writeFileSync(new URL('bundle-delta.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result, null, 2));
