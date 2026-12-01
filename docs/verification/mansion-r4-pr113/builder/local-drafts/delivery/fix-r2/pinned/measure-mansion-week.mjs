import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire, registerHooks } from 'node:module';
import { resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { stats, compare } from './f3-rule.mjs';
import { instrumentMansionSource } from './instrument-mansion.mjs';

const [baseDir, headDir, outputDir] = process.argv.slice(2, 5).map(path => resolve(path));
const instrument = process.argv.includes('--instrument');
const verifySetup = process.argv.includes('--verify-setup');
const roots = [baseDir, headDir].map(root => pathToFileURL(root + sep).href);
const base = '3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9';
const ts = createRequire(resolve(headDir, 'package.json'))('typescript');
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const jsonHash = value => sha(JSON.stringify(value));
const git = (...args) => execFileSync('git', args, { cwd: headDir, encoding: 'utf8' }).trim();

// Base is an immutable Git-backed module namespace, never another checkout.
const basePaths = new Set(git('ls-tree', '-r', '--name-only', base, 'packages').split('\n'));
const baseSources = new Map();
const baseSource = path => {
  if (!baseSources.has(path)) baseSources.set(path, execFileSync('git', ['show', base + ':' + path], { cwd: headDir, encoding: 'utf8', maxBuffer: 16000000 }));
  return baseSources.get(path);
};
registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith(roots[0])) return { url: specifier, shortCircuit: true };
    const root = roots.find(url => context.parentURL?.startsWith(url)) ?? roots[1];
    if (specifier.startsWith('@haven/')) {
      const [, workspace] = specifier.split('/');
      return { url: new URL('packages/' + workspace + '/src/index.ts', root).href, shortCircuit: true };
    }
    if (specifier.startsWith('.') && context.parentURL?.startsWith(roots[0])) {
      const candidate = new URL(specifier, context.parentURL);
      const path = decodeURIComponent(candidate.href.slice(roots[0].length));
      if (path.endsWith('.js') && basePaths.has(path.slice(0, -3) + '.ts')) candidate.pathname = candidate.pathname.slice(0, -3) + '.ts';
      return { url: candidate.href, shortCircuit: true };
    }
    if (specifier.startsWith('.') && specifier.endsWith('.js') && context.parentURL?.endsWith('.ts')) {
      const candidate = new URL(specifier.slice(0, -3) + '.ts', context.parentURL);
      if (existsSync(candidate)) return next(candidate.href, context);
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    const isBase = url.startsWith(roots[0]);
    if (isBase && url.endsWith('.json')) return { format: 'json', source: baseSource(decodeURIComponent(url.slice(roots[0].length))), shortCircuit: true };
    if (!url.startsWith('file:') || !url.endsWith('.ts')) return next(url, context);
    const source = isBase ? baseSource(decodeURIComponent(url.slice(roots[0].length))) : readFileSync(new URL(url), 'utf8');
    const code = instrument && url.startsWith(roots[1]) ? instrumentMansionSource(url, source.replaceAll('\r\n', '\n')) : source;
    const { outputText } = ts.transpileModule(code, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext }, fileName: url });
    return { format: 'module', source: outputText, shortCircuit: true };
  },
});

const head = git('rev-parse', 'HEAD');
const headTree = git('rev-parse', 'HEAD^{tree}');
const baseTree = git('rev-parse', base + '^{tree}');
assert.equal(git('status', '--porcelain'), '');
mkdirSync(outputDir, { recursive: true });
const save = (name, value) => writeFileSync(resolve(outputDir, name), JSON.stringify(value, null, 2) + '\n');
const from = (branch, file) => import(new URL('packages/' + file, roots[branch]).href);
const [apiA, apiB] = await Promise.all([0, 1].map(index => from(index, 'simulation/src/character-life-command.ts')));
const [saveA, saveB] = await Promise.all([0, 1].map(index => from(index, 'persistence/src/index.ts')));
const core = await from(1, 'core/src/index.ts');
const { runMansionWeek } = await from(1, 'simulation/src/mansion-week.ts');

const fixtureHashes = {
  normal: 'b6bf70db416d67c1eb6f1b6240ce49b45760273bdb19a5ed6df01cec0a04094f',
  easy: 'a89defdce79b20884ea09c7b3158374bbb050869fbf99a9171e024e8cbc087b7',
};

function fixture(difficulty) {
  const bytes = readFileSync(new URL('fixtures/' + difficulty + '-full-mansion-v15.json', import.meta.url));
  const fixtureSha256 = sha(bytes);
  assert.equal(fixtureSha256, fixtureHashes[difficulty]);
  const encoded = bytes.toString('utf8');
  const parsedA = saveA.deserializeCharacterLifeSave(encoded);
  const parsedB = saveB.deserializeCharacterLifeSave(encoded);
  assert(parsedA.success, JSON.stringify(parsedA));
  assert(parsedB.success, JSON.stringify(parsedB));
  assert.deepEqual(parsedA.state, parsedB.state);
  assert.deepEqual(saveA.serializeCharacterLifeSave(parsedA.state), { success: true, text: encoded });
  assert.deepEqual(saveB.serializeCharacterLifeSave(parsedB.state), { success: true, text: encoded });
  const { state } = parsedB;
  assert.equal(state.city.society.difficulty, difficulty);
  assert.equal(state.npcs.length, 100);
  const mansion = state.npcs.filter(npc => npc.household.home === 'estate-1');
  assert.equal(mansion.length, 30);
  assert.deepEqual([...new Set(mansion.map(npc => npc.household.role))].sort(), [...core.MANSION_ROLES].sort());
  const { rooms } = state.city.society.mansion;
  assert.deepEqual([...new Set(rooms.map(room => room.typeId))].sort(), Object.keys(core.MANSION_CATALOG.roomTypes).sort());
  for (const room of rooms) {
    const slots = room.furniture.filter(id => !core.MANSION_CATALOG.furniture[id].addsBed).length;
    assert.equal(slots, core.MANSION_CATALOG.roomTypes[room.typeId].furnitureSlots[room.level - 1]);
  }
  return { difficulty, state, fixtureSha256 };
}

function dispatch(api, state) {
  const result = api.executeCharacterLifeCommand(state, {
    type: 'END_WEEK', expectedRevision: state.city.revision, expectedWeek: state.city.world.week,
  });
  if (!result.success || !result.report) throw Error(JSON.stringify(result));
  return result;
}

function sample(api, state, hash) {
  const input = structuredClone(state);
  const start = process.hrtime.bigint();
  const result = dispatch(api, input);
  const ms = Number(process.hrtime.bigint() - start) / 1e6;
  assert.equal(jsonHash(result), hash);
  return ms;
}

const difficulties = ['normal', 'easy'];
const blockCount = 16, dispatchesPerSidePerBlock = 24;
const paired = [], isolated = [], outside = [], raw = [];

function isolatedSamples(state, after) {
  const npcs = structuredClone(after.next.npcs);
  const player = structuredClone(state.player);
  const charge = { terms: core.mansionTerms(state), paid: after.report.mansion.upkeepPaid };
  const playerBefore = structuredClone(player);
  const resetRows = npcs.map(npc => ({ npc, before: structuredClone(npc) }));
  const reset = () => {
    for (const { npc, before } of resetRows) {
      Object.assign(npc.character.skills, before.character.skills);
      Object.assign(npc.character.emotions, before.character.emotions);
      Object.assign(npc.character.needs, before.character.needs);
      Object.assign(npc.character.relationshipToPlayer, before.character.relationshipToPlayer);
      npc.life.stress = before.life.stress;
      npc.life.mind = before.life.mind;
      for (const part of Object.keys(before.life.sexExp)) Object.assign(npc.life.sexExp[part], before.life.sexExp[part]);
      npc.household.obedience = before.household.obedience;
      npc.household.training = before.household.training;
    }
    player.needs = playerBefore.needs;
    Object.assign(player.character.skills, playerBefore.character.skills);
    Object.assign(player.character.emotions, playerBefore.character.emotions);
    Object.assign(player.character.needs, playerBefore.character.needs);
    player.character.health = playerBefore.character.health;
  };
  const run = () => runMansionWeek(npcs, player, state.city.world.week, charge);
  const beforeHash = jsonHash({ npcs, player });
  const expected = run();
  const expectedHash = jsonHash({ npcs, player });
  if (verifySetup) {
    reset();
    assert.equal(jsonHash({ npcs, player }), beforeHash);
    assert.deepEqual(run(), expected);
    assert.equal(jsonHash({ npcs, player }), expectedHash);
    return [];
  }
  for (let i = 0; i < 16000; i++) { reset(); run(); }
  assert.equal(jsonHash({ npcs, player }), expectedHash);
  const samples = Array.from({ length: 20000 }, () => {
    reset();
    const start = process.hrtime.bigint();
    const report = run();
    const ns = Number(process.hrtime.bigint() - start);
    assert.deepEqual(report, expected);
    return ns;
  });
  assert.equal(jsonHash({ npcs, player }), expectedHash);
  return samples;
}

function outsideSamples(state, rebuilt) {
  const scenario = structuredClone(state);
  if (rebuilt) {
    const former = scenario.npcs[30].household;
    former.contract.weeksLeft = 0;
    former.notice = 'renewal';
    assert.equal(saveB.serializeCharacterLifeSave(scenario).success, true);
  }
  let hash;
  const samples = [];
  for (let i = 0; i < (verifySetup ? 1 : 256); i++) {
    globalThis.mansionTimings = { earlyFunding: 0 };
    const result = dispatch(apiB, structuredClone(scenario));
    assert.equal(result.next.npcs.length, rebuilt ? 99 : 100);
    hash ??= jsonHash(result);
    assert.equal(jsonHash(result), hash);
    const row = globalThis.mansionTimings;
    assert.equal(row.rebuilt, rebuilt);
    for (const key of ['openingQuote', 'earlyFunding', 'b1Receipt', 'reportAssembly', 'closingTerms', 'crimeResolution', 'itemAndTrainingContext']) {
      assert(Number.isSafeInteger(row[key]), key);
    }
    if (i >= 128) samples.push(row);
  }
  return { samples, hash };
}

for (const { difficulty, state, fixtureSha256 } of difficulties.map(fixture)) {
  if (instrument) {
    for (const rebuilt of [false, true]) {
      const { samples, hash } = outsideSamples(state, rebuilt);
      if (verifySetup) continue;
      const fields = Object.keys(samples[0]).filter(field => field !== 'rebuilt');
      save(difficulty + '-' + (rebuilt ? 'rebuilt' : 'reuse') + '-outside-raw-ns.json', samples);
      outside.push({ difficulty, rebuilt, fixtureSha256, resultSha256: hash,
        ms: Object.fromEntries(fields.map(field => [field, stats(samples.map(row => row[field] / 1e6))])) });
    }
    continue;
  }
  const before = dispatch(apiA, structuredClone(state)), after = dispatch(apiB, structuredClone(state));
  assert.equal(after.report.mansion.upkeepPaid, true);
  if (verifySetup) { isolatedSamples(state, after); continue; }
  const hashA = jsonHash(before), hashB = jsonHash(after);
  save(difficulty + '-paired-representative.json', {
    base: { report: before.report, stateSha256: jsonHash(before.next) },
    head: { report: after.report, stateSha256: jsonHash(after.next) },
  });
  for (let i = 0; i < 32; i++) sample(apiA, state, hashA);
  for (let i = 0; i < 32; i++) sample(apiB, state, hashB);
  const blocks = [];
  for (let block = 0; block < blockCount; block++) {
    const ab = block % 2 === 0;
    const row = { difficulty, fixtureSha256, block: block + 1, order: ab ? 'AB' : 'BA', aa1: [], aa2: [], baseMs: [], headMs: [] };
    const pair = ab ? ['baseMs', 'headMs'] : ['headMs', 'baseMs'];
    const control = ab ? ['aa1', 'aa2'] : ['aa2', 'aa1'];
    for (let rep = 0; rep < dispatchesPerSidePerBlock; rep++) {
      const sides = (rep + Math.floor(block / 2)) % 2 === 0 ? [...control, ...pair] : [...pair, ...control];
      for (const side of sides) row[side].push(side === 'headMs' ? sample(apiB, state, hashB) : sample(apiA, state, hashA));
    }
    blocks.push(row);
    raw.push(row);
  }

  // Predeclared correction 8 item 3, adopted unchanged from f3-rule.mjs:
  // For nearest-rank pooled median and p95, H-B <= min(|A2-A1|, Q87.5(|A/A block shift|)).
  // The Q87.5 signed candidate block shift must also be <= Q87.5(|A/A block shift|).
  // Both statistics must pass on both difficulties. The isolated median limit is 0.05 ms.
  paired.push({ difficulty, fixtureSha256, hashA, hashB, ...compare(blocks) });
  const samples = isolatedSamples(state, after);
  save(difficulty + '-isolated-raw-ns.json', samples);
  const ms = stats(samples.map(ns => ns / 1e6));
  isolated.push({ difficulty, fixtureSha256, ms, thresholdMedianMs: 0.05, met: ms.median <= 0.05 });
}

assert.equal(git('rev-parse', 'HEAD'), head);
assert.equal(git('status', '--porcelain'), '');
const provenance = { utc: new Date().toISOString(), node: process.version, base, baseTree, head, headTree };
if (verifySetup) {
  console.log('Setup verified without benchmark samples: ' + (instrument ? 'instrumentation anchors and scenarios' : 'fixtures, portable codec, End Week, and isolated reset'));
} else if (instrument) {
  save('outside-summary.json', { ...provenance, outside });
  for (const row of outside) console.log(JSON.stringify({ difficulty: row.difficulty, rebuilt: row.rebuilt, ms: row.ms }));
} else {
  writeFileSync(resolve(outputDir, 'raw-paired.ndjson'), raw.map(row => JSON.stringify(row)).join('\n') + '\n');
  save('measurement-summary.json', { ...provenance, blockCount, dispatchesPerSidePerBlock, paired, isolated });
  for (const row of paired) {
    const { difficulty, met, pooled } = row;
    const metrics = Object.fromEntries(Object.entries(row.metrics).map(([metric, { deltas, ...result }]) => [metric, result]));
    console.log(JSON.stringify({ difficulty, met, pooled, metrics }));
  }
  console.log(JSON.stringify({ isolated }));
  if (paired.some(row => !row.met) || isolated.some(row => !row.met)) process.exitCode = 1;
}

