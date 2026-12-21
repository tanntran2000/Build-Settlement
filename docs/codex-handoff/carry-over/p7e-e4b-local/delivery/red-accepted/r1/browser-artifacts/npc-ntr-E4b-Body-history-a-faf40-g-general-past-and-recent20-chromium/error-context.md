# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: npc-ntr.spec.ts >> E4b Body history and Date at 1280px >> E4B_E05 History removes per-part counters while preserving general past and recent20
- Location: tests\e2e\npc-ntr.spec.ts:207:3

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
          - paragraph:
            - strong: Rhea · 34 · Worker from Northreach · average height, average build · light olive skin · shoulder-length brown hair · green eyes · attractive · steady learner · friendly
          - paragraph: Rhea, 34, grew up on the frontier in Northreach. She is of average height with an average build, light olive skin and shoulder-length brown hair. Her oval face has high cheekbones; she wears plain practical clothes. She is attractive, a steady learner and friendly toward most people. Trained as a worker, she currently holds no post.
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
  109 |       await expect(ntrSheet(page).getByLabel('Intimacy part', { exact: true })).toBeVisible();
  110 |     });
  111 |     await keyActivate(page, opener); await keyActivate(page, dialog.getByRole('button', { name: 'Confirm let go', exact: true }));
  112 |     await expect(dialog).toBeHidden(); await expect(relationship(page).getByText('Let go', { exact: true })).toBeVisible();
  113 |     await test.step('E4A_FIX1_MOVED_ACTIONS: verify retained and removed buttons on the visible sheet', async () => {
  114 |       await expect(ntrSheet(page)).toBeVisible();
  115 |       await expect(ntrSheet(page).getByRole('button', { name: 'Talk (1 action)', exact: true })).toBeVisible();
  116 |       await expect(ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true })).toHaveCount(0);
  117 |       await expect(ntrSheet(page).getByRole('button', { name: 'Intimacy (1 action)', exact: true })).toHaveCount(0);
  118 |     });
  119 |     await test.step('E4A_FIX1_FORM: Let go removes every open Intimacy control', async () => {
  120 |       await expect(ntrSheet(page).getByLabel('Intimacy part', { exact: true }), 'E4A_FIX1_FORM: selector must be removed').toHaveCount(0);
  121 |       await expect(ntrSheet(page).getByRole('button', { name: 'Continue (1 action)', exact: true })).toHaveCount(0);
  122 |       await expect(ntrSheet(page).getByRole('button', { name: 'Cancel intimacy', exact: true })).toHaveCount(0);
  123 |     });
  124 |     expect(await exportLife(page)).toStrictEqual(expected);
  125 |   });
  126 |   for (const [mode, reason] of [
  127 |     ['points', 'No action points remain this week.'], ['chosen', 'This event already has a choice.'],
  128 |     ['event', 'There is no warned event.'], ['refusal', 'Answer the pending refusal first.'],
  129 |   ] as const) test('E4A_E07 ' + mode + ' disables choices without dispatch', async ({ page }) => {
  130 |     let s = ntrFixture(); const id = s.npcs[0].character.id;
  131 |     if (mode === 'points') s.player.actions.entries = Array.from({ length: 5 }, (_, seq) => ({ seq, npcId: id, action: 'talk' as const, outcome: 'done' as const }));
  132 |     if (mode === 'chosen') s = ntrAct(s, 'NTR_CHOOSE', { npcId: id, choice: 'peek' }).next;
  133 |     if (mode === 'event') s.npcs[0].ntr.planned = null;
  134 |     if (mode === 'refusal') { s.player.actions.entries = [{ seq: 0, npcId: id, action: 'date', outcome: 'refused' }]; s.player.actions.pending = { seq: 0, npcId: id, action: 'date', part: null }; }
  135 |     s = ntrCodec(s); await openNtr(page, s); await openRelationship(page);
  136 |     for (const name of ['Intervene (1 action)', 'Peek (1 action)']) {
  137 |       const button = relationship(page).getByRole('button', { name, exact: true }); await expect(button).toHaveAttribute('aria-disabled', 'true');
  138 |       await expect(button).toHaveAccessibleDescription(reason); await keyActivate(page, button); expect(await exportLife(page)).toStrictEqual(s); await ntrReturn(page, id);
  139 |     }
  140 |   });
  141 |   test('E4A_E08 pending notice blocks boundaries and Allow while Plead remains free', async ({ page }) => {
  142 |     const input = ntrFixture(); input.npcs[0].household.notice = 'request'; const s = ntrCodec(input);
  143 |     await openNtr(page, s); await openRelationship(page);
  144 |     const allow = relationship(page).getByRole('button', { name: 'Allow from now', exact: true });
  145 |     await expect(allow).toHaveAttribute('aria-disabled', 'true'); await expect(allow).toHaveAccessibleDescription('Answer the pending refusal or notice first.');
  146 |     await keyActivate(page, allow); expect(await exportLife(page)).toStrictEqual(s); await ntrReturn(page, s.npcs[0].character.id);
  147 |     await expect(relationship(page).getByRole('button', { name: 'Plead', exact: true })).toHaveAttribute('aria-disabled', 'false');
  148 |     const boundaries = relationship(page).getByRole('button', { name: 'Boundaries', exact: true });
  149 |     await expect(boundaries).toHaveAttribute('aria-disabled', 'true');
  150 |     await expect(boundaries).toHaveAccessibleDescription('Answer the pending refusal or notice first.');
  151 |     await keyActivate(page, boundaries);
  152 |     expect(await exportLife(page)).toStrictEqual(s);
  153 |   });
  154 | });
  155 | 
  156 | for (const width of [1280, 1600]) test.describe('E4b Body history and Date at ' + width + 'px', () => {
  157 |   test.use({ viewport: { width, height: width === 1600 ? 1000 : 900 } });
  158 |   test('E4B_E01 keyboard opens all five cards and returns focus to their grid buttons', async ({ page }, info) => {
  159 |     const s = await openNtr(page, ntrBodyFixture()), panel = await openBody(page);
  160 |     await expect(panel.getByRole('group', { name: 'Body history grid', exact: true })).toBeVisible();
  161 |     const expected = [['Hand', 'Novice', 2], ['Mouth', 'Professional', 11], ['Breast', 'Expert', 2], ['Vagina', 'Novice', 4], ['Ass', 'Professional', 0]] as const;
  162 |     for (const [name, tier, count] of expected) {
  163 |       const card = panel.getByRole('group', { name, exact: true }); await expect(card).toContainText(tier); await expect(card).toContainText('Recorded: ' + count);
  164 |       await expect(card.getByRole('img', { name: name + ' image slot', exact: true })).toHaveText('No image');
  165 |     }
  166 |     await bodyScreenshot(page, info, width, 'history');
  167 |     for (const name of bodyPartNames) {
  168 |       const detail = await bodyDetails(page, name); await expect(detail.getByRole('button', { name: 'Back to grid', exact: true })).toBeFocused();
  169 |       await keyActivate(page, detail.getByRole('button', { name: 'Back to grid', exact: true }));
  170 |       await expect(panel.getByRole('button', { name: 'Open details: ' + name, exact: true })).toBeFocused();
  171 |     }
  172 |     await expect(panel.locator('img,canvas,svg')).toHaveCount(0); expect(await exportLife(page)).toStrictEqual(s);
  173 |   });
  174 |   test('E4B_E02 details show exact how counts, Earlier, acts and disclosed partners', async ({ page }, info) => {
  175 |     const s = await openNtr(page, ntrBodyFixture()); await openBody(page); const detail = await bodyDetails(page, 'Mouth');
  176 |     const how = detail.getByRole('group', { name: 'How it happened', exact: true }); await expect(how).toBeVisible();
  177 |     for (const [name, count] of [['Together', 3], ['Cheating', 5], ['Shared', 3]] as const) {
  178 |       await expect(how.getByText(name + ': ' + count, { exact: true })).toBeVisible();
  179 |       const meter = how.getByRole('meter', { name, exact: true }); await expect(meter).toHaveAttribute('aria-valuenow', String(count)); await expect(meter).toHaveAttribute('aria-valuemax', '11');
  180 |     }
  181 |     const rows = detail.getByRole('table', { name: 'Mouth acts', exact: true }).getByRole('row');
  182 |     await expect(rows).toHaveCount(5); await expect(rows.first().getByRole('columnheader')).toHaveText(['Act', 'Count', 'Partners']);
  183 |     for (const [index, values] of [['Earlier', '3', 'You · Strangers'], ['Kissing', '1', 'Strangers'], ['Oral', '7', 'You · Aldric · a man · a man · Strangers'], ['Swallow', '0', 'No recorded partners']].entries()) await expect(rows.nth(index + 1).locator('th,td')).toHaveText(values);
  184 |     await expect(detail).not.toContainText(/Bram|Corwin/); await bodyScreenshot(page, info, width, 'details'); expect(await exportLife(page)).toStrictEqual(s);
  185 |   });
  186 |   test('E4B_E03 previous next and edge controls preserve detail focus without changing records', async ({ page }) => {
  187 |     const s = await openNtr(page, ntrBodyFixture()); await openBody(page); let detail = await bodyDetails(page, 'Hand');
  188 |     const previous = () => detail.getByRole('button', { name: 'Previous part', exact: true });
  189 |     await expect(previous()).toHaveAccessibleDescription('This is the first part.'); await keyActivate(page, previous()); await expect(detail).toBeVisible();
  190 |     for (const name of bodyPartNames.slice(1)) {
  191 |       await keyActivate(page, detail.getByRole('button', { name: 'Next part', exact: true }));
  192 |       detail = bodyPanel(page).getByRole('region', { name: name + ' details', exact: true }); await expect(detail).toBeVisible();
  193 |       await expect(detail.getByRole('button', { name: 'Next part', exact: true })).toBeFocused();
  194 |     }
  195 |     await expect(detail.getByRole('button', { name: 'Next part', exact: true })).toHaveAccessibleDescription('This is the last part.');
  196 |     await keyActivate(page, detail.getByRole('button', { name: 'Next part', exact: true })); await expect(detail).toBeVisible();
  197 |     for (const name of bodyPartNames.slice(0, -1).reverse()) { await keyActivate(page, previous()); detail = bodyPanel(page).getByRole('region', { name: name + ' details', exact: true }); await expect(detail).toBeVisible(); await expect(previous()).toBeFocused(); }
  198 |     expect(await exportLife(page)).toStrictEqual(s);
  199 |   });
  200 |   test('E4B_E04 empty body has finite zero bars and no recorded partners', async ({ page }) => {
  201 |     const input = ntrBodyFixture(); input.npcs[0].body = {}; const s = await openNtr(page, ntrCodec(input)); await openBody(page);
  202 |     const detail = await bodyDetails(page, 'Mouth'); await expect(detail.getByText('No recorded partners', { exact: true })).toHaveCount(3);
  203 |     for (const name of ['Together', 'Cheating', 'Shared']) await expect(detail.getByText(name + ': 0', { exact: true })).toBeVisible();
  204 |     const styles = await detail.locator('[style]').evaluateAll(nodes => nodes.map(n => n.getAttribute('style'))); expect(styles.join(' ')).not.toMatch(/NaN|Infinity/);
  205 |     await expect(detail.getByRole('table', { name: 'Mouth acts', exact: true }).getByRole('row')).toHaveCount(4); expect(await exportLife(page)).toStrictEqual(s);
  206 |   });
  207 |   test('E4B_E05 History removes per-part counters while preserving general past and recent20', async ({ page }) => {
  208 |     const s = await openNtr(page, ntrBodyFixture());
> 209 |     await expect(ntrSheet(page).getByRole('tab', { name: 'Body history', exact: true }), 'E4B_TARGET: Body history tab is available').toBeVisible();
      |                                                                                                                                       ^ Error: E4B_TARGET: Body history tab is available
  210 |     await tabTo(page, ntrSheet(page).getByRole('tab', { selected: true })); await page.keyboard.press('End');
  211 |     await expect(ntrSheet(page).getByRole('tab', { name: 'History', exact: true })).toBeFocused();
  212 |     const history = ntrSheet(page).getByRole('tabpanel', { name: 'History', exact: true }); await expect(history).toBeVisible();
  213 |     await expect(history.getByRole('region', { name: 'Starting past', exact: true }).locator('dt'), 'E4B_TARGET: only general past remains').toHaveText(['Outsider partners', 'Brothel customers', 'Threesome', 'With another NPC']);
  214 |     await expect(history.getByRole('region', { name: 'Starting past', exact: true }).locator('dd')).toHaveText(['2', '3', '4', '5']);
  215 |     await expect(history.getByRole('region', { name: 'Other', exact: true }).locator('dt')).toHaveText(['Travel note']);
  216 |     await expect(history.getByRole('list', { name: 'Recent events', exact: true }).getByRole('listitem')).toHaveText(Array.from({ length: 20 }, (_, i) => 'Week 1 · Year 1 · ' + (i % 2 ? 'Post assigned' : 'Birthday')));
  217 |     await tabTo(page, ntrSheet(page).getByRole('tab', { selected: true })); await page.keyboard.press('Home');
  218 |     await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight');
  219 |     await expect(ntrSheet(page).getByRole('tab', { name: '18+', exact: true })).toBeFocused();
  220 |     await expect(ntrSheet(page).getByRole('tabpanel', { name: '18+', exact: true }).getByRole('progressbar')).toHaveCount(5);
  221 |     expect(await exportLife(page)).toStrictEqual(s);
  222 |   });
  223 |   test('E4B_E06 missing Brothel is explained and selection stays presentation-only', async ({ page }) => {
  224 |     const s = await openNtr(page, ntrDateFixture()); const picker = ntrSheet(page).getByLabel('Date venue', { exact: true });
  225 |     await expect(picker, 'E4B_TARGET: Date venue picker is available').toBeVisible(); await expect(picker.locator('option')).toHaveText(['Tavern']);
  226 |     await expect(ntrSheet(page).getByText('A built Brothel is required for a Date.', { exact: true })).toBeVisible();
  227 |     await chooseDateVenue(page, 'tavern'); await expect(ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true })).toHaveAttribute('aria-disabled', 'false');
  228 |     expect(await exportLife(page)).toStrictEqual(s);
  229 |   });
  230 |   test('E4B_E07 real Brothel Date dispatch preserves full parity and omits Tavern hobby bonus', async ({ page }) => {
  231 |     const s = ntrDateFixture(true), id = s.npcs[0].character.id, expected = ntrAct(s, 'NPC_ACTION', { npcId: id, action: 'date', venue: 'brothel' }).next;
  232 |     expect(expected.player.actions.entries).toStrictEqual([{ seq: 0, npcId: id, action: 'date', outcome: 'done' }]);
  233 |     expect(expected.npcs[0].character.relationshipToPlayer.affection).toBe(80 + core.NPC_INTERACTION.actions.date.affection);
  234 |     expect(expected.npcs[0].life.history.recent.at(-1)?.kind).toBe('You spent time together at the Brothel.');
  235 |     await openNtr(page, s); await chooseDateVenue(page, 'brothel'); expect(await exportLife(page)).toStrictEqual(s); await ntrReturn(page, id);
  236 |     await chooseDateVenue(page, 'brothel'); await keyActivate(page, ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true }));
  237 |     expect(await exportLife(page)).toStrictEqual(expected);
  238 |   });
  239 |   for (const enabled of [true, false]) test('E4B_E08 built Brothel enabled=' + enabled + ' with zero workers needs no Tavern', async ({ page }) => {
  240 |     const input = ntrDateFixture(true, false); input.city.tiles.find(t => t.id === 'slum-1')!.building!.enabled = enabled;
  241 |     const s = ntrCodec(input); expect(s.city.tiles.some(t => t.building?.typeId === 'tavern')).toBe(false); await openNtr(page, s); await chooseDateVenue(page, 'brothel');
  242 |     await expect(ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true })).toHaveAttribute('aria-disabled', 'false');
  243 |     expect(await exportLife(page)).toStrictEqual(s);
  244 |   });
  245 |   test('E4B_E09 paid Brothel refusal survives export import and its existing answer path', async ({ page }) => {
  246 |     const input = ntrDateFixture(true), n = input.npcs[0]; Object.assign(n.character.relationshipToPlayer, { affection: 0, attraction: 0, trust: 0, resentment: 100 });
  247 |     n.life.stress = 100; n.household.obedience = 0; const s = ntrCodec(input), id = n.character.id;
  248 |     const pending = ntrAct(s, 'NPC_ACTION', { npcId: id, action: 'date', venue: 'brothel' }).next;
  249 |     expect(pending.player.actions.pending).toStrictEqual({ seq: 0, npcId: id, action: 'date', part: null, venue: 'brothel' });
  250 |     const expected = ntrAct(pending, 'ANSWER_REFUSAL', { choice: 'accept' }).next;
  251 |     await openNtr(page, s); await chooseDateVenue(page, 'brothel'); await keyActivate(page, ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true }));
  252 |     const exported = await exportLife(page); expect(exported).toStrictEqual(pending); await openNtr(page, ntrCodec(exported));
  253 |     await expect(ntrSheet(page).getByRole('group', { name: 'Refusal from Rhea', exact: true })).toBeVisible();
  254 |     await keyActivate(page, ntrSheet(page).getByRole('button', { name: 'Accept her answer', exact: true })); expect(await exportLife(page)).toStrictEqual(expected);
  255 |   });
  256 |   test('E4B_E10 actual emitted NTR lines appear under their NPC before closing intent', async ({ page }) => {
  257 |     const s = ntrFixture(), id = s.npcs[0].character.id, ended = ntrAct(s, 'END_WEEK', { expectedWeek: s.city.world.week });
  258 |     const lines = ended.report!.interactions!.ntr!.filter(row => row.npcId === id); expect(lines.length).toBeGreaterThan(0);
  259 |     const event = lines.find(row => row.line === 'event')!; expect(event.text).toBe('Rhea spent the night with Aldric at the Slum.');
  260 |     await openNtr(page, s); await endNtrWeek(page);
  261 |     const section = page.getByRole('region', { name: 'With your household', exact: true }), row = section.locator('[data-npc-id="' + id + '"]');
  262 |     await expect(row.getByRole('heading', { level: 4 })).toHaveText('Rhea');
  263 |     await expect(row.getByRole('listitem').filter({ hasText: event.text }), 'E4B_TARGET: emitted event is grouped under its NPC').toHaveText(event.text);
  264 |     const actual = await row.getByRole('listitem').allTextContents(); expect(actual.filter(text => lines.some(line => line.text === text))).toStrictEqual(lines.map(line => line.text));
  265 |   });
  266 |   test('E4B_CONTROL existing Slum menu builds Brothel through the real dispatcher', async ({ page }) => {
  267 |     const s = ntrDateFixture(false), expected = ntrAct(s, 'BUILD', { tileId: 'slum-1', typeId: 'brothel' }).next;
  268 |     expect(s.city.tiles.find(t => t.id === 'slum-1')!.building).toBeNull(); await openNtr(page, s); await go(page, 'city');
  269 |     await keyActivate(page, page.getByTestId('trial-tile-slum-1')); const picker = page.getByLabel('Building type', { exact: true });
  270 |     await expect(picker.locator('option')).toHaveText(['Slave Quarters', 'Watch House · +5 Security in the Slum', 'Brothel', 'Drug Store', 'Slave Market', 'Black Market — Not available yet', 'Arena — Not available yet']); await expect(picker.locator('option[value="brothel"]')).toBeEnabled();
  271 |     await keyPost(page, picker, 'brothel'); await keyActivate(page, page.getByRole('region', { name: 'Manage tile', exact: true }).getByRole('button', { name: 'Build', exact: true }));
  272 |     expect(await exportLife(page)).toStrictEqual(expected);
  273 |   });
  274 |   test('E4B_CONTROL stored Brothel refusal keeps its venue through import and Force', async ({ page }) => {
  275 |     const input = ntrDateFixture(true), id = input.npcs[0].character.id;
  276 |     input.player.actions.entries = [{ seq: 0, npcId: id, action: 'date', outcome: 'refused' }];
  277 |     input.player.actions.pending = { seq: 0, npcId: id, action: 'date', part: null, venue: 'brothel' };
  278 |     const s = ntrCodec(input), expected = ntrAct(s, 'ANSWER_REFUSAL', { choice: 'force' }).next;
  279 |     expect(expected.player.actions.entries[0].outcome).toBe('forced'); expect(expected.npcs[0].life.history.recent.at(-1)?.kind).toBe('You spent time together at the Brothel.');
  280 |     await openNtr(page, s); await expect(ntrSheet(page).getByRole('group', { name: 'Refusal from Rhea', exact: true })).toBeVisible();
  281 |     await keyActivate(page, ntrSheet(page).getByRole('button', { name: 'Force her', exact: true })); expect(await exportLife(page)).toStrictEqual(expected);
  282 |   });
  283 | });
  284 | 
  285 | for (const width of [320, 375]) test('E4B_REFLOW Body grid details and Date at ' + width + 'px', async ({ page }, info) => {
  286 |   await page.setViewportSize({ width, height: 812 }); const input = ntrBodyFixture(); input.npcs[0].character.name = 'W'.repeat(64);
  287 |   const s = await openNtr(page, ntrCodec(input)); await openBody(page);
  288 |   await tabTo(page, bodyPanel(page).getByRole('button', { name: 'Open details: Mouth', exact: true })); await ntrMetrics(page, ntrSheet(page), info);
  289 |   const details = await bodyDetails(page, 'Mouth');
  290 |   for (const name of ['Back to grid', 'Previous part', 'Next part']) { await tabTo(page, details.getByRole('button', { name, exact: true })); await ntrMetrics(page, ntrSheet(page), info); }
  291 |   expect(await exportLife(page)).toStrictEqual(s);
  292 |   const date = await openNtr(page, ntrDateFixture(true)); await chooseDateVenue(page, 'brothel');
  293 |   for (const control of [ntrSheet(page).getByLabel('Date venue', { exact: true }), ntrSheet(page).getByRole('button', { name: 'Date (1 action)', exact: true })]) { await tabTo(page, control); await ntrMetrics(page, ntrSheet(page), info); }
  294 |   expect(await exportLife(page)).toStrictEqual(date);
  295 | });
  296 | 
```