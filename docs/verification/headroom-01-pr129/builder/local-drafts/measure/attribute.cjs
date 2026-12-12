// Attribute each byte of the main chunk to its source file via the sourcemap; report raw bytes and gzip of each file's own text (approximation).
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const { SourceMapConsumer } = require(process.argv[3]);
const dir = process.argv[2], js = fs.readdirSync(dir).find(f => /^index-.*\.js$/.test(f));
const code = fs.readFileSync(path.join(dir, js), 'utf8'), map = JSON.parse(fs.readFileSync(path.join(dir, js + '.map'), 'utf8'));
const smc = new SourceMapConsumer(map), lines = code.split('\n'), parts = {};
const pts = []; smc.eachMapping(m => pts.push(m));
pts.sort((a, b) => a.generatedLine - b.generatedLine || a.generatedColumn - b.generatedColumn);
for (let i = 0; i < pts.length; i++) {
  const a = pts[i], b = pts[i + 1];
  const line = lines[a.generatedLine - 1];
  const end = b && b.generatedLine === a.generatedLine ? b.generatedColumn : line.length;
  const k = (a.source || '(none)').replace(/^.*node_modules\//, 'nm:').replace(/^(\.\.\/)+/, '');
  (parts[k] ??= []).push(line.slice(a.generatedColumn, end));
}
const rows = Object.entries(parts).map(([k, v]) => { const t = v.join(''); return [k, t.length, zlib.gzipSync(t, { level: 9 }).length]; }).sort((x, y) => y[1] - x[1]);
const total = zlib.gzipSync(code, { level: 9 }).length;
console.log('chunk', js, 'raw', code.length, 'gzip', total);
const grp = {}; for (const [k, r] of rows) { const g = k.startsWith('nm:') ? k.split('/').slice(0, k.startsWith('nm:@') ? 2 : 1).join('/') : k.split('/').slice(0, 3).join('/'); grp[g] = (grp[g] || 0) + r; }
console.log('--- by group (raw bytes)'); Object.entries(grp).sort((a, b) => b[1] - a[1]).slice(0, 25).forEach(([g, r]) => console.log(String(r).padStart(8), g));
console.log('--- top files (raw, standalone gzip)'); rows.slice(0, 40).forEach(([k, r, g]) => console.log(String(r).padStart(8), String(g).padStart(7), k));
