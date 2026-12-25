// End Week, 100 NPCs: main and head in turn. node ew-raw.mjs <main bundle> <head bundle> <rounds> <out.json>
import { execFileSync } from 'node:child_process'; import { writeFileSync } from 'node:fs';
const [m, h, rounds, out] = process.argv.slice(2), files = { main: m, head: h }, runs = [];
const med = a => { const s = [...a].sort((x, y) => x - y), k = s.length / 2; return s.length % 2 ? s[k | 0] : (s[k - 1] + s[k]) / 2; };
for (let r = 0; r < +rounds; r++) for (const n of r % 2 ? ['head', 'main'] : ['main', 'head']) runs.push({ version: n, round: r + 1, utc: new Date().toISOString(),
  cases: JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', `const m=await import('file://${files[n]}');console.log(JSON.stringify(m.measure()))`], { encoding: 'utf8', maxBuffer: 1e8 })).map(c => ({ ...c, samples: c.samples.map(x => +x.toFixed(3)) })) });
writeFileSync(out, JSON.stringify(runs));
for (const [i, c] of runs[0].cases.entries()) { const p = v => med(runs.filter(x => x.version === v).flatMap(x => x.cases[i].samples)); console.log(c.label, 'main', p('main').toFixed(2), 'head', p('head').toFixed(2), 'ms, head/main', (p('head') / p('main')).toFixed(3)); }
