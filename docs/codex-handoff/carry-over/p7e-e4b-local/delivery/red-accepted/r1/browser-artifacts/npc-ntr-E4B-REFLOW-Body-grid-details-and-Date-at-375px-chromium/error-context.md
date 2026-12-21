# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: npc-ntr.spec.ts >> E4B_REFLOW Body grid details and Date at 375px
- Location: tests\e2e\npc-ntr.spec.ts:285:33

# Error details

```
Error: E4B_TARGET: Body history tab is available

expect(locator).toBeVisible() failed

Locator: locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByRole('tab', { name: 'Body history', exact: true })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - E4B_TARGET: Body history tab is available locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByRole('tab', { name: 'Body history', exact: true }) with timeout 5000ms
  - waiting for locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByRole('tab', { name: 'Body history', exact: true })

```

```yaml
- main:
  - complementary "Life status and navigation":
    - navigation "Main":
      - heading "Character Life" [level=1]
      - paragraph: Week 2 · Year 1 · Planning
      - button "Actions 5/5"
      - paragraph: Health 100 / 100 · Regen +1/week
      - text: Gold 1,000 Money 10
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
      - button "WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW · Unassigned" [pressed]
    - region "Character window":
      - heading "WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW" [level=3]
      - paragraph: Unassigned
      - button "Previous"
      - button "Next" [disabled]
      - group "Full-body character display":
        - paragraph: Character artwork unavailable.
      - tablist "WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW profile":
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
          - region "Bonds for WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW":
            - paragraph: "Bond arc: Retainer — Not started (0/5) · Road: None"
            - paragraph: "Next: familiarity 20; 1 more week"
            - heading "Bonds" [level=4]
            - paragraph: No bonds yet.
          - paragraph:
            - strong: WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW · 34 · Worker from Northreach · average height, average build · light olive skin · shoulder-length brown hair · green eyes · attractive · steady learner · friendly
          - paragraph: WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW, 34, grew up on the frontier in Northreach. She is of average height with an average build, light olive skin and shoulder-length brown hair. Her oval face has high cheekbones; she wears plain practical clothes. She is attractive, a steady learner and friendly toward most people. Trained as a worker, she currently holds no post.
          - heading "Identity and appearance" [level=4]
          - paragraph: "Age 34 · Mature · Background: worker · common · contract bound"
          - term: Name
          - definition: WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW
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
        - region "Actions for WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW":
          - heading "Actions" [level=4]
          - paragraph: Actions 5/5
          - button "Talk (1 action)"
          - button "Gift (1 action)" [disabled]
          - paragraph: Select an item in storage.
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
  66  |   await tabTo(page, ntrSheet(page).getByRole('tab', { selected: true }));
  67  |   await page.keyboard.press('Home');
  68  |   for (let i = 0; i < 3; i++) await page.keyboard.press('ArrowRight');
  69  |   await expect(tab).toBeFocused(); await page.keyboard.press('Enter');
  70  |   await expect(tab).toHaveAttribute('aria-selected', 'true'); await expect(relationship(page)).toBeVisible();
  71  |   return relationship(page);
  72  | }
  73  | export async function ntrScreenshot(page: Page, info: TestInfo, width: number, name: string) {
  74  |   if (width !== 1280) return;
  75  |   const file = info.outputPath('npc-ntr-' + name + '-1280.png');
  76  |   await relationship(page).screenshot({ path: file, animations: 'disabled' });
  77  |   await info.attach(name, { path: file, contentType: 'image/png' });
  78  | }
  79  | export async function auditNtrControls(page: Page, inspect: (root: Locator) => Promise<void>) {
  80  |   const s = await openNtr(page); await openRelationship(page);
  81  |   await expect(ntrSheet(page).getByRole('tab', { name: 'Relationship', exact: true })).toBeFocused();
  82  |   await inspect(ntrSheet(page));
  83  |   for (const name of ['Intervene (1 action)', 'Peek (1 action)', 'Plead', 'Allow from now', 'Boundaries', 'Let her go']) {
  84  |     await tabTo(page, relationship(page).getByRole('button', { name, exact: true })); await inspect(ntrSheet(page));
  85  |   }
  86  |   await keyActivate(page, relationship(page).getByRole('button', { name: 'Boundaries', exact: true }));
  87  |   const table = boundaryTable(page); await expect(table.getByRole('button')).toHaveCount(8);
  88  |   for (const button of await table.getByRole('button').all()) { await tabTo(page, button); await inspect(ntrSheet(page)); }
  89  |   const back = relationship(page).getByRole('button', { name: 'Back to Relationship', exact: true });
  90  |   await tabTo(page, back); await expect(back).toBeFocused(); await inspect(ntrSheet(page));
  91  |   await keyActivate(page, back);
  92  |   const opener = relationship(page).getByRole('button', { name: 'Let her go', exact: true });
  93  |   await keyActivate(page, opener);
  94  |   const dialog = page.getByRole('dialog', { name: 'Let her go?', exact: true });
  95  |   await expect(dialog).toBeVisible();
  96  |   for (const name of ['Cancel', 'Confirm let go']) { await tabTo(page, dialog.getByRole('button', { name, exact: true })); await inspect(dialog); }
  97  |   await page.keyboard.press('Escape'); await expect(dialog).toBeHidden(); await expect(opener).toBeFocused();
  98  |   expect(await exportLife(page)).toStrictEqual(s);
  99  |   const input = ntrFixture();
  100 |   input.player.actions.entries = Array.from({ length: 5 }, (_, seq) => ({ seq, npcId: input.npcs[0].character.id, action: 'talk' as const, outcome: 'done' as const }));
  101 |   input.npcs[0].household.notice = 'request';
  102 |   const blocked = ntrCodec(input);
  103 |   await openNtr(page, blocked); await openRelationship(page);
  104 |   await expect(ntrSheet(page).getByRole('tab', { name: 'Relationship', exact: true })).toBeFocused();
  105 |   await inspect(ntrSheet(page));
  106 |   const blockedReasons: Record<string, string> = {
  107 |     'Intervene (1 action)': 'No action points remain this week.',
  108 |     'Peek (1 action)': 'No action points remain this week.',
  109 |     'Allow from now': 'Answer the pending refusal or notice first.',
  110 |     'Boundaries': 'Answer the pending refusal or notice first.',
  111 |   };
  112 |   for (const name of ['Intervene (1 action)', 'Peek (1 action)', 'Plead', 'Allow from now', 'Boundaries', 'Let her go']) {
  113 |     const button = relationship(page).getByRole('button', { name, exact: true });
  114 |     await expect(button).toHaveAttribute('aria-disabled', blockedReasons[name] ? 'true' : 'false');
  115 |     if (blockedReasons[name]) await expect(button).toHaveAccessibleDescription(blockedReasons[name]);
  116 |     await tabTo(page, button); await inspect(ntrSheet(page));
  117 |   }
  118 |   expect(await exportLife(page)).toStrictEqual(blocked);
  119 | }
  120 | export async function ntrMetrics(page: Page, root: Locator, info: TestInfo) {
  121 |   const value = await root.evaluate(element => {
  122 |     const focused = document.activeElement!, rect = focused.getBoundingClientRect(), css = getComputedStyle(focused);
  123 |     return { width: innerWidth, document: document.documentElement.scrollWidth, scroll: element.scrollWidth, client: element.clientWidth,
  124 |       outline: parseFloat(css.outlineWidth), offset: parseFloat(css.outlineOffset),
  125 |       hidden: !!focused.closest('[hidden],[aria-hidden="true"]'), rect: { left: rect.left, right: rect.right, width: rect.width, height: rect.height } };
  126 |   });
  127 |   expect(value.document).toBeLessThanOrEqual(value.width); expect(value.scroll).toBeLessThanOrEqual(value.client);
  128 |   expect(value.hidden).toBe(false); expect(value.outline).toBeGreaterThanOrEqual(3);
  129 |   expect(value.rect.left - value.outline - value.offset).toBeGreaterThanOrEqual(0);
  130 |   expect(value.rect.right + value.outline + value.offset).toBeLessThanOrEqual(value.width);
  131 |   expect(value.rect.width).toBeGreaterThanOrEqual(44); expect(value.rect.height).toBeGreaterThanOrEqual(44);
  132 |   const file = info.outputPath('npc-ntr-focus.json'); await writeFile(file, JSON.stringify(value, null, 2));
  133 |   await info.attach('focus', { path: file, contentType: 'application/json' });
  134 | }
  135 | // GREEN r1 test precondition: exportLife() leaves the Session view open, so steps after an export return to her Relationship tab.
  136 | export async function ntrReturn(page: Page, id: string) {
  137 |   await selectPerson(page, id); await selectArea(page, 'Description'); return openRelationship(page);
  138 | }
  139 | export async function endNtrWeek(page: Page) {
  140 |   await go(page, 'city'); await keyActivate(page, page.getByTestId('life-end-week'));
  141 |   await expect(page.getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();
  142 | }
  143 | 
  144 | export const bodyPanel = (page: Page) => ntrSheet(page).getByRole('tabpanel', { name: 'Body history', exact: true });
  145 | export const bodyPartNames = ['Hand', 'Mouth', 'Breast', 'Vagina', 'Ass'] as const;
  146 | export function ntrBodyFixture(): NtrSession {
  147 |   const s = ntrFixture(), n = s.npcs[0];
  148 |   n.body = {
  149 |     hand: { acts: { handjob: { player: 2 } }, how: { together: 2, cheating: 0, shared: 0 } },
  150 |     mouth: { acts: { earlier: { player: 2, strangers: 1 }, kissing: { strangers: 1 },
  151 |       oral: { strangers: 1, r3: 1, r2: 1, r1: 3, player: 1 } }, how: { together: 3, cheating: 5, shared: 3 } },
  152 |     breast: { acts: { groped: { r2: 2 } }, how: { together: 0, cheating: 2, shared: 0 } },
  153 |     vagina: { acts: { earlier: { strangers: 4 } }, how: { together: 0, cheating: 4, shared: 0 } },
  154 |   };
  155 |   n.life.sexExp = { hand: { level: 'novice', exp: 17 }, mouth: { level: 'professional', exp: 110 },
  156 |     breast: { level: 'expert', exp: 300 }, vagina: { level: 'novice', exp: 0 }, ass: { level: 'professional', exp: 0 } };
  157 |   n.life.history = { counters: { 'partners.outsider': 2, 'brothel.customers': 3, 'act.threesome': 4, 'act.withNpc': 5, 'travel-note': 6 },
  158 |     recent: Array.from({ length: 20 }, (_, i) => ({ week: 1, kind: i % 2 ? 'birthday' : 'post-assigned' })) };
  159 |   for (const part of Object.keys(core.NPC_NTR.body.parts)) for (const key of [`sex.${part}.outsider`, `sex.${part}.player`, `withPlayer.${part}`]) n.life.history.counters[key] = 80;
  160 |   expect(n.body.mouth!.how).toStrictEqual({ together: 3, cheating: 5, shared: 3 });
  161 |   expect(n.ntr.discovered).toStrictEqual(['strangers', 'r1']);
  162 |   return ntrCodec(s);
  163 | }
  164 | export async function openBody(page: Page) {
  165 |   const tab = ntrSheet(page).getByRole('tab', { name: 'Body history', exact: true });
> 166 |   await expect(tab, 'E4B_TARGET: Body history tab is available').toBeVisible();
      |                                                                  ^ Error: E4B_TARGET: Body history tab is available
  167 |   await tabTo(page, ntrSheet(page).getByRole('tab', { selected: true })); await page.keyboard.press('Home');
  168 |   for (let i = 0; i < 4; i++) await page.keyboard.press('ArrowRight');
  169 |   await expect(tab).toBeFocused(); await expect(bodyPanel(page)).toBeVisible(); return bodyPanel(page);
  170 | }
  171 | export async function bodyDetails(page: Page, name: string) {
  172 |   const button = bodyPanel(page).getByRole('button', { name: 'Open details: ' + name, exact: true });
  173 |   await keyActivate(page, button); const details = bodyPanel(page).getByRole('region', { name: name + ' details', exact: true });
  174 |   await expect(details).toBeVisible(); return details;
  175 | }
  176 | export async function bodyScreenshot(page: Page, info: TestInfo, width: number, name: string) {
  177 |   if (width !== 1280) return;
  178 |   const path = info.outputPath('npc-ntr-body-' + name + '-1280.png');
  179 |   await bodyPanel(page).screenshot({ path, animations: 'disabled' }); await info.attach(name, { path, contentType: 'image/png' });
  180 | }
  181 | export function ntrDateFixture(brothel = false, tavern = true): NtrSession {
  182 |   let s = ntrFixture(); s.npcs[0].ntr = core.emptyNtr(); s.npcs[0].body = {};
  183 |   expect(core.NPC_INTERACTION.actions.date.hobbyMatch.tavern).toBe('music'); s.npcs[0].life.hobbies = ['music', 'reading'];
  184 |   s.npcs[0].life.mind = 50; s.npcs[0].household.obedience = 100;
  185 |   function build(tileId: string, typeId: 'tavern' | 'brothel') {
  186 |     expect(s.city.phase, 'E4B BUILD starts in planning').toBe('planning');
  187 |     expect(Number.isSafeInteger(s.city.revision), 'E4B BUILD uses the current revision').toBe(true);
  188 |     expect(s.player.actions.week).toBe(s.city.world.week);
  189 |     expect(s.city.society!.wallRing).toBeGreaterThanOrEqual(2);
  190 |     expect(s.city.society!.pendingCard).toBeNull(); expect(s.player.purse.robbery).toBeNull();
  191 |     expect(s.player.actions.pending).toBeNull();
  192 |     expect(s.npcs[0].life.hobbies).toStrictEqual(['music', 'reading']);
  193 |     expect(core.isLiveCharacterLifeSessionState(s), 'E4B BUILD input is a complete live state').toBe(true);
  194 |     s = ntrCodec(s);
  195 |     const tile = s.city.tiles.find(row => row.id === tileId)!; expect(tile, 'E4B BUILD target tile exists').toBeDefined();
  196 |     expect(tile.building, 'E4B BUILD target is empty').toBeNull();
  197 |     expect(core.TRIAL_BUILDINGS[typeId].terrain).toContain(tile.terrain);
  198 |     for (const resource of ['gold', 'wood', 'iron'] as const) expect(stock(s)[resource], 'E4B BUILD has ' + resource).toBeGreaterThanOrEqual(core.TRIAL_BUILDINGS[typeId].cost[resource]);
  199 |     const revision = s.city.revision;
  200 |     s = ntrAct(s, 'BUILD', { tileId, typeId }).next;
  201 |     expect(s.city.revision).toBe(revision + 1);
  202 |     expect(s.city.tiles.find(row => row.id === tileId)!.building).toMatchObject({ typeId, level: 1, workers: 0, enabled: true });
  203 |     s = ntrCodec(s);
  204 |   }
  205 |   if (tavern) {
  206 |     build('service-1', 'tavern');
  207 |     s = ntrAct(s, 'SET_WORKERS', { tileId: 'service-1', workers: core.buildingWorkerCap('tavern', 1) }).next;
  208 |   }
  209 |   if (brothel) build('slum-1', 'brothel');
  210 |   expect(core.actionPointsLeft(s)).toBe(5); expect(s.player.actions.pending).toBeNull();
  211 |   expect(s.city.tiles.some(t => t.building?.typeId === 'brothel')).toBe(brothel);
  212 |   if (brothel) expect(s.city.tiles.find(t => t.id === 'slum-1')!.building!.workers).toBe(0);
  213 |   return ntrCodec(s);
  214 | }
  215 | export async function chooseDateVenue(page: Page, value: 'tavern' | 'brothel') {
  216 |   const select = ntrSheet(page).getByLabel('Date venue', { exact: true });
  217 |   await expect(select, 'E4B_TARGET: Date venue picker is available').toBeVisible();
  218 |   await tabTo(page, select); await page.keyboard.press('Home'); if (value === 'brothel') await page.keyboard.press('ArrowDown');
  219 |   await page.keyboard.press('Tab'); await expect(select).toHaveValue(value); return select;
  220 | }
  221 | export async function auditBodyDateControls(page: Page, inspect: (root: Locator) => Promise<void>) {
  222 |   const s = await openNtr(page, ntrBodyFixture()); await openBody(page); await inspect(ntrSheet(page));
  223 |   for (const name of bodyPartNames) { await tabTo(page, bodyPanel(page).getByRole('button', { name: 'Open details: ' + name, exact: true })); await inspect(ntrSheet(page)); }
  224 |   for (const [index, name] of bodyPartNames.entries()) {
  225 |     const details = await bodyDetails(page, name);
  226 |     for (const control of ['Back to grid', 'Previous part', 'Next part']) {
  227 |       const button = details.getByRole('button', { name: control, exact: true }); await tabTo(page, button); await expect(button).toBeFocused();
  228 |       const edge = control === 'Previous part' && index === 0 ? 'This is the first part.' : control === 'Next part' && index === 4 ? 'This is the last part.' : null;
  229 |       if (control !== 'Back to grid') await expect(button).toHaveAttribute('aria-disabled', edge ? 'true' : 'false');
  230 |       if (edge) { await expect(button).toHaveAccessibleDescription(edge); await page.keyboard.press('Enter'); await expect(details).toBeVisible(); }
  231 |       await inspect(ntrSheet(page));
  232 |     }
  233 |     await keyActivate(page, details.getByRole('button', { name: 'Back to grid', exact: true }));
  234 |     await expect(bodyPanel(page).getByRole('button', { name: 'Open details: ' + name, exact: true })).toBeFocused();
  235 |   }
  236 |   expect(await exportLife(page)).toStrictEqual(s);
  237 |   const date = await openNtr(page, ntrDateFixture(true)); await chooseDateVenue(page, 'brothel');
  238 |   await tabTo(page, ntrSheet(page).getByLabel('Date venue', { exact: true })); await inspect(ntrSheet(page));
  239 |   await tabTo(page, ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true })); await inspect(ntrSheet(page));
  240 |   expect(await exportLife(page)).toStrictEqual(date);
  241 |   const input = ntrDateFixture(); input.player.actions.entries = Array.from({ length: 5 }, (_, seq) => ({ seq, npcId: input.npcs[0].character.id, action: 'talk' as const, outcome: 'done' as const }));
  242 |   const blocked = await openNtr(page, ntrCodec(input)); const picker = ntrSheet(page).getByLabel('Date venue', { exact: true });
  243 |   await expect(picker).toBeVisible(); await expect(picker.locator('option')).toHaveText(['Tavern']);
  244 |   await expect(ntrSheet(page).getByText('A built Brothel is required for a Date.', { exact: true })).toBeVisible();
  245 |   for (const button of [picker, ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true })]) { await tabTo(page, button); await inspect(ntrSheet(page)); }
  246 |   const submit = ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true });
  247 |   await expect(submit).toHaveAttribute('aria-disabled', 'true'); await expect(submit).toHaveAccessibleDescription('No action points remain this week.');
  248 |   await keyActivate(page, submit); expect(await exportLife(page)).toStrictEqual(blocked);
  249 | }
  250 | 
```