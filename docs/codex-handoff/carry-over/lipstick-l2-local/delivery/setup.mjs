import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const repo = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1', out = dirname(fileURLToPath(import.meta.url));
const show = path => { const r = spawnSync('git', ['show', 'd83848c1:' + path], { cwd: repo, shell: false, encoding: 'utf8' }); if (r.status) throw Error(r.stderr); return r.stdout; };
const tests = ['colours.test', 'fixture', 'guard.test', 'prints.test', 'scene-block.test', 'scene-lifecycle.test', 'scenes.test'];
for (const name of tests) {
  const path = 'packages/simulation/src/__tests__/lipstick-' + name + '.ts'; let text = show(path);
  if (name === 'scenes.test') text = text.replace("import * as scenes from '../npc-lipstick-command.js';", "const modules = import.meta.glob<Record<string, unknown>>('../npc-lipstick-command.ts', { eager: true });\nconst scenes = Object.values(modules)[0] ?? {};");
  writeFileSync(join(repo, path), text, 'utf8');
}
function relocate(source, path) {
  return source.replace(/(['"])(\.{1,2}\/[^'"]+)\1/g, (_all, quote, relative) => {
    let absolute = resolve(dirname(join(repo, path)), relative).replaceAll('\\', '/');
    if (!existsSync(absolute) && absolute.endsWith('.js') && existsSync(absolute.slice(0, -3) + '.ts')) absolute = absolute.slice(0, -3) + '.ts';
    return quote + absolute + quote;
  });
}
const alias = { vitest: repo + '/node_modules/vitest/dist/index.js', '@haven/core/testing/npcs': repo + '/packages/core/src/__tests__/helpers/npcs.ts', '@haven/core': repo + '/packages/core/src/index.ts', '@haven/persistence': repo + '/packages/persistence/src/index.ts' };
for (const [name, old, timeout] of [['measure', 'tools/lipstick-l2-measure.trial.ts', 180000], ['bot', 'tools/lipstick-l2-bot.trial.ts', 1800000]]) {
  let text = relocate(show(old), old).replaceAll('C:/Users/ADMIN/.t3/local-drafts/lipstick-l2/step-0/', out.replaceAll('\\', '/') + '/');
  writeFileSync(join(out, name + '.trial.ts'), text, 'utf8');
  writeFileSync(join(out, name + '.config.mjs'), 'export default ' + JSON.stringify({ root: out, cacheDir: repo + '/node_modules/.vite/lipstick-release', resolve: { alias }, test: { include: [name + '.trial.ts'], testTimeout: timeout } }, null, 2), 'utf8');
}
writeFileSync(join(out, 'progress.md'), '# Lipstick L2 release ledger\n\nPlan 279473fc6ed04e15141665ec9e2197f8d7a889ce; owner quotes: “Duyệt kế hoạch son môi”, “Duyệt file và test L2”.\nBase 7348716313c78b38fae2b462c83c3c0544944c2e. Branch feat/lipstick-rules in existing p6c-c1. Trial and protected branches unchanged. No worktree creation, dependencies, browser, smoke, PR or merge.\nSkills: codebase-memory Verify, executing-plans inline, test-driven-development, verification-before-completion (already read in this conversation). Graph p6c-c4 is stale, sources checked directly.\nRED tests copied from own trial with a glob-based missing-module check so absent scene APIs fail assertions, not suite collection. External measure/bot tools relocated to delivery, never copied into this branch.\n', 'utf8');
