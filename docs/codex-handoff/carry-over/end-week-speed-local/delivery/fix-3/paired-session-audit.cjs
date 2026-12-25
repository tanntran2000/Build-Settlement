const fs = require('node:fs'), path = require('node:path'), { spawnSync } = require('node:child_process'), { createRequire } = require('node:module');
const wt = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1', base = '49a294090c3bef92bfc2778b3f812ea4ab4c9601';
const modules = new Set(['packages/core/src/domain/canonical-state.ts', 'packages/simulation/src/world-npc.ts', 'packages/simulation/src/world-npc-apply.ts']);
function git(args) { const r = spawnSync('git', args, { cwd: wt, shell: false, encoding: 'utf8' }); if (r.status !== 0) throw Error('HOLD: Git-object read failed'); return r.stdout.trim(); }
const entry = `
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { town } from './acquisition-fixture.js';
export function probe() {
  const target = town(), alternatePlayer = structuredClone(target.player);
  alternatePlayer.purse.moneyMilli += 1000;
  const expectedMoney = target.player.purse.moneyMilli, before = JSON.stringify(target);
  let playerDescriptors = 0, ownKeyReads = 0;
  const session = new Proxy(target, {
    ownKeys(t) { ownKeyReads++; return Reflect.ownKeys(t); },
    getOwnPropertyDescriptor(t, key) {
      if (key === 'player') playerDescriptors++;
      return Reflect.getOwnPropertyDescriptor(t, key);
    },
    get(t, key, receiver) {
      return key === 'player' && playerDescriptors === 1 ? alternatePlayer : Reflect.get(t, key, receiver);
    },
  });
  const result = executeCharacterLifeCommand(session, {
    type: 'SET_WORKERS', tileId: 'field-1', workers: 1, expectedRevision: target.city.revision,
  });
  return { success: result.success, error: result.success ? null : result.error, playerDescriptors, ownKeyReads,
    expectedMoneyMilli: expectedMoney, alternateMoneyMilli: alternatePlayer.purse.moneyMilli,
    nextMoneyMilli: result.success ? result.next.player.purse.moneyMilli : null,
    targetUnchanged: JSON.stringify(target) === before,
    nextWorkers: result.success ? result.next.city.tiles.find(t => t.id === 'field-1')?.building?.workers : null,
    nextRevision: result.success ? result.next.city.revision : null,
    keysAndDescriptors: 'ownKeys and descriptors always return Reflect answers unchanged; only the later player get differs with descriptor count' };
}
`;
async function main() {
  const esbuild = createRequire(path.join(wt, 'package.json'))('esbuild'), rows = {};
  for (const version of ['main', 'head']) {
    const build = await esbuild.build({ stdin: { contents: entry, loader: 'ts', resolveDir: path.join(wt, 'packages/simulation/src/__tests__') }, bundle: true, platform: 'node', format: 'esm', write: false, logLevel: 'error', plugins: version === 'main' ? [{ name: 'main-git-objects', setup(build) {
      build.onLoad({ filter: /\.ts$/ }, args => {
        const relative = path.relative(wt, args.path).replaceAll('\\', '/');
        if (modules.has(relative)) return { contents: git(['show', base + ':' + relative]), loader: 'ts', resolveDir: path.dirname(args.path) };
      });
    } }] : [] });
    const imported = await import('data:text/javascript;base64,' + Buffer.from(build.outputFiles[0].text).toString('base64'));
    rows[version] = imported.probe();
  }
  const realCase = rows.main.success && rows.head.success && rows.main.targetUnchanged && rows.head.targetUnchanged && rows.main.nextMoneyMilli === rows.main.expectedMoneyMilli && rows.head.nextMoneyMilli === rows.head.expectedMoneyMilli + 1000;
  const packet = { base, baseTree: git(['rev-parse', base + '^{tree}']), head: git(['rev-parse', 'HEAD']), tree: git(['rev-parse', 'HEAD^{tree}']), method: 'Read-only paired in-memory bundles: main substitutes all three PR product modules from Git objects; no checkout or product-source mutation. Both runs use the same fresh fixture and Proxy.', rows, realCaseOutsideAllowedFiles: realCase, location: ['packages/core/src/character/validate.ts:123-134', 'packages/core/src/character/validate.ts:137-145', 'packages/simulation/src/character-life-command.ts:32', 'packages/simulation/src/character-life-command.ts:120-121'] };
  fs.writeFileSync(path.join(__dirname, 'paired-session-audit.json'), JSON.stringify(packet, null, 2) + '\n');
  console.log(JSON.stringify(packet, null, 2));
  if (!realCase) throw Error('Paired probe did not establish the candidate case');
}
main().catch(error => { console.error(error); process.exitCode = 1; });
