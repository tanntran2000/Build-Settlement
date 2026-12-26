# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lipstick.spec.ts >> L3_E06 moving her home preserves the scene refusal and the checkpoint
- Location: tests\e2e\lipstick.spec.ts:124:1

# Error details

```
Error: expect(locator).toBeDisabled() failed

Locator:  getByRole('button', { name: 'Move', exact: true })
Expected: disabled
Received: enabled
Timeout:  5000ms

Call log:
  - Expect "toBeDisabled" getByRole('button', { name: 'Move', exact: true }) with timeout 5000ms
  - waiting for getByRole('button', { name: 'Move', exact: true })
    14 × locator resolved to <button class="svelte-18isbut">Move</button>
       - unexpected value "enabled"

```

```yaml
- button "Move"
```

# Test source

```ts
  29  |     await expect(gift).toContainText('5 Money'); await expect(gift).toContainText('15 Money'); await expect(gift).toContainText('Cherry lipstick · 4 weeks left');
  30  |     if (width === 1280) await gift.screenshot({ path: info.outputPath('gift-1280.png') });
  31  |     await keyActivate(page, gift.getByRole('button', { name: 'Apply Peach Lipstick', exact: true }));
  32  |     await expect(gift.getByRole('button', { name: 'Apply Peach Lipstick', exact: true })).toHaveCount(0);
  33  |     await selectPerson(page, s.player.character.id); await selectArea(page, 'Description');
  34  |     const lord = page.getByRole('region', { name: 'On you now', exact: true }); await expect(lord).toContainText("Neck: Mira's cherry print");
  35  |     if (width === 1280) await lord.screenshot({ path: info.outputPath('lord-1280.png') });
  36  |     await keyActivate(page, lord.getByRole('button', { name: 'Bath (1 action point)', exact: true }));
  37  |     await expect(lord.getByRole('list')).toHaveCount(0);
  38  |     await expect(lord).not.toContainText("Mira's cherry print"); await expect(lord).toContainText('There are no lip prints to wash off.');
  39  |     await go(page, 'city'); await page.getByRole('button', { name: 'Select slum-1', exact: true }).click();
  40  |     const shop = page.getByRole('region', { name: 'Lipsticks', exact: true }); await expect(shop.getByRole('listitem')).toHaveCount(6);
  41  |     await expect(shop).toContainText('Blackberry Lipstick'); await expect(shop).toContainText('15 Money');
  42  |     if (width === 1280) await shop.screenshot({ path: info.outputPath('shop-1280.png') });
  43  |     expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  44  |     await keyActivate(page, shop.getByRole('button', { name: 'Buy Cherry Lipstick', exact: true }));
  45  |     expect((await exportLife(page)).player.actions.entries.at(-1)?.action).toBe('bathe');
  46  |   });
  47  | });
  48  | 
  49  | function sceneFixture() {
  50  |   const s = fixture(), n = s.npcs[0]; n.character.relationshipToPlayer.trust = 50;
  51  |   s.player.scene = { npcId: n.character.id, kind: 'away', laneId: 'strangers', week: s.city.world.week, mood: 'middle', colour: 'cherry', lips: 'untouched', act: 'kissing', answer: null, view: null };
  52  |   n.ntr.lastSceneWeek = s.city.world.week; return ntrCodec(s);
  53  | }
  54  | for (const width of [1280, 375]) test.describe('Clue scenes at ' + width + 'px', () => {
  55  |   test.use({ viewport: { width, height: 900 }, hasTouch: true });
  56  |   test('L3_E02 open and answered cards survive reload; focus stays with the answer', async ({ page }, info) => {
  57  |     const s = await openNtr(page, sceneFixture()), n = s.npcs[0];
  58  |     const card = page.getByRole('region', { name: 'Clue scene', exact: true }); await expect(card).toBeVisible();
  59  |     const heading = card.getByRole('heading'); await expect(heading).not.toBeFocused();
  60  |     await go(page, 'session'); await page.getByRole('button', { name: 'Save locally', exact: true }).click(); await expect(page.getByRole('status').filter({ hasText: 'Saved in this browser.' })).toBeVisible();
  61  |     await page.reload(); await page.getByRole('button', { name: 'Continue', exact: true }).click(); await selectPerson(page, n.character.id); await selectArea(page, 'Description');
  62  |     await expect(card).toBeVisible(); await expect(heading).not.toBeFocused();
  63  |     await expect(card.getByRole('button')).toHaveCount(3); await expect(card.getByRole('img')).toHaveCount(0); await expect(card.locator('.frame')).toBeEmpty();
  64  |     const ask = card.getByRole('button', { name: 'Ask her: 100 % that she tells the truth', exact: true }); await expect(ask).toBeVisible();
  65  |     await page.keyboard.press('Escape'); await expect(card).toBeVisible();
  66  |     await expect(page.getByRole('button', { name: 'Talk (1 action)', exact: true })).toHaveAccessibleDescription('Answer the scene with her first.');
  67  |     if (width === 1280 || width === 375) await card.screenshot({ path: info.outputPath('scene-open-' + width + '.png') });
  68  |     expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  69  |     if (width === 375) await ask.tap(); else await keyActivate(page, ask);
  70  |     const result = card.locator('[data-scene-result]'); await expect(result).toBeFocused(); await expect(result).toContainText('She tells you the truth. It was a stranger.');
  71  |     await expect(card.getByRole('button')).toHaveCount(0);
  72  |     if (width === 1280) await card.screenshot({ path: info.outputPath('scene-answered-1280.png') });
  73  |     const answered = await exportLife(page); await page.getByRole('button', { name: 'Save locally', exact: true }).click(); await expect(page.getByRole('status').filter({ hasText: 'Saved in this browser.' })).toBeVisible(); await page.reload(); await page.getByRole('button', { name: 'Continue', exact: true }).click(); await selectPerson(page, n.character.id); await selectArea(page, 'Description');
  74  |     await expect(card).toContainText('She tells you the truth. It was a stranger.'); await expect(heading).not.toBeFocused();
  75  |     expect(await exportLife(page)).toStrictEqual(answered);
  76  |   });
  77  |   test('L3_E03 Follow is disabled with its exact reason for refusal or no action point', async ({ page }) => {
  78  |     for (const refusal of [false, true]) {
  79  |       const s = sceneFixture(), n = s.npcs[0];
  80  |       s.player.actions.entries = Array.from({ length: refusal ? 1 : 5 }, (_, seq) => ({ seq, npcId: n.character.id, action: refusal ? 'date' as const : 'talk' as const, outcome: refusal ? 'refused' as const : 'done' as const }));
  81  |       if (refusal) s.player.actions.pending = { seq: 0, npcId: n.character.id, action: 'date', part: null, venue: 'tavern' };
  82  |       await openNtr(page, ntrCodec(s)); const card = page.getByRole('region', { name: 'Clue scene', exact: true }), follow = card.getByRole('button', { name: /^Follow in secret/ });
  83  |       await expect(follow).toHaveAttribute('aria-disabled', 'true'); await expect(follow).toHaveAccessibleDescription(refusal ? 'Answer the pending refusal first.' : 'No action points remain this week.');
  84  |       await keyActivate(page, follow); await expect(card.getByRole('button')).toHaveCount(3);
  85  |       await keyActivate(page, card.getByRole('button', { name: /^Say nothing/ })); await expect(card.locator('[data-scene-result]')).toBeFocused();
  86  |       await expect(card).toContainText('You say nothing. She waits a moment, then takes your arm.');
  87  |     }
  88  |   });
  89  | });
  90  | 
  91  | for (const width of [1280, 375]) test.describe('Live scene focus at ' + width + 'px', () => {
  92  |   test.use({ viewport: { width, height: 900 } });
  93  |   for (const action of ['talk', 'gift', 'orderRest', 'date'] as const) test('L3_E04 ' + action + ' moves focus to the new scene heading', async ({ page }) => {
  94  |     const s = action === 'date' ? ntrDateFixture() : fixture(), n = s.npcs[0], items = s.city.society!.items;
  95  |     n.ntr.lastSceneWeek = null; n.ntr.discovered = []; n.ntr.lanes[0].live = 75;
  96  |     if (action !== 'date') n.ntr.doorstep = { week: s.city.world.week - 1, laneId: 'strangers', colour: 'cherry' };
  97  |     const gift = { id: items.nextItemId++, defId: 'common-ring' }; items.inventory = [gift]; items.storage = [];
  98  |     if (action === 'orderRest') { s.city.tiles.find(t => t.id === 'field-1')!.building = { typeId: 'farm', level: 1, workers: 0, enabled: true }; n.postTileId = 'field-1'; }
  99  |     const fields = { npcId: n.character.id, action, ...(action === 'gift' ? { itemId: gift.id } : {}), ...(action === 'date' ? { venue: 'tavern' } : {}) };
  100 |     let found = false;
  101 |     for (let seed = 0; seed < 1000; seed++) { s.city.world.worldMetadata.worldSeed = seed; const r = executeCharacterLifeCommand(s, { type: 'NPC_ACTION', expectedRevision: s.city.revision, ...fields }); if (r.success && r.next.player.scene) { found = true; break; } }
  102 |     expect(found, 'fixture has a real L2 scene trigger').toBe(true);
  103 |     await openNtr(page, ntrCodec(s));
  104 |     await keyActivate(page, page.locator('[data-npc-action="' + action + '"]'));
  105 |     if (action === 'gift') await keyActivate(page, page.getByRole('button', { name: 'Give gift (1 action)', exact: true }));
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
> 129 |   await expect(move).toBeDisabled(); await expect(move).toHaveAccessibleDescription(core.SCENE_OPEN.message);
      |                      ^ Error: expect(locator).toBeDisabled() failed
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
  206 |       await activate(page.locator('#life-nav-session')); const pending = page.waitForEvent('download');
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
```