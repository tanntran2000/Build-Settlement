import { createHash } from 'node:crypto';
import { startSession } from './guard-bot/run.js';
import { drawCommand } from './guard-bot/commands.js';
import { createSeededRandom, crisisOptions, societyPopulation } from '@haven/core';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { serializeCharacterLifeSave, deserializeCharacterLifeSave } from '@haven/persistence';
const strip = (raw: any): any => { const s = structuredClone(raw); if (s.city) s.city.society.rulesetId = 'X'; if (s.player) { delete s.player.prints; delete s.player.scene; }
  for (const n of s.npcs ?? []) { for (const k of ['lipstick', 'prints', 'smearWeek']) delete n.condition[k]; for (const k of ['tsundere', 'noticed']) delete n.interaction[k]; for (const k of ['lastSceneWeek', 'doorstep']) delete n.ntr[k]; } return s; };
function forced(s: any): any { const base = { expectedRevision: s.city.revision }, so = s.city.society, card = so.pendingCard;
  if (s.city.phase === 'report') return { type: 'NEXT_WEEK', ...base };
  if (card) { const st = s.city.world.settlements[s.city.world.activeSettlementId].inventory; const o = crisisOptions(card.kind, { population: societyPopulation(so), goldMilli: st.gold, security: so.order.security, promisePending: so.crisis.promise !== null } as any).find((r: any) => r.available)!; return { type: 'CHOOSE_CARD_OPTION', ...base, cardId: card.id, option: o.option }; }
  if (s.player.purse.robbery) return { type: 'ANSWER_ROBBERY', ...base, option: 'let-go' }; if (s.player.actions.pending) return { type: 'ANSWER_REFUSAL', ...base, choice: 'accept' };
  return { type: 'END_WEEK', ...base, expectedWeek: s.city.world.week }; }
export function play(seed: number, weeks: number) { let s: any = startSession({ seed, difficulty: seed % 2 ? 'easy' : 'normal', weeks } as any); const random = createSeededRandom(seed ^ 0x5eed), h = createHash('sha256'), steps: string[] = [], types: any = {}; let acts = 0, maxNpcs = 0, tsun = 0, ids = new Set<string>(), saves: any[] = [];
  for (let i = 0; i < weeks * 30 && s.city.world.week <= weeks; i++) { const before = JSON.stringify(s); const cmd: any = s.city.phase === 'report' || acts >= 12 ? forced(s) : drawCommand(s, random); const r: any = executeCharacterLifeCommand(s, cmd); acts++;
    if (JSON.stringify(s) !== before) throw Error('input changed at ' + i);
    if (r.success) { if (cmd.type === 'NEXT_WEEK' || cmd.type === 'END_WEEK') acts = cmd.type === 'NEXT_WEEK' ? 0 : acts; const { next, ...rest } = r; s = next; types[cmd.type] = (types[cmd.type] ?? 0) + 1; h.update(JSON.stringify(strip(next)) + JSON.stringify(rest)); } else h.update(JSON.stringify(r)); 
    steps.push(h.copy().digest('hex').slice(0, 12)); maxNpcs = Math.max(maxNpcs, s.npcs.length); for (const n of s.npcs) if (!ids.has(n.character.id)) { ids.add(n.character.id); if (n.interaction.tsundere) tsun++; }
    if (s.city.phase === 'planning' && acts === 0 && s.city.world.week % 10 === 0) { const t: any = serializeCharacterLifeSave(s); if (!t.success) throw Error('save ' + JSON.stringify(t.error)); const l: any = deserializeCharacterLifeSave(t.text); if (!l.success || JSON.stringify(l.state) !== JSON.stringify(s)) throw Error('reload'); saves.push(t.text); } 
    if (s.city.society.crisis.stage === 'fallen') break; }
  return { seed, week: s.city.world.week, steps, types, maxNpcs, npcs: ids.size, tsun, saves }; }
export { deserializeCharacterLifeSave, serializeCharacterLifeSave, strip };
