# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lipstick.spec.ts >> TASK-58 at 1280px with keyboard >> L3_F01 release is blocked before press and works after Silent
- Location: tests\e2e\lipstick.spec.ts:200:83

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: page.waitForEvent: Test timeout of 60000ms exceeded.
=========================== logs ===========================
waiting for event "download"
============================================================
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
          - generic [ref=e14]: Money 100
        - button "End Week" [ref=e15] [cursor=pointer]
        - status
        - alert [ref=e16]: Checkpoint must contain a valid complete Character Life session in Planning.
        - button "Information" [ref=e17] [cursor=pointer]
      - generic [ref=e18]:
        - button "Player" [ref=e19] [cursor=pointer]
        - button "Population" [ref=e20] [cursor=pointer]
      - generic [ref=e21]:
        - button "Session" [ref=e22] [cursor=pointer]
        - button "Help" [ref=e23] [cursor=pointer]
        - button "Options" [ref=e24] [cursor=pointer]
        - button "Main menu" [ref=e25] [cursor=pointer]
  - generic [ref=e26]:
    - generic [ref=e27]:
      - heading "Session" [level=2] [ref=e28]
      - navigation "Views" [ref=e29]:
        - button "City" [ref=e30] [cursor=pointer]
        - button "Characters" [ref=e31] [cursor=pointer]
        - button "Report" [ref=e32] [cursor=pointer]
    - region "Session" [ref=e33]:
      - region "Planning checkpoints" [ref=e34]:
        - heading "Planning checkpoint" [level=3] [ref=e35]
        - paragraph [ref=e36]: "Difficulty: Normal"
        - paragraph [ref=e37]: Save or restore a Planning checkpoint in this browser or a JSON file.
        - group [ref=e38]:
          - generic "About checkpoints" [ref=e39] [cursor=pointer]
        - button "Save locally" [ref=e40] [cursor=pointer]
        - button "Continue locally" [ref=e41] [cursor=pointer]
        - button "Export checkpoint" [active] [ref=e42] [cursor=pointer]
        - generic [ref=e43]: Import checkpoint
        - button "Import checkpoint" [ref=e44]
```

# Test source

```ts
  106 |     const card = page.getByRole('region', { name: 'Clue scene', exact: true });
  107 |     await expect(card.getByRole('heading')).toBeFocused();
  108 |     await page.keyboard.press('Escape'); await expect(card).toBeVisible();
  109 |     await keyActivate(page, card.getByRole('button', { name: /^Say nothing/ })); await expect(card.locator('[data-scene-result]')).toBeFocused();
  110 |   });
  111 | });
  112 | 
  113 | for (const width of [1280, 375]) test('L3_E05 another page keeps End Week available at ' + width + 'px', async ({ page }) => {
  114 |   await page.setViewportSize({ width, height: 900 }); const s = await openNtr(page, sceneFixture());
  115 |   await selectPerson(page, s.player.character.id); await selectArea(page, 'Description');
  116 |   await expect(page.getByRole('region', { name: 'Clue scene', exact: true })).toHaveCount(0);
  117 |   await expect(page.getByTestId('character-' + s.npcs[0].character.id)).toHaveText(s.npcs[0].character.name + ' · Unassigned');
  118 |   await expect(page.getByTestId('life-end-week')).toHaveAttribute('aria-disabled', 'false');
  119 |   await keyActivate(page, page.getByTestId('life-end-week'));
  120 |   await expect(page.locator('[data-life-view="reports"]')).toBeVisible();
  121 |   await expect(page.locator('[data-life-view="reports"]')).toContainText('You never asked ' + s.npcs[0].character.name + ' about the man. She noticed.');
  122 | });
  123 | 
  124 | test('L3_E06 moving her home preserves the scene refusal and the checkpoint', async ({ page }) => {
  125 |   const s = await openNtr(page, sceneFixture()), n = s.npcs[0]; await go(page, 'city');
  126 |   await page.getByRole('button', { name: 'Select estate-2', exact: true }).click();
  127 |   await page.getByLabel('Destination for ' + n.character.name, { exact: true }).selectOption('house-5');
  128 |   const move = page.getByRole('button', { name: 'Move', exact: true });
  129 |   await expect(move).toBeDisabled(); await expect(move).toHaveAccessibleDescription(core.SCENE_OPEN.message);
  130 |   expect(await exportLife(page)).toStrictEqual(s);
  131 |   await selectPerson(page, n.character.id); await selectArea(page, 'Description');
  132 |   await page.getByRole('region', { name: 'Clue scene', exact: true }).getByRole('button', { name: /^Say nothing/ }).click();
  133 |   await go(page, 'city'); await page.getByRole('button', { name: 'Select estate-2', exact: true }).click();
  134 |   await page.getByLabel('Destination for ' + n.character.name, { exact: true }).selectOption('house-5');
  135 |   await expect(move).toBeEnabled(); await expect(move).not.toHaveAccessibleDescription(core.SCENE_OPEN.message); await move.click();
  136 |   expect((await exportLife(page)).npcs.find(row => row.character.id === n.character.id)!.household.home).toBe('house-5');
  137 | });
  138 | 
  139 | for (const width of [1280, 375]) test.describe('Approved L3 decisions at ' + width + 'px', () => {
  140 |   test.use({ viewport: { width, height: 900 } });
  141 |   test('L3_E07 the unanswered reminder describes End Week on every page and survives reload', async ({ page }, info) => {
  142 |     const s = await openNtr(page, sceneFixture()), n = s.npcs[0];
  143 |     const line = 'A scene with ' + n.character.name + ' is unanswered. End Week counts as saying nothing.';
  144 |     const reminder = page.getByText(line, { exact: true }), end = page.getByTestId('life-end-week');
  145 |     await expect(reminder).toBeVisible(); await expect(end).toHaveAccessibleDescription(line);
  146 |     await expect(end).toHaveAttribute('aria-disabled', 'false'); await expect(end).toBeEnabled();
  147 |     await expect(end.locator('..')).toContainText(line);
  148 |     await end.locator('..').screenshot({ path: info.outputPath('end-week-reminder-' + width + '.png') });
  149 |     await selectPerson(page, s.player.character.id); await selectArea(page, 'Description');
  150 |     await expect(reminder).toBeVisible(); await expect(end).toHaveAccessibleDescription(line);
  151 |     await go(page, 'session'); await page.getByRole('button', { name: 'Save locally', exact: true }).click();
  152 |     await expect(page.getByRole('status').filter({ hasText: 'Saved in this browser.' })).toBeVisible();
  153 |     await page.reload(); await page.getByRole('button', { name: 'Continue', exact: true }).click();
  154 |     await expect(reminder).toBeVisible(); await expect(end).toHaveAccessibleDescription(line);
  155 |     await selectPerson(page, n.character.id); await selectArea(page, 'Description');
  156 |     await page.getByRole('region', { name: 'Clue scene', exact: true }).getByRole('button', { name: /^Say nothing/ }).click();
  157 |     await expect(reminder).toHaveCount(0); await expect(end).not.toHaveAttribute('aria-describedby');
  158 |     await openNtr(page, sceneFixture()); await end.click();
  159 |     await expect(page.locator('[data-life-view="reports"]')).toBeVisible(); await expect(reminder).toHaveCount(0);
  160 |     await openNtr(page, fixture()); await expect(reminder).toHaveCount(0); await expect(end).not.toHaveAttribute('aria-describedby');
  161 |     expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  162 |   });
  163 |   test('L3_E08 a cherry scene smear survives Peach until End Week', async ({ page }) => {
  164 |     const initial = sceneFixture(); initial.player.scene!.lips = 'smeared';
  165 |     const s = await openNtr(page, ntrCodec(initial)), n = s.npcs[0];
  166 |     await page.getByRole('region', { name: 'Clue scene', exact: true }).getByRole('button', { name: /^Say nothing/ }).click();
  167 |     await openBody(page);
  168 |     const gift = page.getByRole('region', { name: 'Potions and books for ' + n.character.name, exact: true });
  169 |     await gift.getByRole('button', { name: 'Apply Peach Lipstick', exact: true }).click();
  170 |     await expect(page.getByTestId('npc-sheet')).toContainText('Peach lipstick · 4 weeks left');
  171 |     await openBody(page); await bodyDot(page, 'Mouth').click();
  172 |     await expect(bodyCard(page, 'Mouth')).toContainText('Smeared cherry lipstick');
  173 |     await expect(bodyCard(page, 'Mouth')).not.toContainText('Smeared peach lipstick');
  174 |     await page.getByTestId('life-end-week').click();
  175 |     await page.getByRole('button', { name: 'Plan next week', exact: true }).click();
  176 |     await selectPerson(page, n.character.id); await selectArea(page, 'Description');
  177 |     await openBody(page); await bodyDot(page, 'Mouth').click();
  178 |     await expect(bodyCard(page, 'Mouth')).not.toContainText('Smeared');
  179 |   });
  180 | });
  181 | 
  182 | function controlFixture() {
  183 |   const s = sceneFixture(), n = s.npcs[0], items = s.city.society!.items;
  184 |   n.ntr.lanes.find(row => row.id === 'r1')!.live = 100;
  185 |   n.secret = { id: 'spy', sinceWeek: s.city.world.week - 1, revealed: true, answer: null };
  186 |   items.inventory = ['lace-bra', 'common-ring'].map(defId => ({ id: items.nextItemId++, defId }));
  187 |   items.equipped[n.character.id] = { panties: { id: items.nextItemId++, defId: 'lace-panties' } };
  188 |   items.storage = [{ item: { id: items.nextItemId++, defId: 'common-ring' }, expiresWeek: s.city.world.week + 2 }];
  189 |   s.city.tiles.find(row => row.id === 'field-1')!.building = { typeId: 'farm', level: 1, workers: 0, enabled: true };
  190 |   return ntrCodec(s);
  191 | }
  192 | async function deviceTab(page: Page, list: Locator, name: string, index: number, touch: boolean) {
  193 |   const target = list.getByRole('tab', { name, exact: true });
  194 |   if (touch) await target.tap();
  195 |   else { await tabTo(page, list.getByRole('tab', { selected: true })); await page.keyboard.press('Home'); for (let i = 0; i < index; i++) await page.keyboard.press('ArrowRight'); await expect(target).toBeFocused(); }
  196 |   await expect(target).toHaveAttribute('aria-selected', 'true');
  197 | }
  198 | for (const width of [1280, 375]) for (const input of ['keyboard', 'touch'] as const) test.describe('TASK-58 at ' + width + 'px with ' + input, () => {
  199 |   test.use({ viewport: { width, height: 900 }, hasTouch: true });
  200 |   for (const kind of ['relationship', 'release', 'equipment', 'secret'] as const) test('L3_F01 ' + kind + ' is blocked before press and works after Silent', async ({ page }, info) => {
  201 |     const s = await openNtr(page, controlFixture()), n = s.npcs[0], touch = input === 'touch';
  202 |     const activate = async (target: Locator) => { if (touch) await target.tap(); else await keyActivate(page, target); };
  203 |     const profile = page.getByRole('tablist', { name: n.character.name + ' profile', exact: true });
  204 |     const area = (name: string, index: number) => deviceTab(page, profile, name, index, touch);
  205 |     const checkpoint = async () => {
> 206 |       await activate(page.locator('#life-nav-session')); const pending = page.waitForEvent('download');
      |                                                                               ^ Error: page.waitForEvent: Test timeout of 60000ms exceeded.
  207 |       await activate(page.getByRole('button', { name: 'Export checkpoint', exact: true }));
  208 |       const download = await pending, result = JSON.parse(await readFile((await download.path())!, 'utf8')).state as core.CharacterLifeSessionState;
  209 |       expect(core.isLiveCharacterLifeSessionState(result)).toBe(true); await activate(page.locator('#life-nav-characters')); return result;
  210 |     };
  211 |     let target: Locator;
  212 |     if (kind === 'relationship') {
  213 |       await deviceTab(page, page.getByRole('tablist', { name: 'NPC sheet', exact: true }), 'Relationship', 3, touch);
  214 |       target = page.getByRole('region', { name: 'Relationship for Rhea', exact: true }).getByRole('button', { name: 'Let her go', exact: true });
  215 |     } else if (kind === 'release') {
  216 |       await area('Work', 2); target = page.locator('[data-acquisition-action="RELEASE_NPC"]');
  217 |       await expect(page.getByRole('button', { name: 'Assign', exact: true })).toBeDisabled();
  218 |       await expect(page.getByRole('button', { name: 'Assign', exact: true })).toHaveAccessibleDescription(core.SCENE_OPEN.message);
  219 |     } else if (kind === 'equipment') {
  220 |       await area('Inventory', 1); const panel = page.getByRole('region', { name: 'Equipment', exact: true });
  221 |       target = panel.getByRole('article', { name: 'Lace Bra', exact: true }).getByRole('button', { name: 'Equip', exact: true });
  222 |       for (const button of await panel.getByRole('region', { name: 'Basic set', exact: true }).getByRole('button').all()) { await expect(button).toBeDisabled(); await expect(button).toHaveAccessibleDescription(core.SCENE_OPEN.message); }
  223 |       await expect(panel.getByRole('button', { name: /^Unequip/ })).toBeDisabled();
  224 |       await expect(panel.getByRole('article', { name: 'Lace Bra', exact: true }).getByRole('button', { name: 'Destroy', exact: true })).toBeEnabled();
  225 |       await activate(panel.getByRole('button', { name: 'Temporary storage', exact: true })); await expect(panel.getByRole('button', { name: 'Claim', exact: true })).toBeEnabled();
  226 |       await activate(panel.getByRole('button', { name: 'Inventory', exact: true }));
  227 |     } else target = page.getByRole('region', { name: 'Secret for Rhea', exact: true }).getByRole('button', { name: 'Accept', exact: true });
  228 |     await expect(target).toHaveAccessibleDescription(core.SCENE_OPEN.message);
  229 |     expect(await target.isDisabled() || await target.getAttribute('aria-disabled') === 'true').toBe(true);
  230 |     if (!await target.isDisabled()) await activate(target);
  231 |     await expect(page.getByRole('dialog', { name: 'Let her go?', exact: true })).toHaveCount(0);
  232 |     if (input === 'keyboard' && kind === 'relationship') await page.getByRole('region', { name: 'Relationship for Rhea', exact: true }).screenshot({ path: info.outputPath('blocked-relationship-' + width + '.png') });
  233 |     if (input === 'keyboard' && kind === 'equipment') await page.getByRole('region', { name: 'Equipment', exact: true }).locator('.equipment-items').screenshot({ path: info.outputPath('blocked-equipment-' + width + '.png') });
  234 |     expect(await checkpoint()).toStrictEqual(s);
  235 |     await activate(page.getByRole('region', { name: 'Clue scene', exact: true }).getByRole('button', { name: /^Say nothing/ }));
  236 |     await expect(target).not.toHaveAccessibleDescription(core.SCENE_OPEN.message);
  237 |     await expect(target).toBeEnabled(); await expect(target).not.toHaveAttribute('aria-disabled', 'true');
  238 |     await activate(target);
  239 |     if (kind === 'relationship') { await expect(page.getByRole('dialog', { name: 'Let her go?', exact: true })).toBeVisible(); await activate(page.getByRole('button', { name: 'Confirm let go', exact: true })); }
  240 |     const after = await checkpoint(), next = after.npcs.find(row => row.character.id === n.character.id);
  241 |     if (kind === 'release') expect(next).toBeUndefined();
  242 |     if (kind === 'relationship') expect(next!.ntr.letGo).toBe(true);
  243 |     if (kind === 'secret') expect(next!.secret!.answer).toBe('accept');
  244 |     if (kind === 'equipment') expect(after.city.society!.items.equipped[n.character.id].bra?.defId).toBe('lace-bra');
  245 |   });
  246 | });
  247 | 
  248 | for (const width of [1280, 375]) test.describe('TASK-58 other controls at ' + width + 'px', () => {
  249 |   test.use({ viewport: { width, height: 900 }, hasTouch: true });
  250 |   test('L3_F02 Unassign and her building Replace say why; other building controls stay usable', async ({ page }) => {
  251 |     const initial = controlFixture(), n = initial.npcs[0]; n.postTileId = 'field-1';
  252 |     const s = await openNtr(page, ntrCodec(initial)); await selectArea(page, 'Work');
  253 |     await expect(page.getByRole('button', { name: 'Unassign', exact: true })).toBeDisabled();
  254 |     await expect(page.getByRole('button', { name: 'Unassign', exact: true })).toHaveAccessibleDescription(core.SCENE_OPEN.message);
  255 |     await go(page, 'city'); await page.getByRole('button', { name: 'Select field-1', exact: true }).click();
  256 |     const replace = page.getByRole('button', { name: 'Replace', exact: true });
  257 |     await expect(replace).toBeDisabled(); await expect(replace).toHaveAccessibleDescription(core.SCENE_OPEN.message);
  258 |     await expect(page.getByRole('button', { name: 'Upgrade', exact: true })).toBeEnabled();
  259 |     await expect(page.getByRole('button', { name: 'Pause', exact: true })).toBeEnabled();
  260 |     expect(await exportLife(page)).toStrictEqual(s);
  261 |     await selectPerson(page, n.character.id); await selectArea(page, 'Description');
  262 |     await page.getByRole('region', { name: 'Clue scene', exact: true }).getByRole('button', { name: /^Say nothing/ }).click();
  263 |     await go(page, 'city'); await page.getByRole('button', { name: 'Select field-1', exact: true }).click();
  264 |     await page.getByLabel('Building type', { exact: true }).selectOption('ranch');
  265 |     await expect(replace).toBeEnabled(); await expect(replace).not.toHaveAccessibleDescription(core.SCENE_OPEN.message); await replace.click();
  266 |     expect((await exportLife(page)).city.tiles.find(row => row.id === 'field-1')!.building!.typeId).toBe('ranch');
  267 |   });
  268 |   test('L3_F03 renew, release, accept and decline notices unblock immediately after Silent', async ({ page }) => {
  269 |     for (const [notice, choices] of [['renewal', ['renew', 'release']], ['lifelong', ['accept', 'decline']]] as const) for (const choice of choices) {
  270 |       const initial = controlFixture(), n = initial.npcs[0]; n.household.notice = notice;
  271 |       const s = await openNtr(page, ntrCodec(initial));
  272 |       const group = page.getByRole('navigation', { name: 'Character roster', exact: true }).getByRole('group', { name: 'Notice for Rhea', exact: true });
  273 |       const button = group.locator('[data-notice-choice="' + choice + '"]');
  274 |       await expect(button).toHaveAttribute('aria-disabled', 'true'); await expect(button).toHaveAccessibleDescription(core.SCENE_OPEN.message);
  275 |       if (width === 375) await button.tap(); else await keyActivate(page, button);
  276 |       expect(await exportLife(page)).toStrictEqual(s); await selectPerson(page, n.character.id); await selectArea(page, 'Description');
  277 |       await page.getByRole('region', { name: 'Clue scene', exact: true }).getByRole('button', { name: /^Say nothing/ }).click();
  278 |       await expect(button).toHaveAttribute('aria-disabled', 'false'); await expect(button).not.toHaveAccessibleDescription(core.SCENE_OPEN.message);
  279 |       if (width === 375) await button.tap(); else await keyActivate(page, button);
  280 |       const next = (await exportLife(page)).npcs.find(row => row.character.id === n.character.id);
  281 |       if (choice === 'release') expect(next).toBeUndefined(); else { expect(next!.household.notice).toBeNull(); if (choice === 'accept') expect(next!.household.status).toBe('lifelong'); }
  282 |     }
  283 |   });
  284 | });
  285 | 
```