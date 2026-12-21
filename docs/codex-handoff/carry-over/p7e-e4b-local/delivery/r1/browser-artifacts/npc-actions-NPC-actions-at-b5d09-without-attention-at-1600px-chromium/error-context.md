# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: npc-actions.spec.ts >> NPC actions at 1600px >> shows jealousy bands and exact weeks without attention at 1600px
- Location: tests\e2e\npc-actions.spec.ts:118:5

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByRole('tablist', { name: 'NPC sheet', exact: true }).getByRole('tab')
Timeout: 5000ms
- Expected  - 1
+ Received  + 0

  Array [
    "Profile",
    "Skills",
    "18+",
    "Relationship",
-   "Body history",
    "History",
  ]

Call log:
  - Expect "toHaveText" locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByRole('tablist', { name: 'NPC sheet', exact: true }).getByRole('tab') with timeout 5000ms
  - waiting for locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByRole('tablist', { name: 'NPC sheet', exact: true }).getByRole('tab')
    14 × locator resolved to 5 elements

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
          - generic [ref=e13]: Gold 996
          - generic [ref=e14]: Money 0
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
        - button "Rhea · Manager — Farm (field-1)" [pressed] [ref=e36] [cursor=pointer]
      - region "Character window" [ref=e37]:
        - generic [ref=e38]:
          - heading "Rhea" [level=3] [ref=e39]
          - paragraph [ref=e40]: Manager — Farm (field-1)
          - button "Previous" [ref=e41] [cursor=pointer]
          - button "Next" [disabled] [ref=e42]
        - generic [ref=e43]:
          - group "Full-body character display" [ref=e44]:
            - paragraph [ref=e45]: Character artwork unavailable.
          - tablist "Rhea profile" [ref=e46]:
            - tab "Description" [active] [selected] [ref=e47] [cursor=pointer]
            - tab "Inventory" [ref=e48] [cursor=pointer]
            - tab "Work" [ref=e49] [cursor=pointer]
            - tab "Relations" [ref=e50] [cursor=pointer]
          - tabpanel "Description" [ref=e51]:
            - generic [ref=e52]:
              - tablist "NPC sheet" [ref=e53]:
                - tab "Profile" [selected] [ref=e54] [cursor=pointer]
                - tab "Skills" [ref=e55] [cursor=pointer]
                - tab "18+" [ref=e56] [cursor=pointer]
                - tab "Relationship" [ref=e57] [cursor=pointer]
                - tab "History" [ref=e58] [cursor=pointer]
              - tabpanel "Profile" [ref=e59]:
                - generic [ref=e60]:
                  - generic [ref=e61]:
                    - term [ref=e62]: Life origin
                    - definition [ref=e63]: Frontier
                  - generic [ref=e64]:
                    - term [ref=e65]: Hobbies
                    - definition [ref=e66]: Gardening · Board Games
                  - generic [ref=e67]:
                    - term [ref=e68]: Affection
                    - definition [ref=e69]: "60"
                  - generic [ref=e70]:
                    - term [ref=e71]: Jealousy
                    - definition [ref=e72]: 45 · Moderate
                  - generic [ref=e73]:
                    - term [ref=e74]: Status
                    - definition [ref=e75]: Servant
                  - generic [ref=e76]:
                    - term [ref=e77]: Home
                    - definition [ref=e78]: Retainers' Hall (estate-2)
                  - generic [ref=e79]:
                    - term [ref=e80]: Weeks left
                    - definition [ref=e81]: "100"
                  - generic [ref=e82]:
                    - term [ref=e83]: Weekly wage
                    - definition [ref=e84]: 1 Gold
                  - generic [ref=e85]:
                    - term [ref=e86]: Obedience
                    - definition [ref=e87]: 40 · Willful lover
                  - generic [ref=e88]:
                    - term [ref=e89]: Preference
                    - definition [ref=e90]: Privacy · 0
                  - generic [ref=e91]:
                    - term [ref=e92]: Flaw
                    - definition [ref=e93]: Impatient · 0
                - paragraph [ref=e94]: "Weeks without your attention: 3"
                - region "Bonds for Rhea" [ref=e95]:
                  - paragraph [ref=e96]: "Bond arc: Retainer — Not started (0/5) · Road: None"
                  - paragraph [ref=e97]: "Next: familiarity 20; 1 more week"
                  - heading "Bonds" [level=4] [ref=e98]
                  - paragraph [ref=e99]: No bonds yet.
                - paragraph [ref=e100]:
                  - strong [ref=e101]: Rhea · 34 · Worker from Northreach · average height, average build · light olive skin · shoulder-length brown hair · green eyes · attractive · steady learner · friendly
                - paragraph [ref=e102]: Rhea, 34, grew up on the frontier in Northreach. She is of average height with an average build, light olive skin and shoulder-length brown hair. Her oval face has high cheekbones; she wears a wide-brimmed hat and work clothes. She is attractive, a steady learner and friendly toward most people. Trained as a worker, she currently manages the Farm.
                - heading "Identity and appearance" [level=4] [ref=e103]
                - paragraph [ref=e104]: "Age 34 · Mature · Background: worker · common · contract bound"
                - generic [ref=e105]:
                  - generic [ref=e106]:
                    - term [ref=e107]: Name
                    - definition [ref=e108]: Rhea
                  - generic [ref=e109]:
                    - term [ref=e110]: Age
                    - definition [ref=e111]: "34"
                  - generic [ref=e112]:
                    - term [ref=e113]: Profession
                    - definition [ref=e114]: Worker
                  - generic [ref=e115]:
                    - term [ref=e116]: Current post
                    - definition [ref=e117]: Farm
                  - generic [ref=e118]:
                    - term [ref=e119]: Birthplace
                    - definition [ref=e120]: Kestrel Ford
                  - generic [ref=e121]:
                    - term [ref=e122]: Origin
                    - definition [ref=e123]: Northreach (frontier)
                  - generic [ref=e124]:
                    - term [ref=e125]: Current location
                    - definition [ref=e126]: Haven
                  - generic [ref=e127]:
                    - term [ref=e128]: Height
                    - definition [ref=e129]: 168 cm
                  - generic [ref=e130]:
                    - term [ref=e131]: Weight
                    - definition [ref=e132]: 55 kg
                  - generic [ref=e133]:
                    - term [ref=e134]: Build
                    - definition [ref=e135]: average
                  - generic [ref=e136]:
                    - term [ref=e137]: Skin
                    - definition [ref=e138]: light olive
                  - generic [ref=e139]:
                    - term [ref=e140]: Hair
                    - definition [ref=e141]: shoulder-length brown
                  - generic [ref=e142]:
                    - term [ref=e143]: Eyes
                    - definition [ref=e144]: green
                  - generic [ref=e145]:
                    - term [ref=e146]: Face
                    - definition [ref=e147]: oval, high cheekbones
                  - generic [ref=e148]:
                    - term [ref=e149]: Measurements
                    - definition [ref=e150]: Unknown
                  - generic [ref=e151]:
                    - term [ref=e152]: Attractiveness
                    - definition [ref=e153]: 62 (attractive)
                  - generic [ref=e154]:
                    - term [ref=e155]: Learning Aptitude
                    - definition [ref=e156]: 33 (steady learner)
                  - generic [ref=e157]:
                    - term [ref=e158]: Warmth
                    - definition [ref=e159]: 61 (friendly)
                  - generic [ref=e160]:
                    - term [ref=e161]: Steady Hands
                    - definition [ref=e162]: "Calm, precise hands. Intended: better medical work. (effect not active yet)"
                - group [ref=e163]:
                  - generic "Attributes" [ref=e164] [cursor=pointer]
                - group [ref=e165]:
                  - generic "Private (adult)" [ref=e166] [cursor=pointer]
              - region "Actions for Rhea" [ref=e167]:
                - heading "Actions" [level=4] [ref=e168]
                - paragraph [ref=e169]: Actions 5/5
                - generic [ref=e170]:
                  - button "Talk (1 action)" [ref=e172] [cursor=pointer]
                  - button "Gift (1 action)" [ref=e174] [cursor=pointer]
                  - generic [ref=e175]:
                    - button "Date (1 action)" [ref=e176] [cursor=pointer]
                    - paragraph [ref=e177]: Tavern
                    - paragraph [ref=e178]: Uncertain
                    - list [ref=e179]:
                      - listitem [ref=e180]: affection
                      - listitem [ref=e181]: jealousy
                      - listitem [ref=e182]: attraction
                  - generic [ref=e183]:
                    - button "Intimacy (1 action)" [ref=e184] [cursor=pointer]
                    - paragraph [ref=e185]: Uncertain
                    - list [ref=e186]:
                      - listitem [ref=e187]: affection
                      - listitem [ref=e188]: jealousy
                      - listitem [ref=e189]: Intimacy
                  - button "Praise (1 action)" [ref=e191] [cursor=pointer]
                  - button "Discipline (1 action)" [ref=e193] [cursor=pointer]
                  - button "Order rest (1 action)" [ref=e195] [cursor=pointer]
```

# Test source

```ts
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
  76  |       const date = actions(page).locator('[data-consent-action="date"]'); await expect(date.getByRole('button', { name: 'Date (1 action)', exact: true })).toHaveAttribute('aria-disabled', 'false'); await expect(date.getByText('Tavern', { exact: true })).toBeVisible();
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
  114 |       for (const c of cases) { await open(page, c.s, c.index); const group = sheet(page).getByRole('group', { name: 'Notice for ' + npc(c.s, c.index).character.name, exact: true }), accept = group.getByRole('button', { name: 'Accept (1 action)', exact: true }), refuse = group.getByRole('button', { name: 'Refuse', exact: true }); const blockedPart = group.getByLabel('Part', { exact: true }); await expect(blockedPart).toHaveAttribute('aria-disabled', 'true'); expect(await blockedPart.evaluate(n => (n as HTMLSelectElement).disabled)).toBe(false); await expect(blockedPart).toHaveAccessibleDescription(c.reason); await tabTo(page, blockedPart); await expect(blockedPart).toBeFocused(); const previousPart = await blockedPart.inputValue(); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Tab'); await expect(blockedPart).toHaveValue(previousPart); await expect(accept).toHaveAttribute('aria-disabled', 'true'); await expect(accept).toHaveAccessibleDescription(c.reason); await keyActivate(page, accept); await saved(page, c.s); await selectPerson(page, npc(c.s, c.index).character.id); await selectArea(page, 'Description'); if (c.refuseEnabled) { await expect(refuse).toBeEnabled(); await keyActivate(page, refuse); await saved(page, act(c.s, 'ANSWER_NOTICE', { npcId: npc(c.s, c.index).character.id, choice: 'decline' }).next); } else { await expect(refuse).toHaveAttribute('aria-disabled', 'true'); await expect(refuse).toHaveAccessibleDescription(c.reason); await keyActivate(page, refuse); await saved(page, c.s); } }
  115 |       const opening = fixture(); npc(opening).household.notice = 'request'; npc(opening).life.arousal = 90; const r = act(imported(opening), 'END_WEEK', { expectedWeek: opening.city.world.week }); expect(core.isLiveCharacterLifeSessionState(r.next)).toBe(true); await open(page, opening); await keyActivate(page, page.getByTestId('life-end-week')); await selectPerson(page, npc(opening).character.id); await selectArea(page, 'Description'); for (const name of ['Accept (1 action)', 'Refuse']) { const b = notice(page, opening).getByRole('button', { name, exact: true }); await expect(b).toHaveAttribute('aria-disabled', 'true'); await expect(b).toHaveAccessibleDescription('Plan next week to answer notices.'); }
  116 |       const reportPart = notice(page, opening).getByLabel('Part', { exact: true }); await expect(reportPart).toHaveAttribute('aria-disabled', 'true'); expect(await reportPart.evaluate(n => (n as HTMLSelectElement).disabled)).toBe(false); await expect(reportPart).toHaveAccessibleDescription('Plan next week to answer notices.'); await tabTo(page, reportPart); await expect(reportPart).toBeFocused();
  117 |     });
  118 |     test('shows jealousy bands and exact weeks without attention at ' + width + 'px', async ({ page }) => { // E09
> 119 |       for (const [value, band] of [[45, 'Moderate'], [70, 'High'], [0, 'Low']] as const) { const s = fixture(); npc(s).character.emotions.jealousy = value; npc(s).interaction.weeksNeglected = 3; await open(page, imported(s)); const profile = sheet(page).getByRole('tabpanel', { name: 'Profile', exact: true }); const row = profile.locator(':scope > dl > div').filter({ has: page.getByText('Jealousy', { exact: true }) }); await expect(row.locator('dd')).toHaveText(value + ' · ' + band); await expect(profile.getByText('Weeks without your attention: 3', { exact: true })).toBeVisible(); await expect(sheet(page).getByRole('tablist', { name: 'NPC sheet', exact: true }).getByRole('tab')).toHaveText(['Profile', 'Skills', '18+', 'Relationship', 'Body history', 'History']); }
      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                ^ Error: expect(locator).toHaveText(expected) failed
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
  133 |       await expect(section.locator('[data-npc-id]').nth(0).getByRole('listitem')).toHaveText(['Talk · Done', 'Request made', 'Wanted you: ' + r.next.npcs[0].intent!.factors.join(', ') + '.']); await expect(section.locator('[data-npc-id]').nth(1).getByRole('listitem')).toHaveText(['Date · Refusal accepted', 'Pursued a hobby — ' + core.NPC_HOBBIES[r.next.npcs[1].intent!.hobby!].name + ': ' + r.next.npcs[1].intent!.factors.join(', ') + '.']); await expect(section.getByText('Training · Done', { exact: true })).toHaveCount(0);
  134 |       const solo = fixture(); solo.player.actions.entries = [{ seq: 0, action: 'talk', npcId: npc(solo).character.id, outcome: 'done' }]; const only = act(imported(solo), 'END_WEEK', { expectedWeek: solo.city.world.week }); expect(only.report!.npcLife).toBe(undefined); await open(page, solo); await keyActivate(page, page.getByTestId('life-end-week')); await expect(section.getByRole('heading', { level: 4 })).toHaveText(['Rhea']); await expect(section.getByRole('listitem')).toHaveText(['Talk · Done', 'Pursued a hobby — ' + core.NPC_HOBBIES[only.next.npcs[0].intent!.hobby!].name + ': ' + only.next.npcs[0].intent!.factors.join(', ') + '.']);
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