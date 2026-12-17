'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { gzipSync } = require('node:zlib');
const [root, output, label, revision] = process.argv.slice(2);
if (!root || !output || !label || !revision) throw Error('root output label revision required');
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const htmlBytes = fs.readFileSync(path.join(root, 'packages/ui/dist/index.html'));
const html = htmlBytes.toString('utf8');
// Exact algorithm from tests/e2e/first-download.spec.ts:16-27.
const tags = html.match(/<(script|link)\b[^>]*>/g) ?? [];
const files = tags.flatMap(tag => {
  const url = /\s(?:src|href)="\/(assets\/[^\"]+\.(?:js|css))"/.exec(tag)?.[1];
  if (!url) return [];
  if (tag.startsWith('<script')) return /\stype="module"/.test(tag) ? [url] : [];
  return /\srel="(?:modulepreload|stylesheet)"/.test(tag) ? [url] : [];
});
const artifactDir = path.join(path.dirname(output), 'size-' + label + '-assets');
fs.mkdirSync(artifactDir, { recursive: true });
fs.writeFileSync(path.join(artifactDir, 'index.html'), htmlBytes);
let gzip = 0;
const assets = files.map(file => {
  const bytes = fs.readFileSync(path.join(root, 'packages/ui/dist', file));
  const compressed = gzipSync(bytes);
  gzip += compressed.length;
  fs.writeFileSync(path.join(artifactDir, path.basename(file)), bytes);
  fs.writeFileSync(path.join(artifactDir, path.basename(file) + '.gz'), compressed);
  return { file, bytes: bytes.length, gzip: compressed.length, sha256: sha256(bytes), gzipSha256: sha256(compressed) };
});
const toolchain = {};
for (const name of ['vite', 'svelte', '@sveltejs/vite-plugin-svelte', 'typescript']) {
  const manifestPath = [path.join(root, 'packages/ui/node_modules', name, 'package.json'), path.join(root, 'node_modules', name, 'package.json')].find(file => fs.existsSync(file));
  if (!manifestPath) throw Error('Installed package manifest missing: ' + name);
  const manifest = fs.readFileSync(manifestPath);
  toolchain[name] = { version: JSON.parse(manifest).version, manifestSha256: sha256(manifest) };
}
const report = { label, revision, utc: new Date().toISOString(), node: process.version, zlib: process.versions.zlib,
  packageLockSha256: sha256(fs.readFileSync(path.join(root, 'package-lock.json'))), toolchain,
  htmlSha256: sha256(htmlBytes), files: files.sort(), gzip, assets };
fs.writeFileSync(output, JSON.stringify(report, null, 2) + '\n');
process.stdout.write(JSON.stringify(report, null, 2) + '\n');
