import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire, registerHooks } from 'node:module';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [baseDir, headDir, fixtureDir, outputDir] = process.argv.slice(2, 6).map(p => resolve(p));
const roots = [baseDir, headDir].map(dir => pathToFileURL(dir + '/').href);
const ts = createRequire(resolve(headDir, 'package.json'))('typescript');
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const hash = value => sha(JSON.stringify(value));
const save = (name, value) => writeFileSync(resolve(outputDir, name), JSON.stringify(value) + '\n', 'utf8');
const read = name => readFileSync(resolve(fixtureDir, name), 'utf8');

registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith('@haven/')) {
      const root = roots.find(url => context.parentURL?.startsWith(url));
      assert(root, context.parentURL);
      const [, workspace] = specifier.split('/');
      return next(new URL('packages/' + workspace + '/src/index.ts', root).href, context);
    }
    if (specifier.startsWith('.') && specifier.endsWith('.js') && context.parentURL?.endsWith('.ts')) {
      const candidate = new URL(specifier.slice(0, -3) + '.ts', context.parentURL);
      if (existsSync(candidate)) return next(candidate.href, context);
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    if (roots.some(root => url.startsWith(root)) && url.endsWith('.ts')) {
      const source = ts.transpileModule(readFileSync(new URL(url), 'utf8'), {
        compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
        fileName: url,
      }).outputText;
      return { format: 'module', source, shortCircuit: true };
    }
    return next(url, context);
  },
});

mkdirSync(outputDir, { recursive: true });
const load = (index, path) => import(new URL('packages/' + path, roots[index]).href);

const originalBench = JSON.parse(readFileSync(resolve(fixtureDir, '../measurement-first/measurement-summary.json'), 'utf8'));

function profiledEndWeek(api, state) {
  return api.play(state, { type: 'END_WEEK', expectedRevision: state.city.revision, expectedWeek: state.city.world.week });
}

const core = await Promise.all([0,1].map(index=>load(index, 'core/src/index.ts')));
for (const difficulty of ['normal','easy']) {
  const fixture = read(difficulty + '-full-mansion-v15.json');
  const ref = originalBench.paired.find(row => row.difficulty === difficulty);
  assert.equal(sha(fixture),ref.fixtureSha256);
  const terms = apis.map((api,i) => {
    const parsed = api.read(fixture);
    assert.equal(parsed.success,true);
    const input = parsed.state;
    const result = profiledEndWeek(api,structuredClone(input));
    assert.equal(hash(result),i===0?ref.hashA:ref.hashB);
    const quote = core[i].mansionTerms(input);
    const { report } = result;
    const { world:{week} } = input.city;
    const stress = input.player.character.emotions.stress;
    const tavernTiles = input.city.tiles.filter(t=>t.building?.typeId === 'tavern').map(t=>t.id);
    return { fixtureSha256:sha(fixture), openingWeek:week, reportWeek:report.week, openingStress:stress,
      graceEndsWeek:input.player.needs.graceEndsWeek,
      openingPenalty:i===1?core[i].stressPenalty(input.player.needs,stress,week):null,
      terms:{ ...quote,effectsByRoom:Object.fromEntries(quote.effectsByRoom) }, tavernTiles,
      resultSha256:hash(result), reportMansion:report.mansion };
  });
  save(difficulty+'-mansion-terms.json',{base:terms[0],head:terms[1]});
  console.log(difficulty+': exact opening and report weeks, opening terms, and paid/plain effect values captured.');
}
