import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const root = 'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01';
const require = createRequire(resolve(root, 'packages/ui/package.json'));
const { build } = await import(pathToFileURL(resolve(dirname(require.resolve('vite/package.json')), 'dist/node/index.js')).href);
const base = '3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9';
const sourceRoot = root.replaceAll('\\', '/') + '/';
const paths = new Set(execFileSync('git', ['ls-tree', '-r', '--name-only', base, 'packages'], { cwd: root, encoding: 'utf8' }).trim().split('\n'));
const cache = new Map();
await build({
  root: resolve(root, 'packages/ui'),
  configFile: resolve(root, 'packages/ui/vite.config.ts'),
  define: { __BUILD_SHA__: JSON.stringify('3c956f7') },
  plugins: [{ name: 'immutable-main-source', enforce: 'pre', load(id) {
    const path = id.replaceAll('\\', '/');
    if (!path.startsWith(sourceRoot + 'packages/') || path.includes('?') || !/\.(ts|js|svelte|css|json)$/.test(path)) return null;
    const relative = path.slice(sourceRoot.length);
    if (!paths.has(relative)) throw Error('Base has no source: ' + relative);
    if (!cache.has(relative)) cache.set(relative, execFileSync('git', ['show', base + ':' + relative], { cwd: root, encoding: 'utf8', maxBuffer: 16000000 }));
    return cache.get(relative);
  } }],
  build: { outDir: resolve(dirname(new URL(import.meta.url).pathname).replace(/^\/([A-Za-z]:)/, '$1'), 'bundle-main-3c956f7'), emptyOutDir: false },
});
console.log('Base source loaded directly from Git; no checkout/worktree/source mutation. Files:', cache.size);
