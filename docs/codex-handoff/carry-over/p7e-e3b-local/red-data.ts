
it('E3B_CATALOG date history requires the exact venue token', () => {
  const validate = required<Validate>('validateNpcInteraction');
  const value = structuredClone(shipped()); value.history.date = 'You spent time together at the Tavern.';
  exactError(() => validate(value), 'npc-interaction.json#history.date: expected {venue}');
});
it.each(['tavern', 'brothel'])('E3B_PENDING accepts date-only optional %s without changing its bytes', venue => {
  const check = required<Check>('isPlayerActionLog'), npcId = 'npc_w1_guild_0';
  const value = { week: 2, entries: [{ seq: 0, action: 'date', npcId, outcome: 'refused' }], pending: { seq: 0, npcId, action: 'date', part: null, venue } };
  const before = JSON.stringify(value); expect(check(value), 'E3B target: optional date venue').toBe(true); expect(JSON.stringify(value)).toBe(before);
});
it('E3B_CONTROL pending venue rejects invalid action values and extra fields, keeping old records', () => {
  const check = required<Check>('isPlayerActionLog'), npcId = 'npc_w1_guild_0';
  const old = { week: 2, entries: [{ seq: 0, action: 'date', npcId, outcome: 'refused' }], pending: { seq: 0, npcId, action: 'date', part: null } };
  const before = JSON.stringify(old); expect(check(old)).toBe(true); expect(JSON.stringify(old)).toBe(before);
  for (const venue of ['unknown', null, undefined, 1]) expect(check({ ...old, pending: { ...old.pending, venue } })).toBe(false);
  expect(check({ ...old, pending: { ...old.pending, venue: 'brothel', extra: true } })).toBe(false);
  expect(check({ ...old, entries: [{ ...old.entries[0], action: 'intimacy' }], pending: { ...old.pending, action: 'intimacy', part: 'hand', venue: 'brothel' } })).toBe(false);
});
