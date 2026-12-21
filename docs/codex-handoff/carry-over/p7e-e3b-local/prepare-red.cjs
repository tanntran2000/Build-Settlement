'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const root = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e3b';
const draft = 'C:/Users/ADMIN/.t3/local-drafts/p7e-e3b';
const base = '2fdff2207835a671d79148fab1f1e50530054825';
assert.equal(cp.execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8', windowsHide: true }).trim(), base);
const results = [], sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
function once(text, from, to) { assert.equal(text.split(from).length, 2, 'Expected unique anchor: ' + from); return text.replace(from, to); }
function snippet(name) { return fs.readFileSync(path.join(draft, name), 'utf8').trimEnd() + '\n'; }
function edit(file, change) {
  const target = path.join(root, file), before = fs.readFileSync(target), raw = before.toString('utf8');
  const bom = raw.startsWith('\ufeff'), eol = raw.includes('\r\n') ? '\r\n' : '\n';
  const source = raw.replace(/^\ufeff/, '').replace(/\r\n/g, '\n'), changed = change(source);
  assert.notEqual(changed, source, 'No change: ' + file);
  const after = Buffer.from((bom ? '\ufeff' : '') + changed.trimEnd().replace(/\n/g, eol) + eol);
  fs.writeFileSync(target, after);
  results.push({ file, bom, eol: eol === '\n' ? 'LF' : 'CRLF', beforeSha256: sha(before), afterSha256: sha(after),
    baseBlob: cp.execFileSync('git', ['rev-parse', base + ':' + file], { cwd: root, encoding: 'utf8', windowsHide: true }).trim() });
}
edit('packages/core/src/interaction/__tests__/npc-interaction-data.test.ts', source =>
  once(source, "date: 'You spent time together at the Tavern.'", "date: 'You spent time together at the {venue}.'") + snippet('red-data.ts'));
edit('packages/simulation/src/__tests__/npc-interaction-consent.test.ts', source => once(source,
  "  n.interaction.lastActionWeek[action]=week;",
  `  if (part !== null) {
    const acts = { hand: 'handjob', mouth: 'oral', breast: 'breastPlay', vagina: 'sex', ass: 'anal' };
    const row = n.body[part] ?? { acts: {}, how: { together: 0, cheating: 0, shared: 0 } };
    const extras = part === 'mouth' ? 'swallow' : part === 'vagina' ? 'creampie' : null;
    const expectedActs = [acts[part]];
    if (extras) {
      const draw = core.npcLifeRandom(e.city.world.worldMetadata.worldSeed, 'ntr-extra:' + week + ':' + n.character.id);
      draw(); if (draw() < 0.3) expectedActs.push(extras);
    }
    for (const act of expectedActs) { row.acts[act] = { ...row.acts[act], player: (row.acts[act]?.player ?? 0) + 1 }; row.how.together++; }
    n.body[part] = row;
  }
  n.interaction.lastActionWeek[action]=week;`));
edit('packages/simulation/src/__tests__/npc-interaction-week.test.ts', source => once(source,
  "entry(e,0,'request');expect(a).toStrictEqual(e);",
  "const body=npc(e).body.ass??{acts:{},how:{together:0,cheating:0,shared:0}};body.acts.anal={...body.acts.anal,player:(body.acts.anal?.player??0)+1};body.how.together++;npc(e).body.ass=body;entry(e,0,'request');expect(a).toStrictEqual(e);"));
edit('packages/simulation/src/__tests__/npc-ntr-c14.test.ts', source => once(source,
  "  next.ntr.planned = null; next.ntr.choice = null; expected.player.needs.arousal = 25;",
  "  next.body.hand = { acts: { handjob: { player: 1 } }, how: { together: 1, cheating: 0, shared: 0 } };\n  next.ntr.planned = null; next.ntr.choice = null; expected.player.needs.arousal = 25;"));
edit('packages/simulation/src/__tests__/npc-ntr-hooks.test.ts', source =>
  once(source, "import { expect, it } from 'vitest';", "import { afterEach, beforeEach, expect, it, vi } from 'vitest';") + snippet('red-hooks.ts'));
edit('packages/simulation/src/__tests__/npc-ntr-command.test.ts', source => source + snippet('red-pleas.ts'));
edit('packages/simulation/src/__tests__/guard-bot-self.test.ts', source => source + snippet('red-guard.ts'));
edit('packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts', source =>
  once(once(source, "export const E2B2_BASE = '618a0e9372e9496bcb6b5d7858adf40031d12794';", "export const E2B2_BASE = '2fdff2207835a671d79148fab1f1e50530054825';"),
  "export const E2B2_TREE = 'a1132ace5cf36de7ed63fcad214ec5ec3c6b8628';", "export const E2B2_TREE = '94f8968bf71bfd3d7ce5ca95e748078d98d964fa';"));
fs.writeFileSync(path.join(draft, 'delivery/RED-EDIT.json'), JSON.stringify({ base, edits: results }, null, 2) + '\n', { flag: 'wx' });
console.log(JSON.stringify({ edits: results.length, files: results.map(row => row.file) }));
