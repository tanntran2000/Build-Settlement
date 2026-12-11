# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: npc-actions.spec.ts >> NPC actions at 1280px >> lists all Intimacy parts and dispatches the selected part at 1280px
- Location: tests\e2e\npc-actions.spec.ts:74:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByRole('region', { name: 'Actions for Rhea', exact: true }).locator('[data-consent-action="date"]').getByText('Tavern', { exact: true })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByRole('region', { name: 'Actions for Rhea', exact: true }).locator('[data-consent-action="date"]').getByText('Tavern', { exact: true }) with timeout 5000ms
  - waiting for locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByRole('region', { name: 'Actions for Rhea', exact: true }).locator('[data-consent-action="date"]').getByText('Tavern', { exact: true })

```

```yaml
- main:
  - complementary "Life status and navigation":
    - navigation "Main":
      - heading "Character Life" [level=1]
      - paragraph: Week 2 · Year 1 · Planning
      - button "Actions 5/5"
      - paragraph: Health 100 / 100 · Regen +1/week
      - text: Gold 996 Money 0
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
      - button "Rhea · Manager — Farm (field-1)" [pressed]
    - region "Character window":
      - heading "Rhea" [level=3]
      - paragraph: Manager — Farm (field-1)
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
          - tab "History"
        - tabpanel "Profile":
          - term: Life origin
          - definition: Frontier
          - term: Hobbies
          - definition: Gardening · Board Games
          - term: Affection
          - definition: "60"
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
          - paragraph:
            - strong: Rhea · 34 · Worker from Northreach · average height, average build · light olive skin · shoulder-length brown hair · green eyes · attractive · steady learner · friendly
          - paragraph: Rhea, 34, grew up on the frontier in Northreach. She is of average height with an average build, light olive skin and shoulder-length brown hair. Her oval face has high cheekbones; she wears a wide-brimmed hat and work clothes. She is attractive, a steady learner and friendly toward most people. Trained as a worker, she currently manages the Farm.
          - heading "Identity and appearance" [level=4]
          - paragraph: "Age 34 · Mature · Background: worker · common · contract bound"
          - term: Name
          - definition: Rhea
          - term: Age
          - definition: "34"
          - term: Profession
          - definition: Worker
          - term: Current post
          - definition: Farm
          - term: Birthplace
          - definition: Kestrel Ford
          - term: Origin
          - definition: Northreach (frontier)
          - term: Current location
          - definition: Haven
          - term: Height
          - definition: 168 cm
          - term: Weight
          - definition: 55 kg
          - term: Build
          - definition: average
          - term: Skin
          - definition: light olive
          - term: Hair
          - definition: shoulder-length brown
          - term: Eyes
          - definition: green
          - term: Face
          - definition: oval, high cheekbones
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
          - button "Talk (1 action)"
          - button "Gift (1 action)"
          - button "Date (1 action)"
          - paragraph: Likely
          - list:
            - listitem: affection
            - listitem: attraction
            - listitem: Lust
          - button "Intimacy (1 action)"
          - paragraph: Likely
          - list:
            - listitem: affection
            - listitem: Intimacy
            - listitem: attraction
          - button "Praise (1 action)"
          - button "Discipline (1 action)"
          - button "Order rest (1 action)"
```

# Test source

```ts
  1   | import { writeFile } from 'node:fs/promises';
  2   | import { expect, test, type Locator, type Page, type TestInfo } from '@playwright/test';
  3   | import * as core from '@haven/core';
  4   | import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
  5   | import { executeCharacterLifeCommand } from '@haven/simulation';
  6   | import { populate, stock, town } from '../../packages/simulation/src/__tests__/acquisition-fixture.js';
  7   | import { characterWindow, charactersView, exportLife, go, importLife, keyActivate, selectArea, selectPerson, tabTo } from './character-life-navigation.helpers.ts';
  8   | 
  9   | type S = core.CharacterLifeSessionState;
  10  | const npc = (s: S, i = 0) => s.npcs[i];
  11  | const actionNames = ['Talk (1 action)', 'Gift (1 action)', 'Date (1 action)', 'Intimacy (1 action)', 'Praise (1 action)', 'Discipline (1 action)', 'Order rest (1 action)'];
  12  | const partIds = ['hand', 'mouth', 'breast', 'vagina', 'ass'];
  13  | const partNames = ['Hand', 'Mouth', 'Breast', 'Vagina', 'Ass'];
  14  | function bytes(s: S) { const r = serializeCharacterLifeSave(s); expect(r.success, 'Fixture exports through real codec').toBe(true); if (!r.success) throw Error(r.error.message); return r.text; }
  15  | function imported(s: S): S { const r = deserializeCharacterLifeSave(bytes(s)); expect(r.success, 'Fixture imports through real codec').toBe(true); if (!r.success) throw Error(r.error.message); expect(r.state).toStrictEqual(s); return r.state; }
  16  | function act(s: S, type: string, fields: Record<string, unknown> = {}) { const r = executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields }); expect(r.success, `${type} setup succeeds${r.success ? '' : ': ' + r.error.code}`).toBe(true); if (!r.success) throw Error(r.error.message); return r; }
  17  | function fixture(count = 1, status: core.NpcStatus = 'servant'): S {
  18  |   let s = town(42); populate(s, Array<string>(count).fill('estate-2'));
  19  |   Object.assign(stock(s), { gold: 1000000, food: 1000000, wheat: 1000000, wood: 1000000, iron: 1000000 }); s.city.society!.stocksMilli = { stone: 1000000, wool: 1000000, cloth: 1000000, herbs: 1000000 };
  20  |   if (status === 'slave') { const g = core.generateNpc(42, 1, 'slave-market', 0); s.npcs[0] = g.npc; s.profiles[0] = g.profile; } else if (status === 'lifelong') s.npcs[0].household.status = 'lifelong';
  21  |   s.player.actions = { week: s.city.world.week, entries: [], pending: null };
  22  |   s.npcs.forEach((n, i) => { n.character.name = i === 0 ? 'Rhea' : 'Sela'; Object.assign(n.household, { home: 'estate-2', room: null, role: null, training: null, notice: null, obedience: 40 }); n.household.contract = n.household.status === 'servant' ? { weeksLeft: 100, wageMilli: 1000, unpaidWeeks: 0, stressHits: 0 } : null; n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } }; for (const k of core.REQUIRED_RELATIONSHIP) n.character.relationshipToPlayer[k] = 0; Object.assign(n.character.relationshipToPlayer, { affection: 60, attraction: 20, trust: 40 }); Object.assign(n.character.emotions, { shame: 0, jealousy: 0 }); Object.assign(n.life, { mind: 50, stress: 20, working: true, lust: 20, arousal: 0 }); n.life.history = { counters: {}, recent: [] }; n.interaction = core.createNpcInteraction(); n.postTileId = null; });
  23  |   s = act(s, 'BUILD', { tileId: 'service-1', typeId: 'tavern' }).next; s = act(s, 'SET_WORKERS', { tileId: 'service-1', workers: core.buildingWorkerCap('tavern', 1) }).next; npc(s).postTileId = 'field-1';
  24  |   s.city.society!.items.storage = [{ item: { id: 1, defId: 'common-ring' }, expiresWeek: s.city.world.week + 2 }]; s.city.society!.items.nextItemId = 2; return imported(s);
  25  | }
  26  | function pending(s = fixture(), action: 'date' | 'intimacy' = 'date', part: core.SexPart | null = null) { s.player.actions.entries = [{ seq: 0, action, npcId: npc(s).character.id, outcome: 'refused' }]; s.player.actions.pending = { seq: 0, npcId: npc(s).character.id, action, part }; return imported(s); }
  27  | function full(s: S) { s.player.actions.entries = Array.from({ length: 5 }, (_, seq) => ({ seq, action: 'talk' as const, npcId: npc(s).character.id, outcome: 'done' as const })); return imported(s); }
  28  | const actions = (page: Page) => characterWindow(page).getByRole('region', { name: 'Actions for Rhea', exact: true });
  29  | const sheet = (page: Page) => characterWindow(page).getByTestId('npc-sheet');
  30  | const notice = (page: Page, s: S) => sheet(page).getByRole('group', { name: 'Notice for ' + npc(s).character.name, exact: true });
  31  | async function open(page: Page, s: S, index = 0) { await page.goto('/?mode=world-life'); await importLife(page, imported(s)); await selectPerson(page, npc(s, index).character.id); await selectArea(page, 'Description'); await expect(sheet(page)).toBeVisible(); }
  32  | async function choose(page: Page, select: Locator, value: string) { await tabTo(page, select); const values = await select.locator('option').evaluateAll(nodes => nodes.map(n => (n as HTMLOptionElement).value)); expect(values.includes(value)).toBe(true); await page.keyboard.press('Home'); for (let i = 0; i < values.indexOf(value); i++) await page.keyboard.press('ArrowDown'); await page.keyboard.press('Tab'); await expect(select).toHaveValue(value); }
  33  | async function saved(page: Page, expected: S) { expect(await exportLife(page)).toStrictEqual(expected); }
  34  | async function capture(page: Page, info: TestInfo, width: number, name: string) { if (width === 1280) { const path = info.outputPath('npc-actions-' + name + '-1280.png'); await page.screenshot({ path, animations: 'disabled' }); await info.attach(name, { path, contentType: 'image/png' }); } }
  35  | async function measure(root: Locator) {
  36  |   return root.evaluate(element => {
  37  |     const rgb = (c: string) => (c.match(/[\d.]+/g) ?? []).map(Number);
  38  |     const lum = (v: number[]) => v.slice(0, 3).map(c => c / 255).map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4).reduce((a, c, i) => a + c * [0.2126, 0.7152, 0.0722][i], 0);
  39  |     const contrast = (a: string, b: string) => { const l = [lum(rgb(a)), lum(rgb(b))].sort((x, y) => y - x); return (l[0] + 0.05) / (l[1] + 0.05); };
  40  |     const bg = (n: Element | null): string => { for (let p = n; p; p = p.parentElement) { const c = getComputedStyle(p).backgroundColor; if (rgb(c)[3] !== 0) return c; } return 'rgb(255,255,255)'; };
  41  |     const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT), text = [];
  42  |     for (let n = walker.nextNode(); n; n = walker.nextNode()) { const p = n.parentElement, label = n.textContent?.trim(); if (!p || !label || p.closest('[hidden],[aria-hidden="true"]')) continue; const r = document.createRange(); r.selectNodeContents(n); const b = r.getBoundingClientRect(); if (b.width && b.height) text.push({ label, ratio: contrast(getComputedStyle(p).color, bg(p)) }); }
  43  |     const controls = [...element.querySelectorAll('button,select')].filter(n => n.getClientRects().length > 0).map(n => { const r = n.getBoundingClientRect(); return { label: n.textContent, width: r.width, height: r.height }; });
  44  |     const focused = document.activeElement!, css = getComputedStyle(focused); return { text, controls, focus: { outline: parseFloat(css.outlineWidth), ratio: contrast(css.outlineColor, bg(focused.parentElement)), hidden: !!focused.closest('[hidden],[aria-hidden="true"]') }, overflow: document.documentElement.scrollWidth > innerWidth };
  45  |   });
  46  | }
  47  | for (const width of [1280, 1600]) {
  48  |   test.describe('NPC actions at ' + width + 'px', () => {
  49  |     test.use({ viewport: { width, height: width === 1600 ? 1000 : 900 } });
  50  |     test('shows the Planning action counter and keyboard week tooltip at ' + width + 'px', async ({ page }) => { // E01
  51  |       const s = fixture(2); s.player.actions.entries = [{ seq: 0, action: 'talk', npcId: npc(s).character.id, outcome: 'done' }, { seq: 1, action: 'praise', npcId: npc(s, 1).character.id, outcome: 'done' }]; await open(page, imported(s));
  52  |       const counter = page.getByRole('button', { name: 'Actions 3/5', exact: true }); await expect(counter).toBeVisible(); await tabTo(page, counter); const tip = page.getByRole('tooltip');
  53  |       await expect(tip).toBeVisible(); await expect(tip.getByRole('listitem')).toHaveText(['Talk · Rhea · Done', 'Praise · Sela · Done']); await page.keyboard.press('Escape'); await expect(tip).toBeHidden(); await expect(counter).toBeFocused();
  54  |       await open(page, fixture()); await tabTo(page, page.getByRole('button', { name: 'Actions 5/5', exact: true })); await expect(page.getByRole('tooltip')).toHaveText('No actions used this week.');
  55  |     });
  56  |     test('exposes seven action controls with exact disabled descriptions at ' + width + 'px', async ({ page }) => { // E02
  57  |       const ready = fixture(); await open(page, ready); await expect(actions(page)).toBeVisible(); await expect(actions(page).locator('button[data-npc-action]')).toHaveText(actionNames);
  58  |       const cases: { s: S; names: string[]; reason: string }[] = [{ s: full(fixture()), names: actionNames, reason: 'No action points remain this week.' }];
  59  |       const noTavern = fixture(); noTavern.city.tiles.find(t => t.id === 'service-1')!.building = null; cases.push({ s: imported(noTavern), names: ['Date (1 action)'], reason: 'An operating Tavern is required for a Date.' });
  60  |       const noItem = fixture(); noItem.city.society!.items.storage = []; cases.push({ s: imported(noItem), names: ['Gift (1 action)'], reason: 'Select an item in storage.' });
  61  |       const noPost = fixture(); npc(noPost).postTileId = null; cases.push({ s: imported(noPost), names: ['Order rest (1 action)'], reason: 'This NPC has no city post.' });
  62  |       const resting = fixture(); npc(resting).interaction.orderedRest = true; cases.push({ s: imported(resting), names: ['Order rest (1 action)'], reason: 'This NPC is already resting this week.' });
  63  |       const locked = fixture(); npc(locked).interaction.consentLocked = true; cases.push({ s: imported(locked), names: ['Date (1 action)', 'Intimacy (1 action)'], reason: 'She refuses you until the week ends' });
  64  |       cases.push({ s: pending(), names: actionNames, reason: 'Answer the pending refusal first.' });
  65  |       for (const c of cases) { await open(page, c.s); for (const name of c.names) { const b = actions(page).getByRole('button', { name, exact: true }); await expect(b).toHaveAttribute('aria-disabled', 'true'); await expect(b).toHaveAccessibleDescription(c.reason); await keyActivate(page, b); await saved(page, c.s); await selectPerson(page, npc(c.s).character.id); await selectArea(page, 'Description'); } }
  66  |     });
  67  |     test('selects one stored Gift by instance and dispatches once at ' + width + 'px', async ({ page }) => { // E03
  68  |       const s = fixture(), items = s.city.society!.items; items.storage.push({ item: { id: 2, defId: 'common-ring' }, expiresWeek: s.city.world.week + 2 }); items.inventory = [{ id: 3, defId: 'common-ring' }]; items.nextItemId = 4;
  69  |       const state = imported(s); await open(page, state); await expect(actions(page)).toBeVisible(); await keyActivate(page, actions(page).getByRole('button', { name: 'Gift (1 action)', exact: true })); await expect(actions(page).getByRole('heading', { name: 'Choose a gift', exact: true })).toBeVisible();
  70  |       const picker = actions(page).getByLabel('Storage item', { exact: true }); await expect(picker.locator('option')).toHaveText(['Plain Ring · Common · Expires week 4', 'Plain Ring · Common · Expires week 4']); expect(await picker.locator('option').evaluateAll(nodes => nodes.map(n => (n as HTMLOptionElement).value))).toStrictEqual(['1', '2']);
  71  |       await choose(page, picker, '2'); await keyActivate(page, actions(page).getByRole('button', { name: 'Give gift (1 action)', exact: true })); const expected = act(state, 'NPC_ACTION', { npcId: npc(state).character.id, action: 'gift', itemId: 2 }).next; expect(expected.city.society!.items.storage.map(x => x.item.id)).toStrictEqual([1]); expect(core.actionPointsLeft(expected)).toBe(4); await saved(page, expected);
  72  |       await open(page, state); await keyActivate(page, actions(page).getByRole('button', { name: 'Gift (1 action)', exact: true })); await keyActivate(page, actions(page).getByRole('button', { name: 'Cancel gift', exact: true })); await saved(page, state);
  73  |     });
  74  |     test('lists all Intimacy parts and dispatches the selected part at ' + width + 'px', async ({ page }) => { // E04
  75  |       const s = fixture(); await open(page, s); await expect(actions(page)).toBeVisible();
> 76  |       const date = actions(page).locator('[data-consent-action="date"]'); await expect(date.getByRole('button', { name: 'Date (1 action)', exact: true })).toHaveAttribute('aria-disabled', 'false'); await expect(date.getByText('Tavern', { exact: true })).toBeVisible();
      |                                                                                                                                                                                                                                                               ^ Error: expect(locator).toBeVisible() failed
  77  |       await expect(actions(page).locator('[data-consent-action="date"] [data-consent-band]')).toHaveText('Likely'); await expect(actions(page).locator('[data-consent-action="date"] [data-consent-factors] li')).toHaveText(['affection', 'attraction', 'Lust']);
  78  |       await expect(actions(page).locator('[data-consent-action="intimacy"] [data-consent-band]')).toHaveText('Likely'); await expect(actions(page).locator('[data-consent-action="intimacy"] [data-consent-factors] li')).toHaveText(['affection', 'Intimacy', 'attraction']); expect(await actions(page).locator('[data-consent-action]').allTextContents()).toStrictEqual((await actions(page).locator('[data-consent-action]').allTextContents()).map(t => t.replace(/\d+%/g, '')));
  79  |       await keyActivate(page, actions(page).getByRole('button', { name: 'Intimacy (1 action)', exact: true })); await expect(actions(page).getByRole('heading', { name: 'Choose a part', exact: true })).toBeVisible(); const picker = actions(page).getByLabel('Intimacy part', { exact: true }); await expect(picker.locator('option')).toHaveText(partNames); expect(await picker.locator('option').evaluateAll(nodes => nodes.map(n => (n as HTMLOptionElement).value))).toStrictEqual(partIds);
  80  |       await choose(page, picker, 'mouth'); await keyActivate(page, actions(page).getByRole('button', { name: 'Continue (1 action)', exact: true })); await saved(page, act(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'intimacy', part: 'mouth' }).next);
  81  |     });
  82  |     test('accepts a saved refusal without refunding its point at ' + width + 'px', async ({ page }) => { // E05
  83  |       const s = pending(fixture(2)); await open(page, s, 1); await expect(characterWindow(page).getByText('She refuses.', { exact: true })).toBeVisible(); const card = characterWindow(page).getByRole('group', { name: 'Refusal from Rhea', exact: true });
  84  |       await expect(card.getByRole('button')).toHaveText(['Accept her answer', 'Force her']); await expect(card.locator('[data-force-band]')).toHaveText('Uncertain');
  85  |       await keyActivate(page, card.getByRole('button', { name: 'Accept her answer', exact: true })); const next = act(s, 'ANSWER_REFUSAL', { choice: 'accept' }).next; expect(next.player.actions.entries).toStrictEqual([{ seq: 0, action: 'date', npcId: npc(s).character.id, outcome: 'refusalAccepted' }]); expect(npc(next).character.relationshipToPlayer.trust).toBe(42); expect(next.player.actions.pending).toBe(null); await expect(page.getByRole('button', { name: 'Actions 4/5', exact: true })).toBeVisible(); await expect(card).toHaveCount(0); await saved(page, next);
  86  |     });
  87  |     test('keeps the same Force result after a checkpoint reload at ' + width + 'px', async ({ page }) => { // E06
  88  |       const s = pending(fixture(), 'intimacy', 'mouth'); await open(page, s); await expect(characterWindow(page).getByText('She refuses.', { exact: true })).toBeVisible();
  89  |       const checkpoint = await exportLife(page); expect(checkpoint).toStrictEqual(s); await importLife(page, checkpoint);
  90  |       const reloaded = await exportLife(page); expect(reloaded).toStrictEqual({ ...s, city: { ...s.city, revision: s.city.revision + 1 } });
  91  |       const uninterrupted = act(reloaded, 'ANSWER_REFUSAL', { choice: 'force' }).next, originalForce = act(s, 'ANSWER_REFUSAL', { choice: 'force' }).next;
  92  |       expect(uninterrupted.player.actions.entries).toStrictEqual(originalForce.player.actions.entries); expect(uninterrupted.player.actions.pending).toStrictEqual(originalForce.player.actions.pending); expect(npc(uninterrupted)).toStrictEqual(npc(originalForce));
  93  |       await selectPerson(page, npc(s).character.id); await selectArea(page, 'Description');
  94  |       const card = characterWindow(page).getByRole('group', { name: 'Refusal from Rhea', exact: true }); await expect(card.locator('[data-force-band]')).toHaveText('Uncertain'); await keyActivate(page, card.getByRole('button', { name: 'Force her', exact: true })); await saved(page, uninterrupted); expect(uninterrupted.player.actions.entries.length).toBe(1); expect(core.actionPointsLeft(uninterrupted)).toBe(4);
  95  |       for (const status of ['slave', 'servant', 'lifelong'] as const) { const state = pending(fixture(1, status)); await open(page, state); const choice = characterWindow(page).getByRole('group', { name: 'Refusal from Rhea', exact: true }).getByRole('button', { name: 'Force her', exact: true }); if (status === 'lifelong') await expect(choice).toHaveCount(0); else { await expect(choice).toBeVisible(); await expect(choice).toBeEnabled(); } }
  96  |       const locked = pending(); npc(locked).interaction.consentLocked = true; await open(page, imported(locked)); await expect(characterWindow(page).getByRole('button', { name: 'Force her', exact: true })).toHaveCount(0); await expect(characterWindow(page).getByText('She refuses you until the week ends', { exact: true })).toBeVisible();
  97  |     });
  98  |     test('answers request cards in roster sheet and Homes at ' + width + 'px', async ({ page }) => { // E07
  99  |       for (const [site, part] of [['roster', 'hand'], ['sheet', 'mouth'], ['homes', 'ass']] as const) {
  100 |         const s = fixture(); npc(s).household.notice = 'request'; await open(page, imported(s)); let group = notice(page, s);
  101 |         if (site === 'roster') group = page.getByRole('navigation', { name: 'Character roster', exact: true }).getByRole('group', { name: 'Notice for Rhea', exact: true });
  102 |         if (site === 'homes') { await go(page, 'city'); await keyActivate(page, page.getByTestId('trial-tile-estate-2')); group = page.getByRole('region', { name: 'Home residents', exact: true }).getByRole('group', { name: 'Notice for Rhea', exact: true }); }
  103 |         await expect(group.getByRole('button', { name: 'Accept (1 action)', exact: true })).toBeVisible(); await expect(group.getByRole('button', { name: 'Refuse', exact: true })).toBeVisible(); const select = group.getByLabel('Part', { exact: true }); await expect(select.locator('option')).toHaveText(partNames); expect(await select.locator('option').evaluateAll(nodes => nodes.map(n => (n as HTMLOptionElement).value))).toStrictEqual(partIds);
  104 |         const ids = await page.locator('[data-household-notice] [id]').evaluateAll(nodes => nodes.map(n => n.id)); const expectedNotices = { roster: 2, sheet: 2, homes: 3 }[site]; await expect(page.locator('[data-household-notice]')).toHaveCount(expectedNotices); expect(ids.length).toBe(expectedNotices); expect(new Set(ids).size).toBe(ids.length);
  105 |         await choose(page, select, part); await keyActivate(page, group.getByRole('button', { name: 'Accept (1 action)', exact: true })); const next = act(s, 'ANSWER_NOTICE', { npcId: npc(s).character.id, choice: 'accept', part }).next; expect(next.player.actions.entries).toStrictEqual([{ seq: 0, action: 'request', npcId: npc(s).character.id, outcome: 'done' }]); expect(core.actionPointsLeft(next)).toBe(4); expect(npc(next).household.notice).toBe(null); await saved(page, next);
  106 |       }
  107 |     });
  108 |     test('refuses a request for free and explains every blocked Accept at ' + width + 'px', async ({ page }) => { // E08
  109 |       const s = fixture(); npc(s).household.notice = 'request'; const state = imported(s); await open(page, state); await expect(notice(page, state).getByRole('button', { name: 'Refuse', exact: true })).toBeVisible(); await keyActivate(page, notice(page, state).getByRole('button', { name: 'Refuse', exact: true })); const declined = act(state, 'ANSWER_NOTICE', { npcId: npc(state).character.id, choice: 'decline' }).next; expect(npc(declined).character.relationshipToPlayer.affection).toBe(57); expect(declined.player.actions.entries).toStrictEqual([]); expect(npc(declined).household.notice).toBe(null); await saved(page, declined);
  110 |       const cases: { s: S; index: number; reason: string; refuseEnabled: boolean }[] = [];
  111 |       const noPoints = full(fixture()); npc(noPoints).household.notice = 'request'; cases.push({ s: imported(noPoints), index: 0, reason: 'No action points remain this week.', refuseEnabled: true });
  112 |       const locked = fixture(); npc(locked).household.notice = 'request'; npc(locked).interaction.consentLocked = true; cases.push({ s: imported(locked), index: 0, reason: 'She refuses you until the week ends', refuseEnabled: true });
  113 |       for (const index of [0, 1]) { const p = pending(fixture(2)); npc(p, index).household.notice = 'request'; cases.push({ s: imported(p), index, reason: 'Answer the pending refusal first.', refuseEnabled: index === 1 }); }
  114 |       for (const c of cases) { await open(page, c.s, c.index); const group = sheet(page).getByRole('group', { name: 'Notice for ' + npc(c.s, c.index).character.name, exact: true }), accept = group.getByRole('button', { name: 'Accept (1 action)', exact: true }), refuse = group.getByRole('button', { name: 'Refuse', exact: true }); const blockedPart = group.getByLabel('Part', { exact: true }); await expect(blockedPart).toHaveAttribute('aria-disabled', 'true'); await expect(blockedPart).toBeEnabled(); await expect(blockedPart).toHaveAccessibleDescription(c.reason); await tabTo(page, blockedPart); await expect(blockedPart).toBeFocused(); const previousPart = await blockedPart.inputValue(); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Tab'); await expect(blockedPart).toHaveValue(previousPart); await expect(accept).toHaveAttribute('aria-disabled', 'true'); await expect(accept).toHaveAccessibleDescription(c.reason); await keyActivate(page, accept); await saved(page, c.s); await selectPerson(page, npc(c.s, c.index).character.id); await selectArea(page, 'Description'); if (c.refuseEnabled) { await expect(refuse).toBeEnabled(); await keyActivate(page, refuse); await saved(page, act(c.s, 'ANSWER_NOTICE', { npcId: npc(c.s, c.index).character.id, choice: 'decline' }).next); } else { await expect(refuse).toHaveAttribute('aria-disabled', 'true'); await expect(refuse).toHaveAccessibleDescription(c.reason); await keyActivate(page, refuse); await saved(page, c.s); } }
  115 |       const opening = fixture(); npc(opening).household.notice = 'request'; npc(opening).life.arousal = 90; const r = act(imported(opening), 'END_WEEK', { expectedWeek: opening.city.world.week }); expect(core.isLiveCharacterLifeSessionState(r.next)).toBe(true); await open(page, opening); await keyActivate(page, page.getByTestId('life-end-week')); await selectPerson(page, npc(opening).character.id); await selectArea(page, 'Description'); for (const name of ['Accept (1 action)', 'Refuse']) { const b = notice(page, opening).getByRole('button', { name, exact: true }); await expect(b).toHaveAttribute('aria-disabled', 'true'); await expect(b).toHaveAccessibleDescription('Plan next week to answer notices.'); }
  116 |       const reportPart = notice(page, opening).getByLabel('Part', { exact: true }); await expect(reportPart).toHaveAttribute('aria-disabled', 'true'); await expect(reportPart).toBeEnabled(); await expect(reportPart).toHaveAccessibleDescription('Plan next week to answer notices.'); await tabTo(page, reportPart); await expect(reportPart).toBeFocused();
  117 |     });
  118 |     test('shows jealousy bands and exact weeks without attention at ' + width + 'px', async ({ page }) => { // E09
  119 |       for (const [value, band] of [[45, 'Moderate'], [70, 'High'], [0, 'Low']] as const) { const s = fixture(); npc(s).character.emotions.jealousy = value; npc(s).interaction.weeksNeglected = 3; await open(page, imported(s)); const profile = sheet(page).getByRole('tabpanel', { name: 'Profile', exact: true }); const row = profile.locator(':scope > dl > div').filter({ has: page.getByText('Jealousy', { exact: true }) }); await expect(row.locator('dd')).toHaveText(value + ' · ' + band); await expect(profile.getByText('Weeks without your attention: 3', { exact: true })).toBeVisible(); await expect(sheet(page).getByRole('tablist', { name: 'NPC sheet', exact: true }).getByRole('tab')).toHaveText(['Profile', 'Skills', '18+', 'History']); }
  120 |     });
  121 |     test('does not steal focus when a held NPC sheet load finishes at ' + width + 'px', async ({ page }) => { // E10
  122 |       for (const result of ['success', 'failure'] as const) {
  123 |         let release!: () => void, requested!: () => void; const held = new Promise<void>(resolve => { release = resolve; }), seen = new Promise<void>(resolve => { requested = resolve; });
  124 |         await page.route('**/assets/NpcSheet-*.js', async route => { requested(); await held; if (result === 'success') await route.continue(); else await route.abort(); });
  125 |         try { const s = fixture(); await page.goto('/?mode=world-life'); await importLife(page, s); await go(page, 'characters'); await keyActivate(page, charactersView(page).getByTestId('character-' + npc(s).character.id)); await seen; await page.getByTestId('life-shell').locator('aside p').first().click(); expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true); release(); if (result === 'success') { await expect(sheet(page)).toBeVisible(); expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true); await expect(actions(page)).toBeVisible(); } else { await expect(characterWindow(page).getByText('Could not load this panel.', { exact: true })).toBeVisible(); expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true); } expect(await characterWindow(page).getByRole('heading').evaluateAll(nodes => nodes.some(n => n === document.activeElement))).toBe(false); } finally { release(); await page.unroute('**/assets/NpcSheet-*.js'); }
  126 |       }
  127 |     });
  128 |     test('renders household interactions grouped with opening NPC names at ' + width + 'px', async ({ page }) => { // E11
  129 |       const s = fixture(2); s.player.actions.entries = [{ seq: 0, action: 'talk', npcId: npc(s).character.id, outcome: 'done' }, { seq: 1, action: 'date', npcId: npc(s, 1).character.id, outcome: 'refusalAccepted' }]; npc(s).life.arousal = 90;
  130 |       const state = imported(s), r = act(state, 'END_WEEK', { expectedWeek: state.city.world.week }); expect(core.isLiveCharacterLifeSessionState(r.next)).toBe(true); await open(page, state); await keyActivate(page, page.getByTestId('life-end-week'));
  131 |       const section = page.getByRole('region', { name: 'With your household', exact: true }); await expect(section.getByRole('heading', { name: 'With your household', exact: true })).toBeVisible(); await expect(section.getByRole('heading', { level: 4 })).toHaveText(['Rhea', 'Sela']);
  132 |       expect(await section.locator('[data-npc-id]').evaluateAll(nodes => nodes.map(n => n.getAttribute('data-npc-id')))).toStrictEqual([npc(s).character.id, npc(s, 1).character.id].sort());
  133 |       await expect(section.locator('[data-npc-id]').nth(0).getByRole('listitem')).toHaveText(['Talk · Done', 'Request made']); await expect(section.locator('[data-npc-id]').nth(1).getByRole('listitem')).toHaveText(['Date · Refusal accepted']); await expect(section.getByText('Training · Done', { exact: true })).toHaveCount(0);
  134 |       const solo = fixture(); solo.player.actions.entries = [{ seq: 0, action: 'talk', npcId: npc(solo).character.id, outcome: 'done' }]; const only = act(imported(solo), 'END_WEEK', { expectedWeek: solo.city.world.week }); expect(only.report!.npcLife).toBe(undefined); await open(page, solo); await keyActivate(page, page.getByTestId('life-end-week')); await expect(section.getByRole('heading', { level: 4 })).toHaveText(['Rhea']); await expect(section.getByRole('listitem')).toHaveText(['Talk · Done']);
  135 |     });
  136 |     test('keeps keyboard focus visible and captures the three action surfaces at ' + width + 'px', async ({ page }, info) => { // E12
  137 |       const s = fixture(), metrics = []; await open(page, s); await expect(actions(page)).toBeVisible();
  138 |       const audit = async (root: Locator) => { const m = await measure(root); metrics.push(m); await expect(page.locator(':focus')).toBeInViewport({ ratio: 1 }); expect(m.overflow).toBe(false); expect(m.focus.hidden).toBe(false); expect(m.focus.outline).toBeGreaterThanOrEqual(3); expect(m.focus.ratio).toBeGreaterThanOrEqual(3); for (const text of m.text) expect(text.ratio, text.label).toBeGreaterThanOrEqual(4.5); for (const control of m.controls) { expect(control.width, control.label ?? '').toBeGreaterThanOrEqual(44); expect(control.height, control.label ?? '').toBeGreaterThanOrEqual(44); } };
  139 |       for (const name of actionNames) { await tabTo(page, actions(page).getByRole('button', { name, exact: true })); await audit(actions(page)); }
  140 |       await capture(page, info, width, 'panel'); await keyActivate(page, actions(page).getByRole('button', { name: 'Gift (1 action)', exact: true }));
  141 |       const gift = actions(page).getByRole('group', { name: 'Choose a gift', exact: true }); for (const control of [gift.getByLabel('Storage item', { exact: true }), gift.getByRole('button', { name: 'Give gift (1 action)', exact: true }), gift.getByRole('button', { name: 'Cancel gift', exact: true })]) { await tabTo(page, control); await audit(gift); }
  142 |       await choose(page, actions(page).getByLabel('Storage item', { exact: true }), '1'); await keyActivate(page, actions(page).getByRole('button', { name: 'Cancel gift', exact: true }));
  143 |       await keyActivate(page, actions(page).getByRole('button', { name: 'Intimacy (1 action)', exact: true }));
  144 |       const intimacy = actions(page).getByRole('group', { name: 'Choose a part', exact: true }); for (const control of [intimacy.getByLabel('Intimacy part', { exact: true }), intimacy.getByRole('button', { name: 'Continue (1 action)', exact: true }), intimacy.getByRole('button', { name: 'Cancel intimacy', exact: true })]) { await tabTo(page, control); await audit(intimacy); }
  145 |       await choose(page, actions(page).getByLabel('Intimacy part', { exact: true }), 'mouth'); await keyActivate(page, actions(page).getByRole('button', { name: 'Cancel intimacy', exact: true })); await saved(page, s);
  146 |       await open(page, pending()); const card = characterWindow(page).getByRole('group', { name: 'Refusal from Rhea', exact: true }); for (const name of ['Accept her answer', 'Force her']) { await tabTo(page, card.getByRole('button', { name, exact: true })); await audit(card); } await capture(page, info, width, 'refusal');
  147 |       const requested = fixture(); npc(requested).household.notice = 'request'; await open(page, imported(requested)); const group = notice(page, requested); const requestPart = group.getByLabel('Part', { exact: true }); await choose(page, requestPart, 'hand'); await tabTo(page, requestPart); await audit(group); for (const name of ['Accept (1 action)', 'Refuse']) { await tabTo(page, group.getByRole('button', { name, exact: true })); await audit(group); } await capture(page, info, width, 'request');
  148 |       const path = info.outputPath('npc-actions-accessibility-' + width + '.json'); await writeFile(path, JSON.stringify(metrics, null, 2) + '\n', 'utf8'); await info.attach('npc-actions-accessibility', { path, contentType: 'application/json' });
  149 |     });
  150 |   });
  151 | }
  152 | 
```