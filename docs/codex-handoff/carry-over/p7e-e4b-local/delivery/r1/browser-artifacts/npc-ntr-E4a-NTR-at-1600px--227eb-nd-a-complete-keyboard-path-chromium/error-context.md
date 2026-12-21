# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: npc-ntr.spec.ts >> E4a NTR at 1600px >> E4A_E01 cards have labels, Core marks and a complete keyboard path
- Location: tests\e2e\npc-ntr.spec.ts:8:3

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByRole('tab')
Timeout: 5000ms
- Expected  - 1
+ Received  + 0

  Array [
    "Profile",
    "Skills",
    "18+",
    "Relationship",
-   "Body history",
    "History",
  ]

Call log:
  - Expect "toHaveText" locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByRole('tab') with timeout 5000ms
  - waiting for locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByRole('tab')
    14 × locator resolved to 5 elements

```

# Page snapshot

```yaml
- main [ref=e3]:
  - complementary "Life status and navigation" [ref=e4]:
    - navigation "Main" [ref=e5]:
      - generic [ref=e6]:
        - heading "Character Life" [level=1] [ref=e7]
        - paragraph [ref=e8]: Week 2 · Year 1 · Planning
        - button "Actions 5/5" [ref=e10] [cursor=pointer]
        - paragraph [ref=e11]: Health 100 / 100 · Regen +1/week
        - generic [ref=e12]:
          - generic [ref=e13]: Gold 1,000
          - generic [ref=e14]: Money 10
        - button "End Week" [ref=e15] [cursor=pointer]
        - status
        - button "Information" [ref=e16] [cursor=pointer]
      - generic [ref=e17]:
        - button "Player" [ref=e18] [cursor=pointer]
        - button "Population" [ref=e19] [cursor=pointer]
      - generic [ref=e20]:
        - button "Session" [ref=e21] [cursor=pointer]
        - button "Help" [ref=e22] [cursor=pointer]
        - button "Options" [ref=e23] [cursor=pointer]
        - button "Main menu" [ref=e24] [cursor=pointer]
  - generic [ref=e25]:
    - generic [ref=e26]:
      - heading "Characters" [level=2] [ref=e27]
      - navigation "Views" [ref=e28]:
        - button "City" [ref=e29] [cursor=pointer]
        - button "Characters" [ref=e30] [cursor=pointer]
        - button "Report" [ref=e31] [cursor=pointer]
    - region "Characters" [ref=e32]:
      - navigation "Character roster" [ref=e33]:
        - button "You · Leader of Haven" [ref=e34] [cursor=pointer]
        - button "Rhea · Unassigned" [pressed] [ref=e36] [cursor=pointer]
      - region "Character window" [ref=e37]:
        - generic [ref=e38]:
          - heading "Rhea" [level=3] [ref=e39]
          - paragraph [ref=e40]: Unassigned
          - button "Previous" [ref=e41] [cursor=pointer]
          - button "Next" [disabled] [ref=e42]
        - generic [ref=e43]:
          - group "Full-body character display" [ref=e44]:
            - paragraph [ref=e45]: Character artwork unavailable.
          - tablist "Rhea profile" [ref=e46]:
            - tab "Description" [selected] [ref=e47] [cursor=pointer]
            - tab "Inventory" [ref=e48] [cursor=pointer]
            - tab "Work" [ref=e49] [cursor=pointer]
            - tab "Relations" [ref=e50] [cursor=pointer]
          - tabpanel "Description" [ref=e51]:
            - generic [ref=e52]:
              - tablist "NPC sheet" [ref=e53]:
                - tab "Profile" [ref=e54] [cursor=pointer]
                - tab "Skills" [ref=e55] [cursor=pointer]
                - tab "18+" [ref=e56] [cursor=pointer]
                - tab "Relationship" [active] [selected] [ref=e57] [cursor=pointer]
                - tab "History" [ref=e58] [cursor=pointer]
              - tabpanel "Relationship" [ref=e59]:
                - region "Relationship for Rhea" [ref=e60]:
                  - heading "Relationship" [level=4] [ref=e61]
                  - paragraph [ref=e62]: "Level: Corrupted · Lead: Aldric"
                  - generic [ref=e63]:
                    - region "Player bond" [ref=e64]:
                      - heading "Player bond" [level=5] [ref=e65]
                      - paragraph [ref=e66]: Live 80 · Not started
                      - paragraph [ref=e67]: "Core: not tracked"
                      - meter "Player bond" [ref=e68]
                    - region "Strangers card" [ref=e70]:
                      - heading "Strangers" [level=5] [ref=e71]
                      - paragraph [ref=e72]: Live 25 · Core 10 · Curious
                      - meter "Strangers" [ref=e73]
                    - region "Aldric card" [ref=e76]:
                      - heading "Aldric" [level=5] [ref=e77]
                      - paragraph [ref=e78]: Live 75 · Core 50 · Corrupted
                      - meter "Aldric" [ref=e79]
                    - region "Sharing card" [ref=e82]:
                      - heading "Sharing" [level=5] [ref=e83]
                      - paragraph [ref=e84]: Live 50 · Core 25 · Open
                      - meter "Sharing" [ref=e85]
                    - region "Style" [ref=e88]:
                      - heading "Style" [level=5] [ref=e89]
                      - paragraph [ref=e90]: "Style: public"
                  - region "Warned event" [ref=e91]:
                    - heading "Warned event" [level=4] [ref=e92]
                    - paragraph [ref=e93]: Rhea seems restless about the Slum.
                    - generic [ref=e94]:
                      - button "Intervene (1 action)" [ref=e96] [cursor=pointer]
                      - button "Peek (1 action)" [ref=e98] [cursor=pointer]
                  - region "Confrontations" [ref=e99]:
                    - heading "Confrontations" [level=4] [ref=e100]
                    - region "Aldric · Encounter · Week 1" [ref=e101]:
                      - paragraph [ref=e102]: Aldric · Encounter · Week 1
                      - generic [ref=e103]:
                        - button "Plead" [ref=e105] [cursor=pointer]
                        - button "Allow from now" [ref=e107] [cursor=pointer]
                  - region "Relationship controls" [ref=e108]:
                    - heading "Boundaries" [level=4] [ref=e109]
                    - paragraph [ref=e110]: Permissions apply to future events.
                    - button "Boundaries" [ref=e111] [cursor=pointer]
                    - button "Let her go" [ref=e113] [cursor=pointer]
              - region "Actions for Rhea" [ref=e114]:
                - heading "Actions" [level=4] [ref=e115]
                - paragraph [ref=e116]: Actions 5/5
                - generic [ref=e117]:
                  - button "Talk (1 action)" [ref=e119] [cursor=pointer]
                  - generic [ref=e120]:
                    - button "Gift (1 action)" [disabled] [ref=e121]
                    - paragraph [ref=e122]: Select an item in storage.
                  - generic [ref=e123]:
                    - button "Date (1 action)" [disabled] [ref=e124]
                    - paragraph [ref=e125]: An operating Tavern is required for a Date.
                    - paragraph [ref=e126]: Unlikely
                    - list [ref=e127]:
                      - listitem [ref=e128]: affection
                      - listitem [ref=e129]: resentment
                      - listitem [ref=e130]: attraction
                  - generic [ref=e131]:
                    - button "Intimacy (1 action)" [ref=e132] [cursor=pointer]
                    - paragraph [ref=e133]: Unlikely
                    - list [ref=e134]:
                      - listitem [ref=e135]: affection
                      - listitem [ref=e136]: resentment
                      - listitem [ref=e137]: attraction
                  - button "Praise (1 action)" [ref=e139] [cursor=pointer]
                  - button "Discipline (1 action)" [ref=e141] [cursor=pointer]
                  - generic [ref=e142]:
                    - button "Order rest (1 action)" [disabled] [ref=e143]
                    - paragraph [ref=e144]: This NPC has no city post.
```

# Test source

```ts
  1   | import { expect, test } from '@playwright/test';
  2   | import * as core from '@haven/core';
  3   | import { exportLife, go, keyActivate, keyPost, selectArea, selectPerson, tabTo } from './character-life-navigation.helpers.js';
  4   | import { bodyDetails, bodyPanel, bodyPartNames, bodyScreenshot, chooseDateVenue, ntrBodyFixture, ntrDateFixture, boundaryTable, endNtrWeek, ntrAct, ntrCodec, ntrFixture, ntrMetrics, ntrReturn, ntrScreenshot, ntrSheet, openBody, openNtr, openRelationship, relationship } from './npc-ntr.helpers.js';
  5   | 
  6   | for (const width of [1280, 1600]) test.describe('E4a NTR at ' + width + 'px', () => {
  7   |   test.use({ viewport: { width, height: width === 1600 ? 1000 : 900 } });
  8   |   test('E4A_E01 cards have labels, Core marks and a complete keyboard path', async ({ page }, info) => {
  9   |     const s = await openNtr(page); const panel = await openRelationship(page);
> 10  |     await expect(ntrSheet(page).getByRole('tab')).toHaveText(['Profile', 'Skills', '18+', 'Relationship', 'Body history', 'History']);
      |                                                   ^ Error: expect(locator).toHaveText(expected) failed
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
  30  |     await tabTo(page, button); await page.keyboard.press('Space'); expect(await exportLife(page)).toStrictEqual(expected); await ntrReturn(page, id);
  31  |     await expect(button).toHaveAttribute('aria-disabled', 'true');
  32  |     await expect(button).toHaveAccessibleDescription('This event already has a choice.');
  33  |     await keyActivate(page, button); expect(await exportLife(page)).toStrictEqual(expected);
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
  69  |       expect(await exportLife(page)).toStrictEqual(expected); await ntrReturn(page, s.npcs[0].character.id);
  70  |       await expect(relationship(page)).toBeVisible();
  71  |       await expect(relationship(page).getByRole('button', { name: 'Plead', exact: true })).toHaveCount(0);
  72  |     }
  73  |   });
  74  |   test('E4A_E05 every boundary cell is keyboard reachable and changes only its own kind', async ({ page }, info) => {
  75  |     const s = await openNtr(page); await openRelationship(page);
  76  |     const opener = relationship(page).getByRole('button', { name: 'Boundaries', exact: true });
  77  |     await keyActivate(page, opener); const table = boundaryTable(page);
  78  |     await expect(table.getByRole('rowheader')).toHaveText(['Strangers', 'Aldric', 'a man', 'a man']);
  79  |     await expect(table.getByRole('columnheader')).toHaveText(['Who', 'Harassment', 'Encounter']);
  80  |     await expect(table.getByRole('button')).toHaveCount(8);
  81  |     for (const button of await table.getByRole('button').all()) { await tabTo(page, button); await expect(button).toHaveAttribute('aria-pressed', 'false'); }
  82  |     const button = table.getByRole('row').nth(2).getByRole('button').nth(1);
  83  |     await tabTo(page, button); await page.keyboard.press('Space');
  84  |     const expected = ntrAct(s, 'NTR_BOUNDARY', { npcId: s.npcs[0].character.id, laneId: 'r1', kind: 'encounter', allowed: true }).next;
  85  |     expect(await exportLife(page)).toStrictEqual(expected); await ntrReturn(page, s.npcs[0].character.id); await keyActivate(page, opener);
  86  |     await expect(button).toHaveAttribute('aria-pressed', 'true');
  87  |     await expect(button).toHaveText('Allowed'); await ntrScreenshot(page, info, width, 'boundaries');
  88  |     await keyActivate(page, relationship(page).getByRole('button', { name: 'Back to Relationship', exact: true }));
  89  |     await expect(opener).toBeFocused();
  90  |   });
  91  |   test('E4A_E06 Let go requires confirmation, traps focus and retains the paid choice', async ({ page }) => {
  92  |     const original = ntrFixture(), id = original.npcs[0].character.id;
  93  |     const s = ntrAct(original, 'NTR_CHOOSE', { npcId: id, choice: 'peek' }).next;
  94  |     const expected = ntrAct(s, 'NTR_LET_GO', { npcId: id }).next;
  95  |     expect(core.actionPointsLeft(expected)).toBe(4);
  96  |     expect(expected.npcs[0].ntr.choice).toBeNull(); expect(expected.npcs[0].ntr.confrontations).toStrictEqual([]);
  97  |     await openNtr(page, s); await openRelationship(page);
  98  |     const opener = relationship(page).getByRole('button', { name: 'Let her go', exact: true });
  99  |     const dialog = page.getByRole('dialog', { name: 'Let her go?', exact: true });
  100 |     await keyActivate(page, opener); await expect(dialog.getByRole('button', { name: 'Cancel', exact: true })).toBeFocused();
  101 |     for (let i = 0; i < 4; i++) { await page.keyboard.press('Tab'); expect(await dialog.evaluate(node => node.contains(document.activeElement))).toBe(true); }
  102 |     await page.keyboard.press('Shift+Tab'); expect(await dialog.evaluate(node => node.contains(document.activeElement))).toBe(true);
  103 |     await page.keyboard.press('Escape'); await expect(dialog).toBeHidden(); await expect(opener).toBeFocused();
  104 |     expect(await exportLife(page)).toStrictEqual(s); await ntrReturn(page, id);
  105 |     await keyActivate(page, opener); await keyActivate(page, dialog.getByRole('button', { name: 'Cancel', exact: true }));
  106 |     expect(await exportLife(page)).toStrictEqual(s); await ntrReturn(page, id);
  107 |     await test.step('E4A_FIX1_FORM precondition: open Intimacy before Let go', async () => {
  108 |       await keyActivate(page, ntrSheet(page).getByRole('button', { name: 'Intimacy (1 action)', exact: true }));
  109 |       await expect(ntrSheet(page).getByLabel('Intimacy part', { exact: true })).toBeVisible();
  110 |     });
```