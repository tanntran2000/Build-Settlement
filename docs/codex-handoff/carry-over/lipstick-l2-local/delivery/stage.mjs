import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, appendFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const repo = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1', out = dirname(fileURLToPath(import.meta.url)), phase = process.argv[2];
const git = (...args) => { const r = spawnSync('git', args, { cwd: repo, shell: false, encoding: 'utf8' }); if (r.status) throw Error(r.stderr); return r.stdout; };
if (git('branch', '--show-current').trim() !== 'feat/lipstick-rules') throw Error('Wrong execution branch.');
const from = (ref, path) => git('show', ref + ':' + path), trial = path => from('d83848c1', path), base = path => from('73487163', path);
const sim = name => 'packages/simulation/src/' + name + '.ts', core = name => 'packages/core/src/' + name;
const changes = new Map();
function edit(text, old, next) { if (text.split(old).length !== 2) throw Error('Expected one edit: ' + old.slice(0, 110)); return text.replace(old, next); }
function imports(text, extra = []) {
  const re = /import\s*\{([^{}]*)\}\s*from '@haven\/core';\n/g, matches = [...text.matchAll(re)];
  if (!matches.length) return text;
  const first = matches[0], known = new Set(first[1].split(',').map(s => s.trim()).filter(Boolean));
  for (const match of matches.slice(1)) for (const name of match[1].split(',').map(s => s.trim()).filter(Boolean)) extra.push(name);
  const add = [...new Set(extra)].filter(name => !known.has(name));
  for (const match of matches.slice(1)) text = text.replace(match[0], '');
  if (add.length) {
    const body = first[1].trimEnd();
    text = text.replace(first[0], 'import {' + body + (body.endsWith(',') ? '' : ',') + '\n  ' + add.join(', ') + ',\n} from \'@haven/core\';\n');
  }
  return text;
}
function moveScene(text) {
  text = text.replace(/import \{([^}]+)\} from '\.\/npc-lipstick-command\.js';\n/g, (_all, body) => {
    const names = body.split(',').map(n => n.trim()).filter(n => n !== 'SCENE_OPEN');
    return names.length ? 'import { ' + names.join(', ') + " } from './npc-lipstick-command.js';\n" : '';
  });
  text = text.replace("export const SCENE_OPEN = { code: 'SCENE_OPEN', message: 'Answer the scene with her first.' };\n", '');
  return imports(text, text.includes('SCENE_OPEN') ? ['SCENE_OPEN'] : []);
}
function dateFloor(text) {
  return edit(text, "    relationship.affection = clamp(relationship.affection + Math.max(0, delta + Math.floor((outfit.beauty + underwear(session, npc).beauty) / NPC_CONDITION.dateBeautyDivisor) +\n      (lipstick === 'blackberry' ? NPC_LIPSTICK.colours.blackberry.affection : 0)));",
    "    if (lipstick === 'blackberry') relationship.affection = clamp(relationship.affection + Math.max(0, delta +\n      Math.floor((outfit.beauty + underwear(session, npc).beauty) / NPC_CONDITION.dateBeautyDivisor) + NPC_LIPSTICK.colours.blackberry.affection));\n    else relationship.affection = clamp(relationship.affection + delta + Math.floor((outfit.beauty + underwear(session, npc).beauty) / NPC_CONDITION.dateBeautyDivisor));");
}
function command(printing) {
  const t = trial(sim('npc-lipstick-command'));
  const availability = t.slice(t.indexOf('export function applyLipstickAvailability'), t.indexOf('export function executeLipstickCommand')).replace('  if (sceneOpen(state, npc.character.id)) return SCENE_OPEN;\n', '');
  const bath = printing ? t.slice(t.indexOf('export function batheAvailability'), t.indexOf('export function applyLipstickAvailability')) : '';
  const execute = `export function executeLipstickCommand(state: CharacterLifeSessionState, input: unknown): CharacterLifeCommandResult {
  const raw = plainFields(input), refusal = ${printing ? "raw?.type === 'BATHE' ? batheAvailability(state, raw) : " : ''}applyLipstickAvailability(state, raw);
  if (refusal) return { success: false, error: refusal };
  try {
    const next = structuredClone(state), items = next.city.society!.items;
    next.npcs = next.npcs.map(n => structuredClone(n));
    ${printing ? "if (raw!.type === 'BATHE') {\n      next.player.prints = [];\n      next.player.actions.entries.push({ seq: next.player.actions.entries.length, action: 'bathe', npcId: null, outcome: 'done' });\n    } else {" : ''}
    const npc = next.npcs.find(n => n.character.id === raw!.npcId)!;
    const index = items.consumables.findIndex(row => row.id === raw!.itemId), colour = lipstickColour(items.consumables[index].defId)!;
    npc.condition.lipstick = { colour, untilWeek: trialSafe(next.city.world.week + (colour === 'strawberry' ? NPC_LIPSTICK.colours.strawberry.weeks : NPC_LIPSTICK.weeks) - 1) };
    items.consumables.splice(index, 1);
    ${printing ? '}' : ''}
    next.city.revision = trialSafe(next.city.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch { /* preserve the source on failed validation or overflow */ }
  return { success: false, error: failed() };
}
`;
  return `import {
  ${printing ? 'actionPointsLeft, ' : ''}hasWeeklyKeys, isGagged, isLiveCharacterLifeSessionState, lipstickColour, NPC_LIPSTICK,
  type CharacterLifeSessionState,
} from '@haven/core';
import type { CharacterLifeCommandResult } from './character-life-command.js';
import { plainFields } from './npc-care-command.js';
import { trialSafe } from './tile-trial-week.js';

export const LIPSTICK_COMMAND_TYPES = ['APPLY_LIPSTICK'${printing ? ", 'BATHE'" : ''}] as const;
export type LipstickCommandType = typeof LIPSTICK_COMMAND_TYPES[number];
type Refusal = { code: string; message: string };
const refuse = (code: string, message: string): Refusal => ({ code, message });
const failed = () => refuse('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.');

` + bath + availability + execute;
}
if (phase === 'core') {
  for (const path of ['condition/rules.ts', 'index.ts', 'interaction/rules.ts', 'interaction/types.ts', 'lipstick/rules.ts', 'data/npc-lipstick-text.json']) changes.set(core(path), trial(core(path)));
  changes.set(core('lipstick/rules.ts'), changes.get(core('lipstick/rules.ts')) + "\nexport const SCENE_OPEN = Object.freeze({ code: 'SCENE_OPEN', message: 'Answer the scene with her first.' });\n");
}
if (phase === 'colours') {
  changes.set(sim('npc-lipstick-command'), command(false).replace(/^ +$/gm, ''));
  let t = base(sim('character-life-command'));
  t = edit(t, "import { dropNpcBonds } from './npc-bonds-week.js';", "import { dropNpcBonds } from './npc-bonds-week.js';\nimport { executeLipstickCommand, LIPSTICK_COMMAND_TYPES, type LipstickCommandType } from './npc-lipstick-command.js';");
  t = edit(t, '| CareCommandType | GiftCommandType', '| LipstickCommandType | CareCommandType | GiftCommandType');
  t = edit(t, "  if (type === 'ANSWER_SECRET' || type === 'SET_BASIC') {", "  if (LIPSTICK_COMMAND_TYPES.includes(type as LipstickCommandType)) {\n    if (!live) return fail('INVALID_STATE', 'World session is invalid; nothing was changed.');\n    return executeLipstickCommand(session, raw);\n  }\n  if (type === 'ANSWER_SECRET' || type === 'SET_BASIC') {"); changes.set(sim('character-life-command'), t);
  t = imports(base(sim('npc-interaction-command')), ['NPC_LIPSTICK', 'wornLipstick']);
  t = edit(t, '    relationship.affection = clamp(relationship.affection + delta + Math.floor((outfit.beauty + underwear(session, npc).beauty) / NPC_CONDITION.dateBeautyDivisor));', "    const lipstick = wornLipstick(session, npc);\n    if (lipstick === 'blackberry') relationship.affection = clamp(relationship.affection + Math.max(0, delta +\n      Math.floor((outfit.beauty + underwear(session, npc).beauty) / NPC_CONDITION.dateBeautyDivisor) + NPC_LIPSTICK.colours.blackberry.affection));\n    else relationship.affection = clamp(relationship.affection + delta + Math.floor((outfit.beauty + underwear(session, npc).beauty) / NPC_CONDITION.dateBeautyDivisor));");
  t = edit(t, '        relationship.trust = clamp(relationship.trust + scale(rules.actions.talk.trust, effects));', '        relationship.trust = clamp(relationship.trust + scale(rules.actions.talk.trust, effects));\n        if (wornLipstick(next, npc) === \'strawberry\') relationship.affection = clamp(relationship.affection + NPC_LIPSTICK.colours.strawberry.affection);');
  t = edit(t, '          : clamp(relationship.affection + scale(affection, effects));', '          : clamp(relationship.affection + scale(affection, effects));\n        if (wornLipstick(next, npc) === \'strawberry\') relationship.affection = clamp(relationship.affection + NPC_LIPSTICK.colours.strawberry.affection);'); changes.set(sim('npc-interaction-command'), t);
  t = trial(sim('npc-body-week')).replace('      prints: npc.condition.prints.filter(row => row.untilWeek >= input.week),\n', '').replace('      smearWeek: null,\n', ''); changes.set(sim('npc-body-week'), imports(t));
  t = imports(base(sim('npc-bonds-week')), ['NPC_LIPSTICK', 'wornLipstick']);
  t = edit(t, '  for (const bond of session.bonds) {\n    if (!before.has(pairKey(bond.a, bond.b))) continue; // First meetings do not drift again this week.\n    const a = npcs.get(bond.a)!, b = npcs.get(bond.b)!;', "  for (const bond of session.bonds) {\n    const a = npcs.get(bond.a)!, b = npcs.get(bond.b)!;\n    const lychee = [a, b].some(npc => wornLipstick(session, npc, input.week - 1) === 'lychee') ? NPC_LIPSTICK.colours.lychee.closeness : 0;\n    if (lychee) bond.closeness = clamp(bond.closeness + lychee);\n    if (!before.has(pairKey(bond.a, bond.b))) continue; // First meetings do not drift again this week."); changes.set(sim('npc-bonds-week'), t);
  t = imports(base(sim('npc-ntr-week')), ['NPC_LIPSTICK', 'wornLipstick']);
  t = edit(t, '    gain(meter, rules.live + (neglected(npc) ? rules.neglectLive : 0));', "    gain(meter, rules.live + (neglected(npc) ? rules.neglectLive : 0) + (wornLipstick(session, npc, event.week) === 'lychee' ? NPC_LIPSTICK.colours.lychee.live : 0));");
  const encounter = '    encounter(session, npc, event.part, laneId, meter, how, xp, extra !== undefined && extraDraw < extra[1] / 100, tally);';
  t = edit(t, encounter, encounter + "\n    if (wornLipstick(session, npc, event.week) === 'lychee') meter.live = clamp(meter.live + NPC_LIPSTICK.colours.lychee.live);"); changes.set(sim('npc-ntr-week'), t);
  t = base(sim('npc-gift-command')).replace('{ always, hospital } = NPC_CONDITION.drugStore', '{ always, hospital, lipsticks } = NPC_CONDITION.drugStore').replace('always.includes(raw.defId as string)', '[...always, ...lipsticks].includes(raw.defId as string)'); changes.set(sim('npc-gift-command'), t);
}
if (phase === 'prints') {
  changes.set(sim('npc-lipstick-command'), command(true).replace(/^ +$/gm, ''));
  let t = trial(sim('npc-interaction-command'));
  t = edit(t, "import { maybeAwayScene, maybeDoorScene, SCENE_OPEN } from './npc-lipstick-command.js';\n", '');
  t = edit(t, "import { sceneOpen } from '@haven/core';\n", '');
  t = edit(t, '  const before = { tier: npcLevel(npc.ntr).tier, affection: relationship.affection };\n', '');
  t = edit(t, "  if (action === 'date' && !forced) maybeAwayScene(session, npc, seq, before);\n", '');
  t = edit(t, '  if (sceneOpen(state, source.character.id)) return SCENE_OPEN;\n', '');
  t = edit(t, "      if (action === 'talk' || action === 'gift' || action === 'orderRest') maybeDoorScene(next, npc, seq);\n", '');
  changes.set(sim('npc-interaction-command'), imports(dateFloor(t)));
  changes.set(sim('npc-bonds-week'), imports(trial(sim('npc-bonds-week'))));
  changes.set(sim('npc-body-week'), imports(trial(sim('npc-body-week')).replace('      smearWeek: null,\n', '')));
  changes.set(sim('npc-interaction-week'), imports(trial(sim('npc-interaction-week'))));
}
if (phase === 'scenes') {
  for (const name of ['character-life-command', 'household-week', 'item-command', 'mansion-command', 'npc-acquisition', 'npc-basics-command', 'npc-body-week', 'npc-care-command', 'npc-gift-command', 'npc-interaction-command', 'npc-interaction-week', 'npc-lipstick-command', 'npc-ntr-command', 'npc-ntr-week', 'npc-secret-command']) {
    let t = trial(sim(name));
    if (name === 'npc-interaction-command') t = dateFloor(t);
    if (name === 'npc-lipstick-command') t = edit(t, "  if (!sceneOpen(state)) return refuse('NO_SCENE', 'There is no unanswered scene.');", "  if (!sceneOpen(state)) return refuse('NO_SCENE', 'There is no unanswered scene.');\n  if (raw.answer === 'follow' && state.player.actions.pending) return refuse('REFUSAL_OPEN', 'Answer the pending refusal first.');");
    changes.set(sim(name), moveScene(t));
  }
}
if (phase === 'bot') {
  for (const name of ['commands', 'properties']) { const path = 'packages/simulation/src/__tests__/guard-bot/' + name + '.ts'; changes.set(path, trial(path)); }
  let path = 'packages/simulation/src/__tests__/guard-bot.test.ts', t = base(path);
  t = edit(t, "  'fixed-2-normal': 20_000, 'fixed-2-easy': 20_000,", "  'fixed-2-normal': 20_000, 'fixed-2-easy': 20_000,\n  'fixed-3-normal': 20_000, 'fixed-3-easy': 20_000,");
  t = edit(t, 'const runs: GuardRun[] = [1, 2].flatMap', 'const runs: GuardRun[] = [1, 2, 3].flatMap');
  t = edit(t, 'tries all 59 command types across the four fixed baselines', 'tries all 62 command types across the six fixed baselines');
  t = edit(t, 'expect(ALL_COMMAND_TYPES).toHaveLength(59);', 'expect(ALL_COMMAND_TYPES).toHaveLength(62);');
  t = edit(t, 'expect(cache.size).toBe(4);', 'expect(cache.size).toBe(6);'); changes.set(path, t);
  path = 'packages/simulation/src/__tests__/guard-bot-self.test.ts'; t = base(path);
  t = edit(t, "'ANSWER_REFUSAL', 'ANSWER_SECRET', 'SET_BASIC',\n", "'ANSWER_REFUSAL', 'ANSWER_SECRET', 'SET_BASIC', 'APPLY_LIPSTICK', 'BATHE', 'ANSWER_SCENE',\n");
  t = edit(t, 'expect(new Set(commands.ALL_COMMAND_TYPES).size).toBe(59);', 'expect(new Set(commands.ALL_COMMAND_TYPES).size).toBe(62);'); changes.set(path, t);
  path = 'packages/simulation/src/__tests__/npc-gift-command.test.ts'; t = edit(base(path), 'core.createSeededRandom(11), tried', 'core.createSeededRandom(13), tried'); changes.set(path, t);
}
if (!changes.size) throw Error('Unknown or empty stage: ' + phase);
for (const [path, text] of changes) { const full = join(repo, path); mkdirSync(dirname(full), { recursive: true }); writeFileSync(full, text, 'utf8'); }
appendFileSync(join(out, 'progress.md'), '\nStaged implementation phase ' + phase + ': ' + changes.size + ' files prepared.\n');
