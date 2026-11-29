import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire, registerHooks } from 'node:module';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const headDir = process.cwd(), baseDir = headDir;
const root = pathToFileURL(headDir + '/').href;
const ts = createRequire(resolve(headDir, 'package.json'))('typescript');

registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith('@haven/')) {
      const [, workspace, ...subpath] = specifier.split('/');
      const file = subpath.join('/') === 'testing/npcs' ? '__tests__/helpers/npcs.ts' : 'index.ts';
      return next(new URL('packages/' + workspace + '/src/' + file, root).href, context);
    }
    if (specifier.startsWith('.') && specifier.endsWith('.js') && context.parentURL?.endsWith('.ts')) {
      const candidate = new URL(specifier.slice(0, -3) + '.ts', context.parentURL);
      if (existsSync(candidate)) return next(candidate.href, context);
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    if (url.startsWith(root) && url.endsWith('.ts')) {
      const source = ts.transpileModule(readFileSync(new URL(url), 'utf8'), {
        compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
        fileName: url,
      }).outputText;
      return { format: 'module', source, shortCircuit: true };
    }
    return next(url, context);
  },
});



const load = path => import(new URL('packages/' + path, root).href);
const { mansionPlanningEffects } = await load('core/src/index.ts');
const { deserializeCharacterLifeSave, serializeCharacterLifeSave } = await load('persistence/src/index.ts');
const { executeWorldNpcCityCommand } = await load('simulation/src/world-npc.ts');
const { town, stock, succeeded } = await load('simulation/src/__tests__/acquisition-fixture.ts');
const { planningOrderCity, orderRows } = await load('ui/src/society-view.ts');

const initial = town(42);
Object.assign(stock(initial), { wood: 100000, iron: 100000 });
const built = succeeded(initial, 'BUILD', { tileId: 'service-1', typeId: 'town-hall' }).next;
const staffed = succeeded(built, 'SET_WORKERS', { tileId: 'service-1', workers: 1 }).next;
const enacted = succeeded(staffed, 'ENACT_LAW', { lawId: 'curfew', lobby: { free: 'pay' } }).next;
enacted.player.needs.graceEndsWeek = 1;
assert.deepEqual(enacted.city.society.laws.active, ['curfew']);
assert.equal(enacted.city.world.week, 1);
for (const stress of [40, 45, 46, 100]) {
  const input = structuredClone(enacted);
  input.player.character.emotions.stress = stress;
  const written = serializeCharacterLifeSave(input);
  assert(written.success);
  const loaded = deserializeCharacterLifeSave(written.text);
  assert(loaded.success);
  const s = loaded.state;
  const planning = orderRows(planningOrderCity(s), mansionPlanningEffects(s)?.authority);
  const cityOnly = orderRows(s.city);
  const closed = succeeded(s, 'END_WEEK', { expectedWeek: 1 });
  const cityClose = executeWorldNpcCityCommand({ city: s.city, outside: s.outside, npcs: s.npcs },
    { type: 'END_WEEK', expectedWeek: 1, expectedRevision: s.city.revision });
  assert(cityClose.success);
  assert.deepEqual(serializeCharacterLifeSave(s), written);
  console.log(JSON.stringify({ stress, planning, endWeek: closed.report.order.targets,
    cityOnly, cityOnlyEndWeek: cityClose.report.order.targets, laws: cityClose.report.laws.inForce }));
}
