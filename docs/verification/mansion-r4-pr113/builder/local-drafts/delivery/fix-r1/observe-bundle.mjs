import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const root = 'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01';
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
const measure = path => {
  const files = readdirSync(path).filter(name => /\.(js|css)$/.test(name)).map(name => {
    const bytes = readFileSync(path + '/' + name);
    return { name, bytes: bytes.length, gzipBytes: gzipSync(bytes).length, sha256: createHash('sha256').update(bytes).digest('hex') };
  });
  return { files, jsGzipBytes: files.filter(row => row.name.endsWith('.js')).reduce((sum, row) => sum + row.gzipBytes, 0),
    cssGzipBytes: files.filter(row => row.name.endsWith('.css')).reduce((sum, row) => sum + row.gzipBytes, 0), totalGzipBytes: files.reduce((sum, row) => sum + row.gzipBytes, 0) };
};
const base = measure(fileURLToPath(new URL('../bundle-main-3c956f7/assets', import.meta.url)));
const head = measure(root + '/packages/ui/dist/assets');
const result = { utc: new Date().toISOString(), node: process.version, zlib: process.versions.zlib,
  method: 'node:zlib gzipSync default options; JS+CSS, no font/html; same installed build tools for both sources',
  base: { sha: '3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9', tree: git('rev-parse', '3c956f7^{tree}'), ...base },
  candidate: { sourceCommit: git('rev-parse', 'HEAD'), tree: git('rev-parse', 'HEAD^{tree}'), ...head },
  provenance: 'Read-only observation of ui-build-green pre-commit candidate artifacts. Not an exact-head final gate7 build; final gates/build are pending because correction28 perf HOLD.',
  deltaGzipBytes: head.totalGzipBytes - base.totalGzipBytes,
  budgetBytes: 200000, disposition: 'Above budget; accepted for R4 only by correction25. Budget unchanged. R-033 remains open.' };
writeFileSync(new URL('candidate-bundle-observation.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result, null, 2));
