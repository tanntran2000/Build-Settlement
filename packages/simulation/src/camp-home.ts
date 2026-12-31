import { addRecent, canSpendMoney, hasWeeklyKeys, isLiveCharacterLifeSessionState, NPC_CAMP, NPC_CAMP_TEXT as T, patientHospital, sceneOpen, SCENE_OPEN, treatHold,
  type CharacterLifeSessionState } from '@haven/core';
import type { CharacterLifeCommandResult } from './character-life-command.js';
import { suppliedHospitals } from './npc-care-command.js';

const fail = (code: string, message: string): CharacterLifeCommandResult => ({ success: false, error: { code, message } });
export function reconcilePatients(session: CharacterLifeSessionState, lines?: string[], week = session.city.world.week - Number(session.city.phase === 'report')): void {
  const counts = new Map<string, number>();
  for (const npc of [...session.npcs].sort((a, b) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0)) {
    const r = npc.raiders;
    if (!r?.patient) continue;
    const b = patientHospital(session.city, r.patient), count = (counts.get(r.patient) ?? 0) + 1;
    if (!b || count > b.level || r.hold === 0) {
      r.patient = null;
      const line = T.discharged.replaceAll('{name}', npc.character.name);
      if (!npc.life.history.recent.some(e => e.week === week && e.kind === line)) addRecent(npc.life, week, line);
      if (lines && !lines.includes(line)) lines.push(line);
    }
    else counts.set(r.patient, count);
  }
}
export function admitNpc(session: CharacterLifeSessionState, raw: Record<string, unknown>): CharacterLifeCommandResult {
  if (!hasWeeklyKeys(raw, ['type', 'expectedRevision', 'npcId', 'tileId']) || typeof raw.npcId !== 'string' || !(raw.tileId === null || typeof raw.tileId === 'string'))
    return fail('INVALID_COMMAND', T.hospitalUnavailable);
  if (raw.expectedRevision !== session.city.revision) return fail('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
  if (session.city.phase !== 'planning') return fail('FORBIDDEN', 'Read the report, then choose Plan next week.');
  const npc = session.npcs.find(n => n.character.id === raw.npcId), r = npc?.raiders;
  if (!npc || !r || (raw.tileId === null ? r.patient === null : r.hold === 0)) return fail('NO_NEED', T.noTreatmentNeed);
  if (sceneOpen(session, npc.character.id)) return { success: false, error: SCENE_OPEN };
  if (session.player.actions.pending?.npcId === raw.npcId) return fail('REFUSAL_OPEN', 'Answer the pending refusal first.');
  if (npc.household.training || session.camp.answer?.kind === 'attack' && session.camp.answer.npcId === raw.npcId) return fail('NPC_BUSY', T.admitBusy);
  if (raw.tileId !== null) {
    const shop = suppliedHospitals(session).find(s => s.id === raw.tileId);
    if (!shop || !patientHospital(session.city, raw.tileId as string)) return fail('NO_SHOP', T.hospitalUnavailable);
    const b = patientHospital(session.city, raw.tileId as string)!;
    if (session.npcs.filter(n => n !== npc && n.raiders?.patient === raw.tileId).length >= b.level) return fail('HOSPITAL_FULL', T.hospitalFull);
    if (!canSpendMoney(session.player.purse, NPC_CAMP.home.hospital.moneyMilli)) return fail('NOT_ENOUGH_MONEY', T.treatmentMoney);
  }
  const next = structuredClone(session), n = next.npcs.find(n => n.character.id === raw.npcId)!;
  n.raiders!.patient = raw.tileId as string | null;
  if (raw.tileId !== null) {
    n.ntr.planned = null; n.ntr.choice = null;
    if (next.camp.call?.npcId === raw.npcId) next.camp.call = null;
  }
  next.city.revision++;
  return isLiveCharacterLifeSessionState(next) ? { success: true, next } : fail('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.');
}
export function runCampHomeWeek(session: CharacterLifeSessionState, week: number, lines: string[], operating?: ReadonlySet<string>, medical?: ReadonlyMap<string, number>): void {
  reconcilePatients(session, lines, week - 1);
  for (const npc of session.npcs) {
    const line = T.discharged.replaceAll('{name}', npc.character.name);
    if (npc.life.history.recent.some(e => e.week === week - 1 && e.kind === line) && !lines.includes(line)) lines.push(line);
  }
  const jail = session.camp.jailed !== null && session.camp.quietUntil !== null && week <= session.camp.quietUntil;
  const paidJail = jail && canSpendMoney(session.player.purse, NPC_CAMP.leader.jail.moneyMilli);
  if (paidJail) {
    session.player.purse.moneyMilli -= NPC_CAMP.leader.jail.moneyMilli;
    lines.push(T.jailPaid.replaceAll('{money}', String(NPC_CAMP.leader.jail.moneyMilli / 1000)));
  }
  else if (jail) lines.push(T.jailUnpaid);
  const available = operating ?? new Set(suppliedHospitals(session).map(s => s.id));
  const waiting = session.npcs.filter(n => n.raiders?.patient && n.raiders.homeWeek !== week);
  for (const npc of waiting) if (!available.has(npc.raiders!.patient!)) lines.push(T.hospitalIdle.replaceAll('{name}', npc.character.name));
  const patients = waiting.filter(n => available.has(n.raiders!.patient!));
  const price = patients.length * NPC_CAMP.home.hospital.moneyMilli;
  const treated = new Set(session.npcs.filter(n => (n.raiders?.healed ?? 0) > 0).map(n => n.character.id));
  if (patients.length && !canSpendMoney(session.player.purse, price)) lines.push(T.treatmentUnpaid);
  else if (patients.length) {
    session.player.purse.moneyMilli -= price;
    for (const npc of patients) {
      const tileId = npc.raiders!.patient!, rule = NPC_CAMP.home.hospital;
      const skill = medical === undefined
        ? session.npcs.find(n => n.postTileId === tileId && n.postLead && n.life.working && !n.raiders?.patient)?.character.skills.medical ?? rule.medicalFrom
        : medical.get(tileId) ?? rule.medicalFrom;
      treatHold(npc, -rule.hold + Math.floor(Math.max(0, skill - rule.medicalFrom) / rule.medicalStep));
      treated.add(npc.character.id);
      lines.push(T.treated.replaceAll('{name}', npc.character.name));
    }
  }
  for (const npc of session.npcs) {
    const r = npc.raiders;
    if (!r) continue;
    if (paidJail && treated.has(npc.character.id)) treatHold(npc, NPC_CAMP.leader.jail.treatment);
    if (r.haunted) npc.life.stress = Math.min(100, npc.life.stress + NPC_CAMP.home.haunted.stress);
    r.healed = 0; r.inside = false;
    if (r.homeWeek === week && r.hold > 0) lines.push(T.homeDanger.replaceAll('{name}', npc.character.name));
  }
}
