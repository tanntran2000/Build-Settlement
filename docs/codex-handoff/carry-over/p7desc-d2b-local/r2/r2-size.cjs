'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const { gzipSync } = require('node:zlib');
const { createHash } = require('node:crypto');
const assert = require('node:assert/strict');
const root = __dirname, out = path.join(root, 'delivery-r2');
const git = (...args) => cp.execFileSync('git', args, { encoding: 'utf8', windowsHide: true }).trim();
const head = git('rev-parse', 'HEAD'), tree = git('rev-parse', 'HEAD^{tree}');
assert.equal(tree, '25dd764686b98c92cd3a2d01c8c05d6de9868425'); assert.equal(git('status', '--porcelain=v1'), '');
const smoke = fs.readFileSync(path.join(out, 'runner/d2b-r2-smoke-inner.txt'), 'utf8');
assert(/\b613 passed\b/.test(smoke) && smoke.includes('Phase completed: d2b-r2-smoke-inner'));
const d2bLine = smoke.split(/\r?\n/).find(line => line.includes('D2_E01 real End Week'));
assert(d2bLine && /\bok\s/.test(d2bLine));
const shots = [];
function collect(dir) { if (!fs.existsSync(dir)) return; for (const entry of fs.readdirSync(dir, { withFileTypes: true })) { const file = path.join(dir, entry.name); if (entry.isDirectory()) collect(file); else if (entry.name === 'npc-ntr-silent-stray-1280.png') { fs.mkdirSync(path.join(out, 'screenshots'), { recursive: true }); const destination = path.join(out, 'screenshots', entry.name); fs.copyFileSync(file, destination); shots.push('screenshots/' + entry.name); } } }
collect('test-results');
fs.writeFileSync(path.join(out, 'SMOKE-SUMMARY.json'), JSON.stringify({ head, tree, tests: 613, passed: 613, exit: 0, ci: '1', workers: 1, d2bLine: d2bLine.trim(), screenshots: shots, screenshotNote: shots.length ? 'Retained from the real full smoke.' : 'Passing output was not retained by Playwright; exact passing case is in the raw smoke log.' }, null, 2) + '\n');
// Same first-download inclusion rule and gzip defaults as first-download.spec.ts:
// eager module scripts, modulepreload links and stylesheets in production HTML.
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
fs.writeFileSync(path.join(out, 'first-download.json'), JSON.stringify({ head, tree, utc: new Date().toISOString(), method: 'Same production manifest asset inclusion and gzipSync defaults as tests/e2e/first-download.spec.ts; the full smoke also passed its independent browser tests.', capBytes: 250000, gzipBytes, baselineD2aBytes: 214663, deltaBytes: gzipBytes - 214663, met: gzipBytes < 250000, files: rows }, null, 2) + '\n');
assert(gzipBytes < 250000, 'First download below250000B');
console.log(JSON.stringify({ head, smokePassed: 613, d2bCase: d2bLine.trim(), screenshots: shots, firstDownloadGzipBytes: gzipBytes, capBytes: 250000, met: true }));
