// R-033 bundle delta (Claude Tester): main build vs head build. Reports the first download (D1) and the total of all JS + CSS.
// Usage: node compare-bundles.mjs <mainDist> <headDist> <mainSha> <headSha> <headTree> <outJson>
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
const [mainDist, headDist, mainSha, headSha, headTree, out] = process.argv.slice(2);
const file = (dist, rel) => { const b = readFileSync(`${dist}/${rel}`);
  return { name: rel, bytes: b.length, gzipBytes: gzipSync(b).length, sha256: createHash('sha256').update(b).digest('hex') }; };
// D1: the files index.html loads at start-up (module script, modulepreload, stylesheet), same rule as tests/e2e/first-download.spec.ts.
const firstDownload = dist => {
  const tags = readFileSync(`${dist}/index.html`, 'utf8').match(/<(script|link)\b[^>]*>/g) ?? [];
  const rels = tags.flatMap(tag => {
    const url = /\s(?:src|href)="\/(assets\/[^"]+\.(?:js|css))"/.exec(tag)?.[1];
    if (!url) return [];
    if (tag.startsWith('<script')) return /\stype="module"/.test(tag) ? [url] : [];
    return /\srel="(?:modulepreload|stylesheet)"/.test(tag) ? [url] : [];
  }).sort();
  const files = rels.map(r => file(dist, r));
  return { files, gzipBytes: files.reduce((s, f) => s + f.gzipBytes, 0) };
};
const total = dist => {
  const files = readdirSync(`${dist}/assets`).filter(n => /\.(js|css)$/.test(n)).sort().map(n => file(dist, `assets/${n}`));
  return { fileCount: files.length, files, gzipBytes: files.reduce((s, f) => s + f.gzipBytes, 0) };
};
const side = (dist, extra) => ({ ...extra, firstDownload: firstDownload(dist), total: total(dist) });
const main = side(mainDist, { sha: mainSha }), head = side(headDist, { sha: headSha, tree: headTree });
const result = { utc: new Date().toISOString(), node: process.version, zlib: process.versions.zlib,
  method: 'node:zlib gzipSync default options; JS+CSS only; first download = index.html module script + modulepreload + stylesheet',
  budgetBytes: 200000, main, head,
  firstDownloadDeltaBytes: head.firstDownload.gzipBytes - main.firstDownload.gzipBytes,
  totalDeltaBytes: head.total.gzipBytes - main.total.gzipBytes,
  headFirstDownloadUnderBudget: head.firstDownload.gzipBytes < 200000 };
writeFileSync(out, JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify({ main: [main.firstDownload.gzipBytes, main.total.gzipBytes], head: [head.firstDownload.gzipBytes, head.total.gzipBytes, head.total.fileCount],
  firstDownloadDeltaBytes: result.firstDownloadDeltaBytes, totalDeltaBytes: result.totalDeltaBytes, under: result.headFirstDownloadUnderBudget }));
