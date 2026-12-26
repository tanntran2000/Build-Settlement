# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lipstick.spec.ts >> TASK-58 other controls at 1280px >> L3_F02 Unassign and her building Replace say why; other building controls stay usable
- Location: tests\e2e\lipstick.spec.ts:251:3

# Error details

```
Error: expect(locator).toBeEnabled() failed

Locator: getByRole('button', { name: 'Upgrade', exact: true })
Expected: enabled
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeEnabled" getByRole('button', { name: 'Upgrade', exact: true }) with timeout 5000ms
  - waiting for getByRole('button', { name: 'Upgrade', exact: true })

```

```yaml
- main:
  - complementary "Life status and navigation":
    - navigation "Main":
      - heading "Character Life" [level=1]
      - paragraph: Week 2 · Year 1 · Planning
      - button "Actions 5/5"
      - paragraph: Health 100 / 100 · Regen +1/week
      - text: Gold 1,000 Money 100
      - button "End Week"
      - paragraph: A scene with Ardis Frostmere is unanswered. End Week counts as saying nothing.
      - status
      - button "Information"
      - button "Player"
      - button "Population"
      - button "Session"
      - button "Help"
      - button "Options"
      - button "Main menu"
  - heading "City" [level=2]
  - navigation "Views":
    - button "City"
    - button "Characters"
    - button "Report"
  - region "City":
    - region "City Requirements":
      - heading "City Requirements" [level=3]
      - paragraph: No resolved week yet
      - heading "Food" [level=4]
      - group: Food requirements
      - heading "Goods" [level=4]
      - group: Goods requirements
    - region "Inside City":
      - heading "Inside City" [level=3]
      - paragraph: "Wall: Ring 2 of 4 · 22 / 43 plots open"
      - button "Extend wall to Ring 3"
      - paragraph: "Needs an operating Town Hall. Cost: 60 Gold, 40 Wood, 20 Iron, 30 Stone."
      - text: Training target
      - combobox "Training target":
        - option "None" [selected]
        - option "Makers"
        - option "Luminaries"
        - option "Merchants"
      - button "Set training"
      - paragraph: "Current target: None. Each operating Academy level trains up to 2 Free residents per week for 1 Gold each, while the target has housing room."
      - region "Estates":
        - heading "Estates" [level=4]
        - button "Select estate-1":
          - strong: estate-1
          - text: Mansion Level 3 · 0 WF · No staff Enabled 30 NPC beds
        - button "Select estate-2":
          - strong: estate-2
          - text: Retainers' Hall Level 2 · 0 WF · No staff Enabled 50 NPC beds
      - region "Housing":
        - heading "Housing" [level=4]
        - button "Select house-1":
          - strong: house-1
          - text: Common Housing Level 3 · 0 WF · No staff Enabled Houses 70 Free residents
        - button "Select house-2":
          - strong: house-2
          - text: Makers' Rowhouses Level 2 · 0 WF · No staff Enabled Houses 25 Makers
        - button "Select house-3":
          - strong: house-3
          - text: Scholars' Quarters Level 2 · 0 WF · No staff Enabled Houses 18 Luminaries
        - button "Select house-4":
          - strong: house-4
          - text: Merchant Townhouses Level 1 · 0 WF · No staff Enabled Houses 15 Merchants
        - button "Select house-5":
          - strong: house-5
          - text: Retainers' Hall Level 2 · 0 WF · No staff Enabled 50 NPC beds
        - button "Select house-6":
          - strong: house-6
          - text: Empty
        - button "Select house-7":
          - strong: house-7
          - text: Empty
        - button "Select house-8":
          - strong: house-8
          - text: Empty
        - strong: house-9
        - paragraph: Locked · opens with Ring 3
        - strong: house-10
        - paragraph: Locked · opens with Ring 3
        - strong: house-11
        - paragraph: Locked · opens with Ring 3
        - strong: house-12
        - paragraph: Locked · opens with Ring 4
        - strong: house-13
        - paragraph: Locked · opens with Ring 4
        - strong: house-14
        - paragraph: Locked · opens with Ring 4
      - region "Services":
        - heading "Services" [level=4]
        - button "Select service-1":
          - strong: service-1
          - text: Empty
        - button "Select service-2":
          - strong: service-2
          - text: Empty
        - button "Select service-3":
          - strong: service-3
          - text: Empty
        - button "Select service-4":
          - strong: service-4
          - text: Empty
        - strong: service-5
        - paragraph: Locked · opens with Ring 3
        - strong: service-6
        - paragraph: Locked · opens with Ring 3
        - strong: service-7
        - paragraph: Locked · opens with Ring 4
        - strong: service-8
        - paragraph: Locked · opens with Ring 4
      - region "Specialist":
        - heading "Specialist" [level=4]
        - button "Select spec-1":
          - strong: spec-1
          - text: Market Level 1 · 0 WF · Merchants Enabled Distributes up to 2 Goods per week
        - button "Select spec-2":
          - strong: spec-2
          - text: Empty
        - button "Select spec-3":
          - strong: spec-3
          - text: Empty
        - button "Select spec-4":
          - strong: spec-4
          - text: Empty
        - button "Select spec-5":
          - strong: spec-5
          - text: Empty
        - button "Select spec-6":
          - strong: spec-6
          - text: Empty
        - button "Select spec-7":
          - strong: spec-7
          - text: Empty
        - strong: spec-8
        - paragraph: Locked · opens with Ring 3
        - strong: spec-9
        - paragraph: Locked · opens with Ring 3
        - strong: spec-10
        - paragraph: Locked · opens with Ring 3
        - strong: spec-11
        - paragraph: Locked · opens with Ring 4
        - strong: spec-12
        - paragraph: Locked · opens with Ring 4
      - region "Slum":
        - heading "Slum" [level=4]
        - button "Select slum-1":
          - strong: slum-1
          - text: Drug Store Level 1 · 0 WF · No staff Enabled
        - button "Select slum-2":
          - strong: slum-2
          - text: Empty
        - button "Select slum-3":
          - strong: slum-3
          - text: Empty
        - strong: slum-4
        - paragraph: Locked · opens with Ring 3
        - strong: slum-5
        - paragraph: Locked · opens with Ring 3
        - strong: slum-6
        - paragraph: Locked · opens with Ring 3
        - strong: slum-7
        - paragraph: Locked · opens with Ring 4
        - strong: slum-8
        - paragraph: Locked · opens with Ring 4
        - strong: slum-9
        - paragraph: Locked · opens with Ring 4
      - region "Items for NPCs":
        - heading "Items for NPCs" [level=4]
        - paragraph: Give potions and books on her Body tab, stones as a gift, and choose a condom with Intimacy.
        - list:
          - listitem:
            - strong: Lychee Lipstick
            - text: Closeness +1 a week · Planned event Live +1, at most once a week · 4 weeks
          - listitem:
            - strong: Cherry Lipstick
            - text: Date consent +5 · Harassment chance +5 points · 4 weeks
          - listitem:
            - strong: Strawberry Lipstick
            - text: Talk and Gift affection +1 · 2 weeks
          - listitem:
            - strong: Peach Lipstick
            - text: Stress −2 a week · Prints last 2 weeks · 4 weeks
          - listitem:
            - strong: Grape Lipstick
            - text: Lust +1 a week · Stress +2 a week while her Mind is below 40 · 4 weeks
          - listitem:
            - strong: Blackberry Lipstick
            - text: Obedience +1 a week · Talk and Date affection −1, never below 0 · 4 weeks
    - region "Library":
      - heading "Library" [level=3]
      - text: Research topic
      - combobox "Research topic":
        - option "None" [selected]
        - option "Deep Mining"
        - option "Watch Patrols"
        - option "Barracks Drill"
      - button "Set research"
      - paragraph: "Completed topics: None"
    - region "Outside tiles":
      - heading "Outside tiles" [level=3]
      - region "Outside Ring 1":
        - heading "Ring 1" [level=4]
        - button "Select field-1" [pressed]:
          - text: fertile
          - strong: field-1
          - text: Farm Level 1 · 0 WF · Enabled Ardis Frostmere
        - button "Select plain-1":
          - text: plain
          - strong: plain-1
          - text: Food Processor Level 1 · 2 WF · Enabled Unassigned
        - button "Select forest-1":
          - text: forest
          - strong: forest-1
          - text: Empty No manager post
        - paragraph: Wood 60 / 60
        - button "Select ore-1":
          - text: ore
          - strong: ore-1
          - text: Empty No manager post
        - paragraph: Iron 80 / 80
        - button "Select plain-2":
          - text: plain
          - strong: plain-2
          - text: Empty No manager post
        - button "Select plain-3":
          - text: plain
          - strong: plain-3
          - text: Empty No manager post
        - button "Select forest-2":
          - text: forest
          - strong: forest-2
          - text: Empty No manager post
        - paragraph: Wood 60 / 60
        - button "Select ore-2":
          - text: ore
          - strong: ore-2
          - text: Empty No manager post
        - paragraph: Iron 80 / 80
        - button "Select field-2":
          - text: fertile
          - strong: field-2
          - text: Empty No manager post
        - button "Select plain-4":
          - text: plain
          - strong: plain-4
          - text: Empty No manager post
      - region "Outside Ring 2":
        - heading "Ring 2" [level=4]
        - button "Select field-3":
          - text: fertile
          - strong: field-3
          - text: Empty No manager post
        - paragraph: Clearing 0 / 4
        - text: Clearing workers (WF)
        - textbox "Clearing workers (WF)": "0"
        - button "Clear"
        - button "Select field-4":
          - text: fertile
          - strong: field-4
          - text: Empty No manager post
        - paragraph: Clearing 0 / 4
        - text: Clearing workers (WF)
        - textbox "Clearing workers (WF)": "0"
        - button "Clear"
        - button "Select pasture-1":
          - text: pasture
          - strong: pasture-1
          - text: Empty No manager post
        - paragraph: Clearing 0 / 4
        - text: Clearing workers (WF)
        - textbox "Clearing workers (WF)": "0"
        - button "Clear"
        - button "Select pasture-2":
          - text: pasture
          - strong: pasture-2
          - text: Empty No manager post
        - paragraph: Clearing 0 / 4
        - text: Clearing workers (WF)
        - textbox "Clearing workers (WF)": "0"
        - button "Clear"
        - button "Select meadow-1":
          - text: meadow
          - strong: meadow-1
          - text: Empty No manager post
        - paragraph: Clearing 0 / 4
        - text: Clearing workers (WF)
        - textbox "Clearing workers (WF)": "0"
        - button "Clear"
        - button "Select meadow-2":
          - text: meadow
          - strong: meadow-2
          - text: Empty No manager post
        - paragraph: Clearing 0 / 4
        - text: Clearing workers (WF)
        - textbox "Clearing workers (WF)": "0"
        - button "Clear"
        - button "Select forest-3":
          - text: forest
          - strong: forest-3
          - text: Empty No manager post
        - paragraph: Clearing 0 / 6
        - text: Clearing workers (WF)
        - textbox "Clearing workers (WF)": "0"
        - button "Clear"
        - paragraph: Wood 60 / 60
        - button "Select rock-1":
          - text: rock
          - strong: rock-1
          - text: Empty No manager post
        - paragraph: Clearing 0 / 8
        - text: Clearing workers (WF)
        - textbox "Clearing workers (WF)": "0"
        - button "Clear"
        - paragraph: Stone 100 / 100
        - button "Select rock-2":
          - text: rock
          - strong: rock-2
          - text: Empty No manager post
        - paragraph: Clearing 0 / 8
        - text: Clearing workers (WF)
        - textbox "Clearing workers (WF)": "0"
        - button "Clear"
        - paragraph: Stone 100 / 100
        - button "Select plain-5":
          - text: plain
          - strong: plain-5
          - text: Empty No manager post
        - paragraph: Clearing 0 / 4
        - text: Clearing workers (WF)
        - textbox "Clearing workers (WF)": "0"
        - button "Clear"
      - region "Outside Ring 3":
        - heading "Ring 3" [level=4]
        - strong: field-5
        - paragraph: fertile
        - paragraph: Locked · opens with Ring 3
        - strong: pasture-3
        - paragraph: pasture
        - paragraph: Locked · opens with Ring 3
        - strong: meadow-3
        - paragraph: meadow
        - paragraph: Locked · opens with Ring 3
        - strong: forest-4
        - paragraph: forest
        - paragraph: Locked · opens with Ring 3
        - strong: forest-5
        - paragraph: forest
        - paragraph: Locked · opens with Ring 3
        - strong: ore-3
        - paragraph: ore
        - paragraph: Locked · opens with Ring 3
        - strong: ore-4
        - paragraph: ore
        - paragraph: Locked · opens with Ring 3
        - strong: rock-3
        - paragraph: rock
        - paragraph: Locked · opens with Ring 3
        - strong: plain-6
        - paragraph: plain
        - paragraph: Locked · opens with Ring 3
        - strong: plain-7
        - paragraph: plain
        - paragraph: Locked · opens with Ring 3
    - region "Manage tile":
      - heading "field-1 · fertile" [level=3]
      - heading "Farm · Level 1" [level=3]
      - paragraph: "Upkeep: 1 Gold/week. Farm batch Gold credits this Farm's upkeep."
      - paragraph:
        - text: "Assigned:"
        - strong: 0 WF
        - text: . Kept for future weeks until changed.
      - text: Assigned workers (WF)
      - textbox "Assigned workers (WF)": "0"
      - paragraph: "Capacity: 5 WF."
      - group: Building limits
      - button "Assign workers"
      - button "Pause"
      - paragraph: Maximum trial level.
      - paragraph: Replace pays full cost and resets level and workers; no refund
      - text: Building type
      - combobox "Building type":
        - option "Sheep Pasture"
        - option "Herb Garden"
        - option "Quarry"
        - option "Weaver"
        - option "Farm"
        - option "Food Processor"
        - option "Logging Camp" [selected]
        - option "Iron Mine"
        - option "Goods Workshop"
      - paragraph: "Requires forest terrain. Cost: 2 Gold, 0 Wood, 0 Iron. Upkeep: 7.5 Gold/week at level 1."
      - button "Replace" [disabled]
      - paragraph: Answer the scene with her first.
    - group: Planning settings
    - region "Outside world":
      - group: Outside world
```

# Test source

```ts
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
  184 |   n.character.name = core.acquisitionNpc(s.city.world.worldMetadata.worldSeed, n.household.boughtWeek, n.household.source, 0, 0).npc.character.name;
  185 |   n.ntr.lanes.find(row => row.id === 'r1')!.live = 100;
  186 |   n.secret = { id: 'spy', sinceWeek: s.city.world.week - 1, revealed: true, answer: null };
  187 |   items.inventory = ['lace-bra', 'common-ring'].map(defId => ({ id: items.nextItemId++, defId }));
  188 |   items.equipped[n.character.id] = { panties: { id: items.nextItemId++, defId: 'lace-panties' } };
  189 |   items.storage = [{ item: { id: items.nextItemId++, defId: 'common-ring' }, expiresWeek: s.city.world.week + 2 }];
  190 |   s.city.tiles.find(row => row.id === 'field-1')!.building = { typeId: 'farm', level: 1, workers: 0, enabled: true };
  191 |   return ntrCodec(s);
  192 | }
  193 | async function deviceTab(page: Page, list: Locator, name: string, index: number, touch: boolean) {
  194 |   const target = list.getByRole('tab', { name, exact: true });
  195 |   if (touch) await target.tap();
  196 |   else { await tabTo(page, list.getByRole('tab', { selected: true })); await page.keyboard.press('Home'); for (let i = 0; i < index; i++) await page.keyboard.press('ArrowRight'); await expect(target).toBeFocused(); }
  197 |   await expect(target).toHaveAttribute('aria-selected', 'true');
  198 | }
  199 | for (const width of [1280, 375]) for (const input of ['keyboard', 'touch'] as const) test.describe('TASK-58 at ' + width + 'px with ' + input, () => {
  200 |   test.use({ viewport: { width, height: 900 }, hasTouch: true });
  201 |   for (const kind of ['relationship', 'release', 'equipment', 'secret'] as const) test('L3_F01 ' + kind + ' is blocked before press and works after Silent', async ({ page }, info) => {
  202 |     const s = await openNtr(page, controlFixture()), n = s.npcs[0], touch = input === 'touch';
  203 |     const activate = async (target: Locator, blocked = false) => { if (touch) await target.tap({ force: blocked }); else await keyActivate(page, target); };
  204 |     const profile = page.getByRole('tablist', { name: n.character.name + ' profile', exact: true });
  205 |     const area = (name: string, index: number) => deviceTab(page, profile, name, index, touch);
  206 |     const checkpoint = async () => {
  207 |       await activate(page.locator('#life-nav-session')); const pending = page.waitForEvent('download');
  208 |       await activate(page.getByRole('button', { name: 'Export checkpoint', exact: true }));
  209 |       const download = await pending, result = JSON.parse(await readFile((await download.path())!, 'utf8')).state as core.CharacterLifeSessionState;
  210 |       expect(core.isLiveCharacterLifeSessionState(result)).toBe(true); await activate(page.locator('#life-nav-characters')); return result;
  211 |     };
  212 |     let target: Locator;
  213 |     if (kind === 'relationship') {
  214 |       await deviceTab(page, page.getByRole('tablist', { name: 'NPC sheet', exact: true }), 'Relationship', 3, touch);
  215 |       target = page.getByRole('region', { name: 'Relationship for ' + n.character.name, exact: true }).getByRole('button', { name: 'Let her go', exact: true });
  216 |     } else if (kind === 'release') {
  217 |       await area('Work', 2); target = page.locator('[data-acquisition-action="RELEASE_NPC"]');
  218 |       await expect(page.getByRole('button', { name: 'Assign', exact: true })).toBeDisabled();
  219 |       await expect(page.getByRole('button', { name: 'Assign', exact: true })).toHaveAccessibleDescription(core.SCENE_OPEN.message);
  220 |     } else if (kind === 'equipment') {
  221 |       await area('Inventory', 1); const panel = page.getByRole('region', { name: 'Equipment', exact: true });
  222 |       target = panel.getByRole('article', { name: 'Lace Bra', exact: true }).getByRole('button', { name: 'Equip', exact: true });
  223 |       for (const button of await panel.getByRole('region', { name: 'Basic set', exact: true }).getByRole('button').all()) { await expect(button).toBeDisabled(); await expect(button).toHaveAccessibleDescription(core.SCENE_OPEN.message); }
  224 |       await expect(panel.getByRole('button', { name: /^Unequip/ })).toBeDisabled();
  225 |       await expect(panel.getByRole('article', { name: 'Lace Bra', exact: true }).getByRole('button', { name: 'Destroy', exact: true })).toBeEnabled();
  226 |       await activate(panel.getByRole('button', { name: 'Temporary storage', exact: true })); await expect(panel.getByRole('button', { name: 'Claim', exact: true })).toBeEnabled();
  227 |       await activate(panel.getByRole('button', { name: 'Inventory', exact: true }));
  228 |     } else target = page.getByRole('region', { name: 'Secret for ' + n.character.name, exact: true }).getByRole('button', { name: 'Accept', exact: true });
  229 |     await expect(target).toHaveAccessibleDescription(core.SCENE_OPEN.message);
  230 |     expect(await target.isDisabled() || await target.getAttribute('aria-disabled') === 'true').toBe(true);
  231 |     if (await target.getAttribute('disabled') === null) await activate(target, true);
  232 |     await expect(page.getByRole('dialog', { name: 'Let her go?', exact: true })).toHaveCount(0);
  233 |     if (input === 'keyboard' && kind === 'relationship') await page.getByRole('region', { name: 'Relationship for ' + n.character.name, exact: true }).screenshot({ path: info.outputPath('blocked-relationship-' + width + '.png') });
  234 |     if (input === 'keyboard' && kind === 'equipment') await page.getByRole('region', { name: 'Equipment', exact: true }).locator('.equipment-items').screenshot({ path: info.outputPath('blocked-equipment-' + width + '.png') });
  235 |     expect(await checkpoint()).toStrictEqual(s);
  236 |     await activate(page.getByRole('region', { name: 'Clue scene', exact: true }).getByRole('button', { name: /^Say nothing/ }));
  237 |     await expect(target).not.toHaveAccessibleDescription(core.SCENE_OPEN.message);
  238 |     await expect(target).toBeEnabled(); await expect(target).not.toHaveAttribute('aria-disabled', 'true');
  239 |     await activate(target);
  240 |     if (kind === 'relationship') { await expect(page.getByRole('dialog', { name: 'Let her go?', exact: true })).toBeVisible(); await activate(page.getByRole('button', { name: 'Confirm let go', exact: true })); }
  241 |     const after = await checkpoint(), next = after.npcs.find(row => row.character.id === n.character.id);
  242 |     if (kind === 'release') expect(next).toBeUndefined();
  243 |     if (kind === 'relationship') expect(next!.ntr.letGo).toBe(true);
  244 |     if (kind === 'secret') expect(next!.secret!.answer).toBe('accept');
  245 |     if (kind === 'equipment') expect(after.city.society!.items.equipped[n.character.id].bra?.defId).toBe('lace-bra');
  246 |   });
  247 | });
  248 | 
  249 | for (const width of [1280, 375]) test.describe('TASK-58 other controls at ' + width + 'px', () => {
  250 |   test.use({ viewport: { width, height: 900 }, hasTouch: true });
  251 |   test('L3_F02 Unassign and her building Replace say why; other building controls stay usable', async ({ page }) => {
  252 |     const initial = controlFixture(), n = initial.npcs[0]; n.postTileId = 'field-1';
  253 |     const s = await openNtr(page, ntrCodec(initial)); await selectArea(page, 'Work');
  254 |     await expect(page.getByRole('button', { name: 'Unassign', exact: true })).toBeDisabled();
  255 |     await expect(page.getByRole('button', { name: 'Unassign', exact: true })).toHaveAccessibleDescription(core.SCENE_OPEN.message);
  256 |     await go(page, 'city'); await page.getByRole('button', { name: 'Select field-1', exact: true }).click();
  257 |     const replace = page.getByRole('button', { name: 'Replace', exact: true });
  258 |     await expect(replace).toBeDisabled(); await expect(replace).toHaveAccessibleDescription(core.SCENE_OPEN.message);
> 259 |     await expect(page.getByRole('button', { name: 'Upgrade', exact: true })).toBeEnabled();
      |                                                                              ^ Error: expect(locator).toBeEnabled() failed
  260 |     await expect(page.getByRole('button', { name: 'Pause', exact: true })).toBeEnabled();
  261 |     expect(await exportLife(page)).toStrictEqual(s);
  262 |     await selectPerson(page, n.character.id); await selectArea(page, 'Description');
  263 |     await page.getByRole('region', { name: 'Clue scene', exact: true }).getByRole('button', { name: /^Say nothing/ }).click();
  264 |     await go(page, 'city'); await page.getByRole('button', { name: 'Select field-1', exact: true }).click();
  265 |     await page.getByLabel('Building type', { exact: true }).selectOption('ranch');
  266 |     await expect(replace).toBeEnabled(); await expect(replace).not.toHaveAccessibleDescription(core.SCENE_OPEN.message); await replace.click();
  267 |     expect((await exportLife(page)).city.tiles.find(row => row.id === 'field-1')!.building!.typeId).toBe('ranch');
  268 |   });
  269 |   test('L3_F03 renew, release, accept and decline notices unblock immediately after Silent', async ({ page }) => {
  270 |     for (const [notice, choices] of [['renewal', ['renew', 'release']], ['lifelong', ['accept', 'decline']]] as const) for (const choice of choices) {
  271 |       const initial = controlFixture(), n = initial.npcs[0]; n.household.notice = notice;
  272 |       const s = await openNtr(page, ntrCodec(initial));
  273 |       const group = page.getByRole('navigation', { name: 'Character roster', exact: true }).getByRole('group', { name: 'Notice for ' + n.character.name, exact: true });
  274 |       const button = group.locator('[data-notice-choice="' + choice + '"]');
  275 |       await expect(button).toHaveAttribute('aria-disabled', 'true'); await expect(button).toHaveAccessibleDescription(core.SCENE_OPEN.message);
  276 |       if (width === 375) await button.tap({ force: true }); else await keyActivate(page, button);
  277 |       expect(await exportLife(page)).toStrictEqual(s); await selectPerson(page, n.character.id); await selectArea(page, 'Description');
  278 |       await page.getByRole('region', { name: 'Clue scene', exact: true }).getByRole('button', { name: /^Say nothing/ }).click();
  279 |       await expect(button).toHaveAttribute('aria-disabled', 'false'); await expect(button).not.toHaveAccessibleDescription(core.SCENE_OPEN.message);
  280 |       if (width === 375) await button.tap(); else await keyActivate(page, button);
  281 |       const next = (await exportLife(page)).npcs.find(row => row.character.id === n.character.id);
  282 |       if (choice === 'release') expect(next).toBeUndefined(); else { expect(next!.household.notice).toBeNull(); if (choice === 'accept') expect(next!.household.status).toBe('lifelong'); }
  283 |     }
  284 |   });
  285 | });
  286 | 
```