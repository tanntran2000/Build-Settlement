import { clearNtrPlanOutsideRoute, createPlayerActionLog, npcLevel, onRoute, NPC_NTR, interactionDelta, interactionStat, lordTraitTier, NPC_BONDS, NPC_INTERACTION, P7A_TRIAL, type CharacterLifeSessionState, type InteractionReport,
  LIPSTICK_TEXT,
} from '@haven/core';
import { recordNpcLifeEvent } from './npc-life-week.js';
import { acceptPendingRefusal } from './npc-interaction-command.js';
import { trialSafe } from './tile-trial-week.js';
import { runBondStep, runIntentStep, runNpcDrives } from './npc-bonds-week.js';
import { runArcStep, runSecretStep } from './npc-arcs-week.js';
import { runBodyStep } from './npc-body-week.js';
import { runNtrStep, type NtrWeekTally } from './npc-ntr-week.js';
import { runWanderWeek } from './npc-wander-week.js';

// The dispatcher owns this detached closing session, just as runMansionWeek
// owns its Player/NPC inputs. No extra full-session clone is needed here.
export function runInteractionWeek(session: CharacterLifeSessionState, input: { week: number; seed: number; worked?: ReadonlySet<string>; workedAt?: ReadonlyMap<string,string> }): {
  session: CharacterLifeSessionState; report: InteractionReport | undefined; recovered: string[];
} {
  const wander = runWanderWeek(session, input);
  const darkTier = lordTraitTier(session, 'dark'), lightTier = lordTraitTier(session, 'light');
  acceptPendingRefusal(session);
  const actions: InteractionReport['actions'] = [];
  const recovered: string[] = [], expired: string[] = [];
  const ordered = [...session.npcs].sort((a, b) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0);
  const attention = new Map<string, number>();
  const letGo = new Set(ordered.filter(npc => npc.ntr.letGo).map(npc => npc.character.id));
  for (const { npcId, action, outcome } of session.player.actions.entries) {
    if (npcId !== null && !letGo.has(npcId) && (outcome === 'done' || outcome === 'forced') && ['talk', 'gift', 'date', 'intimacy', 'praise', 'request'].includes(action))
      attention.set(npcId, (attention.get(npcId) ?? 0) + 1);
  }
  for (const { npcId, action, outcome } of session.player.actions.entries) {
    if (npcId !== null && !['training', 'ntrChoose', 'bathe', 'sceneFollow', 'goOut', 'visit', 'persuade'].includes(action)) actions.push({ npcId, action, outcome });
  }
  if (darkTier > 0) for (const npc of ordered) {
    if (npc.household.status === 'slave') npc.household.obedience = Math.min(100, Math.max(0,
      Math.trunc(npc.household.obedience + NPC_BONDS.lordTraits.dark.slaveObedience * darkTier)));
  }
  for (const npc of ordered) {
    if (!npc.interaction.orderedRest) continue;
    const delta = interactionDelta(npc, NPC_INTERACTION.actions.orderRest.stress, [['lazy', NPC_INTERACTION.traits.lazy.restMultiplier]]);
    npc.life.stress = Math.min(100, Math.max(0, Math.trunc(npc.life.stress + delta)));
    if (!npc.life.working && npc.life.stress <= P7A_TRIAL.stressResume && (npc.raiders?.wornOutUntil===null || npc.raiders?.wornOutUntil===undefined || input.week>=npc.raiders.wornOutUntil)) {
      npc.life.working = true;
      recordNpcLifeEvent(npc.life, input.week, 'recovered');
      recovered.push(npc.character.id);
    }
    npc.interaction.orderedRest = false;
  }
  const attentionTotal = [...attention.values()].reduce((sum, count) => sum + count, 0);
  for (const npc of ordered) {
    if (npc.ntr.letGo || npc.character.relationshipToPlayer.affection < NPC_INTERACTION.jealousy.affectionMin) continue;
    const own = attention.get(npc.character.id) ?? 0, others = attentionTotal - own;
    const rivalAttention = session.bonds.some(bond => bond.rivalry >= NPC_BONDS.bonds.jealousyRival.rivalryMin &&
      ((bond.a === npc.character.id && attention.has(bond.b)) || (bond.b === npc.character.id && attention.has(bond.a))));
    const base = Math.min(NPC_INTERACTION.jealousy.weeklyCap, NPC_INTERACTION.jealousy.perAction * others +
      (rivalAttention ? NPC_BONDS.bonds.jealousyRival.add : 0));
    const delta = others > 0 ? interactionDelta(npc, base / (own > 0 ? 2 : 1), [['jealous', NPC_INTERACTION.traits.jealous.gainMultiplier]])
      : -NPC_INTERACTION.jealousy.decay;
    const current = npc.character.emotions.jealousy;
    const next = others > 0 && darkTier > 0
      ? interactionStat(npc, npc.character.emotions.jealousy, base / (own > 0 ? 2 : 1), [['jealous', NPC_INTERACTION.traits.jealous.gainMultiplier]], 100 + NPC_BONDS.lordTraits.dark.jealousyPerTierPercent * darkTier)
      : Math.min(100, Math.max(0, Math.trunc(current + delta)));
    npc.character.emotions.jealousy = next > current && !npc.ntr.letGo && onRoute(session, npc) && npcLevel(npc.ntr).tier === 'willing'
      ? current + Math.trunc((next - current) * NPC_NTR.tierBehaviour.willing.jealousyPercent / 100) : next;
  }
  for (const npc of ordered) {
    if (npc.ntr.letGo) continue;
    npc.interaction.weeksNeglected = attention.has(npc.character.id) ? 0
      : lightTier >= NPC_BONDS.lordTraits.light.slowNeglectAtTier && input.week % 2 !== 0 ? npc.interaction.weeksNeglected : trialSafe(npc.interaction.weeksNeglected + 1);
  }
  for (const npc of ordered) {
    if (npc.household.notice !== 'request') continue;
    if (npc.ntr.letGo) { npc.household.notice = null; continue; }
    const delta = interactionDelta(npc, NPC_INTERACTION.requests.expireAffection, [['impatient', NPC_INTERACTION.traits.impatient.requestMultiplier]]);
    npc.character.relationshipToPlayer.affection = Math.min(100, Math.max(0, Math.trunc(npc.character.relationshipToPlayer.affection + delta)));
    npc.character.emotions.sadness = Math.min(100, Math.max(0, Math.trunc(npc.character.emotions.sadness + NPC_BONDS.drives.sadnessOnRefusal)));
    npc.household.notice = null;
    expired.push(npc.character.id);
  }
  runNpcDrives(session);
  const { requests, unasked } = runIntentStep(session, input);
  for (const npc of ordered) {
    if (!npc.life.working && npc.life.stress <= P7A_TRIAL.stressResume && (npc.raiders?.wornOutUntil===null || npc.raiders?.wornOutUntil===undefined || input.week>=npc.raiders.wornOutUntil)) {
      npc.life.working = true;
      recordNpcLifeEvent(npc.life, input.week, 'recovered');
      recovered.push(npc.character.id);
    }
  }
  const bonds = runBondStep(session, input);
  const { arcs, trait } = runArcStep(session, input);
  const secrets = runSecretStep(session, input);
  const tally: NtrWeekTally = { cityGain: 0, harassed: new Map(), encounters: new Set() };
  const ntrLines = runNtrStep(session, input, tally);
  const body = runBodyStep(session, { ...input, attended: new Set(attention.keys()) }, tally);
  for (const npc of ordered) {
    const notice = npc.interaction.noticed;
    if (notice) body.push({ npcId: npc.character.id, line: 'tsundere', text: LIPSTICK_TEXT[notice].replaceAll('{name}', npc.character.name) });
    npc.interaction.noticed = null;
  }
  session.player.prints = session.player.prints.filter(row => row.untilWeek >= input.week);
  // Recovery in the body step can close her route again. A cancelled event must not leave its warning behind.
  const cancelled = new Set<string>();
  for (const npc of ordered) if (npc.ntr.planned) {
    clearNtrPlanOutsideRoute(session, npc);
    if (!npc.ntr.planned) cancelled.add(npc.character.id);
  }
  const ntr = ntrLines?.filter(row => row.line !== 'warning' || !cancelled.has(row.npcId));
  for (const npc of ordered) npc.interaction.consentLocked = false;
  session.player.actions = createPlayerActionLog(input.week, session.player.needs.trainingSkill !== null);
  if (!wander.length && !actions.length && !requests.length && !expired.length && !unasked.length && !bonds.length && !arcs.length && !trait && !secrets.length && !ntr?.length && !body.length) return { session, report: undefined, recovered };
  const report: InteractionReport = { actions, requests, expired, ...(wander.length ? {wander} : {}), ...(unasked.length ? { unasked } : {}), ...(bonds.length ? { bonds } : {}),
    ...(arcs.length ? { arcs } : {}), ...(trait ? { trait } : {}), ...(secrets.length ? { secrets } : {}), ...(ntr?.length ? { ntr } : {}), ...(body.length ? { body } : {}) };
  for (const row of actions) Object.freeze(row);
  Object.freeze(actions); Object.freeze(report.requests); Object.freeze(report.expired);
  if (report.wander) { for (const row of report.wander) Object.freeze(row); Object.freeze(report.wander); }
  if (report.unasked) Object.freeze(report.unasked);
  if (report.bonds) { for (const row of report.bonds) Object.freeze(row); Object.freeze(report.bonds); }
  if (report.arcs) { for (const row of report.arcs) Object.freeze(row); Object.freeze(report.arcs); }
  if (report.trait) Object.freeze(report.trait);
  if (report.secrets) Object.freeze(report.secrets);
  if (report.ntr) { for (const row of report.ntr) Object.freeze(row); Object.freeze(report.ntr); }
  if (report.body) { for (const row of report.body) Object.freeze(row); Object.freeze(report.body); }
  Object.freeze(report);
  return { session, report, recovered };
}
