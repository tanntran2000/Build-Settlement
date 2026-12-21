
it('E3B_GUARD generates an applicable Brothel Date without a Tavern', () => {
  const state = mainFixture('hall-39', 1), { commands, properties } = bot();
  const built = realExecute(state, { type: 'BUILD', expectedRevision: state.city.revision, tileId: 'slum-1', typeId: 'brothel' });
  expect(built.success, 'E3B guard building setup').toBe(true); if (!built.success) throw Error(built.error.message);
  const s = built.next, before = snapshot(s); let found: unknown;
  for (const tail of [0, 0.999999]) for (let ticket = 0; ticket < 512; ticket++) {
    let calls = 0; const raw: unknown = commands.drawCommand(s, () => calls++ === 0 ? 0 : calls === 2 ? (ticket + 0.5) / 512 : tail);
    if (raw && typeof raw === 'object' && Reflect.get(raw, 'type') === 'NPC_ACTION' &&
        Reflect.get(raw, 'action') === 'date' && Reflect.get(raw, 'venue') === 'brothel') found = raw;
  }
  expect(found, 'E3B target: guard generates the Brothel field').toStrictEqual({ type: 'NPC_ACTION', expectedRevision: s.city.revision, npcId: s.npcs[0].character.id, action: 'date', venue: 'brothel' });
  const result = realExecute(deepFreeze(s), found); expect(result.success).toBe(true);
  expect(properties.checkStep(s, before, result, true)).toBe(null); expect(snapshot(s)).toBe(before);
});
