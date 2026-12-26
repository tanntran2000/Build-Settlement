# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lipstick.spec.ts >> Lipstick at 1280px >> L3_E01 named colours, gift application, prints and bath fit
- Location: tests\e2e\lipstick.spec.ts:18:3

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByTestId('npc-sheet')
Expected substring: "Cherry lipstick · 4 weeks left"
Received string:    "   ProfileSkills18+RelationshipBodyHistory Life originFrontier HobbiesGardening · Board Games Affection80 Jealousy0 · Low StatusServant HomeRetainers' Hall (estate-2) Weeks left100 Weekly wage1 Gold Obedience40 · Willful lover PreferencePrivacy · 0 FlawImpatient · 0 Weeks without your attention: 0  Bond arc: Retainer — Not started (0/5) · Road: None Next: familiarity 20; 1 more week Bonds No bonds yet.  FigureShe has a heavy-set build and is of average height, with a small bust and narrow hips.FaceHer oval face has a strong jaw. Her eyes are amber.Hair and skinShe has porcelain skin. Her short wavy black hair is worn tied back.OutfitShe wears rags. The cloth is thin and has been mended often.ScentSomething in her scent makes people turn their heads. Rhea · 34 · Worker from Northreach · average height, heavy-set · porcelain skin · short wavy black hair · amber eyes · attractive · steady learner · friendly Rhea, 34, grew up on the frontier in Northreach. She is of average height with a heavy-set build, porcelain skin and short wavy black hair tied back. Her oval face has a strong jaw; she wears rags. She is attractive, a steady learner and friendly toward most people. Trained as a worker, she currently holds no post. Identity and appearance Age 34 · Mature · Background: worker · common · contract bound NameRheaAge34ProfessionWorkerCurrent postNoneBirthplaceKestrel FordOriginNorthreach (frontier)Current locationHavenHeight162 cmWeight89 kgBuildheavy-setSkinporcelainHairshort wavy black, tied backEyesamberFaceoval, strong jawMeasurementsUnknownAttractiveness62 (attractive)Learning Aptitude33 (steady learner)Warmth61 (friendly) Steady HandsCalm, precise hands. Intended: better medical work. (effect not active yet)  Attributes  Needs: Safety 70 · Nutrition 80 · Autonomy 60 · Recognition 100 · Intimacy 100 · Purpose 50 Emotions: Joy 0 · Fear 0 · Anger 0 · Sadness 0 · Shame 0 · Jealousy 0 · Hope 0  Private (adult) Intimacy Knowledge: Not recorded Intimate history: Not recorded Actions Actions 5/5 Date venue Tavern A built Brothel is required for a Date. Talk (1 action)   Gift (1 action)   Date (1 action)  An operating Tavern is required for a Date. UnlikelyaffectionresentmentattractionIntimacy (1 action)   UnlikelyaffectionresentmentattractionPraise (1 action)   Discipline (1 action)   Order rest (1 action)  This NPC has no city post.   "
Timeout: 5000ms

Call log:
  - Expect "toContainText" getByTestId('npc-sheet') with timeout 5000ms
  - waiting for getByTestId('npc-sheet')
    14 × locator resolved to <div data-testid="npc-sheet" class="npc-sheet ledger-parchment svelte-g8hst5">…</div>
       - unexpected value "   ProfileSkills18+RelationshipBodyHistory Life originFrontier HobbiesGardening · Board Games Affection80 Jealousy0 · Low StatusServant HomeRetainers' Hall (estate-2) Weeks left100 Weekly wage1 Gold Obedience40 · Willful lover PreferencePrivacy · 0 FlawImpatient · 0 Weeks without your attention: 0  Bond arc: Retainer — Not started (0/5) · Road: None Next: familiarity 20; 1 more week Bonds No bonds yet.  FigureShe has a heavy-set build and is of average height, with a small bust and narrow hips.FaceHer oval face has a strong jaw. Her eyes are amber.Hair and skinShe has porcelain skin. Her short wavy black hair is worn tied back.OutfitShe wears rags. The cloth is thin and has been mended often.ScentSomething in her scent makes people turn their heads. Rhea · 34 · Worker from Northreach · average height, heavy-set · porcelain skin · short wavy black hair · amber eyes · attractive · steady learner · friendly Rhea, 34, grew up on the frontier in Northreach. She is of average height with a heavy-set build, porcelain skin and short wavy black hair tied back. Her oval face has a strong jaw; she wears rags. She is attractive, a steady learner and friendly toward most people. Trained as a worker, she currently holds no post. Identity and appearance Age 34 · Mature · Background: worker · common · contract bound NameRheaAge34ProfessionWorkerCurrent postNoneBirthplaceKestrel FordOriginNorthreach (frontier)Current locationHavenHeight162 cmWeight89 kgBuildheavy-setSkinporcelainHairshort wavy black, tied backEyesamberFaceoval, strong jawMeasurementsUnknownAttractiveness62 (attractive)Learning Aptitude33 (steady learner)Warmth61 (friendly) Steady HandsCalm, precise hands. Intended: better medical work. (effect not active yet)  Attributes  Needs: Safety 70 · Nutrition 80 · Autonomy 60 · Recognition 100 · Intimacy 100 · Purpose 50 Emotions: Joy 0 · Fear 0 · Anger 0 · Sadness 0 · Shame 0 · Jealousy 0 · Hope 0  Private (adult) Intimacy Knowledge: Not recorded Intimate history: Not recorded Actions Actions 5/5 Date venue Tavern A built Brothel is required for a Date. Talk (1 action)   Gift (1 action)   Date (1 action)  An operating Tavern is required for a Date. UnlikelyaffectionresentmentattractionIntimacy (1 action)   UnlikelyaffectionresentmentattractionPraise (1 action)   Discipline (1 action)   Order rest (1 action)  This NPC has no city post.   "

```

```yaml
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
  - paragraph: Actions 5/5
  - text: Date venue
  - combobox "Date venue":
    - option "Tavern" [selected]
  - paragraph: A built Brothel is required for a Date.
  - button "Talk (1 action)"
  - button "Gift (1 action)"
  - button "Date (1 action)" [disabled]
  - paragraph: An operating Tavern is required for a Date.
  - paragraph: Unlikely
  - list:
    - listitem: affection
    - listitem: resentment
    - listitem: attraction
  - button "Intimacy (1 action)"
  - paragraph: Unlikely
  - list:
    - listitem: affection
    - listitem: resentment
    - listitem: attraction
  - button "Praise (1 action)"
  - button "Discipline (1 action)"
  - button "Order rest (1 action)" [disabled]
  - paragraph: This NPC has no city post.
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
> 20 |     await expect(page.getByTestId('npc-sheet')).toContainText('Cherry lipstick · 4 weeks left');
     |                                                 ^ Error: expect(locator).toContainText(expected) failed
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
```