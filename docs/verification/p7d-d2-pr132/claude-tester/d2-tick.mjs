// P7-D D2 tick budget, v2 (plan LAW-03; Correction 17 Decision 5: "the 50 ms tick budget is measured, and a miss is a HOLD").
// Claude Tester. v1 could not run: the R-026 100-NPC save fixtures are no longer on disk. v2 builds the 100 NPCs
// with the repo's own test helpers (town/populate from simulation/src/__tests__/acquisition-fixture.ts), the same homes as the
// "100 NPCs across 60 weeks" unit test (30 Mansion, 50 + 20 Retainers' Hall), loaded from git at each commit.
// Rule, fixed before the first run:
//   at two states — S1 = the first End Week of the populated town (no bonds yet) and S12 = after 12 End Weeks (bonds built) —
//   the HEAD End Week median over 200 timed runs (after 32 warm-ups) is < 50 ms.
//   Every run on the same input gives the same result hash (determinism). Base S1 median is context only.
// Usage: node d2-tick.mjs <worktree> <base> <head> <outDir>
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { createRequire, registerHooks } from 'node:module';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [worktreeArg, base, head, outArg] = process.argv.slice(2);
const worktree = resolve(worktreeArg), outDir = resolve(outArg), commits = [base, head];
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
    if (specifier === '@haven/core/testing/npcs') return { url: `${root}packages/core/src/__tests__/helpers/npcs.ts`, shortCircuit: true };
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

const api = async c => ({ sim: await import(rootOf(c) + 'packages/simulation/src/character-life-command.ts'),
  fx: await import(rootOf(c) + 'packages/simulation/src/__tests__/acquisition-fixture.ts') });
function ok(x, s, type, fields = {}) {
  const r = x.sim.executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields });
  assert(r.success, `${type}: ${JSON.stringify(r.error)}`);
  return r;
}
function town100(x) {
  const s = x.fx.town();
  x.fx.populate(s, [...Array(30).fill('estate-1'), ...Array(50).fill('estate-2'), ...Array(20).fill('house-5')]);
  for (const npc of s.npcs) {
    npc.household.contract.weeksLeft = 1000;
    npc.character.relationshipToPlayer.affection = 50;
    npc.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
  }
  Object.assign(x.fx.stock(s), { gold: 1e9, food: 1e6, wheat: 1e6, wood: 1e6, iron: 1e6 });
  s.city.society.order = { security: 100, crime: 0, authority: 100 };
  s.city.society.corruption = 0; s.city.society.desperation = 0; s.city.society.tension = 0;
  assert.equal(s.npcs.length, 100);
  return s;
}
const endWeek = s => ({ type: 'END_WEEK', expectedRevision: s.city.revision, expectedWeek: s.city.world.week });
function run(x, state) {
  const input = structuredClone(state);
  const t = process.hrtime.bigint();
  const result = x.sim.executeCharacterLifeCommand(input, endWeek(input));
  const ms = Number(process.hrtime.bigint() - t) / 1e6;
  assert(result.success && result.report, JSON.stringify(result.error));
  return { ms, hash: sha(JSON.stringify(result)), next: result.next };
}
function nextWeek(x, s) {
  s = ok(x, s, 'NEXT_WEEK').next;
  const card = s.city.society.pendingCard;
  if (card) s = ok(x, s, 'CHOOSE_CARD_OPTION', { cardId: card.id, option: 'pay' }).next;
  if (s.player.purse?.robbery) s = ok(x, s, 'ANSWER_ROBBERY', { option: 'pay' }).next;
  return s;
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
const summary = { base, head, node: process.version, rule: 'head median < 50 ms at S1 and S12', utcStart: new Date().toISOString() };
const s1 = town100(B);
let s = s1; const bondsPerWeek = [];
for (let w = 0; w < 11; w++) { s = run(B, s).next; bondsPerWeek.push(s.bonds.length); s = nextWeek(B, s); }
assert.equal(s.npcs.length, 100);
const degree = s.bonds.flatMap(b => [b.a, b.b]).reduce((m, id) => (m[id] = (m[id] ?? 0) + 1, m), {});
const headS1 = measure(B, s1), headS12 = measure(B, s), baseS1 = measure(A, town100(A));
Object.assign(summary, { bondsPerWeek, bondsAtS12: s.bonds.length, maxBondsPerNpcAtS12: Math.max(0, ...Object.values(degree)), headS1, headS12, baseS1context: baseS1 });
console.log(`head S1 median ${headS1.median.toFixed(2)} p95 ${headS1.p95.toFixed(2)} ms; head S12 median ${headS12.median.toFixed(2)} p95 ${headS12.p95.toFixed(2)} ms ` +
  `(bonds ${s.bonds.length}, max/NPC ${summary.maxBondsPerNpcAtS12}); base S1 median ${baseS1.median.toFixed(2)} ms`);
summary.utcEnd = new Date().toISOString();
summary.met = headS1.median < 50 && headS12.median < 50;
writeFileSync(resolve(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
console.log(`TICK BUDGET ${summary.met ? 'MET' : 'NOT MET'}`);
process.exit(summary.met ? 0 : 1);
