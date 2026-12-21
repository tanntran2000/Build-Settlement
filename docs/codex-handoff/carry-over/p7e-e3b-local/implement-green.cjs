'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const worktree = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e3b';
const draft = 'C:/Users/ADMIN/.t3/local-drafts/p7e-e3b';
const base = '2fdff2207835a671d79148fab1f1e50530054825';
assert.equal(cp.execFileSync('git', ['rev-parse', 'HEAD'], { cwd: worktree, encoding: 'utf8', windowsHide: true }).trim(), base);
const result = [], sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
function once(source, before, after) { assert.equal(source.split(before).length, 2, 'Expected one anchor: ' + before); return source.replace(before, after); }
function edit(file, replacements) {
  const target = path.join(worktree, file), before = fs.readFileSync(target), raw = before.toString('utf8');
  const bom = raw.startsWith('\ufeff'), eol = raw.includes('\r\n') ? '\r\n' : '\n';
  let text = raw.replace(/^\ufeff/, '').replace(/\r\n/g, '\n');
  for (const [from, to] of replacements) text = once(text, from, to);
  const after = Buffer.from((bom ? '\ufeff' : '') + text.trimEnd().replace(/\n/g, eol) + eol);
  fs.writeFileSync(target, after);
  result.push({ file, bom, eol: eol === '\n' ? 'LF' : 'CRLF', beforeSha256: sha(before), afterSha256: sha(after) });
}
edit('packages/core/src/interaction/rules.ts', [
  ["import { NPC_INTERACTION } from './catalog.js';", "import { NPC_INTERACTION } from './catalog.js';\nimport { NPC_NTR } from '../ntr/catalog.js';\nimport { npcLevel, onRoute } from '../ntr/rules.js';"],
  ["  return chance([\n    ['base chance', rules.consent.base]", "  const tier = npcLevel(npc.ntr).tier;\n  const outside = !npc.ntr.letGo && onRoute(session, npc) && tier !== 'pure' ? NPC_NTR.tierBehaviour[tier].consent : 0;\n  return chance([\n    ['base chance', rules.consent.base]"],
  ["    ['privacy', privacy], ['repeat action', novelty],", "    ['privacy', privacy], ['repeat action', novelty], ['outside ties', outside],"],
]);
edit('packages/core/src/interaction/types.ts', [["part: SexPart | null } | null;", "part: SexPart | null; venue?: 'tavern' | 'brothel' } | null;"]]);
edit('packages/core/src/interaction/invariants.ts', [
  ["    if (!hasWeeklyKeys(pending, ['seq', 'npcId', 'action', 'part'])", "    const venueKeys = pending && typeof pending === 'object' && Object.hasOwn(pending, 'venue') ? ['venue'] : [];\n    if (!hasWeeklyKeys(pending, ['seq', 'npcId', 'action', 'part', ...venueKeys])"],
  ["    const last = entries[entries.length - 1]", "    if (venueKeys.length && (pending.action !== 'date' || (pending.venue !== 'tavern' && pending.venue !== 'brothel'))) return false;\n    const last = entries[entries.length - 1]"],
]);
edit('packages/core/src/data/npc-interaction.json', [["You spent time together at the Tavern.", "You spent time together at the {venue}."]]);
edit('packages/core/src/data/validate.ts', [
  ["const interactionBounds = (percent: boolean)", "const interactionDateText: InteractionRule = (value, path) => {\n    interactionText(value, path);\n    if (!(value as string).includes('{venue}')) interactionBad(path, 'expected {venue}');\n};\nconst interactionBounds = (percent: boolean)"],
  ["history: { talk: interactionText, gift: interactionText, date: interactionText, intimacy: interactionText,", "history: { talk: interactionText, gift: interactionText, date: interactionDateText, intimacy: interactionText,"],
]);
edit('packages/simulation/src/npc-interaction-command.ts', [
  ["  actionPointsLeft, actionRoll, buildingWorkerCap", "  actionPointsLeft, actionRoll, addBody, buildingWorkerCap"],
  ["NPC_BONDS, NPC_INTERACTION, npcLifeRandom, P7A_TRIAL,", "NPC_BONDS, NPC_INTERACTION, NPC_NTR, npcLevel, npcLifeRandom, onRoute, P7A_TRIAL,"],
  ["function history(npc: WorldNpc, action: InteractionAction, week: number): void {", "function history(npc: WorldNpc, action: InteractionAction, week: number, venue: 'tavern' | 'brothel' = 'tavern'): void {"],
  ["kind: NPC_INTERACTION.history[action]", "kind: NPC_INTERACTION.history[action].replaceAll('{venue}', venue === 'brothel' ? 'Brothel' : 'Tavern')"],
  ["part: SexPart | null, seq: number, forced = false): void {", "part: SexPart | null, seq: number, forced = false, venue: 'tavern' | 'brothel' = 'tavern'): void {"],
  ["const match = npc.life.hobbies.includes(date.hobbyMatch.tavern);", "const match = venue === 'tavern' && npc.life.hobbies.includes(date.hobbyMatch.tavern);"],
  ["    incrementHistory(npc, 'withPlayer.' + part);", `    incrementHistory(npc, 'withPlayer.' + part);
    addBody(npc.body, part, NPC_NTR.body.intimacyAct[part], 'player', 'together');
    const extra = NPC_NTR.body.extras[part];
    if (extra) {
      const random = npcLifeRandom(session.city.world.worldMetadata.worldSeed, 'ntr-extra:' + week + ':' + npc.character.id);
      random(); // Position 1 stays reserved; Player extras use the established position 2.
      if (random() < extra[1] / 100) addBody(npc.body, part, extra[0], 'player', 'together');
    }`],
  ["  history(npc, action, week);", "  history(npc, action, week, venue);"],
  ["action: InteractionAction, itemId?: unknown): InteractionUnavailable | null {", "action: InteractionAction, itemId?: unknown, venue: 'tavern' | 'brothel' = 'tavern'): InteractionUnavailable | null {"],
  ["  if (action === 'date' && !state.city.tiles.some", "  if (action === 'date' && venue === 'brothel' && !state.city.tiles.some(tile => tile.building?.typeId === 'brothel'))\n    return unavailable('NO_VENUE', 'A built Brothel is required for a Date.');\n  if (action === 'date' && venue === 'tavern' && !state.city.tiles.some"],
  ["completeConsentAction(next, npc, pending.action, pending.part, pending.seq, true);", "completeConsentAction(next, npc, pending.action, pending.part, pending.seq, true, pending.venue ?? 'tavern');"],
  ["...(Object.hasOwn(raw, 'part') ? ['part'] : [])];", "...(Object.hasOwn(raw, 'part') ? ['part'] : []), ...(Object.hasOwn(raw, 'venue') ? ['venue'] : [])];"],
  ["  const selectedPart = action === 'intimacy' ? raw.part : undefined;", "  if (Object.hasOwn(raw, 'venue') && (action !== 'date' || (raw.venue !== 'tavern' && raw.venue !== 'brothel')))\n    return fail('INVALID_COMMAND', 'Choose a supported NPC action and its fields.');\n  const venue = raw.venue === 'brothel' ? 'brothel' : 'tavern';\n  const selectedPart = action === 'intimacy' ? raw.part : undefined;"],
  ["npcActionAvailability(state, npcId, action as InteractionAction, itemId);", "npcActionAvailability(state, npcId, action as InteractionAction, itemId, venue);"],
  ["      const success = actionRoll(next.city.world.worldMetadata.worldSeed, week, seq, 'consent') < consentChance(next, npc, action).percent;", `      const outright = action === 'intimacy' && !npc.ntr.letGo && onRoute(next, npc) && npcLevel(npc.ntr).tier === 'corrupted' &&
        npcLifeRandom(next.city.world.worldMetadata.worldSeed, 'ntr-refuse:' + week + ':' + npc.character.id + ':' + seq)() < NPC_NTR.tierBehaviour.corrupted.refusePercent / 100;
      const success = !outright && actionRoll(next.city.world.worldMetadata.worldSeed, week, seq, 'consent') < consentChance(next, npc, action).percent;`],
  ["if (success) completeConsentAction(next, npc, action, part, seq);", "if (success) completeConsentAction(next, npc, action, part, seq, false, venue);"],
  ["else next.player.actions.pending = { seq, npcId: npc.character.id, action, part };", "else next.player.actions.pending = { seq, npcId: npc.character.id, action, part, ...(action === 'date' && venue === 'brothel' ? { venue } : {}) };"],
]);
edit('packages/simulation/src/__tests__/guard-bot/commands.ts', [
  ["    case 'NPC_ACTION': {\n      const actions", `    case 'NPC_ACTION': {
      const venues = [
        ...(c.buildings.some(t => t.building?.typeId === 'tavern' && t.building.enabled && t.building.workers === buildingWorkerCap('tavern', t.building.level)) ? ['tavern'] : []),
        ...(c.buildings.some(t => t.building?.typeId === 'brothel') ? ['brothel'] : []),
      ];
      const actions`],
  ["...(c.buildings.some(t => t.building?.typeId === 'tavern' && t.building.enabled) ? ['date'] : [])];", "...(venues.length ? ['date'] : [])];"],
  ["...(action === 'intimacy' ? { part: pick(parts, random, 'hand') } : {}) };", "...(action === 'intimacy' ? { part: pick(parts, random, 'hand') } : {}),\n        ...(action === 'date' ? { venue: pick(venues, random, 'tavern') } : {}) };"],
]);
fs.writeFileSync(path.join(draft, 'delivery/GREEN-EDIT.json'), JSON.stringify({ base, edits: result }, null, 2) + '\n', { flag: 'wx' });
console.log(JSON.stringify({ edited: result.length, files: result.map(row => row.file) }));
