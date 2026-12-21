'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const root = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e3a';
const result = [];
function once(source, before, after) {
  assert.equal(source.split(before).length, 2, 'Expected one edit anchor: ' + before);
  return source.replace(before, after);
}
function edit(file, replacements) {
  const target = path.join(root, file), before = fs.readFileSync(target), source = before.toString('utf8');
  const bom = source.startsWith('\ufeff'), eol = source.includes('\r\n') ? '\r\n' : '\n';
  let text = source.replace(/^\ufeff/, '').replace(/\r\n/g, '\n');
  for (const [from, to] of replacements) text = once(text, from, to);
  const after = Buffer.from((bom ? '\ufeff' : '') + text.trimEnd().replace(/\n/g, eol) + eol);
  fs.writeFileSync(target, after);
  result.push({ file, bom, eol: eol === '\n' ? 'LF' : 'CRLF', beforeSha256: hash(before), afterSha256: hash(after) });
}
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
edit('packages/core/src/interaction/types.ts', [["InteractionAction | 'training' | 'request';", "InteractionAction | 'training' | 'request' | 'ntrChoose';"]]);
edit('packages/core/src/interaction/invariants.ts', [
  ["action(value) || value === 'training' || value === 'request';", "action(value) || value === 'training' || value === 'request' || value === 'ntrChoose';"],
  ["!outcomes.includes(entry.outcome) ||", "!outcomes.includes(entry.outcome) || (entry.action === 'ntrChoose' && entry.outcome !== 'done') ||"],
]);
edit('packages/core/src/bonds/rules.ts', [["id === 'seekPlayer' && npc.interaction.consentLocked", "id === 'seekPlayer' && (npc.interaction.consentLocked || npc.ntr.letGo)"]]);
edit('packages/ui/src/report-labels.ts', [["training: 'Training' }", "training: 'Training', ntrChoose: 'Outside choice' }"]]);
edit('packages/simulation/src/character-life-command.ts', [
  ["import { answerSecret } from './npc-secret-command.js';", "import { answerSecret } from './npc-secret-command.js';\nimport { executeNtrCommand, NTR_COMMAND_TYPES, type NtrCommandType } from './npc-ntr-command.js';"],
  ["| 'SET_WORKERS' | 'SET_ENABLED' | 'END_WEEK' | 'NEXT_WEEK'", "| NtrCommandType | 'SET_WORKERS' | 'SET_ENABLED' | 'END_WEEK' | 'NEXT_WEEK'"],
  ["  if (ITEM_COMMAND_TYPES.includes(type as ItemCommandType)) {", "  if (NTR_COMMAND_TYPES.includes(type as NtrCommandType)) {\n    if (!live) return fail('INVALID_STATE', 'World session is invalid; nothing was changed.');\n    return executeNtrCommand(session, raw as Record<string, unknown>);\n  }\n  if (ITEM_COMMAND_TYPES.includes(type as ItemCommandType)) {"],
]);
edit('packages/simulation/src/npc-interaction-command.ts', [
  ["    if (source.interaction.consentLocked) return unavailable", "    if (source.ntr.letGo) return unavailable('LET_GO', 'She is no longer your partner.');\n    if (source.interaction.consentLocked) return unavailable"],
  ["  const source = state.npcs[index];\n  if ((action", "  const source = state.npcs[index];\n  if ((action === 'date' || action === 'intimacy') && source.ntr.letGo)\n    return unavailable('LET_GO', 'She is no longer your partner.');\n  if ((action"],
]);
edit('packages/simulation/src/npc-interaction-week.ts', [
  ["  const attention = new Map<string, number>();", "  const attention = new Map<string, number>();\n  const letGo = new Set(ordered.filter(npc => npc.ntr.letGo).map(npc => npc.character.id));"],
  ["if (npcId !== null && (outcome", "if (npcId !== null && !letGo.has(npcId) && (outcome"],
  ["action !== 'training') actions.push", "action !== 'training' && action !== 'ntrChoose') actions.push"],
  ["    if (npc.character.relationshipToPlayer.affection < NPC_INTERACTION.jealousy.affectionMin) continue;", "    if (npc.ntr.letGo || npc.character.relationshipToPlayer.affection < NPC_INTERACTION.jealousy.affectionMin) continue;"],
  ["    npc.interaction.weeksNeglected = attention.has", "    if (npc.ntr.letGo) continue;\n    npc.interaction.weeksNeglected = attention.has"],
  ["    if (npc.household.notice !== 'request') continue;", "    if (npc.household.notice !== 'request') continue;\n    if (npc.ntr.letGo) { npc.household.notice = null; continue; }"],
]);
edit('packages/simulation/src/npc-bonds-week.ts', [
  ["if (npc.household.notice === null) candidates.push", "if (!npc.ntr.letGo && npc.household.notice === null) candidates.push"],
  ["const jealous = [a, b].every(npc => npc.character", "const jealous = [a, b].every(npc => !npc.ntr.letGo && npc.character"],
]);
edit('packages/simulation/src/npc-arcs-week.ts', [["    const gate = nextGate(npc, input.week);", "    if (npc.ntr.letGo) continue;\n    const gate = nextGate(npc, input.week);"]]);
edit('packages/simulation/src/household-week.ts', [
  ["    if (choice === 'accept') {\n      if (session.npcs[index].interaction.consentLocked)", "    if (choice === 'accept') {\n      if (session.npcs[index].ntr.letGo) return unavailable('LET_GO', 'She is no longer your partner.');\n      if (session.npcs[index].interaction.consentLocked)"],
  ["      } else {\n        const delta = interactionDelta(npc, NPC_INTERACTION.requests.refuseAffection", "      } else if (!npc.ntr.letGo) {\n        const delta = interactionDelta(npc, NPC_INTERACTION.requests.refuseAffection"],
  ["      clearNtrPlanOutsideRoute(next, npc);", "      if (!npc.ntr.letGo) clearNtrPlanOutsideRoute(next, npc);"],
]);
edit('packages/simulation/src/__tests__/guard-bot/commands.ts', [
  ["  previewLawVote, canMoveToMansionRoom", "  actionPointsLeft, npcLevel, previewLawVote, canMoveToMansionRoom"],
  ["'NPC_ACTION', 'ANSWER_REFUSAL', 'ANSWER_SECRET',", "'NPC_ACTION', 'ANSWER_REFUSAL', 'ANSWER_SECRET',\n  'NTR_CHOOSE', 'NTR_CONFRONT', 'NTR_BOUNDARY', 'NTR_LET_GO',"],
  ["    case 'ANSWER_NOTICE': {", `    case 'NTR_CHOOSE': {
      const target = pick(s.npcs.filter(n => !n.ntr.letGo && n.ntr.planned && n.ntr.choice === null), random, anyNpc);
      return { npcId: target?.character.id ?? npcId, choice: pick(['intervene', 'peek'], random, 'intervene') };
    }
    case 'NTR_CONFRONT': {
      const target = pick(s.npcs.filter(n => !n.ntr.letGo && n.ntr.confrontations.length), random, anyNpc);
      const card = pick(target?.ntr.confrontations ?? [], random, target?.ntr.confrontations[0]);
      return { npcId: target?.character.id ?? npcId, confrontationId: card?.id ?? 'missing-card', answer: pick(['plead', 'allow'], random, 'plead') };
    }
    case 'NTR_BOUNDARY': {
      const target = pick(s.npcs.filter(n => !n.ntr.letGo && n.household.notice === null), random, anyNpc);
      const lane = pick(target?.ntr.lanes ?? [], random, target?.ntr.lanes[0]);
      return { npcId: target?.character.id ?? npcId, laneId: lane?.id ?? 'strangers', kind: pick(['harassment', 'encounter'], random, 'harassment'), allowed: random() < 0.5 };
    }
    case 'NTR_LET_GO': {
      const target = pick(s.npcs.filter(n => !n.ntr.letGo && npcLevel(n.ntr).tier === 'corrupted' && s.player.actions.pending?.npcId !== n.character.id), random, anyNpc);
      return { npcId: target?.character.id ?? npcId };
    }
    case 'ANSWER_NOTICE': {`],
  ["    case 'ANSWER_NOTICE': return s.npcs.some(n => n.household.notice !== null);", `    case 'NTR_CHOOSE': return !s.player.actions.pending && actionPointsLeft(s) > 0 && s.npcs.some(n => !n.ntr.letGo && n.ntr.planned && n.ntr.choice === null);
    case 'NTR_CONFRONT': return s.npcs.some(n => !n.ntr.letGo && n.ntr.confrontations.length > 0);
    case 'NTR_BOUNDARY': return !s.player.actions.pending && s.npcs.some(n => !n.ntr.letGo && n.household.notice === null);
    case 'NTR_LET_GO': return s.npcs.some(n => !n.ntr.letGo && npcLevel(n.ntr).tier === 'corrupted' && s.player.actions.pending?.npcId !== n.character.id);
    case 'ANSWER_NOTICE': return s.npcs.some(n => n.household.notice !== null);`],
]);
fs.writeFileSync('C:/Users/ADMIN/.t3/local-drafts/p7e-e3a/delivery/GREEN-EDIT.json', JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify({ edited: result.length, files: result.map(row => row.file) }));
