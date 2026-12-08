// P7-C C1 tick evidence (plan 71af311, Correction 1 item 7; Claude Tester).
// End Week time for 100 NPCs at one exact commit: median and max per tick, the cold first tick reported apart,
// raw samples kept. Report-only: a tick over 50 ms is a HOLD for the owner, decided by Claude from summary.json.
// Loads the commit's TypeScript sources straight from git (no checkout), like r026-measure.mjs.
// Main:  node p7c-c1-tick.mjs <worktree> <commit> <fixturesDir> <outDir> [--smoke]
// Child: node p7c-c1-tick.mjs --first <worktree> <commit> <fixturesDir> <difficulty> <scenario>
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire, registerHooks } from 'node:module';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const first = process.argv[2] === '--first';
const args = process.argv.slice(first ? 3 : 2).filter(a => !a.startsWith('--'));
const smoke = process.argv.includes('--smoke');
const worktree = resolve(args[0]), commit = args[1], fixturesDir = resolve(args[2]);
const git = (...a) => execFileSync('git', a, { cwd: worktree, encoding: 'utf8', maxBuffer: 64e6 });
const sha = v => createHash('sha256').update(v).digest('hex');
const ts = createRequire(resolve(worktree, 'package.json'))('typescript');
const root = `file:///C:/p7c-git/${commit}/`;
const tree = new Set(git('ls-tree', '-r', '--name-only', commit, 'packages').split('\n'));

registerHooks({
  resolve(specifier, context, next) {
    const parent = context.parentURL ?? '';
    if (specifier.startsWith(root)) return { url: specifier, shortCircuit: true };
    if (!parent.startsWith(root)) return next(specifier, context);
    if (specifier.startsWith('@haven/')) return { url: `${root}packages/${specifier.split('/')[1]}/src/index.ts`, shortCircuit: true };
    if (specifier.startsWith('.')) {
      const url = new URL(specifier, parent), path = decodeURIComponent(url.href.slice(root.length));
      if (path.endsWith('.js') && tree.has(path.slice(0, -3) + '.ts')) url.pathname = url.pathname.slice(0, -3) + '.ts';
      return { url: url.href, shortCircuit: true };
    }
    const pkg = decodeURIComponent(parent.slice(root.length)).split('/').slice(0, 2).join('/');
    return next(specifier, { ...context, parentURL: pathToFileURL(resolve(worktree, pkg, 'package.json')).href });
  },
  load(url, context, next) {
    if (!url.startsWith(root)) return next(url, context);
    const path = decodeURIComponent(url.slice(root.length)), source = git('show', `${commit}:${path}`);
    if (path.endsWith('.json')) return { format: 'json', source, shortCircuit: true };
    const { outputText } = ts.transpileModule(source, { fileName: path,
      compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } });
    return { format: 'module', source: outputText, shortCircuit: true };
  },
});

const fixtureHashes = { normal: 'b6bf70db416d67c1eb6f1b6240ce49b45760273bdb19a5ed6df01cec0a04094f', easy: 'a89defdce79b20884ea09c7b3158374bbb050869fbf99a9171e024e8cbc087b7' };
const sim = await import(root + 'packages/simulation/src/character-life-command.ts');
const save = await import(root + 'packages/persistence/src/index.ts');
const run = (s, cmd) => sim.executeCharacterLifeCommand(s, { expectedRevision: s.city.revision, ...cmd });
const must = (s, cmd) => { const r = run(s, cmd); assert(r.success, `${cmd.type}: ${JSON.stringify(r.error)}`); return r; };

function fixture(difficulty) {
  const bytes = readFileSync(resolve(fixturesDir, `${difficulty}-full-mansion-v15.json`));
  assert.equal(sha(bytes), fixtureHashes[difficulty]);
  const parsed = save.deserializeCharacterLifeSave(bytes.toString('utf8'));   // real v15 -> current upgrade
  assert(parsed.success, JSON.stringify(parsed.error));
  assert.equal(parsed.state.npcs.length, 100);
  return parsed.state;
}
// 'plain': End Week as loaded. 'actions': the Player first spends all 5 action points on Talk (5 NPCs),
// so End Week also closes a full interaction log.
function prepared(difficulty, scenario) {
  let s = fixture(difficulty);
  if (scenario === 'actions') for (let i = 0; i < 5; i++) s = must(s, { type: 'NPC_ACTION', npcId: s.npcs[i].character.id, action: 'talk' }).next;
  return s;
}
const endWeek = s => ({ type: 'END_WEEK', expectedWeek: s.city.world.week });
function timed(state) {
  const input = structuredClone(state);
  const t = process.hrtime.bigint();
  const result = run(input, endWeek(input));
  const ms = Number(process.hrtime.bigint() - t) / 1e6;
  assert(result.success && result.report, JSON.stringify(result.error));
  return { ms, hash: sha(JSON.stringify(result)), result };
}
const q = (s, f) => [...s].sort((a, b) => a - b)[Math.ceil(s.length * f) - 1];
const stats = s => ({ n: s.length, median: q(s, 0.5), p95: q(s, 0.95), min: Math.min(...s), max: Math.max(...s), over50: s.filter(x => x > 50).length });

if (first) {
  const { ms, hash } = timed(prepared(args[3], args[4]));
  console.log(JSON.stringify({ difficulty: args[3], scenario: args[4], firstMs: ms, hash }));
  process.exit(0);
}

const outDir = resolve(args[3]);
mkdirSync(outDir, { recursive: true });
const N = smoke ? { warm: 3, samples: 5, firsts: 1, weeks: 3 } : { warm: 30, samples: 200, firsts: 10, weeks: 60 };
const summary = { commit, tree: git('rev-parse', `${commit}^{tree}`).trim(), node: process.version, runs: N, utcStart: new Date().toISOString(), cases: {} };
const raw = [];
const script = fileURLToPath(import.meta.url);
for (const difficulty of ['normal', 'easy']) {
  for (const scenario of (process.env.TICK_SCENARIOS ?? 'plain,actions').split(',')) {
    const state = prepared(difficulty, scenario), key = `${difficulty}/${scenario}`;
    const hash = timed(state).hash;
    for (let i = 0; i < N.warm; i++) assert.equal(timed(state).hash, hash, `${key}: End Week not deterministic`);
    const samples = [];
    for (let i = 0; i < N.samples; i++) { const t = timed(state); assert.equal(t.hash, hash); samples.push(t.ms); }
    const firsts = [];
    for (let i = 0; i < N.firsts; i++) {
      const out = execFileSync(process.execPath, [script, '--first', worktree, commit, fixturesDir, difficulty, scenario], { encoding: 'utf8', maxBuffer: 1e6 });
      const row = JSON.parse(out.trim().split('\n').pop());
      assert.equal(row.hash, hash, `${key}: first End Week result differs`);
      firsts.push(row.firstMs);
    }
    raw.push({ key, kind: 'same-state', samples }, { key, kind: 'cold-first', samples: firsts });
    summary.cases[key] = { resultSha256: hash, sameState: stats(samples), coldFirst: stats(firsts) };
  }
  // A 60-week chain: each tick runs on the state the previous week left, with 5 Talks before each End Week.
  let s = fixture(difficulty);
  const chain = [], stop = { weeks: 0, reason: 'completed' };
  for (let w = 0; w < N.weeks; w++) {
    const card = s.city.society?.pendingCard;
    if (card) s = must(s, { type: 'CHOOSE_CARD_OPTION', cardId: card.id, option: 'pay' }).next;
    if (s.player.purse?.robbery) s = must(s, { type: 'ANSWER_ROBBERY', option: 'pay' }).next;
    for (let i = 0; i < 5 && s.npcs.length; i++) { const r = run(s, { type: 'NPC_ACTION', npcId: s.npcs[i % s.npcs.length].character.id, action: 'talk' }); if (r.success) s = r.next; }
    const input = structuredClone(s), t = process.hrtime.bigint();
    const r = run(input, endWeek(input));
    const ms = Number(process.hrtime.bigint() - t) / 1e6;
    if (!r.success) { stop.reason = `END_WEEK ${r.error.code} at week ${s.city.world.week}`; break; }
    chain.push({ week: s.city.world.week, npcs: s.npcs.length, ms });
    const n = run(r.next, { type: 'NEXT_WEEK' });
    if (!n.success) { stop.reason = `NEXT_WEEK ${n.error.code} at week ${r.next.city.world.week}`; stop.weeks = chain.length; break; }
    s = n.next; stop.weeks = chain.length;
  }
  raw.push({ key: `${difficulty}/chain`, kind: 'chain', samples: chain });
  summary.cases[`${difficulty}/chain`] = { stop, minNpcs: Math.min(...chain.map(c => c.npcs)), perTick: stats(chain.map(c => c.ms)) };
}
summary.utcEnd = new Date().toISOString();
summary.anyTickOver50 = Object.values(summary.cases).some(c => (c.sameState?.over50 ?? 0) + (c.coldFirst?.over50 ?? 0) + (c.perTick?.over50 ?? 0) > 0);
summary.anyMedianOver50 = Object.values(summary.cases).some(c => (c.sameState?.median ?? 0) > 50 || (c.perTick?.median ?? 0) > 50);
writeFileSync(resolve(outDir, 'raw.ndjson'), raw.map(r => JSON.stringify(r)).join('\n') + '\n');
writeFileSync(resolve(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
for (const [k, v] of Object.entries(summary.cases)) {
  const m = v.sameState ?? v.perTick;
  console.log(`${k}: median ${m.median.toFixed(2)} ms, p95 ${m.p95.toFixed(2)}, max ${m.max.toFixed(2)}, over50 ${m.over50}/${m.n}` +
    (v.coldFirst ? `; cold first median ${v.coldFirst.median.toFixed(2)} max ${v.coldFirst.max.toFixed(2)}` : `; ${v.stop.weeks} weeks, ${v.stop.reason}`));
}
console.log(`anyMedianOver50=${summary.anyMedianOver50} anyTickOver50=${summary.anyTickOver50}`);
