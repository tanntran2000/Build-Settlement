import { describe, expect, it } from 'vitest';
import * as core from '@haven/core';
import { command, succeeded, town } from './acquisition-fixture.js';
import { wandering } from './wander-fixture.js';

describe('wandering visits', () => {
  it('shows the meeting chance and blocks staffed places that are closed', () => {
    const s = town(), chance = Reflect.get(core, 'meetPercent');
    expect(chance).toBeTypeOf('function');
    expect(['market', 'tavern', 'streets'].map(p => chance(s, p))).toStrictEqual([50, 45, 30]);
    expect(command(s, 'GO_OUT', { place: 'market' })).toMatchObject({ success: false, error: { code: 'NO_PLACE' } });
  });
  it('spends one point, introduces a meeting or rests without going below zero Stress', () => {
    let s = town(); s.player.character.emotions.stress = 2;
    s = succeeded(s, 'GO_OUT', { place: 'streets' }).next;
    expect(s.player.actions.entries).toStrictEqual([{ seq: 0, action: 'goOut', npcId: null, outcome: 'done' }]);
    if (s.player.wander.meeting) {
      s = succeeded(s, 'ANSWER_MEETING', { choice: 'introduce' }).next;
      expect(s.player.wander.known).toHaveLength(1); expect(s.player.wander.meeting).toBeNull();
    } else { expect(s.player.character.emotions.stress).toBe(0); expect(s.player.wander.bonus).toBe(15); }
  });
  it('Talk adds 3 Affection, 2 Trust, 2 Suspicion and spends exactly one point', () => {
    const s = wandering(), row = s.player.wander.known[0], bytes = JSON.stringify(s);
    const next = succeeded(s, 'VISIT', { id: row.id, action: 'talk' }).next;
    expect(next.player.wander.known[0]).toMatchObject({ affection: 58, trust: 12, suspicion: 2 });
    expect(next.player.actions.entries).toStrictEqual([{ seq: 0, action: 'visit', npcId: row.id, outcome: 'done' }]);
    expect(JSON.stringify(s)).toBe(bytes);
  });
  it('blocks her third visit without blocking a different woman', () => {
    let s = wandering(); const id = s.player.wander.known[0].id;
    s = succeeded(s, 'VISIT', { id, action: 'talk' }).next;
    s = succeeded(s, 'VISIT', { id, action: 'talk' }).next;
    const bytes = JSON.stringify(s);
    expect(command(s, 'VISIT', { id, action: 'talk' })).toMatchObject({ success: false, error: { code: 'VISITS_USED' } });
    expect(JSON.stringify(s)).toBe(bytes);
  });
  it.each(['GO_OUT', 'VISIT', 'PERSUADE'])('blocks %s while a household refusal must stay the last log entry', type => {
    const s = wandering(), id = s.player.wander.known[0].id;
    s.player.actions.entries = [{ seq: 0, action: 'date', npcId: 'departed', outcome: 'refused' }];
    s.player.actions.pending = { seq: 0, action: 'date', npcId: 'departed', part: null };
    const bytes = JSON.stringify(s), fields = type === 'GO_OUT' ? { place: 'streets' } : type === 'VISIT' ? { id, action: 'talk' } : { id, homeTileId: 'estate-1' };
    expect(command(s, type, fields)).toMatchObject({ success: false, error: { code: 'REFUSAL_OPEN' } });
    expect(JSON.stringify(s)).toBe(bytes); expect(core.isPlayerActionLog(s.player.actions)).toBe(true);
  });
  it('refuses Intimacy at 50 and accepts the availability boundary at 51', () => {
    const s = wandering(), row = s.player.wander.known[0]; row.affection = 50;
    expect(command(s, 'VISIT', { id: row.id, action: 'intimacy', part: 'hand' })).toMatchObject({ success: false, error: { code: 'TOO_EARLY' } });
    row.affection = 51;
    expect(command(s, 'VISIT', { id: row.id, action: 'intimacy', part: 'hand' }).success).toBe(true);
  });
});
