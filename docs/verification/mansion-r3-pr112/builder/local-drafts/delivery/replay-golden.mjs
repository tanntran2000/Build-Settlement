import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire, registerHooks } from 'node:module';
import { resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const [source, workspace, output, mode = 'ship'] = process.argv.slice(2);
assert(source && workspace && output && ['ship', 'penalty-off', 'needs-off'].includes(mode));
const root = pathToFileURL(resolve(source) + sep);
const ts = createRequire(resolve(workspace, 'package.json'))('typescript');
registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith('@haven/')) {
      const [, name, ...rest] = specifier.split('/');
      const entry = rest.join('/') === 'testing/npcs' ? '__tests__/helpers/npcs.ts' : 'index.ts';
      return next(new URL('packages/' + name + '/src/' + entry, root).href, context);
    }
    if (specifier.startsWith('.') && specifier.endsWith('.js') && context.parentURL?.endsWith('.ts')) {
      const candidate = new URL(specifier.slice(0, -3) + '.ts', context.parentURL);
      if (existsSync(candidate)) return next(candidate.href, context);
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    if (url.startsWith(root.href) && url.endsWith('.ts')) {
      const fileName = fileURLToPath(url);
      const { outputText } = ts.transpileModule(readFileSync(fileName, 'utf8'), {
        compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
        fileName,
      });
      return { format: 'module', source: outputText, shortCircuit: true };
    }
    if (mode !== 'ship' && url === new URL('packages/core/src/data/mansion.json', root).href) {
      const data = JSON.parse(readFileSync(new URL(url), 'utf8'));
      data.stressPenaltyMax = 0;
      if (mode === 'needs-off') {
        data.arousalPerWeek = 0;
        data.arousalStressMax = 0;
        for (const term of ['stressPerShortfall', 'stressReliefPerPoint', 'arousalPerLust', 'comfortShortStress', 'lightRoleStressRelief', 'tavernStressRelief']) data.calibration[term] = 0;
        for (const room of Object.values(data.roomTypes)) {
          for (const effect of room.effects) if (effect.kind === 'playerStressRelief' || effect.kind === 'playerArousalRelief') effect.amount = 0;
        }
      }
      return { format: 'json', source: JSON.stringify(data), shortCircuit: true };
    }
    return next(url, context);
  },
});

const path = 'packages/simulation/src/__tests__/fixtures/make-catalog-golden.ts';
assert.notEqual(process.env.GENERATE_CATALOG_GOLDEN, '1', 'Run only the unchanged generator function.');
const { CATALOG_SEEDS, runCatalogScenario } = await import(new URL(path, root).href);
const entries = CATALOG_SEEDS.map(runCatalogScenario);
const bytes = JSON.stringify(entries, null, 2) + '\n';
writeFileSync(output, bytes, { encoding: 'utf8', flag: 'wx' });
console.log(JSON.stringify({ mode, source, output, sha256: createHash('sha256').update(bytes).digest('hex'), entries: entries.map(({ seed, weeks, crimeEvents, crisisReports, outsideReports }) => ({ seed, weeks, crimeEvents, crisisReports, outsideReports })) }));

