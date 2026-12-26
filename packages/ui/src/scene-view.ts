import { NPC_LIPSTICK, NPC_NTR, truthPercent, type CharacterLifeSessionState } from '@haven/core';
import { answerSceneAvailability } from '../../simulation/src/npc-lipstick-command.js';
import text from './scene-text.json';

export function sceneView(session: CharacterLifeSessionState) {
  const scene = session.player.scene, npc = session.npcs.find(n => n.character.id === scene?.npcId);
  if (!scene || !npc) return null;
  const mood = scene.mood;
  const man = npc.ntr.regulars.find(n => n.id === scene.laneId)?.name ?? NPC_NTR.text.stranger;
  const fill = (template: string) => template.replaceAll('{man}', /^["“]?\{man\}/.test(template) ? man[0].toUpperCase() + man.slice(1) : man).replaceAll('{colour}', scene.colour ?? '').replaceAll('{name}', npc.character.name);
  const result: string[] = [];
  if (scene.answer === 'truth') result.push(fill(text.truth[mood]));
  if (scene.answer === 'excuse') result.push(fill(text.excuse[mood]));
  if (scene.answer === 'silent') result.push(text.silent);
  if (scene.answer === 'followed' || scene.answer === 'noticed') {
    result.push(fill(text.follow));
    const spot = NPC_NTR.peek.spots[scene.kind === 'door' ? 'post' : 'tavern'];
    if (scene.view) result.push(fill(NPC_NTR.text.view[scene.view]).replaceAll('{spot}', spot));
    if (scene.answer === 'noticed') result.push(text.noticed);
  }
  const labels = {
    ask: text.ask.replace('{percent}', String(truthPercent(npc, scene))),
    silent: text.sayNothing.replace('{live}', String(NPC_LIPSTICK.scene.silentLive)),
    follow: text.followButton.replace('{percent}', String(NPC_NTR.peek.caughtPercent)),
  };
  return {
    title: text.title[scene.kind], opening: text.opening[scene.kind][mood], clue: fill(text.lips[scene.lips ?? 'none'][mood]), result,
    buttons: scene.answer === null ? (['ask', 'silent', 'follow'] as const).map(answer => ({ answer, label: labels[answer], reason: answerSceneAvailability(session, { type: 'ANSWER_SCENE', expectedRevision: session.city.revision, answer })?.message ?? null })) : [],
  };
}
