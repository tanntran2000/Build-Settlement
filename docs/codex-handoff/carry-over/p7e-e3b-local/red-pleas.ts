
it('E3B_RELOAD_PLEAS preserves a nonzero plea across JSON/store and next resolution', () => {
  let s = ready(); lane(npc(s), 60, 0); npc(s).ntr.confrontations = [card(s, 'plead-card'), card(s, 'allow-card')];
  s = ok(s, 'NTR_CONFRONT', { confrontationId: 'plead-card', answer: 'plead' });
  expect(npc(s).ntr.pleas).toBe(1); expect(npc(s).ntr.lanes[0].live).toBe(50);
  s = ok(s, 'NTR_CONFRONT', { confrontationId: 'allow-card', answer: 'allow' });
  s = ok(s, 'NTR_CHOOSE');
  const portable = reload(s), records = sessionToRecords('e3b-pleas', s), before = JSON.stringify(records), stored = recordsToSession(records);
  expect(npc(portable).ntr.pleas).toBe(1); expect(npc(stored).ntr.pleas).toBe(1);
  expect(portable).toStrictEqual(s); expect(stored).toStrictEqual(s); expect(JSON.stringify(records)).toBe(before);
  roll(); expect(resolve(portable)).toStrictEqual(resolve(s)); expect(resolve(stored)).toStrictEqual(resolve(s));
});
