# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: npc-ntr.spec.ts >> E4a NTR at 1280px >> E4A_E05 every boundary cell is keyboard reachable and changes only its own kind
- Location: tests\e2e\npc-ntr.spec.ts:73:3

# Error details

```
Error: expect(locator).toHaveAttribute(expected) failed

Locator: locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByRole('tabpanel', { name: 'Relationship', exact: true }).getByRole('table', { name: 'Boundaries for Rhea', exact: true }).getByRole('row').nth(2).getByRole('button').nth(1)
Expected: "true"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveAttribute" locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByRole('tabpanel', { name: 'Relationship', exact: true }).getByRole('table', { name: 'Boundaries for Rhea', exact: true }).getByRole('row').nth(2).getByRole('button').nth(1) with timeout 5000ms
  - waiting for locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByRole('tabpanel', { name: 'Relationship', exact: true }).getByRole('table', { name: 'Boundaries for Rhea', exact: true }).getByRole('row').nth(2).getByRole('button').nth(1)

```

```yaml
- main:
  - complementary "Life status and navigation":
    - navigation "Main":
      - heading "Character Life" [level=1]
      - paragraph: Week 2 · Year 1 · Planning
      - button "Actions 5/5"
      - paragraph: Health 100 / 100 · Regen +1/week
      - text: Gold 1,000 Money 10
      - button "End Week"
      - status
      - button "Information"
      - button "Player"
      - button "Population"
      - button "Session"
      - button "Help"
      - button "Options"
      - button "Main menu"
  - heading "Session" [level=2]
  - navigation "Views":
    - button "City"
    - button "Characters"
    - button "Report"
  - region "Session":
    - region "Planning checkpoints":
      - heading "Planning checkpoint" [level=3]
      - paragraph: "Difficulty: Normal"
      - paragraph: Save or restore a Planning checkpoint in this browser or a JSON file.
      - group: About checkpoints
      - button "Save locally"
      - button "Continue locally"
      - button "Export checkpoint"
      - text: Import checkpoint
      - button "Import checkpoint"
      - status: Checkpoint download requested.
```

# Test source

```ts
  1   | import { expect, test } from '@playwright/test';
  2   | import * as core from '@haven/core';
  3   | import { exportLife, keyActivate, selectArea, selectPerson, tabTo } from './character-life-navigation.helpers.js';
  4   | import { boundaryTable, endNtrWeek, ntrAct, ntrCodec, ntrFixture, ntrMetrics, ntrScreenshot, ntrSheet, openNtr, openRelationship, relationship } from './npc-ntr.helpers.js';
  5   | 
  6   | for (const width of [1280, 1600]) test.describe('E4a NTR at ' + width + 'px', () => {
  7   |   test.use({ viewport: { width, height: width === 1600 ? 1000 : 900 } });
  8   |   test('E4A_E01 cards have labels, Core marks and a complete keyboard path', async ({ page }, info) => {
  9   |     const s = await openNtr(page); const panel = await openRelationship(page);
  10  |     await expect(ntrSheet(page).getByRole('tab')).toHaveText(['Profile', 'Skills', '18+', 'Relationship', 'History']);
  11  |     await expect(panel.getByText('Core: not tracked', { exact: true })).toBeVisible();
  12  |     await expect(panel.getByText('Style: public', { exact: true })).toBeVisible();
  13  |     await expect(panel.getByRole('meter', { name: 'Aldric', exact: true })).toHaveAttribute('aria-valuetext', 'Live 75, Core 50, Corrupted');
  14  |     await expect(panel.getByRole('meter', { name: 'Sharing', exact: true })).toHaveAttribute('aria-valuetext', 'Live 50, Core 25, Open');
  15  |     await expect(panel.getByRole('meter', { name: 'Bram', exact: true })).toHaveCount(0);
  16  |     await expect(panel.getByText('Rhea seems restless about the Slum.', { exact: true })).toBeVisible();
  17  |     for (const name of ['Intervene (1 action)', 'Peek (1 action)', 'Plead', 'Allow from now', 'Boundaries', 'Let her go']) {
  18  |       await tabTo(page, panel.getByRole('button', { name, exact: true })); await expect(panel.getByRole('button', { name, exact: true })).toBeFocused();
  19  |     }
  20  |     await ntrMetrics(page, panel, info); await ntrScreenshot(page, info, width, 'relationship');
  21  |     expect(await exportLife(page)).toStrictEqual(s);
  22  |   });
  23  |   test('E4A_E02 Intervene dispatches exactly once and spends exactly one point', async ({ page }) => {
  24  |     const s = ntrFixture(), id = s.npcs[0].character.id;
  25  |     const expected = ntrAct(s, 'NTR_CHOOSE', { npcId: id, choice: 'intervene' }).next;
  26  |     expect(expected.player.actions.entries).toStrictEqual([{ seq: 0, npcId: id, action: 'ntrChoose', outcome: 'done' }]);
  27  |     expect(core.actionPointsLeft(expected)).toBe(4);
  28  |     await openNtr(page, s); await openRelationship(page);
  29  |     const button = relationship(page).getByRole('button', { name: 'Intervene (1 action)', exact: true });
  30  |     await tabTo(page, button); await page.keyboard.press('Space'); expect(await exportLife(page)).toStrictEqual(expected);
  31  |     await expect(button).toHaveAttribute('aria-disabled', 'true');
  32  |     await expect(button).toHaveAccessibleDescription('This event already has a choice.');
  33  |     await page.keyboard.press('Enter'); expect(await exportLife(page)).toStrictEqual(expected);
  34  |   });
  35  |   test('E4A_E03 real Peek then End Week supplies the scene and import clears its context', async ({ page }) => {
  36  |     const s = ntrFixture(), id = s.npcs[0].character.id;
  37  |     const chosen = ntrAct(s, 'NTR_CHOOSE', { npcId: id, choice: 'peek' }).next;
  38  |     const ended = ntrAct(chosen, 'END_WEEK', { expectedWeek: chosen.city.world.week });
  39  |     const rows = ended.report!.interactions!.ntr!.filter(row => row.npcId === id);
  40  |     const peeked = rows.find(row => row.line === 'peeked')!, scene = rows.find(row => row.line === 'event')!;
  41  |     expect(peeked.text).toBe('You watched through a boarded window in the alley.');
  42  |     expect(['both', 'him', 'her']).toContain(ended.next.npcs[0].ntr.lastView);
  43  |     expect(scene.text.length).toBeGreaterThan(0);
  44  |     const planned = ntrAct(ended.next, 'NEXT_WEEK').next;
  45  |     await openNtr(page, s); await openRelationship(page);
  46  |     await keyActivate(page, relationship(page).getByRole('button', { name: 'Peek (1 action)', exact: true }));
  47  |     expect(await exportLife(page)).toStrictEqual(chosen);
  48  |     await endNtrWeek(page);
  49  |     await keyActivate(page, page.getByRole('button', { name: 'Plan next week', exact: true }));
  50  |     expect(await exportLife(page)).toStrictEqual(planned);
  51  |     await selectPerson(page, id); await selectArea(page, 'Description'); await openRelationship(page);
  52  |     const frame = relationship(page).getByRole('group', { name: 'Peek scene', exact: true });
  53  |     await expect(frame).toContainText(scene.text); await expect(frame).toContainText('a boarded window in the alley');
  54  |     await expect(frame.locator('img')).toHaveCount(0);
  55  |     await openNtr(page, planned); await openRelationship(page);
  56  |     await expect(relationship(page).getByRole('group', { name: 'Peek scene', exact: true })).toHaveCount(0);
  57  |     expect(await exportLife(page)).toStrictEqual(planned);
  58  |   });
  59  |   test('E4A_E04 Plead and Allow use the stored card and preserve free action points', async ({ page }) => {
  60  |     for (const answer of ['plead', 'allow'] as const) {
  61  |       const s = ntrFixture(), id = s.npcs[0].character.id;
  62  |       const expected = ntrAct(s, 'NTR_CONFRONT', { npcId: id, confrontationId: 'prior-card', answer }).next;
  63  |       expect(expected.npcs[0].ntr.confrontations).toStrictEqual([]); expect(core.actionPointsLeft(expected)).toBe(5);
  64  |       if (answer === 'plead') expect(expected.npcs[0].ntr.lanes[1]).toStrictEqual({ id: 'r1', live: 65, core: 50 });
  65  |       else expect(expected.npcs[0].ntr.boundaries).toStrictEqual({ r1: { harassment: false, encounter: true } });
  66  |       await openNtr(page, s); await openRelationship(page);
  67  |       await expect(relationship(page).getByText('Aldric · Encounter · Week 1', { exact: true })).toBeVisible();
  68  |       await keyActivate(page, relationship(page).getByRole('button', { name: answer === 'plead' ? 'Plead' : 'Allow from now', exact: true }));
  69  |       expect(await exportLife(page)).toStrictEqual(expected);
  70  |       await expect(relationship(page).getByRole('button', { name: 'Plead', exact: true })).toHaveCount(0);
  71  |     }
  72  |   });
  73  |   test('E4A_E05 every boundary cell is keyboard reachable and changes only its own kind', async ({ page }, info) => {
  74  |     const s = await openNtr(page); await openRelationship(page);
  75  |     const opener = relationship(page).getByRole('button', { name: 'Boundaries', exact: true });
  76  |     await keyActivate(page, opener); const table = boundaryTable(page);
  77  |     await expect(table.getByRole('rowheader')).toHaveText(['Strangers', 'Aldric', 'a man', 'a man']);
  78  |     await expect(table.getByRole('columnheader')).toHaveText(['Who', 'Harassment', 'Encounter']);
  79  |     await expect(table.getByRole('button')).toHaveCount(8);
  80  |     for (const button of await table.getByRole('button').all()) { await tabTo(page, button); await expect(button).toHaveAttribute('aria-pressed', 'false'); }
  81  |     const button = table.getByRole('row').nth(2).getByRole('button').nth(1);
  82  |     await tabTo(page, button); await page.keyboard.press('Space');
  83  |     const expected = ntrAct(s, 'NTR_BOUNDARY', { npcId: s.npcs[0].character.id, laneId: 'r1', kind: 'encounter', allowed: true }).next;
> 84  |     expect(await exportLife(page)).toStrictEqual(expected); await expect(button).toHaveAttribute('aria-pressed', 'true');
      |                                                                                  ^ Error: expect(locator).toHaveAttribute(expected) failed
  85  |     await expect(button).toHaveText('Allowed'); await ntrScreenshot(page, info, width, 'boundaries');
  86  |     await keyActivate(page, relationship(page).getByRole('button', { name: 'Back to Relationship', exact: true }));
  87  |     await expect(opener).toBeFocused();
  88  |   });
  89  |   test('E4A_E06 Let go requires confirmation, traps focus and retains the paid choice', async ({ page }) => {
  90  |     const original = ntrFixture(), id = original.npcs[0].character.id;
  91  |     const s = ntrAct(original, 'NTR_CHOOSE', { npcId: id, choice: 'peek' }).next;
  92  |     const expected = ntrAct(s, 'NTR_LET_GO', { npcId: id }).next;
  93  |     expect(core.actionPointsLeft(expected)).toBe(4);
  94  |     expect(expected.npcs[0].ntr.choice).toBeNull(); expect(expected.npcs[0].ntr.confrontations).toStrictEqual([]);
  95  |     await openNtr(page, s); await openRelationship(page);
  96  |     const opener = relationship(page).getByRole('button', { name: 'Let her go', exact: true });
  97  |     const dialog = page.getByRole('dialog', { name: 'Let her go?', exact: true });
  98  |     await keyActivate(page, opener); await expect(dialog.getByRole('button', { name: 'Cancel', exact: true })).toBeFocused();
  99  |     for (let i = 0; i < 4; i++) { await page.keyboard.press('Tab'); expect(await dialog.evaluate(node => node.contains(document.activeElement))).toBe(true); }
  100 |     await page.keyboard.press('Shift+Tab'); expect(await dialog.evaluate(node => node.contains(document.activeElement))).toBe(true);
  101 |     await page.keyboard.press('Escape'); await expect(dialog).toBeHidden(); await expect(opener).toBeFocused();
  102 |     expect(await exportLife(page)).toStrictEqual(s);
  103 |     await keyActivate(page, opener); await keyActivate(page, dialog.getByRole('button', { name: 'Cancel', exact: true }));
  104 |     expect(await exportLife(page)).toStrictEqual(s);
  105 |     await keyActivate(page, opener); await keyActivate(page, dialog.getByRole('button', { name: 'Confirm let go', exact: true }));
  106 |     await expect(dialog).toBeHidden(); await expect(relationship(page).getByText('Let go', { exact: true })).toBeVisible();
  107 |     expect(await exportLife(page)).toStrictEqual(expected);
  108 |     await expect(ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true })).toHaveCount(0);
  109 |     await expect(ntrSheet(page).getByRole('button', { name: 'Intimacy (1 action)', exact: true })).toHaveCount(0);
  110 |   });
  111 |   for (const [mode, reason] of [
  112 |     ['points', 'No action points remain this week.'], ['chosen', 'This event already has a choice.'],
  113 |     ['event', 'There is no warned event.'], ['refusal', 'Answer the pending refusal first.'],
  114 |   ] as const) test('E4A_E07 ' + mode + ' disables choices without dispatch', async ({ page }) => {
  115 |     let s = ntrFixture(); const id = s.npcs[0].character.id;
  116 |     if (mode === 'points') s.player.actions.entries = Array.from({ length: 5 }, (_, seq) => ({ seq, npcId: id, action: 'talk' as const, outcome: 'done' as const }));
  117 |     if (mode === 'chosen') s = ntrAct(s, 'NTR_CHOOSE', { npcId: id, choice: 'peek' }).next;
  118 |     if (mode === 'event') s.npcs[0].ntr.planned = null;
  119 |     if (mode === 'refusal') { s.player.actions.entries = [{ seq: 0, npcId: id, action: 'date', outcome: 'refused' }]; s.player.actions.pending = { seq: 0, npcId: id, action: 'date', part: null }; }
  120 |     s = ntrCodec(s); await openNtr(page, s); await openRelationship(page);
  121 |     for (const name of ['Intervene (1 action)', 'Peek (1 action)']) {
  122 |       const button = relationship(page).getByRole('button', { name, exact: true }); await expect(button).toHaveAttribute('aria-disabled', 'true');
  123 |       await expect(button).toHaveAccessibleDescription(reason); await keyActivate(page, button); expect(await exportLife(page)).toStrictEqual(s);
  124 |     }
  125 |   });
  126 |   test('E4A_E08 pending notice blocks boundaries and Allow while Plead remains free', async ({ page }) => {
  127 |     const input = ntrFixture(); input.npcs[0].household.notice = 'request'; const s = ntrCodec(input);
  128 |     await openNtr(page, s); await openRelationship(page);
  129 |     const allow = relationship(page).getByRole('button', { name: 'Allow from now', exact: true });
  130 |     await expect(allow).toHaveAttribute('aria-disabled', 'true'); await expect(allow).toHaveAccessibleDescription('Answer the pending refusal or notice first.');
  131 |     await keyActivate(page, allow); expect(await exportLife(page)).toStrictEqual(s);
  132 |     await expect(relationship(page).getByRole('button', { name: 'Plead', exact: true })).toHaveAttribute('aria-disabled', 'false');
  133 |     const boundaries = relationship(page).getByRole('button', { name: 'Boundaries', exact: true });
  134 |     await expect(boundaries).toHaveAttribute('aria-disabled', 'true');
  135 |     await expect(boundaries).toHaveAccessibleDescription('Answer the pending refusal or notice first.');
  136 |     await keyActivate(page, boundaries);
  137 |     expect(await exportLife(page)).toStrictEqual(s);
  138 |   });
  139 | });
  140 | 
```