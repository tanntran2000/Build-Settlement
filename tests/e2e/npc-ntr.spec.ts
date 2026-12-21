import { expect, test } from '@playwright/test';
import * as core from '@haven/core';
import { exportLife, keyActivate, selectArea, selectPerson, tabTo } from './character-life-navigation.helpers.js';
import { boundaryTable, endNtrWeek, ntrAct, ntrCodec, ntrFixture, ntrMetrics, ntrReturn, ntrScreenshot, ntrSheet, openNtr, openRelationship, relationship } from './npc-ntr.helpers.js';

for (const width of [1280, 1600]) test.describe('E4a NTR at ' + width + 'px', () => {
  test.use({ viewport: { width, height: width === 1600 ? 1000 : 900 } });
  test('E4A_E01 cards have labels, Core marks and a complete keyboard path', async ({ page }, info) => {
    const s = await openNtr(page); const panel = await openRelationship(page);
    await expect(ntrSheet(page).getByRole('tab')).toHaveText(['Profile', 'Skills', '18+', 'Relationship', 'History']);
    await expect(panel.getByText('Core: not tracked', { exact: true })).toBeVisible();
    await expect(panel.getByText('Style: public', { exact: true })).toBeVisible();
    await expect(panel.getByRole('meter', { name: 'Aldric', exact: true })).toHaveAttribute('aria-valuetext', 'Live 75, Core 50, Corrupted');
    await expect(panel.getByRole('meter', { name: 'Sharing', exact: true })).toHaveAttribute('aria-valuetext', 'Live 50, Core 25, Open');
    await expect(panel.getByRole('meter', { name: 'Bram', exact: true })).toHaveCount(0);
    await expect(panel.getByText('Rhea seems restless about the Slum.', { exact: true })).toBeVisible();
    for (const name of ['Intervene (1 action)', 'Peek (1 action)', 'Plead', 'Allow from now', 'Boundaries', 'Let her go']) {
      await tabTo(page, panel.getByRole('button', { name, exact: true })); await expect(panel.getByRole('button', { name, exact: true })).toBeFocused();
    }
    await ntrMetrics(page, panel, info); await ntrScreenshot(page, info, width, 'relationship');
    expect(await exportLife(page)).toStrictEqual(s);
  });
  test('E4A_E02 Intervene dispatches exactly once and spends exactly one point', async ({ page }) => {
    const s = ntrFixture(), id = s.npcs[0].character.id;
    const expected = ntrAct(s, 'NTR_CHOOSE', { npcId: id, choice: 'intervene' }).next;
    expect(expected.player.actions.entries).toStrictEqual([{ seq: 0, npcId: id, action: 'ntrChoose', outcome: 'done' }]);
    expect(core.actionPointsLeft(expected)).toBe(4);
    await openNtr(page, s); await openRelationship(page);
    const button = relationship(page).getByRole('button', { name: 'Intervene (1 action)', exact: true });
    await tabTo(page, button); await page.keyboard.press('Space'); expect(await exportLife(page)).toStrictEqual(expected); await ntrReturn(page, id);
    await expect(button).toHaveAttribute('aria-disabled', 'true');
    await expect(button).toHaveAccessibleDescription('This event already has a choice.');
    await keyActivate(page, button); expect(await exportLife(page)).toStrictEqual(expected);
  });
  test('E4A_E03 real Peek then End Week supplies the scene and import clears its context', async ({ page }) => {
    const s = ntrFixture(), id = s.npcs[0].character.id;
    const chosen = ntrAct(s, 'NTR_CHOOSE', { npcId: id, choice: 'peek' }).next;
    const ended = ntrAct(chosen, 'END_WEEK', { expectedWeek: chosen.city.world.week });
    const rows = ended.report!.interactions!.ntr!.filter(row => row.npcId === id);
    const peeked = rows.find(row => row.line === 'peeked')!, scene = rows.find(row => row.line === 'event')!;
    expect(peeked.text).toBe('You watched through a boarded window in the alley.');
    expect(['both', 'him', 'her']).toContain(ended.next.npcs[0].ntr.lastView);
    expect(scene.text.length).toBeGreaterThan(0);
    const planned = ntrAct(ended.next, 'NEXT_WEEK').next;
    await openNtr(page, s); await openRelationship(page);
    await keyActivate(page, relationship(page).getByRole('button', { name: 'Peek (1 action)', exact: true }));
    expect(await exportLife(page)).toStrictEqual(chosen);
    await endNtrWeek(page);
    await keyActivate(page, page.getByRole('button', { name: 'Plan next week', exact: true }));
    expect(await exportLife(page)).toStrictEqual(planned);
    await selectPerson(page, id); await selectArea(page, 'Description'); await openRelationship(page);
    const frame = relationship(page).getByRole('group', { name: 'Peek scene', exact: true });
    await expect(frame).toContainText(scene.text); await expect(frame).toContainText('a boarded window in the alley');
    await expect(frame.locator('img')).toHaveCount(0);
    await openNtr(page, planned); await openRelationship(page);
    await expect(relationship(page).getByRole('group', { name: 'Peek scene', exact: true })).toHaveCount(0);
    expect(await exportLife(page)).toStrictEqual(planned);
  });
  test('E4A_E04 Plead and Allow use the stored card and preserve free action points', async ({ page }) => {
    for (const answer of ['plead', 'allow'] as const) {
      const s = ntrFixture(), id = s.npcs[0].character.id;
      const expected = ntrAct(s, 'NTR_CONFRONT', { npcId: id, confrontationId: 'prior-card', answer }).next;
      expect(expected.npcs[0].ntr.confrontations).toStrictEqual([]); expect(core.actionPointsLeft(expected)).toBe(5);
      if (answer === 'plead') expect(expected.npcs[0].ntr.lanes[1]).toStrictEqual({ id: 'r1', live: 65, core: 50 });
      else expect(expected.npcs[0].ntr.boundaries).toStrictEqual({ r1: { harassment: false, encounter: true } });
      await openNtr(page, s); await openRelationship(page);
      await expect(relationship(page).getByText('Aldric · Encounter · Week 1', { exact: true })).toBeVisible();
      await keyActivate(page, relationship(page).getByRole('button', { name: answer === 'plead' ? 'Plead' : 'Allow from now', exact: true }));
      expect(await exportLife(page)).toStrictEqual(expected);
      await expect(relationship(page).getByRole('button', { name: 'Plead', exact: true })).toHaveCount(0);
    }
  });
  test('E4A_E05 every boundary cell is keyboard reachable and changes only its own kind', async ({ page }, info) => {
    const s = await openNtr(page); await openRelationship(page);
    const opener = relationship(page).getByRole('button', { name: 'Boundaries', exact: true });
    await keyActivate(page, opener); const table = boundaryTable(page);
    await expect(table.getByRole('rowheader')).toHaveText(['Strangers', 'Aldric', 'a man', 'a man']);
    await expect(table.getByRole('columnheader')).toHaveText(['Who', 'Harassment', 'Encounter']);
    await expect(table.getByRole('button')).toHaveCount(8);
    for (const button of await table.getByRole('button').all()) { await tabTo(page, button); await expect(button).toHaveAttribute('aria-pressed', 'false'); }
    const button = table.getByRole('row').nth(2).getByRole('button').nth(1);
    await tabTo(page, button); await page.keyboard.press('Space');
    const expected = ntrAct(s, 'NTR_BOUNDARY', { npcId: s.npcs[0].character.id, laneId: 'r1', kind: 'encounter', allowed: true }).next;
    expect(await exportLife(page)).toStrictEqual(expected); await ntrReturn(page, s.npcs[0].character.id); await keyActivate(page, opener);
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(button).toHaveText('Allowed'); await ntrScreenshot(page, info, width, 'boundaries');
    await keyActivate(page, relationship(page).getByRole('button', { name: 'Back to Relationship', exact: true }));
    await expect(opener).toBeFocused();
  });
  test('E4A_E06 Let go requires confirmation, traps focus and retains the paid choice', async ({ page }) => {
    const original = ntrFixture(), id = original.npcs[0].character.id;
    const s = ntrAct(original, 'NTR_CHOOSE', { npcId: id, choice: 'peek' }).next;
    const expected = ntrAct(s, 'NTR_LET_GO', { npcId: id }).next;
    expect(core.actionPointsLeft(expected)).toBe(4);
    expect(expected.npcs[0].ntr.choice).toBeNull(); expect(expected.npcs[0].ntr.confrontations).toStrictEqual([]);
    await openNtr(page, s); await openRelationship(page);
    const opener = relationship(page).getByRole('button', { name: 'Let her go', exact: true });
    const dialog = page.getByRole('dialog', { name: 'Let her go?', exact: true });
    await keyActivate(page, opener); await expect(dialog.getByRole('button', { name: 'Cancel', exact: true })).toBeFocused();
    for (let i = 0; i < 4; i++) { await page.keyboard.press('Tab'); expect(await dialog.evaluate(node => node.contains(document.activeElement))).toBe(true); }
    await page.keyboard.press('Shift+Tab'); expect(await dialog.evaluate(node => node.contains(document.activeElement))).toBe(true);
    await page.keyboard.press('Escape'); await expect(dialog).toBeHidden(); await expect(opener).toBeFocused();
    expect(await exportLife(page)).toStrictEqual(s); await ntrReturn(page, id);
    await keyActivate(page, opener); await keyActivate(page, dialog.getByRole('button', { name: 'Cancel', exact: true }));
    expect(await exportLife(page)).toStrictEqual(s); await ntrReturn(page, id);
    await test.step('E4A_FIX1_FORM precondition: open Intimacy before Let go', async () => {
      await keyActivate(page, ntrSheet(page).getByRole('button', { name: 'Intimacy (1 action)', exact: true }));
      await expect(ntrSheet(page).getByLabel('Intimacy part', { exact: true })).toBeVisible();
    });
    await keyActivate(page, opener); await keyActivate(page, dialog.getByRole('button', { name: 'Confirm let go', exact: true }));
    await expect(dialog).toBeHidden(); await expect(relationship(page).getByText('Let go', { exact: true })).toBeVisible();
    await test.step('E4A_FIX1_MOVED_ACTIONS: verify retained and removed buttons on the visible sheet', async () => {
      await expect(ntrSheet(page)).toBeVisible();
      await expect(ntrSheet(page).getByRole('button', { name: 'Talk (1 action)', exact: true })).toBeVisible();
      await expect(ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true })).toHaveCount(0);
      await expect(ntrSheet(page).getByRole('button', { name: 'Intimacy (1 action)', exact: true })).toHaveCount(0);
    });
    await test.step('E4A_FIX1_FORM: Let go removes every open Intimacy control', async () => {
      await expect(ntrSheet(page).getByLabel('Intimacy part', { exact: true }), 'E4A_FIX1_FORM: selector must be removed').toHaveCount(0);
      await expect(ntrSheet(page).getByRole('button', { name: 'Continue (1 action)', exact: true })).toHaveCount(0);
      await expect(ntrSheet(page).getByRole('button', { name: 'Cancel intimacy', exact: true })).toHaveCount(0);
    });
    expect(await exportLife(page)).toStrictEqual(expected);
  });
  for (const [mode, reason] of [
    ['points', 'No action points remain this week.'], ['chosen', 'This event already has a choice.'],
    ['event', 'There is no warned event.'], ['refusal', 'Answer the pending refusal first.'],
  ] as const) test('E4A_E07 ' + mode + ' disables choices without dispatch', async ({ page }) => {
    let s = ntrFixture(); const id = s.npcs[0].character.id;
    if (mode === 'points') s.player.actions.entries = Array.from({ length: 5 }, (_, seq) => ({ seq, npcId: id, action: 'talk' as const, outcome: 'done' as const }));
    if (mode === 'chosen') s = ntrAct(s, 'NTR_CHOOSE', { npcId: id, choice: 'peek' }).next;
    if (mode === 'event') s.npcs[0].ntr.planned = null;
    if (mode === 'refusal') { s.player.actions.entries = [{ seq: 0, npcId: id, action: 'date', outcome: 'refused' }]; s.player.actions.pending = { seq: 0, npcId: id, action: 'date', part: null }; }
    s = ntrCodec(s); await openNtr(page, s); await openRelationship(page);
    for (const name of ['Intervene (1 action)', 'Peek (1 action)']) {
      const button = relationship(page).getByRole('button', { name, exact: true }); await expect(button).toHaveAttribute('aria-disabled', 'true');
      await expect(button).toHaveAccessibleDescription(reason); await keyActivate(page, button); expect(await exportLife(page)).toStrictEqual(s); await ntrReturn(page, id);
    }
  });
  test('E4A_E08 pending notice blocks boundaries and Allow while Plead remains free', async ({ page }) => {
    const input = ntrFixture(); input.npcs[0].household.notice = 'request'; const s = ntrCodec(input);
    await openNtr(page, s); await openRelationship(page);
    const allow = relationship(page).getByRole('button', { name: 'Allow from now', exact: true });
    await expect(allow).toHaveAttribute('aria-disabled', 'true'); await expect(allow).toHaveAccessibleDescription('Answer the pending refusal or notice first.');
    await keyActivate(page, allow); expect(await exportLife(page)).toStrictEqual(s); await ntrReturn(page, s.npcs[0].character.id);
    await expect(relationship(page).getByRole('button', { name: 'Plead', exact: true })).toHaveAttribute('aria-disabled', 'false');
    const boundaries = relationship(page).getByRole('button', { name: 'Boundaries', exact: true });
    await expect(boundaries).toHaveAttribute('aria-disabled', 'true');
    await expect(boundaries).toHaveAccessibleDescription('Answer the pending refusal or notice first.');
    await keyActivate(page, boundaries);
    expect(await exportLife(page)).toStrictEqual(s);
  });
});
