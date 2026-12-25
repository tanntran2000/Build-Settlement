// Evidence script: full END_WEEK time with 100 NPCs. It never enters the repository.
// Usage: node end-week-timing.mjs <worktree> <output.json>
// The entry below is bundled in memory with the worktree's own esbuild, so no TypeScript loader is needed.
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [worktree, output] = process.argv.slice(2).map(path => resolve(path));
const git = (...args) => execFileSync('git', args, { cwd: worktree, encoding: 'utf8' }).trim();
const entry = `
import { createHash } from 'node:crypto';
import * as core from '@haven/core';
import { serializeCharacterLifeSave } from '@haven/persistence';
import { command, populate, stock, town } from './acquisition-fixture.js';
const NPCS = 100, WARMUPS = 32, SAMPLES = 200;
const sha = (value: unknown) => createHash('sha256').update(JSON.stringify(value)).digest('hex');
function session(label: string) {
  const s = town(42); populate(s, Array.from({ length: NPCS }, (_, i) => i < 50 ? 'estate-2' : 'house-5'));
  Object.assign(stock(s), { gold: 1_000_000_000, food: 1_000_000, wheat: 1_000_000, wood: 1_000_000, iron: 1_000_000 });
  s.city.society!.stocksMilli = { stone: 1_000_000, wool: 1_000_000, cloth: 1_000_000, herbs: 1_000_000 };
  s.player.actions = core.createPlayerActionLog(s.city.world.week, false); s.player.purse.moneyMilli = 1_000_000;
  for (const n of s.npcs) {
    n.household.contract = { weeksLeft: 1000, wageMilli: 1000, unpaidWeeks: 0, stressHits: 0 };
    n.household.notice = null; n.condition = core.freshCondition(); n.interaction = core.createNpcInteraction(); n.ntr = core.emptyNtr();
    const horny = label === 'all-horny-neglected';
    Object.assign(n.character.relationshipToPlayer, { affection: horny ? 60 : 80, attraction: 80, trust: 80, resentment: 0, fear: 0 });
    Object.assign(n.life, { stress: 0, arousal: horny ? 100 : 20 }); n.interaction.weeksNeglected = horny ? 20 : 0;
  }
  if (label === 'fourteen-worn-pieces') for (const n of s.npcs) {
    const items = s.city.society!.items, ids = ['common-weapon-npc', 'common-earrings-npc', 'common-necklace-npc', 'common-ring-npc', 'common-hand-npc', 'common-top-npc', 'common-bottom-npc', 'common-shoes-npc',
      ...(core.ITEM_CATALOG['mouth-gag'] ? ['nipple-barbell', 'bullet-vibrator', 'gem-buttplug', 'mouth-gag', 'satin-panties', 'satin-bra'] : [])];
    items.equipped[n.character.id] = Object.fromEntries(ids.map(defId => [core.ITEM_CATALOG[defId].slot!, { id: items.nextItemId++, defId }]));
  }
  if (!core.isLiveCharacterLifeSessionState(s)) throw Error(label + ': invalid Planning checkpoint');
  const saved = serializeCharacterLifeSave(s); if (!saved.success) throw Error(saved.error.message);
  return s;
}
export function measure() {
  return ['ordinary', 'all-horny-neglected', 'fourteen-worn-pieces'].map(label => {
    const input = session(label), before = sha(input), times: number[] = []; let result = '', strayed: number | null = null;
    for (let i = 0; i < 1 + WARMUPS + SAMPLES; i++) {
      const s = structuredClone(input), start = performance.now(), r = command(s, 'END_WEEK', { expectedWeek: s.city.world.week }), ms = performance.now() - start;
      if (!r.success) throw Error(label + ': ' + r.error.code + ' ' + r.error.message);
      const hash = sha([r.next, r.report]); if (result && result !== hash) throw Error(label + ': result changed between samples'); result = hash;
      strayed = r.next.npcs.filter(n => n.ntr.strayed).length; times.push(ms);
    }
    if (sha(input) !== before) throw Error(label + ': input changed');
    const samples = times.slice(1 + WARMUPS), sorted = [...samples].sort((a, b) => a - b);
    return { label, npcs: input.npcs.length, strayed, cold: times[0], warmups: WARMUPS, count: SAMPLES, median: (sorted[99] + sorted[100]) / 2, p95: sorted[189], max: sorted[199], resultSha256: result, samples };
  });
}
`;
const esbuild = createRequire(join(worktree, 'package.json'))('esbuild');
const file = join(mkdtempSync(join(tmpdir(), 'end-week-timing-')), 'bundle.mjs');
esbuild.buildSync({ stdin: { contents: entry, loader: 'ts', resolveDir: join(worktree, 'packages/simulation/src/__tests__') }, bundle: true, platform: 'node', format: 'esm', outfile: file, logLevel: 'error' });
const { cpus, release, totalmem } = await import('node:os'), utcStart = new Date().toISOString();
const rows = (await import(pathToFileURL(file).href)).measure(), met = rows.every(row => row.median < 50);
writeFileSync(output, JSON.stringify({ head: git('rev-parse', 'HEAD'), tree: git('rev-parse', 'HEAD^{tree}'), status: git('status', '--porcelain'), utcStart, utcEnd: new Date().toISOString(),
  machine: { cpu: cpus()[0].model, logical: cpus().length, memory: totalmem(), os: process.platform + ' ' + release(), node: process.version },
  method: 'Full END_WEEK command on a fresh clone per sample; clone, validation and hashing outside the timer.', capMedianMs: 50, met, rows }, null, 2) + '\n');
for (const { samples, ...row } of rows) console.log(JSON.stringify(row));
console.log('met ' + met); if (!met) process.exitCode = 1;
