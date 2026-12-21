'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const w = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4a';
const output = 'C:/Users/ADMIN/.t3/local-drafts/p7e-e4a/delivery/fix1/PRODUCT-EDIT.json';
const digest = text => crypto.createHash('sha256').update(text).digest('hex');
const changes = [
  ['packages/ui/src/npc-ntr-view.ts',
    '      id: card.id, text: `${laneName(npc, card.laneId)} · ${title(card.kind)} · Week ${card.week}`,',
    '      id: card.id,\n      text: `${ntr.discovered.includes(card.laneId) ? laneName(npc, card.laneId) : NPC_NTR.text.unidentifiedMan} · ${title(card.kind)} · Week ${card.week}`,'],
  ['packages/ui/src/NpcSheet.svelte',
    '  {#if session && oncommand}<NpcActionsPanel {session} {npc} {oncommand} />{/if}',
    '  {#if session && oncommand}\n    {#key npc.ntr.letGo}\n      <NpcActionsPanel {session} {npc} {oncommand} />\n    {/key}\n  {/if}'],
];
assert(!fs.existsSync(output), 'One-time product fix already applied');
const prepared = changes.map(([file, oldText, newText]) => {
  const target = path.join(w, file), raw = fs.readFileSync(target);
  const before = raw.toString('utf8'), eol = before.includes('\r\n') ? '\r\n' : '\n';
  const normal = before.replace(/\r\n/g, '\n');
  assert.equal(normal.split(oldText).length - 1, 1, file + ': unique edit anchor');
  const after = normal.replace(oldText, newText).trimEnd().replace(/\n/g, eol) + eol;
  return { file, target, after, eol: eol === '\r\n' ? 'crlf' : 'lf', bom: raw.subarray(0, 3).equals(Buffer.from([239,187,191])), pre: digest(raw), post: digest(after) };
});
for (const entry of prepared) fs.writeFileSync(entry.target, entry.after, 'utf8');
const report = prepared.map(({ target, after, ...metadata }) => metadata);
fs.writeFileSync(output, JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report));
