// Runtime import cycles inside packages/core/src. Type-only imports are dropped by esbuild first.
import { createRequire } from 'node:module'; import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'; import { join, dirname, resolve, relative } from 'node:path';
const W = process.argv[2], root = W + '/packages/core/src', e = createRequire('/home/user/haven-c15/package.json')('esbuild'), files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) { if (f !== '__tests__') walk(p); } else if (p.endsWith('.ts')) files.push(p); } })(root);
const g = new Map(files.map(f => [f, [...e.transformSync(readFileSync(f, 'utf8'), { loader: 'ts' }).code.matchAll(/(?:from|import)\s+"(\.[^"]+)"/g)].map(m => resolve(dirname(f), m[1]).replace(/\.js$/, '.ts')).filter(existsSync)]));
let i = 0; const idx = new Map(), low = new Map(), st = [], on = new Set(), out = [];
const go = v => { idx.set(v, i); low.set(v, i++); st.push(v); on.add(v); for (const w of g.get(v) ?? []) { if (!idx.has(w)) { go(w); low.set(v, Math.min(low.get(v), low.get(w))); } else if (on.has(w)) low.set(v, Math.min(low.get(v), idx.get(w))); }
  if (low.get(v) === idx.get(v)) { const c = []; let w; do { w = st.pop(); on.delete(w); c.push(relative(root, w)); } while (w !== v); if (c.length > 1) out.push(c.sort()); } };
for (const f of files) if (!idx.has(f)) go(f); console.log(out.length, 'groups'); for (const c of out) console.log(c.length, c.join(' '));
