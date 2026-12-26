# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lipstick.spec.ts >> L3_E06 moving her home preserves the scene refusal and the checkpoint
- Location: tests\e2e\lipstick.spec.ts:123:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('#trial-management-error')
Expected: "Answer the scene with her first."
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" locator('#trial-management-error') with timeout 5000ms
  - waiting for locator('#trial-management-error')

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
      - status
      - alert: The action failed. Download the error log for review.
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
        - button "Select estate-2" [pressed]:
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
      - region "Potion inventory":
        - heading "Potion inventory · 6 / 50" [level=4]
        - paragraph: Use while Planning to restore the Player's health, up to 100.
        - list:
          - listitem:
            - strong: Lychee Lipstick
            - button "Use Lychee Lipstick"
          - listitem:
            - strong: Cherry Lipstick
            - button "Use Cherry Lipstick"
          - listitem:
            - strong: Strawberry Lipstick
            - button "Use Strawberry Lipstick"
          - listitem:
            - strong: Peach Lipstick
            - button "Use Peach Lipstick"
          - listitem:
            - strong: Grape Lipstick
            - button "Use Grape Lipstick"
          - listitem:
            - strong: Blackberry Lipstick
            - button "Use Blackberry Lipstick"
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
        - button "Select field-1":
          - text: fertile
          - strong: field-1
          - text: Farm Level 1 · 2 WF · Enabled Unassigned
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
      - heading "estate-2 · town" [level=3]
      - heading "Retainers' Hall · Level 2" [level=3]
      - paragraph: "Household upkeep: 2 Gold/week, paid after city operations. Skipped when Gold runs short."
      - region "Home residents":
        - paragraph: "Beds used: 1 / 50"
        - list:
          - listitem:
            - strong: Rhea
            - text: Destination for Rhea
            - combobox "Destination for Rhea":
              - option "Choose a destination home" [disabled]
              - option "Retainers' Hall (house-5)" [selected]
              - option "Mansion (estate-1)"
            - button "Move"
      - paragraph: This estate is fixed. You can only upgrade its building.
      - paragraph: Maximum trial level.
    - group: Planning settings
    - region "Outside world":
      - group: Outside world
```

# Test source

```ts
  28  |     await expect(gift).toContainText('5 Money'); await expect(gift).toContainText('15 Money'); await expect(gift).toContainText('Cherry lipstick · 4 weeks left');
  29  |     if (width === 1280) await gift.screenshot({ path: info.outputPath('gift-1280.png') });
  30  |     await keyActivate(page, gift.getByRole('button', { name: 'Apply Peach Lipstick', exact: true }));
  31  |     await expect(gift.getByRole('button', { name: 'Apply Peach Lipstick', exact: true })).toHaveCount(0);
  32  |     await selectPerson(page, s.player.character.id); await selectArea(page, 'Description');
  33  |     const lord = page.getByRole('region', { name: 'On you now', exact: true }); await expect(lord).toContainText("Neck: Mira's cherry print");
  34  |     if (width === 1280) await lord.screenshot({ path: info.outputPath('lord-1280.png') });
  35  |     await keyActivate(page, lord.getByRole('button', { name: 'Bath (1 action point)', exact: true }));
  36  |     await expect(lord.getByRole('list')).toHaveCount(0);
  37  |     await expect(lord).not.toContainText("Mira's cherry print"); await expect(lord).toContainText('There are no lip prints to wash off.');
  38  |     await go(page, 'city'); await page.getByRole('button', { name: 'Select slum-1', exact: true }).click();
  39  |     const shop = page.getByRole('region', { name: 'Lipsticks', exact: true }); await expect(shop.getByRole('listitem')).toHaveCount(6);
  40  |     await expect(shop).toContainText('Blackberry Lipstick'); await expect(shop).toContainText('15 Money');
  41  |     if (width === 1280) await shop.screenshot({ path: info.outputPath('shop-1280.png') });
  42  |     expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  43  |     await keyActivate(page, shop.getByRole('button', { name: 'Buy Cherry Lipstick', exact: true }));
  44  |     expect((await exportLife(page)).player.actions.entries.at(-1)?.action).toBe('bathe');
  45  |   });
  46  | });
  47  | 
  48  | function sceneFixture() {
  49  |   const s = fixture(), n = s.npcs[0]; n.character.relationshipToPlayer.trust = 50;
  50  |   s.player.scene = { npcId: n.character.id, kind: 'away', laneId: 'strangers', week: s.city.world.week, mood: 'middle', colour: 'cherry', lips: 'untouched', act: 'kissing', answer: null, view: null };
  51  |   n.ntr.lastSceneWeek = s.city.world.week; return ntrCodec(s);
  52  | }
  53  | for (const width of [1280, 375]) test.describe('Clue scenes at ' + width + 'px', () => {
  54  |   test.use({ viewport: { width, height: 900 }, hasTouch: true });
  55  |   test('L3_E02 open and answered cards survive reload; focus stays with the answer', async ({ page }, info) => {
  56  |     const s = await openNtr(page, sceneFixture()), n = s.npcs[0];
  57  |     const card = page.getByRole('region', { name: 'Clue scene', exact: true }); await expect(card).toBeVisible();
  58  |     const heading = card.getByRole('heading'); await expect(heading).not.toBeFocused();
  59  |     await go(page, 'session'); await page.getByRole('button', { name: 'Save locally', exact: true }).click(); await expect(page.getByRole('status').filter({ hasText: 'Saved in this browser.' })).toBeVisible();
  60  |     await page.reload(); await page.getByRole('button', { name: 'Continue', exact: true }).click(); await selectPerson(page, n.character.id); await selectArea(page, 'Description');
  61  |     await expect(card).toBeVisible(); await expect(heading).not.toBeFocused();
  62  |     await expect(card.getByRole('button')).toHaveCount(3); await expect(card.getByRole('img')).toHaveCount(0); await expect(card.locator('.frame')).toBeEmpty();
  63  |     const ask = card.getByRole('button', { name: 'Ask her: 100 % that she tells the truth', exact: true }); await expect(ask).toBeVisible();
  64  |     await page.keyboard.press('Escape'); await expect(card).toBeVisible();
  65  |     await expect(page.getByRole('button', { name: 'Talk (1 action)', exact: true })).toHaveAccessibleDescription('Answer the scene with her first.');
  66  |     if (width === 1280 || width === 375) await card.screenshot({ path: info.outputPath('scene-open-' + width + '.png') });
  67  |     expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  68  |     if (width === 375) await ask.tap(); else await keyActivate(page, ask);
  69  |     const result = card.locator('[data-scene-result]'); await expect(result).toBeFocused(); await expect(result).toContainText('She tells you the truth. It was a stranger.');
  70  |     await expect(card.getByRole('button')).toHaveCount(0);
  71  |     if (width === 1280) await card.screenshot({ path: info.outputPath('scene-answered-1280.png') });
  72  |     const answered = await exportLife(page); await page.getByRole('button', { name: 'Save locally', exact: true }).click(); await expect(page.getByRole('status').filter({ hasText: 'Saved in this browser.' })).toBeVisible(); await page.reload(); await page.getByRole('button', { name: 'Continue', exact: true }).click(); await selectPerson(page, n.character.id); await selectArea(page, 'Description');
  73  |     await expect(card).toContainText('She tells you the truth. It was a stranger.'); await expect(heading).not.toBeFocused();
  74  |     expect(await exportLife(page)).toStrictEqual(answered);
  75  |   });
  76  |   test('L3_E03 Follow is disabled with its exact reason for refusal or no action point', async ({ page }) => {
  77  |     for (const refusal of [false, true]) {
  78  |       const s = sceneFixture(), n = s.npcs[0];
  79  |       s.player.actions.entries = Array.from({ length: refusal ? 1 : 5 }, (_, seq) => ({ seq, npcId: n.character.id, action: refusal ? 'date' as const : 'talk' as const, outcome: refusal ? 'refused' as const : 'done' as const }));
  80  |       if (refusal) s.player.actions.pending = { seq: 0, npcId: n.character.id, action: 'date', part: null, venue: 'tavern' };
  81  |       await openNtr(page, ntrCodec(s)); const card = page.getByRole('region', { name: 'Clue scene', exact: true }), follow = card.getByRole('button', { name: /^Follow in secret/ });
  82  |       await expect(follow).toHaveAttribute('aria-disabled', 'true'); await expect(follow).toHaveAccessibleDescription(refusal ? 'Answer the pending refusal first.' : 'No action points remain this week.');
  83  |       await keyActivate(page, follow); await expect(card.getByRole('button')).toHaveCount(3);
  84  |       await keyActivate(page, card.getByRole('button', { name: /^Say nothing/ })); await expect(card.locator('[data-scene-result]')).toBeFocused();
  85  |       await expect(card).toContainText('You say nothing. She waits a moment, then takes your arm.');
  86  |     }
  87  |   });
  88  | });
  89  | 
  90  | for (const width of [1280, 375]) test.describe('Live scene focus at ' + width + 'px', () => {
  91  |   test.use({ viewport: { width, height: 900 } });
  92  |   for (const action of ['talk', 'gift', 'orderRest', 'date'] as const) test('L3_E04 ' + action + ' moves focus to the new scene heading', async ({ page }) => {
  93  |     const s = action === 'date' ? ntrDateFixture() : fixture(), n = s.npcs[0], items = s.city.society!.items;
  94  |     n.ntr.lastSceneWeek = null; n.ntr.discovered = []; n.ntr.lanes[0].live = 75;
  95  |     if (action !== 'date') n.ntr.doorstep = { week: s.city.world.week - 1, laneId: 'strangers', colour: 'cherry' };
  96  |     const gift = { id: items.nextItemId++, defId: 'common-ring' }; items.inventory = [gift]; items.storage = [];
  97  |     if (action === 'orderRest') { s.city.tiles.find(t => t.id === 'field-1')!.building = { typeId: 'farm', level: 1, workers: 0, enabled: true }; n.postTileId = 'field-1'; }
  98  |     const fields = { npcId: n.character.id, action, ...(action === 'gift' ? { itemId: gift.id } : {}), ...(action === 'date' ? { venue: 'tavern' } : {}) };
  99  |     let found = false;
  100 |     for (let seed = 0; seed < 1000; seed++) { s.city.world.worldMetadata.worldSeed = seed; const r = executeCharacterLifeCommand(s, { type: 'NPC_ACTION', expectedRevision: s.city.revision, ...fields }); if (r.success && r.next.player.scene) { found = true; break; } }
  101 |     expect(found, 'fixture has a real L2 scene trigger').toBe(true);
  102 |     await openNtr(page, ntrCodec(s));
  103 |     await keyActivate(page, page.locator('[data-npc-action="' + action + '"]'));
  104 |     if (action === 'gift') await keyActivate(page, page.getByRole('button', { name: 'Give gift (1 action)', exact: true }));
  105 |     const card = page.getByRole('region', { name: 'Clue scene', exact: true });
  106 |     await expect(card.getByRole('heading')).toBeFocused();
  107 |     await page.keyboard.press('Escape'); await expect(card).toBeVisible();
  108 |     await keyActivate(page, card.getByRole('button', { name: /^Say nothing/ })); await expect(card.locator('[data-scene-result]')).toBeFocused();
  109 |   });
  110 | });
  111 | 
  112 | for (const width of [1280, 375]) test('L3_E05 another page keeps End Week available at ' + width + 'px', async ({ page }) => {
  113 |   await page.setViewportSize({ width, height: 900 }); const s = await openNtr(page, sceneFixture());
  114 |   await selectPerson(page, s.player.character.id); await selectArea(page, 'Description');
  115 |   await expect(page.getByRole('region', { name: 'Clue scene', exact: true })).toHaveCount(0);
  116 |   await expect(page.getByTestId('character-' + s.npcs[0].character.id)).toHaveText(s.npcs[0].character.name + ' · Unassigned');
  117 |   await expect(page.getByTestId('life-end-week')).toHaveAttribute('aria-disabled', 'false');
  118 |   await keyActivate(page, page.getByTestId('life-end-week'));
  119 |   await expect(page.locator('[data-life-view="reports"]')).toBeVisible();
  120 |   await expect(page.locator('[data-life-view="reports"]')).toContainText('You never asked ' + s.npcs[0].character.name + ' about the man. She noticed.');
  121 | });
  122 | 
  123 | test('L3_E06 moving her home preserves the scene refusal and the checkpoint', async ({ page }) => {
  124 |   const s = await openNtr(page, sceneFixture()), n = s.npcs[0]; await go(page, 'city');
  125 |   await page.getByRole('button', { name: 'Select estate-2', exact: true }).click();
  126 |   await page.getByLabel('Destination for ' + n.character.name, { exact: true }).selectOption('house-5');
  127 |   await page.getByRole('button', { name: 'Move', exact: true }).click();
> 128 |   await expect(page.locator('#trial-management-error')).toHaveText(core.SCENE_OPEN.message);
      |                                                         ^ Error: expect(locator).toHaveText(expected) failed
  129 |   await expect(page.locator('#trial-management-error')).toBeVisible();
  130 |   expect(await exportLife(page)).toStrictEqual(s);
  131 | });
  132 | 
  133 | for (const width of [1280, 375]) test.describe('Approved L3 decisions at ' + width + 'px', () => {
  134 |   test.use({ viewport: { width, height: 900 } });
  135 |   test('L3_E07 the unanswered reminder describes End Week on every page and survives reload', async ({ page }, info) => {
  136 |     const s = await openNtr(page, sceneFixture()), n = s.npcs[0];
  137 |     const line = 'A scene with ' + n.character.name + ' is unanswered. End Week counts as saying nothing.';
  138 |     const reminder = page.getByText(line, { exact: true }), end = page.getByTestId('life-end-week');
  139 |     await expect(reminder).toBeVisible(); await expect(end).toHaveAccessibleDescription(line);
  140 |     await expect(end).toHaveAttribute('aria-disabled', 'false'); await expect(end).toBeEnabled();
  141 |     await expect(end.locator('..')).toContainText(line);
  142 |     await end.locator('..').screenshot({ path: info.outputPath('end-week-reminder-' + width + '.png') });
  143 |     await selectPerson(page, s.player.character.id); await selectArea(page, 'Description');
  144 |     await expect(reminder).toBeVisible(); await expect(end).toHaveAccessibleDescription(line);
  145 |     await go(page, 'session'); await page.getByRole('button', { name: 'Save locally', exact: true }).click();
  146 |     await expect(page.getByRole('status').filter({ hasText: 'Saved in this browser.' })).toBeVisible();
  147 |     await page.reload(); await page.getByRole('button', { name: 'Continue', exact: true }).click();
  148 |     await expect(reminder).toBeVisible(); await expect(end).toHaveAccessibleDescription(line);
  149 |     await selectPerson(page, n.character.id); await selectArea(page, 'Description');
  150 |     await page.getByRole('region', { name: 'Clue scene', exact: true }).getByRole('button', { name: /^Say nothing/ }).click();
  151 |     await expect(reminder).toHaveCount(0); await expect(end).not.toHaveAttribute('aria-describedby');
  152 |     await openNtr(page, sceneFixture()); await end.click();
  153 |     await expect(page.locator('[data-life-view="reports"]')).toBeVisible(); await expect(reminder).toHaveCount(0);
  154 |     await openNtr(page, fixture()); await expect(reminder).toHaveCount(0); await expect(end).not.toHaveAttribute('aria-describedby');
  155 |     expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  156 |   });
  157 |   test('L3_E08 a cherry scene smear survives Peach until End Week', async ({ page }) => {
  158 |     const initial = sceneFixture(); initial.player.scene!.lips = 'smeared';
  159 |     const s = await openNtr(page, ntrCodec(initial)), n = s.npcs[0];
  160 |     await page.getByRole('region', { name: 'Clue scene', exact: true }).getByRole('button', { name: /^Say nothing/ }).click();
  161 |     const gift = page.getByRole('region', { name: 'Potions and books for ' + n.character.name, exact: true });
  162 |     await gift.getByRole('button', { name: 'Apply Peach Lipstick', exact: true }).click();
  163 |     await expect(page.getByTestId('npc-sheet')).toContainText('Peach lipstick · 4 weeks left');
  164 |     await openBody(page); await bodyDot(page, 'Mouth').click();
  165 |     await expect(bodyCard(page, 'Mouth')).toContainText('Smeared cherry lipstick');
  166 |     await expect(bodyCard(page, 'Mouth')).not.toContainText('Smeared peach lipstick');
  167 |     await page.getByTestId('life-end-week').click();
  168 |     await page.getByRole('button', { name: 'Plan next week', exact: true }).click();
  169 |     await selectPerson(page, n.character.id); await selectArea(page, 'Description');
  170 |     await openBody(page); await bodyDot(page, 'Mouth').click();
  171 |     await expect(bodyCard(page, 'Mouth')).not.toContainText('Smeared');
  172 |   });
  173 | });
  174 | 
```