// P7-D D2 tick budget (plan LAW-03; Correction 17 Decision 5: "the 50 ms tick budget is measured, and a miss is a HOLD").
// Claude Tester. Rule, fixed before the first run:
//   for normal and easy (100-NPC full-Mansion fixtures, v15 → upgraded on load),
//   at two states — S0 = the loaded save (no bonds yet) and S12 = after 12 End Weeks (bonds built) —
//   the HEAD End Week median over 200 timed runs (after 32 warm-ups) is < 50 ms.
//   Every run on the same input gives the same result hash (determinism). Base S0 median is context only.
// Usage: node d2-tick.mjs <worktree> <base> <head> <fixturesDir> <outDir>
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire, registerHooks } from 'node:module';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [worktree, base, head, fixturesDir, outDir] = process.argv.slice(2).map((a, i) => (i === 0 || i >= 3 ? resolve(a) : a));
const commits = [base, head];
const git = (...a) => execFileSync('git', a, { cwd: worktree, encoding: 'utf8', maxBuffer: 64e6 });
const sha = v => createHash('sha256').update(v).digest('hex');
const ts = createRequire(resolve(worktree, 'package.json'))('typescript');
const rootOf = c => `file:///C:/d2-git/${c}/`;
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
const api = async c => ({ sim: await import(rootOf(c) + 'packages/simulation/src/character-life-command.ts'),
  save: await import(rootOf(c) + 'packages/persistence/src/index.ts') });
function fixture(x, difficulty) {
  const bytes = readFileSync(resolve(fixturesDir, `${difficulty}-full-mansion-v15.json`));
  assert.equal(sha(bytes), fixtureHashes[difficulty]);
  const parsed = x.save.deserializeCharacterLifeSave(bytes.toString('utf8'));
  assert(parsed.success, JSON.stringify(parsed.error));
  assert.equal(parsed.state.npcs.length, 100);
  return parsed.state;
}
const endWeek = s => ({ type: 'END_WEEK', expectedRevision: s.city.revision, expectedWeek: s.city.world.week });
function run(x, state) {
  const input = structuredClone(state);
  const t = process.hrtime.bigint();
  const result = x.sim.executeCharacterLifeCommand(input, endWeek(input));
  const ms = Number(process.hrtime.bigint() - t) / 1e6;
  assert(result.success && result.report, JSON.stringify(result.error));
  return { ms, hash: sha(JSON.stringify(result)), next: result.state };
}
const stats = xs => { const s = [...xs].sort((a, b) => a - b), q = p => s[Math.min(s.length - 1, Math.floor(p * s.length))];
  return { n: s.length, median: (s[(s.length - 1) >> 1] + s[s.length >> 1]) / 2, p95: q(0.95), min: s[0], max: s[s.length - 1] }; };
function measure(x, state, warm = 32, n = 200) {
  const h = run(x, state).hash, ms = [];
  for (let i = 0; i < warm; i++) assert.equal(run(x, state).hash, h);
  for (let i = 0; i < n; i++) { const r = run(x, state); assert.equal(r.hash, h); ms.push(r.ms); }
  return { hash: h, ...stats(ms), raw: ms };
}

mkdirSync(outDir, { recursive: true });
const [A, B] = [await api(base), await api(head)];
const summary = { base, head, node: process.version, rule: 'head median < 50 ms at S0 and S12, normal and easy', utcStart: new Date().toISOString(), cases: {} };
for (const difficulty of ['normal', 'easy']) {
  const s0 = fixture(B, difficulty);
  let s = s0, bondsPerWeek = [];
  for (let w = 0; w < 12; w++) { s = run(B, s).next; bondsPerWeek.push(s.bonds.length); }
  const maxPerNpc = Math.max(0, ...Object.values(s.bonds.flatMap(b => [b.a, b.b])
    .reduce((m, id) => (m[id] = (m[id] ?? 0) + 1, m), {})));
  const headS0 = measure(B, s0), headS12 = measure(B, s), baseS0 = measure(A, fixture(A, difficulty));
  summary.cases[difficulty] = { bondsPerWeek, bondsAtS12: s.bonds.length, maxBondsPerNpcAtS12: maxPerNpc, headS0, headS12, baseS0context: baseS0 };
  console.log(`${difficulty}: head S0 median ${headS0.median.toFixed(2)} p95 ${headS0.p95.toFixed(2)} ms; head S12 median ${headS12.median.toFixed(2)} p95 ${headS12.p95.toFixed(2)} ms (bonds ${s.bonds.length}, max/NPC ${maxPerNpc}); base S0 median ${baseS0.median.toFixed(2)} ms`);
}
summary.utcEnd = new Date().toISOString();
summary.met = Object.values(summary.cases).every(c => c.headS0.median < 50 && c.headS12.median < 50);
writeFileSync(resolve(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
console.log(`TICK BUDGET ${summary.met ? 'MET' : 'NOT MET'}`);
process.exit(summary.met ? 0 : 1);
