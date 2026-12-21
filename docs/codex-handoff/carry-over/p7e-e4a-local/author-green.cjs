'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const w = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4a';
const draft = 'C:/Users/ADMIN/.t3/local-drafts/p7e-e4a';
const edits = [
  ['packages/ui/src/NpcSheet.svelte', [
    ["  import NpcBondsPanel from './NpcBondsPanel.svelte';", "  import NpcBondsPanel from './NpcBondsPanel.svelte';\n  import NpcRelationshipTab from './NpcRelationshipTab.svelte';\n  import type { NtrUiContext } from './npc-ntr-view.js';"],
    ['    session?: CharacterLifeSessionState;', '    session?: CharacterLifeSessionState;\n    ntrContext?: NtrUiContext;'],
    ['let { npc, session, oncommand, description, notice }: Props', 'let { npc, session, ntrContext = null, oncommand, description, notice }: Props'],
    ["const tabs = ['Profile', 'Skills', '18+', 'History']", "const tabs = ['Profile', 'Skills', '18+', 'Relationship', 'History']"],
    ['        {:else}\n          <div class="history-groups">', '        {:else if name === \'Relationship\'}\n          {#if session}<NpcRelationshipTab {session} npcId={npc.character.id} context={ntrContext} {oncommand} />\n          {:else}<p>Relationship data unavailable.</p>{/if}\n        {:else}\n          <div class="history-groups">'],
  ]],
  ['packages/ui/src/CharacterProfile.svelte', [
    ["  import type { Snippet } from 'svelte';", "  import type { Snippet } from 'svelte';\n  import type { NtrUiContext } from './npc-ntr-view.js';"],
    ['  export let session: CharacterLifeSessionState | undefined = undefined;', '  export let session: CharacterLifeSessionState | undefined = undefined;\n  export let ntrContext: NtrUiContext = null;'],
    ['panel={NpcSheet} {npc} {session} {oncommand}', 'panel={NpcSheet} {npc} {session} {ntrContext} {oncommand}'],
  ]],
  ['packages/ui/src/CharacterLifeCharacters.svelte', [
    ["  import CharacterProfile from './CharacterProfile.svelte';", "  import CharacterProfile from './CharacterProfile.svelte';\n  import type { NtrUiContext } from './npc-ntr-view.js';"],
    ['  export let session: CharacterLifeSessionState;', '  export let session: CharacterLifeSessionState;\n  export let ntrContext: NtrUiContext = null;'],
    ['<CharacterProfile {session} oncommand={interact}', '<CharacterProfile {session} {ntrContext} oncommand={interact}'],
  ]],
  ['packages/ui/src/TileManagement.svelte', [
    ['<CharacterLifeCharacters bind:this={lifeCharacters} session=', '<CharacterLifeCharacters bind:this={lifeCharacters} ntrContext={report} session='],
  ]],
  ['packages/ui/src/npc-actions-view.ts', [
    ['buttons: INTERACTION_ACTIONS.map((action: InteractionAction) => {', "buttons: INTERACTION_ACTIONS.filter(action => !npc?.ntr.letGo || (action !== 'date' && action !== 'intimacy')).map((action: InteractionAction) => {"],
  ]],
];
const prepared = edits.map(([file, replacements]) => {
  const p = path.join(w, file), bytes = fs.readFileSync(p);
  const bom = bytes.subarray(0, 3).equals(Buffer.from([239, 187, 191]));
  const before = bytes.toString('utf8'), eol = before.includes('\r\n') ? '\r\n' : '\n';
  let after = before.replace(/\r\n/g, '\n');
  for (const [oldText, newText] of replacements) {
    assert.equal(after.split(oldText).length - 1, 1, file + ': replacement must match once: ' + oldText);
    after = after.replace(oldText, newText);
  }
  const blob = cp.execFileSync('git', ['rev-parse', 'HEAD:' + file], { cwd: w, encoding: 'utf8' }).trim();
  return { file, p, bom, eol, blob, text: after.trimEnd().replace(/\n/g, eol) + eol };
});
assert(!fs.existsSync(path.join(draft, 'GREEN-EDITS-WRITTEN.json')), 'One-time authoring already ran');
for (const item of prepared) fs.writeFileSync(item.p, item.text, 'utf8');
fs.writeFileSync(path.join(draft, 'GREEN-EDITS-WRITTEN.json'), JSON.stringify(prepared.map(({ text, p, ...metadata }) => metadata), null, 2) + '\n');
console.log('Edited five existing product files; preserved their original line endings and BOM. Frozen RED files untouched.');
