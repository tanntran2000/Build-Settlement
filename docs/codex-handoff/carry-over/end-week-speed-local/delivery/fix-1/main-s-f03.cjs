const fs = require('node:fs'), path = require('node:path'), { spawnSync } = require('node:child_process');
const { createRequire } = require('node:module');
const wt = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const base = '49a294090c3bef92bfc2778b3f812ea4ab4c9601';
const modules = new Set(['packages/core/src/domain/canonical-state.ts', 'packages/simulation/src/world-npc-apply.ts', 'packages/simulation/src/world-npc.ts', 'packages/simulation/src/npc-life-week.ts', 'packages/simulation/src/society-week.ts']);
const git = args => {
  const result = spawnSync('git', args, { cwd: wt, shell: false, encoding: 'utf8' });
  if (result.status !== 0) throw Error('HOLD: main probe git read failed');
  return result.stdout;
};
async function main() {
  const entry = `
import { isDeepStrictEqual } from 'node:util';
import { isLiveCharacterLifeSessionState } from '@haven/core';
import { command, town } from './acquisition-fixture.js';
const state = town(); state.city.society!.debtPressure = state.city.society!.classes.bound;
const plain = JSON.parse(JSON.stringify(state));
if (!isLiveCharacterLifeSessionState(state) || !isLiveCharacterLifeSessionState(plain)) throw Error('S_F03 fixture invalid');
const before = JSON.stringify(state), result = command(state, 'END_WEEK', {expectedWeek: state.city.world.week}), control = command(plain, 'END_WEEK', {expectedWeek: plain.city.world.week});
export const evidence = {test:'S_F03', resultSuccess:result.success, resultError:result.success?null:result.error, controlSuccess:control.success, equalNext:result.success&&control.success&&isDeepStrictEqual(result.next,control.next), inputUnchanged:JSON.stringify(state)===before};
`;
  const esbuild = createRequire(path.join(wt, 'package.json'))('esbuild');
  const output = path.join(__dirname, 'main-s-f03-bundle.mjs');
  await esbuild.build({ stdin: { contents: entry, loader: 'ts', resolveDir: path.join(wt, 'packages/simulation/src/__tests__') }, bundle: true, platform: 'node', format: 'esm', outfile: output, logLevel: 'error', plugins: [{ name: 'main-git-objects', setup(build) {
    build.onLoad({ filter: /\.ts$/ }, args => {
      const relative = path.relative(wt, args.path).replaceAll('\\', '/');
      if (!modules.has(relative)) return;
      return { contents: git(['show', base + ':' + relative]), loader: 'ts', resolveDir: path.dirname(args.path) };
    });
  } }] });
  const { evidence } = await import(require('node:url').pathToFileURL(output).href);
  const packet = { base, tree: git(['rev-parse', base + '^{tree}']).trim(), method: 'S_F03 report fixture, five product modules loaded from main Git objects; no checkout mutation', ...evidence };
  fs.writeFileSync(path.join(__dirname, 'main-s-f03.json'), JSON.stringify(packet, null, 2) + '\n');
  console.log(JSON.stringify(packet, null, 2));
  if (evidence.resultSuccess || evidence.resultError?.code !== 'EXECUTION_ERROR' || !evidence.controlSuccess || !evidence.inputUnchanged) throw Error('HOLD: main comparison did not reproduce TASK-49');
  console.log('S_F03 ASSERTION FAILED ON MAIN: shared state refuses; JSON round-trip succeeds. Expected RED exit 1.');
  process.exitCode = 1;
}
main().catch(error => { console.error(error); process.exitCode = 2; });
