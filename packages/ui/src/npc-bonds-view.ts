import {
  arcStageName, arcTemplate, bondBand, canSpendMoney, nextGate, NPC_BONDS, NPC_HOBBIES, P7B_TRIAL, SCENE_OPEN, sceneOpen,
  type CharacterLifeSessionState, type SecretAnswer, type WorldNpc,
} from '@haven/core';
import { formatMilli } from './milli-format.js';

export interface NpcSecretView {
  text: string;
  answered: string | null;
  choices: { answer: SecretAnswer; effect: string; enabled: boolean; reason: string | null }[];
}
export interface NpcBondsView {
  intent: { label: string; reasons: string[] } | null;
  arc: { template: string; stage: string; road: string | null; next: string | null };
  bonds: { name: string; band: string; closeness: number; rivalry: number }[];
  secret: NpcSecretView | null;
}

const intentNames = { rest: 'Rest', hobby: 'Hobby', seekPlayer: 'Seek Player', socialise: 'Socialise', seekNpcPartner: 'Seek NPC partner', seekMan: 'Seek man in the city' };
const bands = { lovers: 'Lover', friendRival: 'Friend and rival', rival: 'Rival', closeFriend: 'Close friend', friend: 'Friend' };
const verbs = { accept: 'accepted it', punish: 'punished her', use: 'used it' };
const roadName = (road: 'light' | 'dark' | null) => road === 'light' ? 'Light' : road === 'dark' ? 'Dark' : null;

function gateText(npc: WorldNpc, week: number): string | null {
  const gate = nextGate(npc, week);
  if (!gate) return null;
  const terms = [gate.any.map(([key, value]) => key + ' ' + value).join(' or ')];
  if (gate.road) terms.push(npc.arc.stage >= 4 ? 'stay on the ' + roadName(npc.arc.road) + ' road' : 'Mind ≤ ' + NPC_BONDS.arcs.road.lightMax + ' or ≥ ' + NPC_BONDS.arcs.road.darkMin);
  terms.push(gate.weeksLeft === 0 ? 'ready this week' : gate.weeksLeft + (gate.weeksLeft === 1 ? ' more week' : ' more weeks'));
  return terms.join('; ');
}

function secretView(session: CharacterLifeSessionState, npc: WorldNpc): NpcSecretView | null {
  const secret = npc.secret;
  if (!secret?.revealed) return null;
  const text = NPC_BONDS.secrets.reveal[secret.id];
  if (secret.answer !== null) return { text, answered: 'Secret: ' + secret.id + ' — you ' + verbs[secret.answer] + '.', choices: [] };
  const blocked = session.city.phase !== 'planning' ? 'Read the report, then choose Plan next week.'
    : session.player.actions.pending?.npcId === npc.character.id ? 'Answer the pending refusal first.'
    : sceneOpen(session, npc.character.id) ? SCENE_OPEN.message : null;
  const choices = (['accept', 'punish', 'use'] as const).map(answer => {
    const effects = NPC_BONDS.secrets.answers[secret.id][answer];
    const cost = -(effects.wages ?? 0) * P7B_TRIAL.wageMilli[0];
    const reason = blocked ?? (cost > 0 && !canSpendMoney(session.player.purse, cost) ? 'Not enough Money' : null);
    const effect = Object.entries(effects).map(([key, delta]) => {
      const value = key === 'wages' ? formatMilli(Math.abs(delta * P7B_TRIAL.wageMilli[0])) : String(Math.abs(delta));
      const label = key === 'wages' ? 'Money' : key[0].toUpperCase() + key.slice(1);
      return label + ' ' + (delta < 0 ? '−' : '+') + value;
    }).join(' · ');
    return { answer, effect, enabled: reason === null, reason };
  });
  return { text, answered: null, choices };
}

export function npcBondsView(session: CharacterLifeSessionState, npcId: string): NpcBondsView | null {
  const npc = session.npcs.find(row => row.character.id === npcId);
  if (!npc) return null;
  const intent = npc.intent;
  const neighbours = session.bonds.filter(bond => bond.a === npcId || bond.b === npcId)
    .map(bond => ({ bond, other: bond.a === npcId ? bond.b : bond.a }));
  neighbours.sort((a, b) => a.other < b.other ? -1 : a.other > b.other ? 1 : 0);
  return {
    intent: intent ? { label: intentNames[intent.id] + (intent.id === 'hobby' && intent.hobby ? ' — ' + NPC_HOBBIES[intent.hobby].name : ''), reasons: [...intent.factors] } : null,
    arc: { template: NPC_BONDS.arcs.templates[arcTemplate(npc)].name, stage: arcStageName(npc), road: roadName(npc.arc.road), next: gateText(npc, session.city.world.week) },
    bonds: neighbours.map(({ bond, other }) => {
      const band = bondBand(bond);
      return { name: session.npcs.find(row => row.character.id === other)?.character.name ?? 'Unknown NPC', band: band ? bands[band] : 'Acquaintance', closeness: bond.closeness, rivalry: bond.rivalry };
    }),
    secret: secretView(session, npc),
  };
}
