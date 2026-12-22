# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: npc-ntr.spec.ts >> E4b Body history and Date at 1600px >> E4B_FIX2_COUNT a long recorded count stays inside its own cell
- Location: tests\e2e\npc-ntr.spec.ts:272:3

# Error details

```
Error: E4B_FIX2_COUNT: the count fits its cell at 1600

expect(received).toBeLessThanOrEqual(expected)

Expected: <= 73
Received:    116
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
                    - paragraph [ref=e68]: "Professional · Recorded: 1000000000"
                    - img "Mouth image slot" [ref=e69]: No image
                    - group "How it happened" [ref=e70]:
                      - heading "How it happened" [level=5] [ref=e71]
                      - generic [ref=e72]:
                        - paragraph [ref=e73]: "Together: 1000000000"
                        - paragraph [ref=e74]: "Cheating: 0"
                        - paragraph [ref=e75]: "Shared: 0"
                      - generic [ref=e76]:
                        - meter "Together" [ref=e77]
                        - meter "Cheating"
                        - meter "Shared"
                    - table "Mouth acts" [ref=e78]:
                      - rowgroup [ref=e79]:
                        - row [ref=e80]:
                          - columnheader "Act" [ref=e81]
                          - columnheader "Count" [ref=e82]
                          - columnheader "Partners" [ref=e83]
                      - rowgroup [ref=e84]:
                        - row [ref=e85]:
                          - rowheader "Earlier" [ref=e86]
                          - cell "1000000000" [ref=e87]
                          - cell "You" [ref=e88]
                        - row [ref=e89]:
                          - rowheader "Kissing" [ref=e90]
                          - cell "0" [ref=e91]
                          - cell "No recorded partners" [ref=e92]
                        - row [ref=e93]:
                          - rowheader "Oral" [ref=e94]
                          - cell "0" [ref=e95]
                          - cell "No recorded partners" [ref=e96]
                        - row [ref=e97]:
                          - rowheader "Swallow" [ref=e98]
                          - cell "0" [ref=e99]
                          - cell "No recorded partners" [ref=e100]
              - region "Actions for Rhea" [ref=e101]:
                - heading "Actions" [level=4] [ref=e102]
                - paragraph [ref=e103]: Actions 5/5
                - generic [ref=e104]:
                  - generic [ref=e105]: Date venue
                  - combobox "Date venue" [ref=e106]:
                    - option "Tavern" [selected]
                  - paragraph [ref=e107]: A built Brothel is required for a Date.
                - generic [ref=e108]:
                  - button "Talk (1 action)" [ref=e110] [cursor=pointer]
                  - generic [ref=e111]:
                    - button "Gift (1 action)" [disabled] [ref=e112]
                    - paragraph [ref=e113]: Select an item in storage.
                  - generic [ref=e114]:
                    - button "Date (1 action)" [disabled] [ref=e115]
                    - paragraph [ref=e116]: An operating Tavern is required for a Date.
                    - paragraph [ref=e117]: Unlikely
                    - list [ref=e118]:
                      - listitem [ref=e119]: affection
                      - listitem [ref=e120]: resentment
                      - listitem [ref=e121]: attraction
                  - generic [ref=e122]:
                    - button "Intimacy (1 action)" [ref=e123] [cursor=pointer]
                    - paragraph [ref=e124]: Unlikely
                    - list [ref=e125]:
                      - listitem [ref=e126]: affection
                      - listitem [ref=e127]: resentment
                      - listitem [ref=e128]: attraction
                  - button "Praise (1 action)" [ref=e130] [cursor=pointer]
                  - button "Discipline (1 action)" [ref=e132] [cursor=pointer]
                  - generic [ref=e133]:
                    - button "Order rest (1 action)" [disabled] [ref=e134]
                    - paragraph [ref=e135]: This NPC has no city post.
```

# Test source

```ts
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
  268 |     expect(metrics.textHeight, 'E4B_FIX1_HEADER: Count text stays on one line like Act').toBeLessThanOrEqual(actHeight);
  269 |     expect(metrics.scrollWidth, 'E4B_FIX1_HEADER: Count fits its column').toBeLessThanOrEqual(metrics.clientWidth);
  270 |     expect(await exportLife(page)).toStrictEqual(s);
  271 |   });
  272 |   test('E4B_FIX2_COUNT a long recorded count stays inside its own cell', async ({ page }, info) => {
  273 |     const input = ntrBodyFixture();
  274 |     input.npcs[0].body.mouth = { acts: { earlier: { player: 1_000_000_000 } }, how: { together: 1_000_000_000, cheating: 0, shared: 0 } };
  275 |     const s = await openNtr(page, ntrCodec(input)); await openBody(page); const detail = await bodyDetails(page, 'Mouth');
  276 |     const row = detail.getByRole('table', { name: 'Mouth acts', exact: true }).getByRole('row').nth(1);
  277 |     const count = row.getByRole('cell', { name: '1000000000', exact: true }), partner = row.getByRole('cell', { name: 'You', exact: true });
  278 |     for (const viewport of [width, 375, 320]) {
  279 |       await page.setViewportSize({ width: viewport, height: 900 });
  280 |       await expect(count).toBeVisible(); await expect(partner).toBeVisible();
  281 |       const text = (element: Element) => {
  282 |         const range = document.createRange(); range.selectNodeContents(element); const box = range.getBoundingClientRect();
  283 |         return { left: box.left, right: box.right, scrollWidth: element.scrollWidth, clientWidth: element.clientWidth };
  284 |       };
  285 |       const number = await count.evaluate(text), name = await partner.evaluate(text);
  286 |       await info.attach('long-count-' + width + '-' + viewport, { body: JSON.stringify({ number, name }), contentType: 'application/json' });
> 287 |       expect(number.scrollWidth, 'E4B_FIX2_COUNT: the count fits its cell at ' + viewport).toBeLessThanOrEqual(number.clientWidth);
      |                                                                                            ^ Error: E4B_FIX2_COUNT: the count fits its cell at 1600
  288 |       expect(number.right, 'E4B_FIX2_COUNT: the count ends before the partner starts at ' + viewport).toBeLessThanOrEqual(name.left);
  289 |     }
  290 |     await page.setViewportSize({ width, height: width === 1600 ? 1000 : 900 });
  291 |     expect(await exportLife(page)).toStrictEqual(s);
  292 |   });
  293 |   test('E4B_E05 History removes per-part counters while preserving general past and recent20', async ({ page }) => {
  294 |     const s = await openNtr(page, ntrBodyFixture());
  295 |     await expect(ntrSheet(page).getByRole('tab', { name: 'Body history', exact: true }), 'E4B_TARGET: Body history tab is available').toBeVisible();
  296 |     await tabTo(page, ntrSheet(page).getByRole('tab', { selected: true })); await page.keyboard.press('End');
  297 |     await expect(ntrSheet(page).getByRole('tab', { name: 'History', exact: true })).toBeFocused();
  298 |     const history = ntrSheet(page).getByRole('tabpanel', { name: 'History', exact: true }); await expect(history).toBeVisible();
  299 |     await expect(history.getByRole('region', { name: 'Starting past', exact: true }).locator('dt'), 'E4B_TARGET: only general past remains').toHaveText(['Outsider partners', 'Brothel customers', 'Threesome', 'With another NPC']);
  300 |     await expect(history.getByRole('region', { name: 'Starting past', exact: true }).locator('dd')).toHaveText(['2', '3', '4', '5']);
  301 |     await expect(history.getByRole('region', { name: 'Other', exact: true }).locator('dt')).toHaveText(['Travel note']);
  302 |     await expect(history.getByRole('list', { name: 'Recent events', exact: true }).getByRole('listitem')).toHaveText(Array.from({ length: 20 }, (_, i) => 'Week 1 · Year 1 · ' + (i % 2 ? 'Post assigned' : 'Birthday')));
  303 |     await tabTo(page, ntrSheet(page).getByRole('tab', { selected: true })); await page.keyboard.press('Home');
  304 |     await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight');
  305 |     await expect(ntrSheet(page).getByRole('tab', { name: '18+', exact: true })).toBeFocused();
  306 |     await expect(ntrSheet(page).getByRole('tabpanel', { name: '18+', exact: true }).getByRole('progressbar')).toHaveCount(5);
  307 |     expect(await exportLife(page)).toStrictEqual(s);
  308 |   });
  309 |   test('E4B_E06 missing Brothel is explained and selection stays presentation-only', async ({ page }) => {
  310 |     const s = await openNtr(page, ntrDateFixture()); const picker = ntrSheet(page).getByLabel('Date venue', { exact: true });
  311 |     await expect(picker, 'E4B_TARGET: Date venue picker is available').toBeVisible(); await expect(picker.locator('option')).toHaveText(['Tavern']);
  312 |     await expect(ntrSheet(page).getByText('A built Brothel is required for a Date.', { exact: true })).toBeVisible();
  313 |     await chooseDateVenue(page, 'tavern'); await expect(ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true })).toHaveAttribute('aria-disabled', 'false');
  314 |     expect(await exportLife(page)).toStrictEqual(s);
  315 |   });
  316 |   test('E4B_E07 real Brothel Date dispatch preserves full parity and omits Tavern hobby bonus', async ({ page }) => {
  317 |     const s = ntrDateFixture(true), id = s.npcs[0].character.id, expected = ntrAct(s, 'NPC_ACTION', { npcId: id, action: 'date', venue: 'brothel' }).next;
  318 |     expect(expected.player.actions.entries).toStrictEqual([{ seq: 0, npcId: id, action: 'date', outcome: 'done' }]);
  319 |     expect(expected.npcs[0].character.relationshipToPlayer.affection).toBe(80 + core.NPC_INTERACTION.actions.date.affection);
  320 |     expect(expected.npcs[0].life.history.recent.at(-1)?.kind).toBe('You spent time together at the Brothel.');
  321 |     await openNtr(page, s); await chooseDateVenue(page, 'brothel'); expect(await exportLife(page)).toStrictEqual(s); await ntrReturn(page, id);
  322 |     await chooseDateVenue(page, 'brothel'); await keyActivate(page, ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true }));
  323 |     expect(await exportLife(page)).toStrictEqual(expected);
  324 |   });
  325 |   for (const enabled of [true, false]) test('E4B_E08 built Brothel enabled=' + enabled + ' with zero workers needs no Tavern', async ({ page }) => {
  326 |     const input = ntrDateFixture(true, false); input.city.tiles.find(t => t.id === 'slum-1')!.building!.enabled = enabled;
  327 |     const s = ntrCodec(input); expect(s.city.tiles.some(t => t.building?.typeId === 'tavern')).toBe(false); await openNtr(page, s); await chooseDateVenue(page, 'brothel');
  328 |     await expect(ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true })).toHaveAttribute('aria-disabled', 'false');
  329 |     expect(await exportLife(page)).toStrictEqual(s);
  330 |   });
  331 |   test('E4B_E09 paid Brothel refusal survives export import and its existing answer path', async ({ page }) => {
  332 |     const input = ntrDateFixture(true), n = input.npcs[0]; Object.assign(n.character.relationshipToPlayer, { affection: 0, attraction: 0, trust: 0, resentment: 100 });
  333 |     n.life.stress = 100; n.household.obedience = 0; const s = ntrCodec(input), id = n.character.id;
  334 |     const pending = ntrAct(s, 'NPC_ACTION', { npcId: id, action: 'date', venue: 'brothel' }).next;
  335 |     expect(pending.player.actions.pending).toStrictEqual({ seq: 0, npcId: id, action: 'date', part: null, venue: 'brothel' });
  336 |     const expected = ntrAct(pending, 'ANSWER_REFUSAL', { choice: 'accept' }).next;
  337 |     await openNtr(page, s); await chooseDateVenue(page, 'brothel'); await keyActivate(page, ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true }));
  338 |     const exported = await exportLife(page); expect(exported).toStrictEqual(pending); await openNtr(page, ntrCodec(exported));
  339 |     await expect(ntrSheet(page).getByRole('group', { name: 'Refusal from Rhea', exact: true })).toBeVisible();
  340 |     await keyActivate(page, ntrSheet(page).getByRole('button', { name: 'Accept her answer', exact: true })); expect(await exportLife(page)).toStrictEqual(expected);
  341 |   });
  342 |   test('E4B_E10 actual emitted NTR lines appear under their NPC before closing intent', async ({ page }) => {
  343 |     const s = ntrFixture(), id = s.npcs[0].character.id, ended = ntrAct(s, 'END_WEEK', { expectedWeek: s.city.world.week });
  344 |     const lines = ended.report!.interactions!.ntr!.filter(row => row.npcId === id); expect(lines.length).toBeGreaterThan(0);
  345 |     const event = lines.find(row => row.line === 'event')!; expect(event.text).toBe('Rhea spent the night with Aldric at the Slum.');
  346 |     await openNtr(page, s); await endNtrWeek(page);
  347 |     const section = page.getByRole('region', { name: 'With your household', exact: true }), row = section.locator('[data-npc-id="' + id + '"]');
  348 |     await expect(row.getByRole('heading', { level: 4 })).toHaveText('Rhea');
  349 |     await expect(row.getByRole('listitem').filter({ hasText: event.text }), 'E4B_TARGET: emitted event is grouped under its NPC').toHaveText(event.text);
  350 |     const actual = await row.getByRole('listitem').allTextContents(); expect(actual.filter(text => lines.some(line => line.text === text))).toStrictEqual(lines.map(line => line.text));
  351 |   });
  352 |   test('E4B_CONTROL existing Slum menu builds Brothel through the real dispatcher', async ({ page }) => {
  353 |     const s = ntrDateFixture(false), expected = ntrAct(s, 'BUILD', { tileId: 'slum-1', typeId: 'brothel' }).next;
  354 |     expect(s.city.tiles.find(t => t.id === 'slum-1')!.building).toBeNull(); await openNtr(page, s); await go(page, 'city');
  355 |     await keyActivate(page, page.getByTestId('trial-tile-slum-1')); const picker = page.getByLabel('Building type', { exact: true });
  356 |     await expect(picker.locator('option')).toHaveText(['Slave Quarters', 'Watch House · +5 Security in the Slum', 'Brothel', 'Drug Store', 'Slave Market', 'Black Market — Not available yet', 'Arena — Not available yet']); await expect(picker.locator('option[value="brothel"]')).toBeEnabled();
  357 |     await keyPost(page, picker, 'brothel'); await keyActivate(page, page.getByRole('region', { name: 'Manage tile', exact: true }).getByRole('button', { name: 'Build', exact: true }));
  358 |     expect(await exportLife(page)).toStrictEqual(expected);
  359 |   });
  360 |   test('E4B_CONTROL stored Brothel refusal keeps its venue through import and Force', async ({ page }) => {
  361 |     const input = ntrDateFixture(true), id = input.npcs[0].character.id;
  362 |     input.player.actions.entries = [{ seq: 0, npcId: id, action: 'date', outcome: 'refused' }];
  363 |     input.player.actions.pending = { seq: 0, npcId: id, action: 'date', part: null, venue: 'brothel' };
  364 |     const s = ntrCodec(input), expected = ntrAct(s, 'ANSWER_REFUSAL', { choice: 'force' }).next;
  365 |     expect(expected.player.actions.entries[0].outcome).toBe('forced'); expect(expected.npcs[0].life.history.recent.at(-1)?.kind).toBe('You spent time together at the Brothel.');
  366 |     await openNtr(page, s); await expect(ntrSheet(page).getByRole('group', { name: 'Refusal from Rhea', exact: true })).toBeVisible();
  367 |     await keyActivate(page, ntrSheet(page).getByRole('button', { name: 'Force her', exact: true })); expect(await exportLife(page)).toStrictEqual(expected);
  368 |   });
  369 | });
  370 | 
  371 | for (const width of [320, 375]) test('E4B_REFLOW Body grid details and Date at ' + width + 'px', async ({ page }, info) => {
  372 |   await page.setViewportSize({ width, height: 812 }); const input = ntrBodyFixture(); input.npcs[0].character.name = 'W'.repeat(64);
  373 |   const s = await openNtr(page, ntrCodec(input)); await openBody(page);
  374 |   await tabTo(page, bodyPanel(page).getByRole('button', { name: 'Open details: Mouth', exact: true })); await ntrMetrics(page, ntrSheet(page), info);
  375 |   const details = await bodyDetails(page, 'Mouth');
  376 |   for (const name of ['Back to grid', 'Previous part', 'Next part']) { await tabTo(page, details.getByRole('button', { name, exact: true })); await ntrMetrics(page, ntrSheet(page), info); }
  377 |   expect(await exportLife(page)).toStrictEqual(s);
  378 |   const date = await openNtr(page, ntrDateFixture(true)); await chooseDateVenue(page, 'brothel');
  379 |   for (const control of [ntrSheet(page).getByLabel('Date venue', { exact: true }), ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true })]) { await tabTo(page, control); await ntrMetrics(page, ntrSheet(page), info); }
  380 |   expect(await exportLife(page)).toStrictEqual(date);
  381 | });
  382 | 
```