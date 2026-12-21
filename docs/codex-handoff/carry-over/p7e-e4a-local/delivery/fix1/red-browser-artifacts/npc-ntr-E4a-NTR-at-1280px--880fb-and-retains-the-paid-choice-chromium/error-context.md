# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: npc-ntr.spec.ts >> E4a NTR at 1280px >> E4A_E06 Let go requires confirmation, traps focus and retains the paid choice
- Location: tests\e2e\npc-ntr.spec.ts:90:3

# Error details

```
Error: E4A_FIX1_FORM: selector must be removed

expect(locator).toHaveCount(expected) failed

Locator:  locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByLabel('Intimacy part', { exact: true })
Expected: 0
Received: 1
Timeout:  5000ms

Call log:
  - E4A_FIX1_FORM: selector must be removed locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByLabel('Intimacy part', { exact: true }) with timeout 5000ms
  - waiting for locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByLabel('Intimacy part', { exact: true })
    14 × locator resolved to 1 element
       - unexpected value "1"

```

# Page snapshot

```yaml
- main [ref=e3]:
  - complementary "Life status and navigation" [ref=e4]:
    - navigation "Main" [ref=e5]:
      - generic [ref=e6]:
        - heading "Character Life" [level=1] [ref=e7]
        - paragraph [ref=e8]: Week 2 · Year 1 · Planning
        - button "Actions 4/5" [ref=e10] [cursor=pointer]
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
                - tab "Relationship" [selected] [ref=e57] [cursor=pointer]
                - tab "History" [ref=e58] [cursor=pointer]
              - tabpanel "Relationship" [ref=e59]:
                - region "Relationship for Rhea" [ref=e60]:
                  - heading "Relationship" [level=4] [ref=e61]
                  - status [active] [ref=e62]: Let go
                  - paragraph [ref=e63]: "Level: Corrupted · Lead: Aldric"
                  - generic [ref=e64]:
                    - region "Player bond" [ref=e65]:
                      - heading "Player bond" [level=5] [ref=e66]
                      - paragraph [ref=e67]: Live 80 · Not started
                      - paragraph [ref=e68]: "Core: not tracked"
                      - meter "Player bond" [ref=e69]
                    - region "Strangers card" [ref=e71]:
                      - heading "Strangers" [level=5] [ref=e72]
                      - paragraph [ref=e73]: Live 25 · Core 10 · Curious
                      - meter "Strangers" [ref=e74]
                    - region "Aldric card" [ref=e77]:
                      - heading "Aldric" [level=5] [ref=e78]
                      - paragraph [ref=e79]: Live 75 · Core 50 · Corrupted
                      - meter "Aldric" [ref=e80]
                    - region "Sharing card" [ref=e83]:
                      - heading "Sharing" [level=5] [ref=e84]
                      - paragraph [ref=e85]: Live 50 · Core 25 · Open
                      - meter "Sharing" [ref=e86]
                    - region "Style" [ref=e89]:
                      - heading "Style" [level=5] [ref=e90]
                      - paragraph [ref=e91]: "Style: public"
                  - region "Warned event" [ref=e92]:
                    - heading "Warned event" [level=4] [ref=e93]
                    - paragraph [ref=e94]: Rhea seems restless about the Slum.
                  - region "Confrontations" [ref=e95]:
                    - heading "Confrontations" [level=4] [ref=e96]
                    - paragraph [ref=e97]: No unanswered confrontations.
                  - region "Relationship controls" [ref=e98]:
                    - heading "Boundaries" [level=4] [ref=e99]
                    - paragraph [ref=e100]: Permissions apply to future events.
                    - button "Boundaries" [disabled] [ref=e101]
                    - paragraph [ref=e102]: She is no longer your partner.
              - region "Actions for Rhea" [ref=e103]:
                - heading "Actions" [level=4] [ref=e104]
                - paragraph [ref=e105]: Actions 4/5
                - generic [ref=e106]:
                  - button "Talk (1 action)" [ref=e108] [cursor=pointer]
                  - generic [ref=e109]:
                    - button "Gift (1 action)" [disabled] [ref=e110]
                    - paragraph [ref=e111]: Select an item in storage.
                  - button "Praise (1 action)" [ref=e113] [cursor=pointer]
                  - button "Discipline (1 action)" [ref=e115] [cursor=pointer]
                  - generic [ref=e116]:
                    - button "Order rest (1 action)" [disabled] [ref=e117]
                    - paragraph [ref=e118]: This NPC has no city post.
                - group "Choose a part" [ref=e119]:
                  - heading "Choose a part" [level=4] [ref=e120]
                  - generic [ref=e121]: Intimacy part
                  - combobox "Intimacy part" [ref=e122]:
                    - option "Hand" [selected]
                    - option "Mouth"
                    - option "Breast"
                    - option "Vagina"
                    - option "Ass"
                  - button "Continue (1 action)" [disabled] [ref=e123]
                  - button "Cancel intimacy" [ref=e124] [cursor=pointer]
```

# Test source

```ts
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
  84  |     expect(await exportLife(page)).toStrictEqual(expected); await ntrReturn(page, s.npcs[0].character.id); await keyActivate(page, opener);
  85  |     await expect(button).toHaveAttribute('aria-pressed', 'true');
  86  |     await expect(button).toHaveText('Allowed'); await ntrScreenshot(page, info, width, 'boundaries');
  87  |     await keyActivate(page, relationship(page).getByRole('button', { name: 'Back to Relationship', exact: true }));
  88  |     await expect(opener).toBeFocused();
  89  |   });
  90  |   test('E4A_E06 Let go requires confirmation, traps focus and retains the paid choice', async ({ page }) => {
  91  |     const original = ntrFixture(), id = original.npcs[0].character.id;
  92  |     const s = ntrAct(original, 'NTR_CHOOSE', { npcId: id, choice: 'peek' }).next;
  93  |     const expected = ntrAct(s, 'NTR_LET_GO', { npcId: id }).next;
  94  |     expect(core.actionPointsLeft(expected)).toBe(4);
  95  |     expect(expected.npcs[0].ntr.choice).toBeNull(); expect(expected.npcs[0].ntr.confrontations).toStrictEqual([]);
  96  |     await openNtr(page, s); await openRelationship(page);
  97  |     const opener = relationship(page).getByRole('button', { name: 'Let her go', exact: true });
  98  |     const dialog = page.getByRole('dialog', { name: 'Let her go?', exact: true });
  99  |     await keyActivate(page, opener); await expect(dialog.getByRole('button', { name: 'Cancel', exact: true })).toBeFocused();
  100 |     for (let i = 0; i < 4; i++) { await page.keyboard.press('Tab'); expect(await dialog.evaluate(node => node.contains(document.activeElement))).toBe(true); }
  101 |     await page.keyboard.press('Shift+Tab'); expect(await dialog.evaluate(node => node.contains(document.activeElement))).toBe(true);
  102 |     await page.keyboard.press('Escape'); await expect(dialog).toBeHidden(); await expect(opener).toBeFocused();
  103 |     expect(await exportLife(page)).toStrictEqual(s); await ntrReturn(page, id);
  104 |     await keyActivate(page, opener); await keyActivate(page, dialog.getByRole('button', { name: 'Cancel', exact: true }));
  105 |     expect(await exportLife(page)).toStrictEqual(s); await ntrReturn(page, id);
  106 |     await test.step('E4A_FIX1_FORM precondition: open Intimacy before Let go', async () => {
  107 |       await keyActivate(page, ntrSheet(page).getByRole('button', { name: 'Intimacy (1 action)', exact: true }));
  108 |       await expect(ntrSheet(page).getByLabel('Intimacy part', { exact: true })).toBeVisible();
  109 |     });
  110 |     await keyActivate(page, opener); await keyActivate(page, dialog.getByRole('button', { name: 'Confirm let go', exact: true }));
  111 |     await expect(dialog).toBeHidden(); await expect(relationship(page).getByText('Let go', { exact: true })).toBeVisible();
  112 |     await test.step('E4A_FIX1_MOVED_ACTIONS: verify retained and removed buttons on the visible sheet', async () => {
  113 |       await expect(ntrSheet(page)).toBeVisible();
  114 |       await expect(ntrSheet(page).getByRole('button', { name: 'Talk (1 action)', exact: true })).toBeVisible();
  115 |       await expect(ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true })).toHaveCount(0);
  116 |       await expect(ntrSheet(page).getByRole('button', { name: 'Intimacy (1 action)', exact: true })).toHaveCount(0);
  117 |     });
  118 |     await test.step('E4A_FIX1_FORM: Let go removes every open Intimacy control', async () => {
> 119 |       await expect(ntrSheet(page).getByLabel('Intimacy part', { exact: true }), 'E4A_FIX1_FORM: selector must be removed').toHaveCount(0);
      |                                                                                                                            ^ Error: E4A_FIX1_FORM: selector must be removed
  120 |       await expect(ntrSheet(page).getByRole('button', { name: 'Continue (1 action)', exact: true })).toHaveCount(0);
  121 |       await expect(ntrSheet(page).getByRole('button', { name: 'Cancel intimacy', exact: true })).toHaveCount(0);
  122 |     });
  123 |     expect(await exportLife(page)).toStrictEqual(expected);
  124 |   });
  125 |   for (const [mode, reason] of [
  126 |     ['points', 'No action points remain this week.'], ['chosen', 'This event already has a choice.'],
  127 |     ['event', 'There is no warned event.'], ['refusal', 'Answer the pending refusal first.'],
  128 |   ] as const) test('E4A_E07 ' + mode + ' disables choices without dispatch', async ({ page }) => {
  129 |     let s = ntrFixture(); const id = s.npcs[0].character.id;
  130 |     if (mode === 'points') s.player.actions.entries = Array.from({ length: 5 }, (_, seq) => ({ seq, npcId: id, action: 'talk' as const, outcome: 'done' as const }));
  131 |     if (mode === 'chosen') s = ntrAct(s, 'NTR_CHOOSE', { npcId: id, choice: 'peek' }).next;
  132 |     if (mode === 'event') s.npcs[0].ntr.planned = null;
  133 |     if (mode === 'refusal') { s.player.actions.entries = [{ seq: 0, npcId: id, action: 'date', outcome: 'refused' }]; s.player.actions.pending = { seq: 0, npcId: id, action: 'date', part: null }; }
  134 |     s = ntrCodec(s); await openNtr(page, s); await openRelationship(page);
  135 |     for (const name of ['Intervene (1 action)', 'Peek (1 action)']) {
  136 |       const button = relationship(page).getByRole('button', { name, exact: true }); await expect(button).toHaveAttribute('aria-disabled', 'true');
  137 |       await expect(button).toHaveAccessibleDescription(reason); await keyActivate(page, button); expect(await exportLife(page)).toStrictEqual(s); await ntrReturn(page, id);
  138 |     }
  139 |   });
  140 |   test('E4A_E08 pending notice blocks boundaries and Allow while Plead remains free', async ({ page }) => {
  141 |     const input = ntrFixture(); input.npcs[0].household.notice = 'request'; const s = ntrCodec(input);
  142 |     await openNtr(page, s); await openRelationship(page);
  143 |     const allow = relationship(page).getByRole('button', { name: 'Allow from now', exact: true });
  144 |     await expect(allow).toHaveAttribute('aria-disabled', 'true'); await expect(allow).toHaveAccessibleDescription('Answer the pending refusal or notice first.');
  145 |     await keyActivate(page, allow); expect(await exportLife(page)).toStrictEqual(s); await ntrReturn(page, s.npcs[0].character.id);
  146 |     await expect(relationship(page).getByRole('button', { name: 'Plead', exact: true })).toHaveAttribute('aria-disabled', 'false');
  147 |     const boundaries = relationship(page).getByRole('button', { name: 'Boundaries', exact: true });
  148 |     await expect(boundaries).toHaveAttribute('aria-disabled', 'true');
  149 |     await expect(boundaries).toHaveAccessibleDescription('Answer the pending refusal or notice first.');
  150 |     await keyActivate(page, boundaries);
  151 |     expect(await exportLife(page)).toStrictEqual(s);
  152 |   });
  153 | });
  154 | 
```