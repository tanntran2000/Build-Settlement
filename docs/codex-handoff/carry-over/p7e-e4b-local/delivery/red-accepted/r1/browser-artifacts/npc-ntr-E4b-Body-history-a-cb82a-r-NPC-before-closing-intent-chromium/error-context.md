# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: npc-ntr.spec.ts >> E4b Body history and Date at 1600px >> E4B_E10 actual emitted NTR lines appear under their NPC before closing intent
- Location: tests\e2e\npc-ntr.spec.ts:256:3

# Error details

```
Error: E4B_TARGET: emitted event is grouped under its NPC

expect(locator).toHaveText(expected) failed

Locator: getByRole('region', { name: 'With your household', exact: true }).locator('[data-npc-id="npc_w1_guild_0"]').getByRole('listitem').filter({ hasText: 'Rhea spent the night with Aldric at the Slum.' })
Expected: "Rhea spent the night with Aldric at the Slum."
Timeout: 5000ms
Error: element(s) not found

Call log:
  - E4B_TARGET: emitted event is grouped under its NPC getByRole('region', { name: 'With your household', exact: true }).locator('[data-npc-id="npc_w1_guild_0"]').getByRole('listitem').filter({ hasText: 'Rhea spent the night with Aldric at the Slum.' }) with timeout 5000ms
  - waiting for getByRole('region', { name: 'With your household', exact: true }).locator('[data-npc-id="npc_w1_guild_0"]').getByRole('listitem').filter({ hasText: 'Rhea spent the night with Aldric at the Slum.' })

```

```yaml
- main:
  - complementary "Life status and navigation":
    - navigation "Main":
      - heading "Character Life" [level=1]
      - paragraph: Week 3 · Year 1 · Report
      - paragraph: Health 100 / 100 · Regen +1/week
      - text: Gold 1,012.755 Money 10
      - button "Report open — Plan next week in Report" [disabled]
      - paragraph: Week 2 · Year 1 report open. Choose Plan next week in Report before changing the plan.
      - status: Week 2 · Year 1 report ready.
      - button "Information"
      - button "Player"
      - button "Population"
      - button "Session"
      - button "Help"
      - button "Options"
      - button "Main menu" [disabled]
      - paragraph: Plan next week first.
  - heading "Report" [level=2]
  - navigation "Views":
    - button "City"
    - button "Characters"
    - button "Report"
  - region "Report":
    - region "Weekly city report":
      - heading "Week 2 · Year 1 report" [level=2]
      - text: Food 100% Goods 100% Happiness +2
      - region "Your steward":
        - paragraph: Your steward
        - text: News
        - heading "The treasury grew" [level=3]
        - term: Upkeep paid
        - definition: −2
        - term: Household upkeep
        - definition: 10 Gold paid
        - term: Mansion
        - definition: Comfort 0 / 0 · Upkeep 6 Gold paid · Authority +0
        - term: Needs
        - definition: Stress 20 → 19 · Arousal 0 → 0 · Lust 0 · Points 0 / 1 · Grace active
        - group: Details
      - region "Quartermaster":
        - paragraph: Quartermaster
        - text: Watch
        - heading "Some stores spoiled" [level=3]
        - term: Food eaten
        - definition: 4 of 4
        - term: Goods served
        - definition: 1.45 of 1.45
        - term: Spoiled
        - definition: Food −960 · Wheat −960 · Wood −960 · Iron −960 · Stone −960 · Wool −960 · Cloth −960 · Herbs −960
        - group: Details
      - region "Census clerk":
        - paragraph: Census clerk
        - text: News
        - heading "The census is unchanged" [level=3]
        - term: Free residents
        - definition: 80 → 82
        - term: Makers
        - definition: 80 → 82
        - term: Luminaries
        - definition: 80 → 82
        - term: Merchants
        - definition: 80 → 82
        - group: Details
      - region "Captain of the watch":
        - paragraph: Captain of the watch
        - text: News
        - heading "The streets are quiet" [level=3]
        - term: Security
        - definition: 30 → 25
        - term: Crime
        - definition: 10 → 5
        - term: Authority
        - definition: 50 → 47
        - term: "Garrison: 0 soldiers, Security +0."
        - group: Details
      - region "Word from the streets":
        - paragraph: Word from the streets
        - text: News
        - heading "The streets are calm" [level=3]
        - term: Tension
        - definition: 0 → 0
        - term: Desperation
        - definition: 0 → 0
        - group: Details
      - region "Household activity":
        - heading "Household activity" [level=3]
        - list:
          - listitem:
            - text: Wages paid ·
            - strong: 1 Gold
      - region "With your household":
        - heading "With your household" [level=3]
        - heading "Rhea" [level=4]
        - list:
          - listitem: Retainer — now Stranger.
          - listitem: "Pursued a hobby — Board Games: low Stress, a venue is open, high Arousal."
    - button "Plan next week"
```

# Test source

```ts
  163 |       const card = panel.getByRole('group', { name, exact: true }); await expect(card).toContainText(tier); await expect(card).toContainText('Recorded: ' + count);
  164 |       await expect(card.getByRole('img', { name: name + ' image slot', exact: true })).toHaveText('No image');
  165 |     }
  166 |     await bodyScreenshot(page, info, width, 'history');
  167 |     for (const name of bodyPartNames) {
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
  204 |     const styles = await detail.locator('[style]').evaluateAll(nodes => nodes.map(n => n.getAttribute('style'))); expect(styles.join(' ')).not.toMatch(/NaN|Infinity/);
  205 |     await expect(detail.getByRole('table', { name: 'Mouth acts', exact: true }).getByRole('row')).toHaveCount(4); expect(await exportLife(page)).toStrictEqual(s);
  206 |   });
  207 |   test('E4B_E05 History removes per-part counters while preserving general past and recent20', async ({ page }) => {
  208 |     const s = await openNtr(page, ntrBodyFixture());
  209 |     await expect(ntrSheet(page).getByRole('tab', { name: 'Body history', exact: true }), 'E4B_TARGET: Body history tab is available').toBeVisible();
  210 |     await tabTo(page, ntrSheet(page).getByRole('tab', { selected: true })); await page.keyboard.press('End');
  211 |     await expect(ntrSheet(page).getByRole('tab', { name: 'History', exact: true })).toBeFocused();
  212 |     const history = ntrSheet(page).getByRole('tabpanel', { name: 'History', exact: true }); await expect(history).toBeVisible();
  213 |     await expect(history.getByRole('region', { name: 'Starting past', exact: true }).locator('dt'), 'E4B_TARGET: only general past remains').toHaveText(['Outsider partners', 'Brothel customers', 'Threesome', 'With another NPC']);
  214 |     await expect(history.getByRole('region', { name: 'Starting past', exact: true }).locator('dd')).toHaveText(['2', '3', '4', '5']);
  215 |     await expect(history.getByRole('region', { name: 'Other', exact: true }).locator('dt')).toHaveText(['Travel note']);
  216 |     await expect(history.getByRole('list', { name: 'Recent events', exact: true }).getByRole('listitem')).toHaveText(Array.from({ length: 20 }, (_, i) => 'Week 1 · Year 1 · ' + (i % 2 ? 'Post assigned' : 'Birthday')));
  217 |     await tabTo(page, ntrSheet(page).getByRole('tab', { selected: true })); await page.keyboard.press('Home');
  218 |     await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight');
  219 |     await expect(ntrSheet(page).getByRole('tab', { name: '18+', exact: true })).toBeFocused();
  220 |     await expect(ntrSheet(page).getByRole('tabpanel', { name: '18+', exact: true }).getByRole('progressbar')).toHaveCount(5);
  221 |     expect(await exportLife(page)).toStrictEqual(s);
  222 |   });
  223 |   test('E4B_E06 missing Brothel is explained and selection stays presentation-only', async ({ page }) => {
  224 |     const s = await openNtr(page, ntrDateFixture()); const picker = ntrSheet(page).getByLabel('Date venue', { exact: true });
  225 |     await expect(picker, 'E4B_TARGET: Date venue picker is available').toBeVisible(); await expect(picker.locator('option')).toHaveText(['Tavern']);
  226 |     await expect(ntrSheet(page).getByText('A built Brothel is required for a Date.', { exact: true })).toBeVisible();
  227 |     await chooseDateVenue(page, 'tavern'); await expect(ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true })).toHaveAttribute('aria-disabled', 'false');
  228 |     expect(await exportLife(page)).toStrictEqual(s);
  229 |   });
  230 |   test('E4B_E07 real Brothel Date dispatch preserves full parity and omits Tavern hobby bonus', async ({ page }) => {
  231 |     const s = ntrDateFixture(true), id = s.npcs[0].character.id, expected = ntrAct(s, 'NPC_ACTION', { npcId: id, action: 'date', venue: 'brothel' }).next;
  232 |     expect(expected.player.actions.entries).toStrictEqual([{ seq: 0, npcId: id, action: 'date', outcome: 'done' }]);
  233 |     expect(expected.npcs[0].character.relationshipToPlayer.affection).toBe(80 + core.NPC_INTERACTION.actions.date.affection);
  234 |     expect(expected.npcs[0].life.history.recent.at(-1)?.kind).toBe('You spent time together at the Brothel.');
  235 |     await openNtr(page, s); await chooseDateVenue(page, 'brothel'); expect(await exportLife(page)).toStrictEqual(s); await ntrReturn(page, id);
  236 |     await chooseDateVenue(page, 'brothel'); await keyActivate(page, ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true }));
  237 |     expect(await exportLife(page)).toStrictEqual(expected);
  238 |   });
  239 |   for (const enabled of [true, false]) test('E4B_E08 built Brothel enabled=' + enabled + ' with zero workers needs no Tavern', async ({ page }) => {
  240 |     const input = ntrDateFixture(true, false); input.city.tiles.find(t => t.id === 'slum-1')!.building!.enabled = enabled;
  241 |     const s = ntrCodec(input); expect(s.city.tiles.some(t => t.building?.typeId === 'tavern')).toBe(false); await openNtr(page, s); await chooseDateVenue(page, 'brothel');
  242 |     await expect(ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true })).toHaveAttribute('aria-disabled', 'false');
  243 |     expect(await exportLife(page)).toStrictEqual(s);
  244 |   });
  245 |   test('E4B_E09 paid Brothel refusal survives export import and its existing answer path', async ({ page }) => {
  246 |     const input = ntrDateFixture(true), n = input.npcs[0]; Object.assign(n.character.relationshipToPlayer, { affection: 0, attraction: 0, trust: 0, resentment: 100 });
  247 |     n.life.stress = 100; n.household.obedience = 0; const s = ntrCodec(input), id = n.character.id;
  248 |     const pending = ntrAct(s, 'NPC_ACTION', { npcId: id, action: 'date', venue: 'brothel' }).next;
  249 |     expect(pending.player.actions.pending).toStrictEqual({ seq: 0, npcId: id, action: 'date', part: null, venue: 'brothel' });
  250 |     const expected = ntrAct(pending, 'ANSWER_REFUSAL', { choice: 'accept' }).next;
  251 |     await openNtr(page, s); await chooseDateVenue(page, 'brothel'); await keyActivate(page, ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true }));
  252 |     const exported = await exportLife(page); expect(exported).toStrictEqual(pending); await openNtr(page, ntrCodec(exported));
  253 |     await expect(ntrSheet(page).getByRole('group', { name: 'Refusal from Rhea', exact: true })).toBeVisible();
  254 |     await keyActivate(page, ntrSheet(page).getByRole('button', { name: 'Accept her answer', exact: true })); expect(await exportLife(page)).toStrictEqual(expected);
  255 |   });
  256 |   test('E4B_E10 actual emitted NTR lines appear under their NPC before closing intent', async ({ page }) => {
  257 |     const s = ntrFixture(), id = s.npcs[0].character.id, ended = ntrAct(s, 'END_WEEK', { expectedWeek: s.city.world.week });
  258 |     const lines = ended.report!.interactions!.ntr!.filter(row => row.npcId === id); expect(lines.length).toBeGreaterThan(0);
  259 |     const event = lines.find(row => row.line === 'event')!; expect(event.text).toBe('Rhea spent the night with Aldric at the Slum.');
  260 |     await openNtr(page, s); await endNtrWeek(page);
  261 |     const section = page.getByRole('region', { name: 'With your household', exact: true }), row = section.locator('[data-npc-id="' + id + '"]');
  262 |     await expect(row.getByRole('heading', { level: 4 })).toHaveText('Rhea');
> 263 |     await expect(row.getByRole('listitem').filter({ hasText: event.text }), 'E4B_TARGET: emitted event is grouped under its NPC').toHaveText(event.text);
      |                                                                                                                                   ^ Error: E4B_TARGET: emitted event is grouped under its NPC
  264 |     const actual = await row.getByRole('listitem').allTextContents(); expect(actual.filter(text => lines.some(line => line.text === text))).toStrictEqual(lines.map(line => line.text));
  265 |   });
  266 |   test('E4B_CONTROL existing Slum menu builds Brothel through the real dispatcher', async ({ page }) => {
  267 |     const s = ntrDateFixture(false), expected = ntrAct(s, 'BUILD', { tileId: 'slum-1', typeId: 'brothel' }).next;
  268 |     expect(s.city.tiles.find(t => t.id === 'slum-1')!.building).toBeNull(); await openNtr(page, s); await go(page, 'city');
  269 |     await keyActivate(page, page.getByTestId('trial-tile-slum-1')); const picker = page.getByLabel('Building type', { exact: true });
  270 |     await expect(picker.locator('option')).toHaveText(['Slave Quarters', 'Watch House · +5 Security in the Slum', 'Brothel', 'Drug Store', 'Slave Market', 'Black Market — Not available yet', 'Arena — Not available yet']); await expect(picker.locator('option[value="brothel"]')).toBeEnabled();
  271 |     await keyPost(page, picker, 'brothel'); await keyActivate(page, page.getByRole('region', { name: 'Manage tile', exact: true }).getByRole('button', { name: 'Build', exact: true }));
  272 |     expect(await exportLife(page)).toStrictEqual(expected);
  273 |   });
  274 |   test('E4B_CONTROL stored Brothel refusal keeps its venue through import and Force', async ({ page }) => {
  275 |     const input = ntrDateFixture(true), id = input.npcs[0].character.id;
  276 |     input.player.actions.entries = [{ seq: 0, npcId: id, action: 'date', outcome: 'refused' }];
  277 |     input.player.actions.pending = { seq: 0, npcId: id, action: 'date', part: null, venue: 'brothel' };
  278 |     const s = ntrCodec(input), expected = ntrAct(s, 'ANSWER_REFUSAL', { choice: 'force' }).next;
  279 |     expect(expected.player.actions.entries[0].outcome).toBe('forced'); expect(expected.npcs[0].life.history.recent.at(-1)?.kind).toBe('You spent time together at the Brothel.');
  280 |     await openNtr(page, s); await expect(ntrSheet(page).getByRole('group', { name: 'Refusal from Rhea', exact: true })).toBeVisible();
  281 |     await keyActivate(page, ntrSheet(page).getByRole('button', { name: 'Force her', exact: true })); expect(await exportLife(page)).toStrictEqual(expected);
  282 |   });
  283 | });
  284 | 
  285 | for (const width of [320, 375]) test('E4B_REFLOW Body grid details and Date at ' + width + 'px', async ({ page }, info) => {
  286 |   await page.setViewportSize({ width, height: 812 }); const input = ntrBodyFixture(); input.npcs[0].character.name = 'W'.repeat(64);
  287 |   const s = await openNtr(page, ntrCodec(input)); await openBody(page);
  288 |   await tabTo(page, bodyPanel(page).getByRole('button', { name: 'Open details: Mouth', exact: true })); await ntrMetrics(page, ntrSheet(page), info);
  289 |   const details = await bodyDetails(page, 'Mouth');
  290 |   for (const name of ['Back to grid', 'Previous part', 'Next part']) { await tabTo(page, details.getByRole('button', { name, exact: true })); await ntrMetrics(page, ntrSheet(page), info); }
  291 |   expect(await exportLife(page)).toStrictEqual(s);
  292 |   const date = await openNtr(page, ntrDateFixture(true)); await chooseDateVenue(page, 'brothel');
  293 |   for (const control of [ntrSheet(page).getByLabel('Date venue', { exact: true }), ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true })]) { await tabTo(page, control); await ntrMetrics(page, ntrSheet(page), info); }
  294 |   expect(await exportLife(page)).toStrictEqual(date);
  295 | });
  296 | 
```