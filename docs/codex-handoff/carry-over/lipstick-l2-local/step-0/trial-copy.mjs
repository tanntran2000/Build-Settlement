import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const out = dirname(fileURLToPath(import.meta.url)), repo = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const source = join(repo, 'packages/simulation/src/__tests__/npc-gift-command.test.ts');
let code = readFileSync(source, 'utf8').replace(/(['"])(\.{1,2}\/[^'"]+)\1/g, (_all, quote, path) => {
  let absolute = resolve(dirname(source), path).replaceAll('\\', '/');
  if (!existsSync(absolute) && absolute.endsWith('.js') && existsSync(absolute.slice(0, -3) + '.ts')) absolute = absolute.slice(0, -3) + '.ts';
  return quote + absolute + quote;
});
const marker = "expect([...accepted]).toEqual(expect.arrayContaining(";
if (code.split(marker).length !== 2) throw Error('Expected one acceptance assertion.');
code = code.replace(marker, "process.stdout.write('C3_F12_ACCEPTED ' + JSON.stringify([...accepted]) + '\\n'); " + marker);
writeFileSync(join(out, 'npc-gift-command.local-copy.test.ts'), code, 'utf8');
writeFileSync(join(out, 'trial-copy.config.mjs'), 'export default ' + JSON.stringify({ root: out, cacheDir: repo + '/node_modules/.vite/lipstick-local-copy', resolve: { alias: { vitest: repo + '/node_modules/vitest/dist/index.js', '@haven/core/testing/npcs': repo + '/packages/core/src/__tests__/helpers/npcs.ts', '@haven/core': repo + '/packages/core/src/index.ts', '@haven/persistence': repo + '/packages/persistence/src/index.ts' } }, test: { include: ['npc-gift-command.local-copy.test.ts'], testNamePattern: 'C3_F12', testTimeout: 30000 } }, null, 2));
