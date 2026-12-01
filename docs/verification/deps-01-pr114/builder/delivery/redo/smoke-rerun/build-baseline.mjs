import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
const root = 'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01';
const dir = dirname(fileURLToPath(import.meta.url));
const base = '3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9';
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
if (existsSync(resolve(dir, 'HOLD.txt'))) throw Error('HOLD blocks baseline build');
if (git('diff', '--name-only', base, 'HEAD') !== 'package-lock.json') throw Error('Source differs from approved base');
const require = createRequire(resolve(root, 'packages/ui/package.json'));
const { build } = await import(pathToFileURL(resolve(dirname(require.resolve('vite/package.json')), 'dist/node/index.js')).href);
const sourceRoot = root + '/';
const paths = new Set(git('ls-tree', '-r', '--name-only', base, 'packages').split('\n'));
const cache = new Map();
const baseShort = git('rev-parse', '--short', base);
await build({
  root: resolve(root, 'packages/ui'),
  configFile: resolve(root, 'packages/ui/vite.config.ts'),
  define: { __BUILD_SHA__: JSON.stringify(baseShort) },
  plugins: [{ name: 'immutable-approved-base-source', enforce: 'pre', load(id) {
    const filePath = id.replaceAll('\\', '/');
    if (!filePath.startsWith(sourceRoot + 'packages/') || filePath.includes('?') || !/\.(ts|js|svelte|css|json)$/.test(filePath)) return null;
    const relative = filePath.slice(sourceRoot.length);
    if (!paths.has(relative)) throw Error('Base has no source: ' + relative);
    if (!cache.has(relative)) {
      // Apply existing Git checkout filters without changing any configuration.
      const content = execFileSync('git', ['cat-file', '--filters', base + ':' + relative], { cwd: root, maxBuffer: 16000000 });
      if (!content.equals(readFileSync(resolve(root, relative)))) throw Error('Base checkout source differs from current: ' + relative);
      cache.set(relative, content.toString('utf8'));
    }
    return cache.get(relative);
  } }],
  build: { outDir: resolve(dir, 'bundle-base'), emptyOutDir: false },
});
const result = { utc: new Date().toISOString(), base, tree: git('rev-parse', base + '^{tree}'), baseBuildSHA: baseShort, sourceFilesRead: [...cache.keys()].sort(), node: process.version, method: 'Exact approved-base Git objects through current checkout filters; every loaded source byte-checked against clean unchanged current source; same installed Vite/Svelte/toolchain, all lock entries unchanged except cross-spawn; no checkout/source/config edits.' };
writeFileSync(resolve(dir, 'baseline-provenance.json'), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result, null, 2));
