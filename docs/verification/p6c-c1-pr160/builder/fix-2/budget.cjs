const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const zlib = require('node:zlib');
const crypto = require('node:crypto');
const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const output = path.join(__dirname, process.argv[2] ?? 'part-1');
const dist = path.join(cwd, 'packages/ui/dist');
const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const files = new Set(['index.html']);
const missing = [];
function visit(ref, owner) {
  if (!ref || /^(?:https?:|data:)/.test(ref)) return;
  const clean = ref.split(/[?#]/)[0];
  if (!/\.(?:js|css)$/.test(clean)) return;
  const full = clean.startsWith('/') ? path.resolve(dist, '.' + clean) : path.resolve(dist, path.dirname(owner), clean);
  const rel = path.relative(dist, full).replaceAll('\\', '/');
  if (rel.startsWith('../') || path.isAbsolute(rel)) { missing.push(ref); return; }
  if (files.has(rel)) return;
  if (!fs.existsSync(full)) { missing.push(rel); return; }
  files.add(rel);
  const source = fs.readFileSync(full, 'utf8');
  if (rel.endsWith('.js')) for (const m of source.matchAll(/(?:\bfrom\s*|\bimport\s*)["']([^"']+)["']/g)) visit(m[1], rel);
  if (rel.endsWith('.css')) for (const m of source.matchAll(/@import\s+(?:url\()?['"]([^'"]+)['"]/g)) visit(m[1], rel);
}
for (const m of html.matchAll(/(?:src|href)=["']([^"']+)["']/g)) visit(m[1], 'index.html');
const rows = [...files].sort().map(file => {
  const bytes = fs.readFileSync(path.join(dist, file));
  return { file, bytes: bytes.length, gzipDefault: zlib.gzipSync(bytes).length, gzipLevel9: zlib.gzipSync(bytes, { level: 9 }).length, sha256: crypto.createHash('sha256').update(bytes).digest('hex') };
});
const total = key => rows.reduce((sum,row)=>sum+row[key],0);
const result = {
  head: cp.execFileSync('git',['rev-parse','HEAD'],{cwd,encoding:'utf8'}).trim(),
  tree: cp.execFileSync('git',['rev-parse','HEAD^{tree}'],{cwd,encoding:'utf8'}).trim(),
  method: 'Sum independently gzipped HTML, entry JS, static JS imports and linked CSS. Dynamic imports excluded. Actual production build files, no server estimate.',
  limit: 250000, gzipDefault: total('gzipDefault'), gzipLevel9: total('gzipLevel9'), missing, rows,
  pass: !missing.length && total('gzipDefault') < 250000
};
fs.writeFileSync(path.join(output,'first-download.json'),JSON.stringify(result,null,2)+'\n','utf8');
fs.writeFileSync(path.join(output,'built-index-html.txt'),html,'utf8');
console.log(JSON.stringify(result,null,2));
