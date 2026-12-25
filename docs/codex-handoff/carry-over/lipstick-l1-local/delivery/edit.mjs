import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import path from 'node:path';
export const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
export const out = 'C:/Users/ADMIN/.t3/local-drafts/lipstick-l1/delivery/';
export const base = '49a294090c3bef92bfc2778b3f812ea4ab4c9601';
export const trial = '565df14f7002d2c62e9a393f1ce2d3e39f232f63';
export function git(args, options = {}) { const r = spawnSync('git', args, { cwd, shell: false, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, ...options }); if (r.status !== 0) throw Error(r.stderr); return r.stdout; }
export function read(file) { return readFileSync(cwd + '/' + file, 'utf8').replaceAll('\r\n', '\n'); }
export function write(file, text) {
  const old = spawnSync('git', ['show', base + ':' + file], { cwd, shell: false, encoding: 'utf8' });
  // Preserve an existing prefix; never introduce or remove a BOM as edit noise.
  text = text.replace(/^\uFEFF/, '');
  if (old.status === 0 && old.stdout.charCodeAt(0) === 0xfeff) text = '\uFEFF' + text;
  if (old.status === 0) text = old.stdout.endsWith('\n') ? text.replace(/\n*$/, '\n') : text.replace(/\n+$/, '');
  mkdirSync(path.dirname(cwd + '/' + file), { recursive: true }); writeFileSync(cwd + '/' + file, text);
}
export const fromTrial = file => write(file, git(['show', trial + ':' + file]));
export function edit(file, change) { const old = read(file), next = change(old); if (old === next) throw Error('No change: ' + file); write(file, next); }
export function addImport(file, names, source = '@haven/core/testing/npcs') {
  let text = read(file);
  const pattern = new RegExp("import \\{([^}]+)\\} from '" + source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + "';");
  const match = text.match(pattern);
  if (match) text = text.replace(match[0], `import {${match[1].trimEnd()}, ${names.join(', ')} } from '${source}';`);
  else text = `import { ${names.join(', ')} } from '${source}';\n` + text;
  write(file, text);
}
export function note(text) { const file = out + 'progress.md'; writeFileSync(file, readFileSync(file, 'utf8') + text + '\n'); }
