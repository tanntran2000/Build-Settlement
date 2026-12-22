# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: npc-ntr.spec.ts >> E4b Body history and Date at 1280px >> E4B_FIX1_HEADER Count header fits on one line
- Location: tests\e2e\npc-ntr.spec.ts:254:3

# Error details

```
Error: E4B_FIX1_HEADER: Count text stays on one line like Act

expect(received).toBeLessThanOrEqual(expected)

Expected: <= 19
Received:    41.390625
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
                - tab "Relationship" [ref=e57] [cursor=pointer]
                - tab "Body history" [selected] [ref=e58] [cursor=pointer]
                - tab "History" [ref=e59] [cursor=pointer]
              - tabpanel "Body history" [ref=e60]:
                - region "Body history for Rhea" [ref=e61]:
                  - region "Mouth details" [ref=e62]:
                    - generic [ref=e63]:
                      - button "Back to grid" [active] [ref=e64] [cursor=pointer]
                      - button "Previous part" [ref=e65] [cursor=pointer]
                      - button "Next part" [ref=e66] [cursor=pointer]
                    - heading "Mouth" [level=4] [ref=e67]
                    - paragraph [ref=e68]: "Professional · Recorded: 11"
                    - img "Mouth image slot" [ref=e69]: No image
                    - group "How it happened" [ref=e70]:
                      - heading "How it happened" [level=5] [ref=e71]
                      - generic [ref=e72]:
                        - paragraph [ref=e73]: "Together: 3"
                        - paragraph [ref=e74]: "Cheating: 5"
                        - paragraph [ref=e75]: "Shared: 3"
                      - generic [ref=e76]:
                        - meter "Together" [ref=e77]
                        - meter "Cheating" [ref=e78]
                        - meter "Shared" [ref=e79]
                    - table "Mouth acts" [ref=e80]:
                      - rowgroup [ref=e81]:
                        - row [ref=e82]:
                          - columnheader "Act" [ref=e83]
                          - columnheader "Count" [ref=e84]
                          - columnheader "Partners" [ref=e85]
                      - rowgroup [ref=e86]:
                        - row [ref=e87]:
                          - rowheader "Earlier" [ref=e88]
                          - cell "3" [ref=e89]
                          - cell "You · Strangers" [ref=e90]
                        - row [ref=e91]:
                          - rowheader "Kissing" [ref=e92]
                          - cell "1" [ref=e93]
                          - cell "Strangers" [ref=e94]
                        - row [ref=e95]:
                          - rowheader "Oral" [ref=e96]
                          - cell "7" [ref=e97]
                          - cell "You · Aldric · a man · a man · Strangers" [ref=e98]
                        - row [ref=e99]:
                          - rowheader "Swallow" [ref=e100]
                          - cell "0" [ref=e101]
                          - cell "No recorded partners" [ref=e102]
              - region "Actions for Rhea" [ref=e103]:
                - heading "Actions" [level=4] [ref=e104]
                - paragraph [ref=e105]: Actions 5/5
                - generic [ref=e106]:
                  - generic [ref=e107]: Date venue
                  - combobox "Date venue" [ref=e108]:
                    - option "Tavern" [selected]
                  - paragraph [ref=e109]: A built Brothel is required for a Date.
                - generic [ref=e110]:
                  - button "Talk (1 action)" [ref=e112] [cursor=pointer]
                  - generic [ref=e113]:
                    - button "Gift (1 action)" [disabled] [ref=e114]
                    - paragraph [ref=e115]: Select an item in storage.
                  - generic [ref=e116]:
                    - button "Date (1 action)" [disabled] [ref=e117]
                    - paragraph [ref=e118]: An operating Tavern is required for a Date.
                    - paragraph [ref=e119]: Unlikely
                    - list [ref=e120]:
                      - listitem [ref=e121]: affection
                      - listitem [ref=e122]: resentment
                      - listitem [ref=e123]: attraction
                  - generic [ref=e124]:
                    - button "Intimacy (1 action)" [ref=e125] [cursor=pointer]
                    - paragraph [ref=e126]: Unlikely
                    - list [ref=e127]:
                      - listitem [ref=e128]: affection
                      - listitem [ref=e129]: resentment
                      - listitem [ref=e130]: attraction
                  - button "Praise (1 action)" [ref=e132] [cursor=pointer]
                  - button "Discipline (1 action)" [ref=e134] [cursor=pointer]
                  - generic [ref=e135]:
                    - button "Order rest (1 action)" [disabled] [ref=e136]
                    - paragraph [ref=e137]: This NPC has no city post.
```

# Test source

```ts
  168 |       const detail = await bodyDetails(page, name); await expect(detail.getByRole('button', { name: 'Back to grid', exact: true })).toBeFocused();
  169 |       await keyActivate(page, detail.getByRole('button', { name: 'Back to grid', exact: true }));
  170 |       await expect(panel.getByRole('button', { name: 'Open details: ' + name, exact: true })).toBeFocused();
  171 |     }
  172 |     await expect(panel.locator('img,canvas,svg')).toHaveCount(0); expect(await exportLife(page)).toStrictEqual(s);
  173 |   });
  174 |   test('E4B_E02 details show exact how counts, Earlier, acts and disclosed partners', async ({ page }, info) => {
  175 |     const s = await openNtr(page, ntrBodyFixture()); await openBody(page); const detail = await bodyDetails(page, 'Mouth');
  176 |     const how = detail.getByRole('group', { name: 'How it happened', exact: true }); await expect(how).toBeVisible();
  177 |     for (const [name, count] of [['Together', 3], ['Cheating', 5], ['Shared', 3]] as const) {
  178 |       await expect(how.getByText(name + ': ' + count, { exact: true })).toBeVisible();
  179 |       const meter = how.getByRole('meter', { name, exact: true }); await expect(meter).toHaveAttribute('aria-valuenow', String(count)); await expect(meter).toHaveAttribute('aria-valuemax', '11');
  180 |     }
  181 |     const rows = detail.getByRole('table', { name: 'Mouth acts', exact: true }).getByRole('row');
  182 |     await expect(rows).toHaveCount(5); await expect(rows.first().getByRole('columnheader')).toHaveText(['Act', 'Count', 'Partners']);
  183 |     for (const [index, values] of [['Earlier', '3', 'You · Strangers'], ['Kissing', '1', 'Strangers'], ['Oral', '7', 'You · Aldric · a man · a man · Strangers'], ['Swallow', '0', 'No recorded partners']].entries()) await expect(rows.nth(index + 1).locator('th,td')).toHaveText(values);
  184 |     await expect(detail).not.toContainText(/Bram|Corwin/); await bodyScreenshot(page, info, width, 'details'); expect(await exportLife(page)).toStrictEqual(s);
  185 |   });
  186 |   test('E4B_E03 previous next and edge controls preserve detail focus without changing records', async ({ page }) => {
  187 |     const s = await openNtr(page, ntrBodyFixture()); await openBody(page); let detail = await bodyDetails(page, 'Hand');
  188 |     const previous = () => detail.getByRole('button', { name: 'Previous part', exact: true });
  189 |     await expect(previous()).toHaveAccessibleDescription('This is the first part.'); await keyActivate(page, previous()); await expect(detail).toBeVisible();
  190 |     for (const name of bodyPartNames.slice(1)) {
  191 |       await keyActivate(page, detail.getByRole('button', { name: 'Next part', exact: true }));
  192 |       detail = bodyPanel(page).getByRole('region', { name: name + ' details', exact: true }); await expect(detail).toBeVisible();
  193 |       await expect(detail.getByRole('button', { name: 'Next part', exact: true })).toBeFocused();
  194 |     }
  195 |     await expect(detail.getByRole('button', { name: 'Next part', exact: true })).toHaveAccessibleDescription('This is the last part.');
  196 |     await keyActivate(page, detail.getByRole('button', { name: 'Next part', exact: true })); await expect(detail).toBeVisible();
  197 |     for (const name of bodyPartNames.slice(0, -1).reverse()) { await keyActivate(page, previous()); detail = bodyPanel(page).getByRole('region', { name: name + ' details', exact: true }); await expect(detail).toBeVisible(); await expect(previous()).toBeFocused(); }
  198 |     expect(await exportLife(page)).toStrictEqual(s);
  199 |   });
  200 |   test('E4B_E04 empty body has finite zero bars and no recorded partners', async ({ page }) => {
  201 |     const input = ntrBodyFixture(); input.npcs[0].body = {}; const s = await openNtr(page, ntrCodec(input)); await openBody(page);
  202 |     const detail = await bodyDetails(page, 'Mouth'); await expect(detail.getByText('No recorded partners', { exact: true })).toHaveCount(3);
  203 |     for (const name of ['Together', 'Cheating', 'Shared']) await expect(detail.getByText(name + ': 0', { exact: true })).toBeVisible();
  204 |     const how = detail.getByRole('group', { name: 'How it happened', exact: true }); await expect(how).toBeVisible();
  205 |     await expect(how.getByRole('meter')).toHaveCount(3);
  206 |     for (const name of ['Together', 'Cheating', 'Shared']) {
  207 |       const meter = how.getByRole('meter', { name, exact: true }); await expect(meter).toHaveAttribute('aria-valuenow', '0');
  208 |       const computedWidth = await meter.evaluate(element => Number.parseFloat(getComputedStyle(element).width));
  209 |       expect(Number.isFinite(computedWidth), name + ' has a finite computed width').toBe(true); expect(computedWidth, name + ' empty width').toBe(0);
  210 |     }
  211 |     await expect(detail.getByRole('table', { name: 'Mouth acts', exact: true }).getByRole('row')).toHaveCount(4); expect(await exportLife(page)).toStrictEqual(s);
  212 |   });
  213 |   test('E4B_FIX1_RESET action selections reset after revisions in the same sheet', async ({ page }, info) => {
  214 |     const input = ntrBodyFixture();
  215 |     input.city.society!.items.storage = [
  216 |       { item: { id: 1, defId: 'common-ring' }, expiresWeek: input.city.world.week + 2 },
  217 |       { item: { id: 2, defId: 'common-ring' }, expiresWeek: input.city.world.week + 2 },
  218 |     ];
  219 |     input.city.society!.items.nextItemId = 3;
  220 |     const s = ntrCodec(input), id = s.npcs[0].character.id;
  221 |     const first = ntrAct(s, 'NPC_ACTION', { npcId: id, action: 'talk' }).next;
  222 |     const expected = ntrAct(first, 'NPC_ACTION', { npcId: id, action: 'talk' }).next;
  223 |     await openNtr(page, s);
  224 |     const actions = ntrSheet(page).getByRole('region', { name: 'Actions for Rhea', exact: true });
  225 |     const intimacy = actions.getByRole('group', { name: 'Choose a part', exact: true });
  226 |     const part = intimacy.getByLabel('Intimacy part', { exact: true });
  227 |     await expect(actions).toBeVisible();
  228 |     await keyActivate(page, actions.getByRole('button', { name: 'Intimacy (1 action)', exact: true }));
  229 |     await expect(intimacy).toBeVisible(); await part.selectOption('mouth'); await expect(part).toHaveValue('mouth');
  230 |     await keyActivate(page, actions.getByRole('button', { name: 'Talk (1 action)', exact: true }));
  231 |     await expect(page.getByTestId('life-shell')).toHaveAttribute('data-revision', String(first.city.revision));
  232 |     await expect(intimacy).toBeHidden();
  233 |     await keyActivate(page, actions.getByRole('button', { name: 'Intimacy (1 action)', exact: true }));
  234 |     await expect(intimacy).toBeVisible();
  235 |     const actualPart = await part.inputValue();
  236 |     await expect.soft(part, 'E4B_FIX1_RESET: Intimacy returns to Hand after a revision').toHaveValue('hand');
  237 |     await keyActivate(page, intimacy.getByRole('button', { name: 'Cancel intimacy', exact: true }));
  238 |     const gift = actions.getByRole('group', { name: 'Choose a gift', exact: true });
  239 |     const item = gift.getByLabel('Storage item', { exact: true });
  240 |     await keyActivate(page, actions.getByRole('button', { name: 'Gift (1 action)', exact: true }));
  241 |     await expect(gift).toBeVisible(); await expect(item).toHaveValue('1');
  242 |     await item.selectOption('2'); await expect(item).toHaveValue('2');
  243 |     await keyActivate(page, actions.getByRole('button', { name: 'Talk (1 action)', exact: true }));
  244 |     await expect(page.getByTestId('life-shell')).toHaveAttribute('data-revision', String(expected.city.revision));
  245 |     await expect(gift).toBeHidden();
  246 |     await keyActivate(page, actions.getByRole('button', { name: 'Gift (1 action)', exact: true }));
  247 |     await expect(gift).toBeVisible();
  248 |     const actualItem = await item.inputValue();
  249 |     await expect.soft(item, 'E4B_FIX1_RESET: Gift returns to the first storage item after a revision').toHaveValue('1');
  250 |     await info.attach('reset-selections-' + width, { body: JSON.stringify({ part: actualPart, itemId: actualItem }), contentType: 'application/json' });
  251 |     await keyActivate(page, gift.getByRole('button', { name: 'Cancel gift', exact: true }));
  252 |     expect(await exportLife(page)).toStrictEqual(expected);
  253 |   });
  254 |   test('E4B_FIX1_HEADER Count header fits on one line', async ({ page }, info) => {
  255 |     const s = await openNtr(page, ntrBodyFixture()); await openBody(page); const detail = await bodyDetails(page, 'Mouth');
  256 |     const table = detail.getByRole('table', { name: 'Mouth acts', exact: true });
  257 |     const count = table.getByRole('columnheader', { name: 'Count', exact: true });
  258 |     const act = table.getByRole('columnheader', { name: 'Act', exact: true });
  259 |     await expect(count).toBeVisible(); await expect(act).toBeVisible();
  260 |     const metrics = await count.evaluate(element => {
  261 |       const range = document.createRange(); range.selectNodeContents(element);
  262 |       return { textHeight: range.getBoundingClientRect().height, scrollWidth: element.scrollWidth, clientWidth: element.clientWidth };
  263 |     });
  264 |     const actHeight = await act.evaluate(element => {
  265 |       const range = document.createRange(); range.selectNodeContents(element); return range.getBoundingClientRect().height;
  266 |     });
  267 |     await info.attach('count-header-' + width, { body: JSON.stringify({ ...metrics, actHeight }), contentType: 'application/json' });
> 268 |     expect(metrics.textHeight, 'E4B_FIX1_HEADER: Count text stays on one line like Act').toBeLessThanOrEqual(actHeight);
      |                                                                                          ^ Error: E4B_FIX1_HEADER: Count text stays on one line like Act
  269 |     expect(metrics.scrollWidth, 'E4B_FIX1_HEADER: Count fits its column').toBeLessThanOrEqual(metrics.clientWidth);
  270 |     expect(await exportLife(page)).toStrictEqual(s);
  271 |   });
  272 |   test('E4B_E05 History removes per-part counters while preserving general past and recent20', async ({ page }) => {
  273 |     const s = await openNtr(page, ntrBodyFixture());
  274 |     await expect(ntrSheet(page).getByRole('tab', { name: 'Body history', exact: true }), 'E4B_TARGET: Body history tab is available').toBeVisible();
  275 |     await tabTo(page, ntrSheet(page).getByRole('tab', { selected: true })); await page.keyboard.press('End');
  276 |     await expect(ntrSheet(page).getByRole('tab', { name: 'History', exact: true })).toBeFocused();
  277 |     const history = ntrSheet(page).getByRole('tabpanel', { name: 'History', exact: true }); await expect(history).toBeVisible();
  278 |     await expect(history.getByRole('region', { name: 'Starting past', exact: true }).locator('dt'), 'E4B_TARGET: only general past remains').toHaveText(['Outsider partners', 'Brothel customers', 'Threesome', 'With another NPC']);
  279 |     await expect(history.getByRole('region', { name: 'Starting past', exact: true }).locator('dd')).toHaveText(['2', '3', '4', '5']);
  280 |     await expect(history.getByRole('region', { name: 'Other', exact: true }).locator('dt')).toHaveText(['Travel note']);
  281 |     await expect(history.getByRole('list', { name: 'Recent events', exact: true }).getByRole('listitem')).toHaveText(Array.from({ length: 20 }, (_, i) => 'Week 1 · Year 1 · ' + (i % 2 ? 'Post assigned' : 'Birthday')));
  282 |     await tabTo(page, ntrSheet(page).getByRole('tab', { selected: true })); await page.keyboard.press('Home');
  283 |     await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight');
  284 |     await expect(ntrSheet(page).getByRole('tab', { name: '18+', exact: true })).toBeFocused();
  285 |     await expect(ntrSheet(page).getByRole('tabpanel', { name: '18+', exact: true }).getByRole('progressbar')).toHaveCount(5);
  286 |     expect(await exportLife(page)).toStrictEqual(s);
  287 |   });
  288 |   test('E4B_E06 missing Brothel is explained and selection stays presentation-only', async ({ page }) => {
  289 |     const s = await openNtr(page, ntrDateFixture()); const picker = ntrSheet(page).getByLabel('Date venue', { exact: true });
  290 |     await expect(picker, 'E4B_TARGET: Date venue picker is available').toBeVisible(); await expect(picker.locator('option')).toHaveText(['Tavern']);
  291 |     await expect(ntrSheet(page).getByText('A built Brothel is required for a Date.', { exact: true })).toBeVisible();
  292 |     await chooseDateVenue(page, 'tavern'); await expect(ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true })).toHaveAttribute('aria-disabled', 'false');
  293 |     expect(await exportLife(page)).toStrictEqual(s);
  294 |   });
  295 |   test('E4B_E07 real Brothel Date dispatch preserves full parity and omits Tavern hobby bonus', async ({ page }) => {
  296 |     const s = ntrDateFixture(true), id = s.npcs[0].character.id, expected = ntrAct(s, 'NPC_ACTION', { npcId: id, action: 'date', venue: 'brothel' }).next;
  297 |     expect(expected.player.actions.entries).toStrictEqual([{ seq: 0, npcId: id, action: 'date', outcome: 'done' }]);
  298 |     expect(expected.npcs[0].character.relationshipToPlayer.affection).toBe(80 + core.NPC_INTERACTION.actions.date.affection);
  299 |     expect(expected.npcs[0].life.history.recent.at(-1)?.kind).toBe('You spent time together at the Brothel.');
  300 |     await openNtr(page, s); await chooseDateVenue(page, 'brothel'); expect(await exportLife(page)).toStrictEqual(s); await ntrReturn(page, id);
  301 |     await chooseDateVenue(page, 'brothel'); await keyActivate(page, ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true }));
  302 |     expect(await exportLife(page)).toStrictEqual(expected);
  303 |   });
  304 |   for (const enabled of [true, false]) test('E4B_E08 built Brothel enabled=' + enabled + ' with zero workers needs no Tavern', async ({ page }) => {
  305 |     const input = ntrDateFixture(true, false); input.city.tiles.find(t => t.id === 'slum-1')!.building!.enabled = enabled;
  306 |     const s = ntrCodec(input); expect(s.city.tiles.some(t => t.building?.typeId === 'tavern')).toBe(false); await openNtr(page, s); await chooseDateVenue(page, 'brothel');
  307 |     await expect(ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true })).toHaveAttribute('aria-disabled', 'false');
  308 |     expect(await exportLife(page)).toStrictEqual(s);
  309 |   });
  310 |   test('E4B_E09 paid Brothel refusal survives export import and its existing answer path', async ({ page }) => {
  311 |     const input = ntrDateFixture(true), n = input.npcs[0]; Object.assign(n.character.relationshipToPlayer, { affection: 0, attraction: 0, trust: 0, resentment: 100 });
  312 |     n.life.stress = 100; n.household.obedience = 0; const s = ntrCodec(input), id = n.character.id;
  313 |     const pending = ntrAct(s, 'NPC_ACTION', { npcId: id, action: 'date', venue: 'brothel' }).next;
  314 |     expect(pending.player.actions.pending).toStrictEqual({ seq: 0, npcId: id, action: 'date', part: null, venue: 'brothel' });
  315 |     const expected = ntrAct(pending, 'ANSWER_REFUSAL', { choice: 'accept' }).next;
  316 |     await openNtr(page, s); await chooseDateVenue(page, 'brothel'); await keyActivate(page, ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true }));
  317 |     const exported = await exportLife(page); expect(exported).toStrictEqual(pending); await openNtr(page, ntrCodec(exported));
  318 |     await expect(ntrSheet(page).getByRole('group', { name: 'Refusal from Rhea', exact: true })).toBeVisible();
  319 |     await keyActivate(page, ntrSheet(page).getByRole('button', { name: 'Accept her answer', exact: true })); expect(await exportLife(page)).toStrictEqual(expected);
  320 |   });
  321 |   test('E4B_E10 actual emitted NTR lines appear under their NPC before closing intent', async ({ page }) => {
  322 |     const s = ntrFixture(), id = s.npcs[0].character.id, ended = ntrAct(s, 'END_WEEK', { expectedWeek: s.city.world.week });
  323 |     const lines = ended.report!.interactions!.ntr!.filter(row => row.npcId === id); expect(lines.length).toBeGreaterThan(0);
  324 |     const event = lines.find(row => row.line === 'event')!; expect(event.text).toBe('Rhea spent the night with Aldric at the Slum.');
  325 |     await openNtr(page, s); await endNtrWeek(page);
  326 |     const section = page.getByRole('region', { name: 'With your household', exact: true }), row = section.locator('[data-npc-id="' + id + '"]');
  327 |     await expect(row.getByRole('heading', { level: 4 })).toHaveText('Rhea');
  328 |     await expect(row.getByRole('listitem').filter({ hasText: event.text }), 'E4B_TARGET: emitted event is grouped under its NPC').toHaveText(event.text);
  329 |     const actual = await row.getByRole('listitem').allTextContents(); expect(actual.filter(text => lines.some(line => line.text === text))).toStrictEqual(lines.map(line => line.text));
  330 |   });
  331 |   test('E4B_CONTROL existing Slum menu builds Brothel through the real dispatcher', async ({ page }) => {
  332 |     const s = ntrDateFixture(false), expected = ntrAct(s, 'BUILD', { tileId: 'slum-1', typeId: 'brothel' }).next;
  333 |     expect(s.city.tiles.find(t => t.id === 'slum-1')!.building).toBeNull(); await openNtr(page, s); await go(page, 'city');
  334 |     await keyActivate(page, page.getByTestId('trial-tile-slum-1')); const picker = page.getByLabel('Building type', { exact: true });
  335 |     await expect(picker.locator('option')).toHaveText(['Slave Quarters', 'Watch House · +5 Security in the Slum', 'Brothel', 'Drug Store', 'Slave Market', 'Black Market — Not available yet', 'Arena — Not available yet']); await expect(picker.locator('option[value="brothel"]')).toBeEnabled();
  336 |     await keyPost(page, picker, 'brothel'); await keyActivate(page, page.getByRole('region', { name: 'Manage tile', exact: true }).getByRole('button', { name: 'Build', exact: true }));
  337 |     expect(await exportLife(page)).toStrictEqual(expected);
  338 |   });
  339 |   test('E4B_CONTROL stored Brothel refusal keeps its venue through import and Force', async ({ page }) => {
  340 |     const input = ntrDateFixture(true), id = input.npcs[0].character.id;
  341 |     input.player.actions.entries = [{ seq: 0, npcId: id, action: 'date', outcome: 'refused' }];
  342 |     input.player.actions.pending = { seq: 0, npcId: id, action: 'date', part: null, venue: 'brothel' };
  343 |     const s = ntrCodec(input), expected = ntrAct(s, 'ANSWER_REFUSAL', { choice: 'force' }).next;
  344 |     expect(expected.player.actions.entries[0].outcome).toBe('forced'); expect(expected.npcs[0].life.history.recent.at(-1)?.kind).toBe('You spent time together at the Brothel.');
  345 |     await openNtr(page, s); await expect(ntrSheet(page).getByRole('group', { name: 'Refusal from Rhea', exact: true })).toBeVisible();
  346 |     await keyActivate(page, ntrSheet(page).getByRole('button', { name: 'Force her', exact: true })); expect(await exportLife(page)).toStrictEqual(expected);
  347 |   });
  348 | });
  349 | 
  350 | for (const width of [320, 375]) test('E4B_REFLOW Body grid details and Date at ' + width + 'px', async ({ page }, info) => {
  351 |   await page.setViewportSize({ width, height: 812 }); const input = ntrBodyFixture(); input.npcs[0].character.name = 'W'.repeat(64);
  352 |   const s = await openNtr(page, ntrCodec(input)); await openBody(page);
  353 |   await tabTo(page, bodyPanel(page).getByRole('button', { name: 'Open details: Mouth', exact: true })); await ntrMetrics(page, ntrSheet(page), info);
  354 |   const details = await bodyDetails(page, 'Mouth');
  355 |   for (const name of ['Back to grid', 'Previous part', 'Next part']) { await tabTo(page, details.getByRole('button', { name, exact: true })); await ntrMetrics(page, ntrSheet(page), info); }
  356 |   expect(await exportLife(page)).toStrictEqual(s);
  357 |   const date = await openNtr(page, ntrDateFixture(true)); await chooseDateVenue(page, 'brothel');
  358 |   for (const control of [ntrSheet(page).getByLabel('Date venue', { exact: true }), ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true })]) { await tabTo(page, control); await ntrMetrics(page, ntrSheet(page), info); }
  359 |   expect(await exportLife(page)).toStrictEqual(date);
  360 | });
  361 | 
```