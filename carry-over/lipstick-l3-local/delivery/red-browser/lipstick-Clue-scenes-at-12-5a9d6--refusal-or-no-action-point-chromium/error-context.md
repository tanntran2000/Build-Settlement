# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lipstick.spec.ts >> Clue scenes at 1280px >> L3_E03 Follow is disabled with its exact reason for refusal or no action point
- Location: tests\e2e\lipstick.spec.ts:76:3

# Error details

```
Error: expect(locator).toHaveAttribute(expected) failed

Locator: getByRole('region', { name: 'Clue scene', exact: true }).getByRole('button', { name: /^Follow in secret/ })
Expected: "true"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveAttribute" getByRole('region', { name: 'Clue scene', exact: true }).getByRole('button', { name: /^Follow in secret/ }) with timeout 5000ms
  - waiting for getByRole('region', { name: 'Clue scene', exact: true }).getByRole('button', { name: /^Follow in secret/ })

```

```yaml
- main:
  - complementary "Life status and navigation":
    - navigation "Main":
      - heading "Character Life" [level=1]
      - paragraph: Week 2 · Year 1 · Planning
      - button "Actions 0/5"
      - paragraph: Health 100 / 100 · Regen +1/week
      - text: Gold 1,000 Money 100
      - button "End Week"
      - status
      - button "Information"
      - button "Player"
      - button "Population"
      - button "Session"
      - button "Help"
      - button "Options"
      - button "Main menu"
  - heading "Characters" [level=2]
  - navigation "Views":
    - button "City"
    - button "Characters"
    - button "Report"
  - region "Characters":
    - navigation "Character roster":
      - button "You · Leader of Haven"
      - button "Rhea · Unassigned" [pressed]
    - region "Character window":
      - heading "Rhea" [level=3]
      - paragraph: Unassigned
      - button "Previous"
      - button "Next" [disabled]
      - group "Full-body character display":
        - paragraph: Character artwork unavailable.
      - tablist "Rhea profile":
        - tab "Description" [selected]
        - tab "Inventory"
        - tab "Work"
        - tab "Relations"
      - tabpanel "Description":
        - tablist "NPC sheet":
          - tab "Profile" [selected]
          - tab "Skills"
          - tab "18+"
          - tab "Relationship"
          - tab "Body"
          - tab "History"
        - tabpanel "Profile":
          - term: Life origin
          - definition: Frontier
          - term: Hobbies
          - definition: Gardening · Board Games
          - term: Affection
          - definition: "80"
          - term: Jealousy
          - definition: 0 · Low
          - term: Status
          - definition: Servant
          - term: Home
          - definition: Retainers' Hall (estate-2)
          - term: Weeks left
          - definition: "100"
          - term: Weekly wage
          - definition: 1 Gold
          - term: Obedience
          - definition: 40 · Willful lover
          - term: Preference
          - definition: Privacy · 0
          - term: Flaw
          - definition: Impatient · 0
          - paragraph: "Weeks without your attention: 0"
          - region "Bonds for Rhea":
            - paragraph: "Bond arc: Retainer — Not started (0/5) · Road: None"
            - paragraph: "Next: familiarity 20; 1 more week"
            - heading "Bonds" [level=4]
            - paragraph: No bonds yet.
          - region "Appearance":
            - heading "Figure" [level=4]
            - paragraph: She has a heavy-set build and is of average height, with a small bust and narrow hips.
            - heading "Face" [level=4]
            - paragraph: Her oval face has a strong jaw. Her eyes are amber.
            - heading "Hair and skin" [level=4]
            - paragraph: She has porcelain skin. Her short wavy black hair is worn tied back.
            - heading "Outfit" [level=4]
            - paragraph: She wears rags. The cloth is thin and has been mended often.
            - heading "Scent" [level=4]
            - paragraph: Something in her scent makes people turn their heads.
          - paragraph:
            - strong: Rhea · 34 · Worker from Northreach · average height, heavy-set · porcelain skin · short wavy black hair · amber eyes · attractive · steady learner · friendly
          - paragraph: Rhea, 34, grew up on the frontier in Northreach. She is of average height with a heavy-set build, porcelain skin and short wavy black hair tied back. Her oval face has a strong jaw; she wears rags. She is attractive, a steady learner and friendly toward most people. Trained as a worker, she currently holds no post.
          - heading "Identity and appearance" [level=4]
          - paragraph: "Age 34 · Mature · Background: worker · common · contract bound"
          - term: Name
          - definition: Rhea
          - term: Age
          - definition: "34"
          - term: Profession
          - definition: Worker
          - term: Current post
          - definition: None
          - term: Birthplace
          - definition: Kestrel Ford
          - term: Origin
          - definition: Northreach (frontier)
          - term: Current location
          - definition: Haven
          - term: Height
          - definition: 162 cm
          - term: Weight
          - definition: 89 kg
          - term: Build
          - definition: heavy-set
          - term: Skin
          - definition: porcelain
          - term: Hair
          - definition: short wavy black, tied back
          - term: Eyes
          - definition: amber
          - term: Face
          - definition: oval, strong jaw
          - term: Measurements
          - definition: Unknown
          - term: Attractiveness
          - definition: 62 (attractive)
          - term: Learning Aptitude
          - definition: 33 (steady learner)
          - term: Warmth
          - definition: 61 (friendly)
          - term: Steady Hands
          - definition: "Calm, precise hands. Intended: better medical work. (effect not active yet)"
          - group: Attributes
          - group: Private (adult)
        - region "Actions for Rhea":
          - heading "Actions" [level=4]
          - paragraph: Actions 0/5
          - text: Date venue
          - combobox "Date venue":
            - option "Tavern" [selected]
          - paragraph: A built Brothel is required for a Date.
          - button "Talk (1 action)" [disabled]
          - paragraph: Answer the scene with her first.
          - button "Gift (1 action)" [disabled]
          - paragraph: Answer the scene with her first.
          - button "Date (1 action)" [disabled]
          - paragraph: Answer the scene with her first.
          - paragraph: Unlikely
          - list:
            - listitem: affection
            - listitem: resentment
            - listitem: attraction
          - button "Intimacy (1 action)" [disabled]
          - paragraph: Answer the scene with her first.
          - paragraph: Unlikely
          - list:
            - listitem: affection
            - listitem: resentment
            - listitem: attraction
          - button "Praise (1 action)" [disabled]
          - paragraph: Answer the scene with her first.
          - button "Discipline (1 action)" [disabled]
          - paragraph: Answer the scene with her first.
          - button "Order rest (1 action)" [disabled]
          - paragraph: Answer the scene with her first.
```

# Test source

```ts
  1   | import { expect, test } from '@playwright/test';
  2   | import * as core from '@haven/core';
  3   | import { executeCharacterLifeCommand } from '@haven/simulation';
  4   | import { ntrFixture, ntrDateFixture, ntrCodec, openNtr, openBody, bodyDot, bodyCard } from './npc-ntr.helpers.js';
  5   | import { go, selectPerson, selectArea, keyActivate, exportLife } from './character-life-navigation.helpers.js';
  6   | const fixture = () => {
  7   |   const s = ntrFixture(), n = s.npcs[0], items = s.city.society!.items;
  8   |   n.condition = core.freshCondition(); n.condition.lipstick = { colour: 'cherry', untilWeek: s.city.world.week + 3 }; n.interaction.tsundere = true;
  9   |   s.player.purse.moneyMilli = 100_000;
  10  |   items.consumables = core.LIPSTICK_COLOURS.map(c => ({ id: items.nextItemId++, defId: c + '-lipstick' }));
  11  |   s.city.tiles.find(t => t.id === 'slum-1')!.building = { typeId: 'drug-store', level: 1, workers: 0, enabled: true };
  12  |   s.player.prints = [{ from: 'departed', name: 'Mira', colour: 'cherry', region: 'neck', untilWeek: s.city.world.week }];
  13  |   n.condition.prints = [{ from: 'departed', name: 'Mira', colour: 'cherry', region: 'hand', untilWeek: s.city.world.week }];
  14  |   n.condition.smearWeek = s.city.world.week;
  15  |   return ntrCodec(s);
  16  | };
  17  | for (const width of [1280, 375]) test.describe('Lipstick at ' + width + 'px', () => {
  18  |   test.use({ viewport: { width, height: 900 } });
  19  |   test('L3_E01 named colours, gift application, prints and bath fit', async ({ page }, info) => {
  20  |     const s = await openNtr(page, fixture()), n = s.npcs[0];
  21  |     await expect(page.getByTestId('npc-sheet')).toContainText('Cherry lipstick · 4 weeks left');
  22  |     await expect(page.getByTestId('npc-sheet')).toContainText('Tsundere');
  23  |     await openBody(page); await keyActivate(page, bodyDot(page, 'Hand'));
  24  |     await expect(bodyCard(page, 'Hand')).toContainText("Mira's cherry print");
  25  |     await keyActivate(page, bodyDot(page, 'Mouth')); await expect(bodyCard(page, 'Mouth')).toContainText('Smeared cherry lipstick');
  26  |     const gift = page.getByRole('region', { name: 'Potions and books for ' + n.character.name, exact: true });
  27  |     await expect(gift.getByRole('button', { name: /^Apply .* Lipstick$/ })).toHaveCount(6);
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
> 82  |       await expect(follow).toHaveAttribute('aria-disabled', 'true'); await expect(follow).toHaveAccessibleDescription(refusal ? 'Answer the pending refusal first.' : 'No action points remain this week.');
      |                            ^ Error: expect(locator).toHaveAttribute(expected) failed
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
  128 |   await expect(page.locator('#trial-management-error')).toHaveText(core.SCENE_OPEN.message);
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