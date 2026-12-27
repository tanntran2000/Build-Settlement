import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const directory = process.argv[2];
if (!directory) throw Error('Usage: node measure-first-download.mjs <built-ui-directory>');
const html = readFileSync(join(directory, 'index.html'), 'utf8');
const files = [...html.matchAll(/<(script|link)\b[^>]*>/g)].flatMap(([tag, kind]) => {
  const path = /\s(?:src|href)="\/(assets\/[^"]+\.(?:js|css))"/.exec(tag)?.[1];
  return path && (kind === 'script' ? /\stype="module"/.test(tag) : /\srel="(?:modulepreload|stylesheet)"/.test(tag)) ? [path] : [];
});
let total = 0;
for (const file of files) {
  const size = gzipSync(readFileSync(join(directory, file))).length;
  console.log(`${file}: ${size} B gzip`); total += size;
}
console.log(`First download: ${total} B gzip`);
