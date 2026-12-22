import { expect, test } from '@playwright/test';
import * as core from '@haven/core';
import { exportLife, go, keyActivate, keyPost, selectArea, selectPerson, tabTo } from './character-life-navigation.helpers.js';
import { bodyDetails, bodyPanel, bodyPartNames, bodyScreenshot, chooseDateVenue, ntrBodyFixture, ntrDateFixture, boundaryTable, endNtrWeek, ntrAct, ntrCodec, ntrFixture, ntrMetrics, ntrReturn, ntrScreenshot, ntrSheet, openBody, openNtr, openRelationship, relationship } from './npc-ntr.helpers.js';

for (const width of [1280, 1600]) test.describe('E4a NTR at ' + width + 'px', () => {
  test.use({ viewport: { width, height: width === 1600 ? 1000 : 900 } });
  test('E4A_E01 cards have labels, Core marks and a complete keyboard path', async ({ page }, info) => {
    const s = await openNtr(page); const panel = await openRelationship(page);
    await expect(ntrSheet(page).getByRole('tab')).toHaveText(['Profile', 'Skills', '18+', 'Relationship', 'Body history', 'History']);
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
      expect(await exportLife(page)).toStrictEqual(expected); await ntrReturn(page, s.npcs[0].character.id);
      await expect(relationship(page)).toBeVisible();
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

for (const width of [1280, 1600]) test.describe('E4b Body history and Date at ' + width + 'px', () => {
  test.use({ viewport: { width, height: width === 1600 ? 1000 : 900 } });
  test('E4B_E01 keyboard opens all five cards and returns focus to their grid buttons', async ({ page }, info) => {
    const s = await openNtr(page, ntrBodyFixture()), panel = await openBody(page);
    await expect(panel.getByRole('group', { name: 'Body history grid', exact: true })).toBeVisible();
    const expected = [['Hand', 'Novice', 2], ['Mouth', 'Professional', 11], ['Breast', 'Expert', 2], ['Vagina', 'Novice', 4], ['Ass', 'Professional', 0]] as const;
    for (const [name, tier, count] of expected) {
      const card = panel.getByRole('group', { name, exact: true }); await expect(card).toContainText(tier); await expect(card).toContainText('Recorded: ' + count);
      await expect(card.getByRole('img', { name: name + ' image slot', exact: true })).toHaveText('No image');
    }
    await bodyScreenshot(page, info, width, 'history');
    for (const name of bodyPartNames) {
      const detail = await bodyDetails(page, name); await expect(detail.getByRole('button', { name: 'Back to grid', exact: true })).toBeFocused();
      await keyActivate(page, detail.getByRole('button', { name: 'Back to grid', exact: true }));
      await expect(panel.getByRole('button', { name: 'Open details: ' + name, exact: true })).toBeFocused();
    }
    await expect(panel.locator('img,canvas,svg')).toHaveCount(0); expect(await exportLife(page)).toStrictEqual(s);
  });
  test('E4B_E02 details show exact how counts, Earlier, acts and disclosed partners', async ({ page }, info) => {
    const s = await openNtr(page, ntrBodyFixture()); await openBody(page); const detail = await bodyDetails(page, 'Mouth');
    const how = detail.getByRole('group', { name: 'How it happened', exact: true }); await expect(how).toBeVisible();
    for (const [name, count] of [['Together', 3], ['Cheating', 5], ['Shared', 3]] as const) {
      await expect(how.getByText(name + ': ' + count, { exact: true })).toBeVisible();
      const meter = how.getByRole('meter', { name, exact: true }); await expect(meter).toHaveAttribute('aria-valuenow', String(count)); await expect(meter).toHaveAttribute('aria-valuemax', '11');
    }
    const rows = detail.getByRole('table', { name: 'Mouth acts', exact: true }).getByRole('row');
    await expect(rows).toHaveCount(5); await expect(rows.first().getByRole('columnheader')).toHaveText(['Act', 'Count', 'Partners']);
    for (const [index, values] of [['Earlier', '3', 'You · Strangers'], ['Kissing', '1', 'Strangers'], ['Oral', '7', 'You · Aldric · a man · a man · Strangers'], ['Swallow', '0', 'No recorded partners']].entries()) await expect(rows.nth(index + 1).locator('th,td')).toHaveText(values);
    await expect(detail).not.toContainText(/Bram|Corwin/); await bodyScreenshot(page, info, width, 'details'); expect(await exportLife(page)).toStrictEqual(s);
  });
  test('E4B_E03 previous next and edge controls preserve detail focus without changing records', async ({ page }) => {
    const s = await openNtr(page, ntrBodyFixture()); await openBody(page); let detail = await bodyDetails(page, 'Hand');
    const previous = () => detail.getByRole('button', { name: 'Previous part', exact: true });
    await expect(previous()).toHaveAccessibleDescription('This is the first part.'); await keyActivate(page, previous()); await expect(detail).toBeVisible();
    for (const name of bodyPartNames.slice(1)) {
      await keyActivate(page, detail.getByRole('button', { name: 'Next part', exact: true }));
      detail = bodyPanel(page).getByRole('region', { name: name + ' details', exact: true }); await expect(detail).toBeVisible();
      await expect(detail.getByRole('button', { name: 'Next part', exact: true })).toBeFocused();
    }
    await expect(detail.getByRole('button', { name: 'Next part', exact: true })).toHaveAccessibleDescription('This is the last part.');
    await keyActivate(page, detail.getByRole('button', { name: 'Next part', exact: true })); await expect(detail).toBeVisible();
    for (const name of bodyPartNames.slice(0, -1).reverse()) { await keyActivate(page, previous()); detail = bodyPanel(page).getByRole('region', { name: name + ' details', exact: true }); await expect(detail).toBeVisible(); await expect(previous()).toBeFocused(); }
    expect(await exportLife(page)).toStrictEqual(s);
  });
  test('E4B_E04 empty body has finite zero bars and no recorded partners', async ({ page }) => {
    const input = ntrBodyFixture(); input.npcs[0].body = {}; const s = await openNtr(page, ntrCodec(input)); await openBody(page);
    const detail = await bodyDetails(page, 'Mouth'); await expect(detail.getByText('No recorded partners', { exact: true })).toHaveCount(3);
    for (const name of ['Together', 'Cheating', 'Shared']) await expect(detail.getByText(name + ': 0', { exact: true })).toBeVisible();
    const how = detail.getByRole('group', { name: 'How it happened', exact: true }); await expect(how).toBeVisible();
    await expect(how.getByRole('meter')).toHaveCount(3);
    for (const name of ['Together', 'Cheating', 'Shared']) {
      const meter = how.getByRole('meter', { name, exact: true }); await expect(meter).toHaveAttribute('aria-valuenow', '0');
      const computedWidth = await meter.evaluate(element => Number.parseFloat(getComputedStyle(element).width));
      expect(Number.isFinite(computedWidth), name + ' has a finite computed width').toBe(true); expect(computedWidth, name + ' empty width').toBe(0);
    }
    await expect(detail.getByRole('table', { name: 'Mouth acts', exact: true }).getByRole('row')).toHaveCount(4); expect(await exportLife(page)).toStrictEqual(s);
  });
  test('E4B_FIX1_RESET action selections reset after revisions in the same sheet', async ({ page }, info) => {
    const input = ntrBodyFixture();
    input.city.society!.items.storage = [
      { item: { id: 1, defId: 'common-ring' }, expiresWeek: input.city.world.week + 2 },
      { item: { id: 2, defId: 'common-ring' }, expiresWeek: input.city.world.week + 2 },
    ];
    input.city.society!.items.nextItemId = 3;
    const s = ntrCodec(input), id = s.npcs[0].character.id;
    const first = ntrAct(s, 'NPC_ACTION', { npcId: id, action: 'talk' }).next;
    const expected = ntrAct(first, 'NPC_ACTION', { npcId: id, action: 'talk' }).next;
    await openNtr(page, s);
    const actions = ntrSheet(page).getByRole('region', { name: 'Actions for Rhea', exact: true });
    const intimacy = actions.getByRole('group', { name: 'Choose a part', exact: true });
    const part = intimacy.getByLabel('Intimacy part', { exact: true });
    await expect(actions).toBeVisible();
    await keyActivate(page, actions.getByRole('button', { name: 'Intimacy (1 action)', exact: true }));
    await expect(intimacy).toBeVisible(); await part.selectOption('mouth'); await expect(part).toHaveValue('mouth');
    await keyActivate(page, actions.getByRole('button', { name: 'Talk (1 action)', exact: true }));
    await expect(page.getByTestId('life-shell')).toHaveAttribute('data-revision', String(first.city.revision));
    await expect(intimacy).toBeHidden();
    await keyActivate(page, actions.getByRole('button', { name: 'Intimacy (1 action)', exact: true }));
    await expect(intimacy).toBeVisible();
    const actualPart = await part.inputValue();
    await expect.soft(part, 'E4B_FIX1_RESET: Intimacy returns to Hand after a revision').toHaveValue('hand');
    await keyActivate(page, intimacy.getByRole('button', { name: 'Cancel intimacy', exact: true }));
    const gift = actions.getByRole('group', { name: 'Choose a gift', exact: true });
    const item = gift.getByLabel('Storage item', { exact: true });
    await keyActivate(page, actions.getByRole('button', { name: 'Gift (1 action)', exact: true }));
    await expect(gift).toBeVisible(); await expect(item).toHaveValue('1');
    await item.selectOption('2'); await expect(item).toHaveValue('2');
    await keyActivate(page, actions.getByRole('button', { name: 'Talk (1 action)', exact: true }));
    await expect(page.getByTestId('life-shell')).toHaveAttribute('data-revision', String(expected.city.revision));
    await expect(gift).toBeHidden();
    await keyActivate(page, actions.getByRole('button', { name: 'Gift (1 action)', exact: true }));
    await expect(gift).toBeVisible();
    const actualItem = await item.inputValue();
    await expect.soft(item, 'E4B_FIX1_RESET: Gift returns to the first storage item after a revision').toHaveValue('1');
    await info.attach('reset-selections-' + width, { body: JSON.stringify({ part: actualPart, itemId: actualItem }), contentType: 'application/json' });
    await keyActivate(page, gift.getByRole('button', { name: 'Cancel gift', exact: true }));
    expect(await exportLife(page)).toStrictEqual(expected);
  });
  test('E4B_FIX1_HEADER Count header fits on one line', async ({ page }, info) => {
    const s = await openNtr(page, ntrBodyFixture()); await openBody(page); const detail = await bodyDetails(page, 'Mouth');
    const table = detail.getByRole('table', { name: 'Mouth acts', exact: true });
    const count = table.getByRole('columnheader', { name: 'Count', exact: true });
    const act = table.getByRole('columnheader', { name: 'Act', exact: true });
    await expect(count).toBeVisible(); await expect(act).toBeVisible();
    const metrics = await count.evaluate(element => {
      const range = document.createRange(); range.selectNodeContents(element);
      return { textHeight: range.getBoundingClientRect().height, scrollWidth: element.scrollWidth, clientWidth: element.clientWidth };
    });
    const actHeight = await act.evaluate(element => {
      const range = document.createRange(); range.selectNodeContents(element); return range.getBoundingClientRect().height;
    });
    await info.attach('count-header-' + width, { body: JSON.stringify({ ...metrics, actHeight }), contentType: 'application/json' });
    expect(metrics.textHeight, 'E4B_FIX1_HEADER: Count text stays on one line like Act').toBeLessThanOrEqual(actHeight);
    expect(metrics.scrollWidth, 'E4B_FIX1_HEADER: Count fits its column').toBeLessThanOrEqual(metrics.clientWidth);
    expect(await exportLife(page)).toStrictEqual(s);
  });
  test('E4B_FIX2_COUNT a long recorded count stays inside its own cell', async ({ page }, info) => {
    const input = ntrBodyFixture();
    input.npcs[0].body.mouth = { acts: { earlier: { player: 1_000_000_000 } }, how: { together: 1_000_000_000, cheating: 0, shared: 0 } };
    const s = await openNtr(page, ntrCodec(input)); await openBody(page); const detail = await bodyDetails(page, 'Mouth');
    const row = detail.getByRole('table', { name: 'Mouth acts', exact: true }).getByRole('row').nth(1);
    const count = row.getByRole('cell', { name: '1000000000', exact: true }), partner = row.getByRole('cell', { name: 'You', exact: true });
    for (const viewport of [width, 375, 320]) {
      await page.setViewportSize({ width: viewport, height: 900 });
      await expect(count).toBeVisible(); await expect(partner).toBeVisible();
      const text = (element: Element) => {
        const range = document.createRange(); range.selectNodeContents(element); const box = range.getBoundingClientRect();
        return { left: box.left, right: box.right, scrollWidth: element.scrollWidth, clientWidth: element.clientWidth };
      };
      const number = await count.evaluate(text), name = await partner.evaluate(text);
      await info.attach('long-count-' + width + '-' + viewport, { body: JSON.stringify({ number, name }), contentType: 'application/json' });
      expect(number.scrollWidth, 'E4B_FIX2_COUNT: the count fits its cell at ' + viewport).toBeLessThanOrEqual(number.clientWidth);
      expect(number.right, 'E4B_FIX2_COUNT: the count ends before the partner starts at ' + viewport).toBeLessThanOrEqual(name.left);
    }
    await page.setViewportSize({ width, height: width === 1600 ? 1000 : 900 });
    expect(await exportLife(page)).toStrictEqual(s);
  });
  test('E4B_E05 History removes per-part counters while preserving general past and recent20', async ({ page }) => {
    const s = await openNtr(page, ntrBodyFixture());
    await expect(ntrSheet(page).getByRole('tab', { name: 'Body history', exact: true }), 'E4B_TARGET: Body history tab is available').toBeVisible();
    await tabTo(page, ntrSheet(page).getByRole('tab', { selected: true })); await page.keyboard.press('End');
    await expect(ntrSheet(page).getByRole('tab', { name: 'History', exact: true })).toBeFocused();
    const history = ntrSheet(page).getByRole('tabpanel', { name: 'History', exact: true }); await expect(history).toBeVisible();
    await expect(history.getByRole('region', { name: 'Starting past', exact: true }).locator('dt'), 'E4B_TARGET: only general past remains').toHaveText(['Outsider partners', 'Brothel customers', 'Threesome', 'With another NPC']);
    await expect(history.getByRole('region', { name: 'Starting past', exact: true }).locator('dd')).toHaveText(['2', '3', '4', '5']);
    await expect(history.getByRole('region', { name: 'Other', exact: true }).locator('dt')).toHaveText(['Travel note']);
    await expect(history.getByRole('list', { name: 'Recent events', exact: true }).getByRole('listitem')).toHaveText(Array.from({ length: 20 }, (_, i) => 'Week 1 · Year 1 · ' + (i % 2 ? 'Post assigned' : 'Birthday')));
    await tabTo(page, ntrSheet(page).getByRole('tab', { selected: true })); await page.keyboard.press('Home');
    await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight');
    await expect(ntrSheet(page).getByRole('tab', { name: '18+', exact: true })).toBeFocused();
    await expect(ntrSheet(page).getByRole('tabpanel', { name: '18+', exact: true }).getByRole('progressbar')).toHaveCount(5);
    expect(await exportLife(page)).toStrictEqual(s);
  });
  test('E4B_E06 missing Brothel is explained and selection stays presentation-only', async ({ page }) => {
    const s = await openNtr(page, ntrDateFixture()); const picker = ntrSheet(page).getByLabel('Date venue', { exact: true });
    await expect(picker, 'E4B_TARGET: Date venue picker is available').toBeVisible(); await expect(picker.locator('option')).toHaveText(['Tavern']);
    await expect(ntrSheet(page).getByText('A built Brothel is required for a Date.', { exact: true })).toBeVisible();
    await chooseDateVenue(page, 'tavern'); await expect(ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true })).toHaveAttribute('aria-disabled', 'false');
    expect(await exportLife(page)).toStrictEqual(s);
  });
  test('E4B_E07 real Brothel Date dispatch preserves full parity and omits Tavern hobby bonus', async ({ page }) => {
    const s = ntrDateFixture(true), id = s.npcs[0].character.id, expected = ntrAct(s, 'NPC_ACTION', { npcId: id, action: 'date', venue: 'brothel' }).next;
    expect(expected.player.actions.entries).toStrictEqual([{ seq: 0, npcId: id, action: 'date', outcome: 'done' }]);
    expect(expected.npcs[0].character.relationshipToPlayer.affection).toBe(80 + core.NPC_INTERACTION.actions.date.affection);
    expect(expected.npcs[0].life.history.recent.at(-1)?.kind).toBe('You spent time together at the Brothel.');
    await openNtr(page, s); await chooseDateVenue(page, 'brothel'); expect(await exportLife(page)).toStrictEqual(s); await ntrReturn(page, id);
    await chooseDateVenue(page, 'brothel'); await keyActivate(page, ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true }));
    expect(await exportLife(page)).toStrictEqual(expected);
  });
  for (const enabled of [true, false]) test('E4B_E08 built Brothel enabled=' + enabled + ' with zero workers needs no Tavern', async ({ page }) => {
    const input = ntrDateFixture(true, false); input.city.tiles.find(t => t.id === 'slum-1')!.building!.enabled = enabled;
    const s = ntrCodec(input); expect(s.city.tiles.some(t => t.building?.typeId === 'tavern')).toBe(false); await openNtr(page, s); await chooseDateVenue(page, 'brothel');
    await expect(ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true })).toHaveAttribute('aria-disabled', 'false');
    expect(await exportLife(page)).toStrictEqual(s);
  });
  test('E4B_E09 paid Brothel refusal survives export import and its existing answer path', async ({ page }) => {
    const input = ntrDateFixture(true), n = input.npcs[0]; Object.assign(n.character.relationshipToPlayer, { affection: 0, attraction: 0, trust: 0, resentment: 100 });
    n.life.stress = 100; n.household.obedience = 0; const s = ntrCodec(input), id = n.character.id;
    const pending = ntrAct(s, 'NPC_ACTION', { npcId: id, action: 'date', venue: 'brothel' }).next;
    expect(pending.player.actions.pending).toStrictEqual({ seq: 0, npcId: id, action: 'date', part: null, venue: 'brothel' });
    const expected = ntrAct(pending, 'ANSWER_REFUSAL', { choice: 'accept' }).next;
    await openNtr(page, s); await chooseDateVenue(page, 'brothel'); await keyActivate(page, ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true }));
    const exported = await exportLife(page); expect(exported).toStrictEqual(pending); await openNtr(page, ntrCodec(exported));
    await expect(ntrSheet(page).getByRole('group', { name: 'Refusal from Rhea', exact: true })).toBeVisible();
    await keyActivate(page, ntrSheet(page).getByRole('button', { name: 'Accept her answer', exact: true })); expect(await exportLife(page)).toStrictEqual(expected);
  });
  test('E4B_E10 actual emitted NTR lines appear under their NPC before closing intent', async ({ page }) => {
    const s = ntrFixture(), id = s.npcs[0].character.id, ended = ntrAct(s, 'END_WEEK', { expectedWeek: s.city.world.week });
    const lines = ended.report!.interactions!.ntr!.filter(row => row.npcId === id); expect(lines.length).toBeGreaterThan(0);
    const event = lines.find(row => row.line === 'event')!; expect(event.text).toBe('Rhea spent the night with Aldric at the Slum.');
    await openNtr(page, s); await endNtrWeek(page);
    const section = page.getByRole('region', { name: 'With your household', exact: true }), row = section.locator('[data-npc-id="' + id + '"]');
    await expect(row.getByRole('heading', { level: 4 })).toHaveText('Rhea');
    await expect(row.getByRole('listitem').filter({ hasText: event.text }), 'E4B_TARGET: emitted event is grouped under its NPC').toHaveText(event.text);
    const actual = await row.getByRole('listitem').allTextContents(); expect(actual.filter(text => lines.some(line => line.text === text))).toStrictEqual(lines.map(line => line.text));
  });
  test('E4B_CONTROL existing Slum menu builds Brothel through the real dispatcher', async ({ page }) => {
    const s = ntrDateFixture(false), expected = ntrAct(s, 'BUILD', { tileId: 'slum-1', typeId: 'brothel' }).next;
    expect(s.city.tiles.find(t => t.id === 'slum-1')!.building).toBeNull(); await openNtr(page, s); await go(page, 'city');
    await keyActivate(page, page.getByTestId('trial-tile-slum-1')); const picker = page.getByLabel('Building type', { exact: true });
    await expect(picker.locator('option')).toHaveText(['Slave Quarters', 'Watch House · +5 Security in the Slum', 'Brothel', 'Drug Store', 'Slave Market', 'Black Market — Not available yet', 'Arena — Not available yet']); await expect(picker.locator('option[value="brothel"]')).toBeEnabled();
    await keyPost(page, picker, 'brothel'); await keyActivate(page, page.getByRole('region', { name: 'Manage tile', exact: true }).getByRole('button', { name: 'Build', exact: true }));
    expect(await exportLife(page)).toStrictEqual(expected);
  });
  test('E4B_CONTROL stored Brothel refusal keeps its venue through import and Force', async ({ page }) => {
    const input = ntrDateFixture(true), id = input.npcs[0].character.id;
    input.player.actions.entries = [{ seq: 0, npcId: id, action: 'date', outcome: 'refused' }];
    input.player.actions.pending = { seq: 0, npcId: id, action: 'date', part: null, venue: 'brothel' };
    const s = ntrCodec(input), expected = ntrAct(s, 'ANSWER_REFUSAL', { choice: 'force' }).next;
    expect(expected.player.actions.entries[0].outcome).toBe('forced'); expect(expected.npcs[0].life.history.recent.at(-1)?.kind).toBe('You spent time together at the Brothel.');
    await openNtr(page, s); await expect(ntrSheet(page).getByRole('group', { name: 'Refusal from Rhea', exact: true })).toBeVisible();
    await keyActivate(page, ntrSheet(page).getByRole('button', { name: 'Force her', exact: true })); expect(await exportLife(page)).toStrictEqual(expected);
  });
});

for (const width of [320, 375]) test('E4B_REFLOW Body grid details and Date at ' + width + 'px', async ({ page }, info) => {
  await page.setViewportSize({ width, height: 812 }); const input = ntrBodyFixture(); input.npcs[0].character.name = 'W'.repeat(64);
  const s = await openNtr(page, ntrCodec(input)); await openBody(page);
  await tabTo(page, bodyPanel(page).getByRole('button', { name: 'Open details: Mouth', exact: true })); await ntrMetrics(page, ntrSheet(page), info);
  const details = await bodyDetails(page, 'Mouth');
  for (const name of ['Back to grid', 'Previous part', 'Next part']) { await tabTo(page, details.getByRole('button', { name, exact: true })); await ntrMetrics(page, ntrSheet(page), info); }
  expect(await exportLife(page)).toStrictEqual(s);
  const date = await openNtr(page, ntrDateFixture(true)); await chooseDateVenue(page, 'brothel');
  for (const control of [ntrSheet(page).getByLabel('Date venue', { exact: true }), ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true })]) { await tabTo(page, control); await ntrMetrics(page, ntrSheet(page), info); }
  expect(await exportLife(page)).toStrictEqual(date);
});

test.describe('D2b silent straying at1280px', () => {
  test.use({ viewport: { width: 1280, height: 900 } });
  test('D2_E01 real End Week shows the exact stray History entry and no Letters row or overflow', async ({ page }, info) => {
    const { ntrStrayFixture } = await import('./npc-ntr.helpers.js');
    const { reportRegion } = await import('./character-life-navigation.helpers.js');
    const s = ntrStrayFixture(), id = s.npcs[0].character.id;
    const expected = ntrAct(s, 'END_WEEK', { expectedWeek: s.city.world.week });
    expect(expected.next.npcs[0].ntr.strayed).toBe(true);
    const sentence = 'Went looking for a man at the Slum';
    expect(expected.next.npcs[0].life.history.recent).toContainEqual({ week: s.city.world.week, kind: sentence });
    await openNtr(page, s); await endNtrWeek(page); await go(page, 'reports');
    await expect(reportRegion(page)).not.toContainText(sentence); await expect(reportRegion(page)).not.toContainText(/Went looking|strayed|self-relief/i);
    const letters = await reportRegion(page).evaluate(node => ({ viewport: innerWidth, document: document.documentElement.scrollWidth, client: node.clientWidth, scroll: node.scrollWidth }));
    expect(letters.document).toBeLessThanOrEqual(letters.viewport); expect(letters.scroll).toBeLessThanOrEqual(letters.client);
    await keyActivate(page, page.getByRole('button', { name: 'Plan next week', exact: true }));
    await selectPerson(page, id); await selectArea(page, 'Description');
    await tabTo(page, ntrSheet(page).getByRole('tab', { selected: true })); await page.keyboard.press('End');
    const history = ntrSheet(page).getByRole('tabpanel', { name: 'History', exact: true }); await expect(history).toBeVisible();
    await expect(history.getByRole('list', { name: 'Recent events', exact: true })).toContainText(sentence);
    const metrics = await history.evaluate(node => ({ viewport: innerWidth, document: document.documentElement.scrollWidth, client: node.clientWidth, scroll: node.scrollWidth }));
    expect(metrics.document).toBeLessThanOrEqual(metrics.viewport); expect(metrics.scroll).toBeLessThanOrEqual(metrics.client);
    const file = info.outputPath('npc-ntr-silent-stray-1280.png'); await history.screenshot({ path: file, animations: 'disabled' });
    await info.attach('silent-stray-history', { path: file, contentType: 'image/png' });
  });
});
