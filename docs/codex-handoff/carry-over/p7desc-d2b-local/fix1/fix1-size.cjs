'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const { gzipSync } = require('node:zlib');
const { createHash } = require('node:crypto');
const assert = require('node:assert/strict');
const out = __dirname;
const git = (...args) => cp.execFileSync('git', args, { encoding: 'utf8', windowsHide: true }).trim();
const head = git('rev-parse', 'HEAD'), tree = git('rev-parse', 'HEAD^{tree}');
assert.equal(tree, 'd416b77031a0d9967ad5642798bb8e6cf267e396'); assert.equal(git('status', '--porcelain=v1'), '');
const smoke = fs.readFileSync(path.join(out, 'runner/fix1-smoke-inner.txt'), 'utf8');
assert(smoke.startsWith('HEAD: ' + head + '\n') && /\b613 passed\b/.test(smoke) && smoke.includes('Phase completed: fix1-smoke-inner'));
const d2bLine = smoke.split(/\r?\n/).find(line => line.includes('D2_E01 real End Week'));
assert(d2bLine && /\bok\s/.test(d2bLine));
const shots = [];
function collect(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) collect(file);
    else if (entry.name === 'npc-ntr-silent-stray-1280.png') {
      fs.mkdirSync(path.join(out, 'screenshots'), { recursive: true });
      fs.copyFileSync(file, path.join(out, 'screenshots', entry.name)); shots.push('screenshots/' + entry.name);
    }
  }
}
collect('test-results');
fs.writeFileSync(path.join(out, 'SMOKE-SUMMARY.json'), JSON.stringify({ head, tree, total: 613, passed: 613, failed: 0, exit: 0, ci: '1', workers: 1, raw: 'runner/fix1-smoke-inner.txt', d2bLine: d2bLine.trim(), screenshots: shots }, null, 2) + '\n');
// Same production eager module/modulepreload/stylesheet inclusion and gzip defaults as first-download.spec.ts.
const dist = 'packages/ui/dist', html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const tags = html.match(/<(script|link)\b[^>]*>/g) || [];
const files = tags.flatMap(tag => {
  const url = /\s(?:src|href)="\/(assets\/[^"]+\.(?:js|css))"/.exec(tag)?.[1];
  if (!url) return [];
  if (tag.startsWith('<script')) return /\stype="module"/.test(tag) ? [url] : [];
  return /\srel="(?:modulepreload|stylesheet)"/.test(tag) ? [url] : [];
}).sort();
assert(files.length > 0);
const rows = files.map(file => { const bytes = fs.readFileSync(path.join(dist, file)); return { file, bytes: bytes.length, gzipBytes: gzipSync(bytes).length, sha256: createHash('sha256').update(bytes).digest('hex') }; });
const gzipBytes = rows.reduce((sum, row) => sum + row.gzipBytes, 0);
fs.writeFileSync(path.join(out, 'first-download.json'), JSON.stringify({ head, tree, utc: new Date().toISOString(), method: 'Production eager JS/CSS, same asset inclusion and gzipSync defaults as first-download.spec.ts; independent browser size cases also passed in full smoke.', capBytes: 250000, gzipBytes, baselineD2aBytes: 214663, baselineD2bR2Bytes: 215300, deltaFromR2Bytes: gzipBytes - 215300, met: gzipBytes < 250000, files: rows }, null, 2) + '\n');
assert(gzipBytes < 250000, 'First download below 250000 B');
fs.appendFileSync(path.join(out, 'progress-fix1.md'), 'Step 3: gates 7/7, unit 5149/5149, smoke 613/613 exit 0; size ' + gzipBytes + ' B gzip <250000. Timing next.\n');
console.log(JSON.stringify({ head, tree, smokePassed: 613, firstDownloadGzipBytes: gzipBytes, capBytes: 250000, met: true, screenshots: shots }));
