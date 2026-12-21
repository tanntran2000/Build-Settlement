'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const root = 'C:/Users/ADMIN/.t3/local-drafts/p7e-e4b';
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'p7e-e4b-run.json'), 'utf8'));
const marker = path.join(root, 'delivery/GREEN-EDIT.json');
assert(!fs.existsSync(marker), 'One-time GREEN transition already exists');
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const preflight = JSON.parse(fs.readFileSync(path.join(root, 'GREEN-PREFLIGHT.json'), 'utf8'));
for (const test of preflight.frozenRed) assert.equal(sha(fs.readFileSync(path.join(cfg.worktree, test.path), 'utf8').replaceAll('\r\n', '\n')), test.lfSha256);
const records = [];
const snippet = name => fs.readFileSync(path.join(root, name), 'utf8').trimEnd();
function replace(s, before, after) { assert.equal(s.split(before).length, 2, 'Expected one exact source: ' + before); return s.replace(before, after); }
function edit(file, transform) {
  assert(cfg.allowlist.includes(file) && file.startsWith('packages/ui/src/') && !file.includes('/__tests__/'));
  const dest = path.join(cfg.worktree, file), bytes = fs.readFileSync(dest), source = bytes.toString('utf8');
  const base = cp.execFileSync('git', ['show', cfg.base + ':' + file], { cwd: cfg.worktree, encoding: 'utf8' });
  assert.equal(source.replaceAll('\r\n', '\n'), base.replaceAll('\r\n', '\n'), 'Product source differs from base: ' + file);
  const bom = source.startsWith('\uFEFF'), eol = source.includes('\r\n') ? '\r\n' : '\n';
  const next = transform(source.replace(/^\uFEFF/, '').replaceAll('\r\n', '\n')).replace(/\n+$/, '') + '\n';
  const output = Buffer.from((bom ? '\uFEFF' : '') + next.replaceAll('\n', eol)); fs.writeFileSync(dest, output);
  records.push({ path: file, bom, eol: eol === '\n' ? 'LF' : 'CRLF', beforeSha256: sha(bytes), afterSha256: sha(output) });
}
edit('packages/ui/src/npc-ntr-view.ts', s => replace(s, 'type LaneId, type TileTrialReport', 'type LaneId, type SexPart, type TileTrialReport').trimEnd() + '\n\n' + snippet('body-view-green.txt'));
edit('packages/ui/src/npc-sheet-view.ts', s => {
  s = replace(s, 'import { NPC_INTERACTION,', 'import { NPC_NTR, NPC_INTERACTION,');
  s = replace(s, "  ...parts.map(part => ({ key: 'sex.' + part + '.outsider', label: partLabels[part] + ' · Outsider encounters' })),\n", '');
  s = replace(s, 'const pastKeys = new Set(startingPast.map(row => row.key));', "const pastKeys = new Set(startingPast.map(row => row.key));\nconst bodyCounters = new Set(Object.keys(NPC_NTR.body.parts).flatMap(part => [`sex.${part}.outsider`, `sex.${part}.player`, `withPlayer.${part}`]));");
  return replace(s, '!pastKeys.has(kind)).sort()', '!pastKeys.has(kind) && !bodyCounters.has(kind)).sort()');
});
edit('packages/ui/src/report-letters.ts', s => replace(s, '  const intentLines =', '  for (const row of report.interactions?.ntr ?? []) add(row.npcId, row.text);\n  const intentLines ='));
edit('packages/ui/src/npc-actions-view.ts', s => {
  s = replace(s, 'npcId: string) {', "npcId: string, venue: 'tavern' | 'brothel' = 'tavern') {");
  return replace(s, 'session.city.society!.items.storage[0]?.item.id);', "session.city.society!.items.storage[0]?.item.id, action === 'date' ? venue : undefined);");
});
edit('packages/ui/src/NpcSheet.svelte', s => {
  s = replace(s, "  import NpcRelationshipTab from './NpcRelationshipTab.svelte';", "  import NpcRelationshipTab from './NpcRelationshipTab.svelte';\n  import NpcBodyHistory from './NpcBodyHistory.svelte';");
  s = replace(s, "['Profile', 'Skills', '18+', 'Relationship', 'History']", "['Profile', 'Skills', '18+', 'Relationship', 'Body history', 'History']");
  s = replace(s, '  const sheet = $derived(buildNpcSheetView(npc));', '  const sheet = $derived(buildNpcSheetView(npc));\n  const bodyKey = $derived(JSON.stringify([npc.character.id, npc.character.name, npc.body, npc.life.sexExp, npc.ntr.discovered, npc.ntr.regulars]));');
  return replace(s, "          {:else}<p>Relationship data unavailable.</p>{/if}\n        {:else}", "          {:else}<p>Relationship data unavailable.</p>{/if}\n        {:else if name === 'Body history'}\n          {#key bodyKey}<NpcBodyHistory {npc} />{/key}\n        {:else}");
});
edit('packages/ui/src/NpcActionsPanel.svelte', s => {
  s = replace(s, "  let part: SexPart = 'hand';\n  $: view = npcActionsView(session, npc.character.id);", `  let part: SexPart = 'hand';
  let dateVenue: 'tavern' | 'brothel' = 'tavern';
  let seenNpc: WorldNpc | undefined;
  let seenRevision = -1;
  $: if (seenNpc !== npc || seenRevision !== session.city.revision) {
    seenNpc = npc; seenRevision = session.city.revision;
    dateVenue = 'tavern'; mode = null;
  }
  $: hasBrothel = session.city.tiles.some(tile => tile.building?.typeId === 'brothel');
  $: if (!hasBrothel && dateVenue === 'brothel') dateVenue = 'tavern';
  $: view = npcActionsView(session, npc.character.id, dateVenue);`);
  s = replace(s, "else oncommand('NPC_ACTION', { npcId: npc.character.id, action });", "else oncommand('NPC_ACTION', { npcId: npc.character.id, action, ...(action === 'date' ? { venue: dateVenue } : {}) });");
  s = replace(s, '  <div class="action-list">', `  {#if view.buttons.some(button => button.action === 'date')}
    <div class="date-venue">
      <label for={'date-venue-' + npc.character.id}>Date venue</label>
      <select id={'date-venue-' + npc.character.id} bind:value={dateVenue}
        aria-describedby={!hasBrothel ? 'brothel-reason-' + npc.character.id : undefined}>
        <option value="tavern">Tavern</option>
        {#if hasBrothel}<option value="brothel">Brothel</option>{/if}
      </select>
      {#if !hasBrothel}<p id={'brothel-reason-' + npc.character.id}>A built Brothel is required for a Date.</p>{/if}
    </div>
  {/if}
  <div class="action-list">`);
  s = replace(s, "<p>Tavern</p>", "<p>{dateVenue === 'brothel' ? 'Brothel' : 'Tavern'}</p>");
  return replace(s, '  .action-list > div, .refusal { min-width: 0; }', '  .action-list > div, .refusal { min-width: 0; }\n  .date-venue { max-width: 22rem; padding: 6px; margin-block: 8px; }');
});
const newFile = 'packages/ui/src/NpcBodyHistory.svelte';
assert(cfg.allowlist.includes(newFile)); assert(!fs.existsSync(path.join(cfg.worktree, newFile)));
const bytes = Buffer.from(snippet('NpcBodyHistory.svelte.txt') + '\n'); fs.writeFileSync(path.join(cfg.worktree, newFile), bytes);
records.push({ path: newFile, new: true, bom: false, eol: 'LF', beforeSha256: null, afterSha256: sha(bytes) });
for (const test of preflight.frozenRed) assert.equal(sha(fs.readFileSync(path.join(cfg.worktree, test.path), 'utf8').replaceAll('\r\n', '\n')), test.lfSha256);
fs.writeFileSync(marker, JSON.stringify({ release: '2d2877dca1bdbe6d9c8cff19f1f15584fda76f2b', base: cfg.base, frozenTestsUnchanged: true, productEdits: records }, null, 2) + '\n');
console.log('Implemented seven allowlisted product paths; eight frozen RED tests unchanged.');
