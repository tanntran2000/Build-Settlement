# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lipstick.spec.ts >> Clue scenes at 1280px >> L3_E02 open and answered cards survive reload; focus stays with the answer
- Location: tests\e2e\lipstick.spec.ts:52:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('region', { name: 'Clue scene', exact: true })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('region', { name: 'Clue scene', exact: true }) with timeout 5000ms
  - waiting for getByRole('region', { name: 'Clue scene', exact: true })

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
          - paragraph: Cherry lipstick · 4 weeks left
          - paragraph: "Tsundere: another woman’s print makes her scold you; her own makes her blush."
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
          - paragraph: Actions 5/5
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
  1  | import { expect, test } from '@playwright/test';
  2  | import * as core from '@haven/core';
  3  | import { ntrFixture, ntrCodec, openNtr, openBody, bodyDot, bodyCard } from './npc-ntr.helpers.js';
  4  | import { go, selectPerson, selectArea, keyActivate, exportLife } from './character-life-navigation.helpers.js';
  5  | const fixture = () => {
  6  |   const s = ntrFixture(), n = s.npcs[0], items = s.city.society!.items;
  7  |   n.condition = core.freshCondition(); n.condition.lipstick = { colour: 'cherry', untilWeek: s.city.world.week + 3 }; n.interaction.tsundere = true;
  8  |   s.player.purse.moneyMilli = 100_000;
  9  |   items.consumables = core.LIPSTICK_COLOURS.map(c => ({ id: items.nextItemId++, defId: c + '-lipstick' }));
  10 |   s.city.tiles.find(t => t.id === 'slum-1')!.building = { typeId: 'drug-store', level: 1, workers: 0, enabled: true };
  11 |   s.player.prints = [{ from: 'departed', name: 'Mira', colour: 'cherry', region: 'neck', untilWeek: s.city.world.week }];
  12 |   n.condition.prints = [{ from: 'departed', name: 'Mira', colour: 'cherry', region: 'hand', untilWeek: s.city.world.week }];
  13 |   n.condition.smearWeek = s.city.world.week;
  14 |   return ntrCodec(s);
  15 | };
  16 | for (const width of [1280, 375]) test.describe('Lipstick at ' + width + 'px', () => {
  17 |   test.use({ viewport: { width, height: 900 } });
  18 |   test('L3_E01 named colours, gift application, prints and bath fit', async ({ page }, info) => {
  19 |     const s = await openNtr(page, fixture()), n = s.npcs[0];
  20 |     await expect(page.getByTestId('npc-sheet')).toContainText('Cherry lipstick · 4 weeks left');
  21 |     await expect(page.getByTestId('npc-sheet')).toContainText('Tsundere');
  22 |     await openBody(page); await keyActivate(page, bodyDot(page, 'Hand'));
  23 |     await expect(bodyCard(page, 'Hand')).toContainText("Mira's cherry print");
  24 |     await keyActivate(page, bodyDot(page, 'Mouth')); await expect(bodyCard(page, 'Mouth')).toContainText('Smeared cherry lipstick');
  25 |     const gift = page.getByRole('region', { name: 'Potions and books for ' + n.character.name, exact: true });
  26 |     await expect(gift.getByRole('button', { name: /^Apply .* Lipstick$/ })).toHaveCount(6);
  27 |     if (width === 1280) await gift.screenshot({ path: info.outputPath('gift-1280.png') });
  28 |     await keyActivate(page, gift.getByRole('button', { name: 'Apply Peach Lipstick', exact: true }));
  29 |     await expect(gift.getByRole('button', { name: 'Apply Peach Lipstick', exact: true })).toHaveCount(0);
  30 |     await selectPerson(page, s.player.character.id); await selectArea(page, 'Description');
  31 |     const lord = page.getByRole('region', { name: 'On you now', exact: true }); await expect(lord).toContainText("Neck: Mira's cherry print");
  32 |     if (width === 1280) await lord.screenshot({ path: info.outputPath('lord-1280.png') });
  33 |     await keyActivate(page, lord.getByRole('button', { name: 'Bath (1 action point)', exact: true }));
  34 |     await expect(lord).not.toContainText("Mira's cherry print"); await expect(lord).toContainText('There are no lip prints to wash off.');
  35 |     await go(page, 'city'); await page.getByRole('button', { name: 'Select slum-1', exact: true }).click();
  36 |     const shop = page.getByRole('region', { name: 'Lipsticks', exact: true }); await expect(shop.getByRole('listitem')).toHaveCount(6);
  37 |     await expect(shop).toContainText('Blackberry Lipstick'); await expect(shop).toContainText('15 Money');
  38 |     if (width === 1280) await shop.screenshot({ path: info.outputPath('shop-1280.png') });
  39 |     expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  40 |     await keyActivate(page, shop.getByRole('button', { name: 'Buy Cherry Lipstick', exact: true }));
  41 |     expect((await exportLife(page)).player.actions.entries.at(-1)?.action).toBe('bathe');
  42 |   });
  43 | });
  44 | 
  45 | function sceneFixture() {
  46 |   const s = fixture(), n = s.npcs[0]; n.character.relationshipToPlayer.trust = 50;
  47 |   s.player.scene = { npcId: n.character.id, kind: 'away', laneId: 'strangers', week: s.city.world.week, mood: 'middle', colour: 'cherry', lips: 'untouched', act: 'kissing', answer: null, view: null };
  48 |   n.ntr.lastSceneWeek = s.city.world.week; return ntrCodec(s);
  49 | }
  50 | for (const width of [1280, 375]) test.describe('Clue scenes at ' + width + 'px', () => {
  51 |   test.use({ viewport: { width, height: 900 }, hasTouch: true });
  52 |   test('L3_E02 open and answered cards survive reload; focus stays with the answer', async ({ page }, info) => {
  53 |     const s = await openNtr(page, sceneFixture()), n = s.npcs[0];
> 54 |     const card = page.getByRole('region', { name: 'Clue scene', exact: true }); await expect(card).toBeVisible();
     |                                                                                                    ^ Error: expect(locator).toBeVisible() failed
  55 |     const heading = card.getByRole('heading'); await expect(heading).not.toBeFocused();
  56 |     await expect(card.getByRole('button')).toHaveCount(3); await expect(card.getByRole('img')).toHaveCount(0); await expect(card.locator('.frame')).toBeEmpty();
  57 |     const ask = card.getByRole('button', { name: 'Ask her: 100 % that she tells the truth', exact: true }); await expect(ask).toBeVisible();
  58 |     await page.keyboard.press('Escape'); await expect(card).toBeVisible();
  59 |     await expect(page.getByRole('button', { name: 'Talk (1 action)', exact: true })).toHaveAccessibleDescription('Answer the scene with her first.');
  60 |     if (width === 1280 || width === 375) await card.screenshot({ path: info.outputPath('scene-open-' + width + '.png') });
  61 |     expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  62 |     if (width === 375) await ask.tap(); else await keyActivate(page, ask);
  63 |     const result = card.locator('[data-scene-result]'); await expect(result).toBeFocused(); await expect(result).toContainText('She tells you the truth. It was a stranger.');
  64 |     await expect(card.getByRole('button')).toHaveCount(0);
  65 |     if (width === 1280) await card.screenshot({ path: info.outputPath('scene-answered-1280.png') });
  66 |     const answered = await exportLife(page); await page.reload(); await selectPerson(page, n.character.id); await selectArea(page, 'Description');
  67 |     await expect(card).toContainText('She tells you the truth. It was a stranger.'); await expect(heading).not.toBeFocused();
  68 |     expect(await exportLife(page)).toStrictEqual(answered);
  69 |   });
  70 |   test('L3_E03 Follow is disabled with its exact reason for refusal or no action point', async ({ page }) => {
  71 |     for (const refusal of [false, true]) {
  72 |       const s = sceneFixture(), n = s.npcs[0];
  73 |       s.player.actions.entries = Array.from({ length: refusal ? 1 : 5 }, (_, seq) => ({ seq, npcId: n.character.id, action: refusal ? 'date' as const : 'talk' as const, outcome: refusal ? 'refused' as const : 'done' as const }));
  74 |       if (refusal) s.player.actions.pending = { seq: 0, npcId: n.character.id, action: 'date', part: null, venue: 'tavern' };
  75 |       await openNtr(page, ntrCodec(s)); const card = page.getByRole('region', { name: 'Clue scene', exact: true }), follow = card.getByRole('button', { name: /^Follow in secret/ });
  76 |       await expect(follow).toHaveAttribute('aria-disabled', 'true'); await expect(follow).toHaveAccessibleDescription(refusal ? 'Answer the pending refusal first.' : 'No action points remain this week.');
  77 |       await keyActivate(page, follow); await expect(card.getByRole('button')).toHaveCount(3);
  78 |       await keyActivate(page, card.getByRole('button', { name: /^Say nothing/ })); await expect(card.locator('[data-scene-result]')).toBeFocused();
  79 |       await expect(card).toContainText('You say nothing. She waits a moment, then takes your arm.');
  80 |     }
  81 |   });
  82 | });
  83 | 
```