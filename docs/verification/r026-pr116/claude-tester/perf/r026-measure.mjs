// R-026 paired End Week measurement (WP Task 3 Steps 1–2, D7; Claude Tester under correction 2; owner: "Duyệt cách B").
// Loads base and head TypeScript sources straight from git (two independent module graphs, no checkout).
// Main:  node r026-measure.mjs <worktree> <base> <head> <fixturesDir> <outDir> [--smoke]
// Child: node r026-measure.mjs --first <worktree> <commit> <fixturesDir> <difficulty>   (one first End Week, JSON to stdout)
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire, registerHooks } from 'node:module';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { decide, stats } from './r026-rule.mjs';

const first = process.argv[2] === '--first';
const args = process.argv.slice(first ? 3 : 2).filter(a => !a.startsWith('--'));
const smoke = process.argv.includes('--smoke');
const worktree = resolve(args[0]);
const commits = first ? [args[1]] : [args[1], args[2]];
const fixturesDir = resolve(first ? args[2] : args[3]);
const git = (...a) => execFileSync('git', a, { cwd: worktree, encoding: 'utf8', maxBuffer: 64e6 });
const sha = v => createHash('sha256').update(v).digest('hex');
const ts = createRequire(resolve(worktree, 'package.json'))('typescript');
const rootOf = c => `file:///C:/r026-git/${c}/`;
const trees = new Map(commits.map(c => [c, new Set(git('ls-tree', '-r', '--name-only', c, 'packages').split('\n'))]));
const cache = new Map();
const show = (c, p) => { const k = c + ':' + p; if (!cache.has(k)) cache.set(k, git('show', k)); return cache.get(k); };
const owner = url => commits.find(c => url.startsWith(rootOf(c)));

registerHooks({
  resolve(specifier, context, next) {
    const parent = context.parentURL ?? '', c = owner(parent);
    if (owner(specifier)) return { url: specifier, shortCircuit: true };
    if (!c) return next(specifier, context);
    const root = rootOf(c);
    if (specifier.startsWith('@haven/')) return { url: `${root}packages/${specifier.split('/')[1]}/src/index.ts`, shortCircuit: true };
    if (specifier.startsWith('.')) {
      const url = new URL(specifier, parent), path = decodeURIComponent(url.href.slice(root.length));
      if (path.endsWith('.js') && trees.get(c).has(path.slice(0, -3) + '.ts')) url.pathname = url.pathname.slice(0, -3) + '.ts';
      return { url: url.href, shortCircuit: true };
    }
    const pkg = decodeURIComponent(parent.slice(root.length)).split('/').slice(0, 2).join('/');
    return next(specifier, { ...context, parentURL: pathToFileURL(resolve(worktree, pkg, 'package.json')).href });
  },
  load(url, context, next) {
    const c = owner(url);
    if (!c) return next(url, context);
    const path = decodeURIComponent(url.slice(rootOf(c).length));
    if (path.endsWith('.json')) return { format: 'json', source: show(c, path), shortCircuit: true };
    const { outputText } = ts.transpileModule(show(c, path), { fileName: path,
      compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } });
    return { format: 'module', source: outputText, shortCircuit: true };
  },
});

const fixtureHashes = { normal: 'b6bf70db416d67c1eb6f1b6240ce49b45760273bdb19a5ed6df01cec0a04094f', easy: 'a89defdce79b20884ea09c7b3158374bbb050869fbf99a9171e024e8cbc087b7' };
async function api(c) {
  return { sim: await import(rootOf(c) + 'packages/simulation/src/character-life-command.ts'),
    save: await import(rootOf(c) + 'packages/persistence/src/index.ts') };
}
function fixture(apiX, difficulty) {
  const bytes = readFileSync(resolve(fixturesDir, `${difficulty}-full-mansion-v15.json`));
  assert.equal(sha(bytes), fixtureHashes[difficulty]);
  const parsed = apiX.save.deserializeCharacterLifeSave(bytes.toString('utf8'));
  assert(parsed.success, JSON.stringify(parsed.error));
  assert.equal(parsed.state.npcs.length, 100);
  return parsed.state;
}
const endWeek = s => ({ type: 'END_WEEK', expectedRevision: s.city.revision, expectedWeek: s.city.world.week });
function timed(apiX, state) {
  const input = structuredClone(state);
  const t = process.hrtime.bigint();
  const result = apiX.sim.executeCharacterLifeCommand(input, endWeek(input));
  const ms = Number(process.hrtime.bigint() - t) / 1e6;
  assert(result.success && result.report, JSON.stringify(result.error));
  return { ms, hash: sha(JSON.stringify(result)) };
}

if (first) {
  const a = await api(commits[0]);
  const state = fixture(a, args[3]);
  const { ms, hash } = timed(a, state);
  console.log(JSON.stringify({ commit: commits[0], difficulty: args[3], firstMs: ms, hash }));
  process.exit(0);
}

const [base, head] = commits, outDir = resolve(args[4]);
mkdirSync(outDir, { recursive: true });
const save = (n, v) => writeFileSync(resolve(outDir, n), JSON.stringify(v, null, 2) + '\n');
const [A, B] = [await api(base), await api(head)];
const N = smoke ? { warm: 4, blocks: 2, per: 3, pairs: 1 } : { warm: 32, blocks: 16, per: 24, pairs: 10 };
const summary = { base, head, node: process.version, runs: N, utcStart: new Date().toISOString(), difficulties: {} };
const raw = [];
for (const difficulty of ['normal', 'easy']) {
  const state = fixture(B, difficulty);
  assert.deepEqual(fixture(A, difficulty), state);
  // D7(c): the head result is byte-identical to the base result.
  const hashA = timed(A, state).hash, hashB = timed(B, state).hash;
  assert.equal(hashB, hashA, `${difficulty}: head result differs from base`);
  for (let i = 0; i < N.warm; i++) { assert.equal(timed(A, state).hash, hashA); assert.equal(timed(B, state).hash, hashA); }
  const blocks = [];
  for (let block = 0; block < N.blocks; block++) {
    const ab = block % 2 === 0;
    const row = { difficulty, block: block + 1, order: ab ? 'AB' : 'BA', aa1: [], aa2: [], baseMs: [], headMs: [] };
    const pair = ab ? ['baseMs', 'headMs'] : ['headMs', 'baseMs'], control = ab ? ['aa1', 'aa2'] : ['aa2', 'aa1'];
    for (let rep = 0; rep < N.per; rep++) {
      const sides = (rep + Math.floor(block / 2)) % 2 === 0 ? [...control, ...pair] : [...pair, ...control];
      for (const side of sides) {
        const { ms, hash } = timed(side === 'headMs' ? B : A, state);
        assert.equal(hash, hashA);
        row[side].push(ms);
      }
    }
    blocks.push(row); raw.push(row);
  }
  // First End Week in a fresh process (report-only): alternating base/head child processes.
  const script = fileURLToPath(import.meta.url), firsts = [];
  for (let p = 0; p < N.pairs; p++) {
    for (const c of p % 2 === 0 ? [base, head] : [head, base]) {
      const out = execFileSync(process.execPath, [script, '--first', worktree, c, fixturesDir, difficulty], { encoding: 'utf8', maxBuffer: 1e6 });
      const row = JSON.parse(out.trim().split('\n').pop());
      assert.equal(row.hash, hashA);
      firsts.push(row);
    }
  }
  const firstOf = c => firsts.filter(r => r.commit === c).map(r => r.firstMs);
  summary.difficulties[difficulty] = { fixtureSha256: fixtureHashes[difficulty], resultSha256: hashA,
    rule: decide(blocks), firstEndWeek: { base: stats(firstOf(base)), head: stats(firstOf(head)), rows: firsts } };
}
summary.utcEnd = new Date().toISOString();
summary.met = Object.values(summary.difficulties).every(d => d.rule.met);
writeFileSync(resolve(outDir, 'raw-paired.ndjson'), raw.map(r => JSON.stringify(r)).join('\n') + '\n');
save('summary.json', summary);
for (const [d, v] of Object.entries(summary.difficulties)) {
  const r = v.rule;
  console.log(`${d}: base ${r.pooled.baseMs.median.toFixed(2)} ms, head ${r.pooled.headMs.median.toFixed(2)} ms, gain ${r.gainMs.toFixed(2)} ms, noise ${r.noiseMs.toFixed(2)} ms, ` +
    `(a) ${r.a} (b) ${r.b}; p95 base ${r.pooled.baseMs.p95.toFixed(2)} head ${r.pooled.headMs.p95.toFixed(2)}; ` +
    `first End Week median base ${v.firstEndWeek.base.median.toFixed(2)} head ${v.firstEndWeek.head.median.toFixed(2)}`);
}
console.log(`RULE ${summary.met ? 'MET' : 'NOT MET'}`);
process.exit(summary.met ? 0 : 1);
