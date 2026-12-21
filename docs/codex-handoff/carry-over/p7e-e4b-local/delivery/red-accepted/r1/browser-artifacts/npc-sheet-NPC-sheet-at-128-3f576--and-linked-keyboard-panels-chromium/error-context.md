# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: npc-sheet.spec.ts >> NPC sheet at 1280px >> NPC sheet has one tab stop and linked keyboard panels
- Location: tests\e2e\npc-sheet.spec.ts:207:3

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
        - paragraph [ref=e8]: Week 1 · Year 1 · Planning
        - button "Actions 5/5" [ref=e10] [cursor=pointer]
        - paragraph [ref=e11]: Health 100 / 100 · Regen +1/week
        - generic [ref=e12]:
          - generic [ref=e13]: Gold 120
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
        - button "Luriel Saffronpath · Unassigned" [pressed] [ref=e36] [cursor=pointer]
        - button "Bressa Willowfen · Unassigned" [ref=e38] [cursor=pointer]
        - button "Elsara Emberloom · Unassigned" [ref=e40] [cursor=pointer]
      - region "Character window" [ref=e41]:
        - generic [ref=e42]:
          - heading "Luriel Saffronpath" [level=3] [ref=e43]
          - paragraph [ref=e44]: Unassigned
          - button "Previous" [ref=e45] [cursor=pointer]
          - button "Next" [ref=e46] [cursor=pointer]
        - generic [ref=e47]:
          - group "Full-body character display" [ref=e48]:
            - paragraph [ref=e49]: Character artwork unavailable.
          - tablist "Luriel Saffronpath profile" [ref=e50]:
            - tab "Description" [selected] [ref=e51] [cursor=pointer]
            - tab "Inventory" [ref=e52] [cursor=pointer]
            - tab "Work" [ref=e53] [cursor=pointer]
            - tab "Relations" [ref=e54] [cursor=pointer]
          - tabpanel "Description" [ref=e55]:
            - generic [ref=e56]:
              - tablist "NPC sheet" [ref=e57]:
                - tab "Profile" [active] [selected] [ref=e58] [cursor=pointer]
                - tab "Skills" [ref=e59] [cursor=pointer]
                - tab "18+" [ref=e60] [cursor=pointer]
                - tab "Relationship" [ref=e61] [cursor=pointer]
                - tab "History" [ref=e62] [cursor=pointer]
              - tabpanel "Profile" [ref=e63]:
                - generic [ref=e64]:
                  - generic [ref=e65]:
                    - term [ref=e66]: Life origin
                    - definition [ref=e67]: Caravan
                  - generic [ref=e68]:
                    - term [ref=e69]: Hobbies
                    - definition [ref=e70]: Cooking · Stargazing
                  - generic [ref=e71]:
                    - term [ref=e72]: Affection
                    - definition [ref=e73]: "39"
                  - generic [ref=e74]:
                    - term [ref=e75]: Jealousy
                    - definition [ref=e76]: 0 · Low
                  - generic [ref=e77]:
                    - term [ref=e78]: Status
                    - definition [ref=e79]: Servant
                  - generic [ref=e80]:
                    - term [ref=e81]: Home
                    - definition [ref=e82]: Retainers' Hall (estate-2)
                  - generic [ref=e83]:
                    - term [ref=e84]: Weeks left
                    - definition [ref=e85]: "20"
                  - generic [ref=e86]:
                    - term [ref=e87]: Weekly wage
                    - definition [ref=e88]: 1 Gold
                  - generic [ref=e89]:
                    - term [ref=e90]: Obedience
                    - definition [ref=e91]: 50 · Submissive out of fear
                  - generic [ref=e92]:
                    - term [ref=e93]: Preference
                    - definition [ref=e94]: Privacy · 21
                  - generic [ref=e95]:
                    - term [ref=e96]: Flaw
                    - definition [ref=e97]: Jealous · 100
                - paragraph [ref=e98]: "Weeks without your attention: 0"
                - region "Bonds for Luriel Saffronpath" [ref=e99]:
                  - paragraph [ref=e100]: "Bond arc: Retainer — Not started (0/5) · Road: None"
                  - paragraph [ref=e101]: "Next: familiarity 20; 2 more weeks"
                  - heading "Bonds" [level=4] [ref=e102]
                  - paragraph [ref=e103]: No bonds yet.
                - paragraph [ref=e104]:
                  - strong [ref=e105]: Luriel Saffronpath · 42 · Trader from Northreach · average height, slim · fair skin · short wavy red hair · green eyes · reserved
                - paragraph [ref=e106]: Luriel Saffronpath, 42, grew up on the frontier in Northreach. She is of average height with a slim build, fair skin and short wavy red hair tied back. Her round face is lightly freckled; she wears a neat vest over a travelling coat. She is reserved with strangers. Trained as a trader, she currently holds no post.
                - heading "Identity and appearance" [level=4] [ref=e107]
                - paragraph [ref=e108]: "Age 42 · Mature · Background: trader · common · contract bound"
                - generic [ref=e109]:
                  - generic [ref=e110]:
                    - term [ref=e111]: Name
                    - definition [ref=e112]: Luriel Saffronpath
                  - generic [ref=e113]:
                    - term [ref=e114]: Age
                    - definition [ref=e115]: "42"
                  - generic [ref=e116]:
                    - term [ref=e117]: Profession
                    - definition [ref=e118]: Trader
                  - generic [ref=e119]:
                    - term [ref=e120]: Current post
                    - definition [ref=e121]: None
                  - generic [ref=e122]:
                    - term [ref=e123]: Birthplace
                    - definition [ref=e124]: Kestrel Ford
                  - generic [ref=e125]:
                    - term [ref=e126]: Origin
                    - definition [ref=e127]: Northreach (frontier)
                  - generic [ref=e128]:
                    - term [ref=e129]: Current location
                    - definition [ref=e130]: Haven
                  - generic [ref=e131]:
                    - term [ref=e132]: Height
                    - definition [ref=e133]: 162 cm
                  - generic [ref=e134]:
                    - term [ref=e135]: Weight
                    - definition [ref=e136]: 55 kg
                  - generic [ref=e137]:
                    - term [ref=e138]: Build
                    - definition [ref=e139]: slim
                  - generic [ref=e140]:
                    - term [ref=e141]: Skin
                    - definition [ref=e142]: fair
                  - generic [ref=e143]:
                    - term [ref=e144]: Hair
                    - definition [ref=e145]: short wavy red, tied back
                  - generic [ref=e146]:
                    - term [ref=e147]: Eyes
                    - definition [ref=e148]: green
                  - generic [ref=e149]:
                    - term [ref=e150]: Face
                    - definition [ref=e151]: round, freckles
                  - generic [ref=e152]:
                    - term [ref=e153]: Measurements
                    - definition [ref=e154]: Unknown
                  - generic [ref=e155]:
                    - term [ref=e156]: Attractiveness
                    - definition [ref=e157]: "40"
                  - generic [ref=e158]:
                    - term [ref=e159]: Learning Aptitude
                    - definition [ref=e160]: "40"
                  - generic [ref=e161]:
                    - term [ref=e162]: Warmth
                    - definition [ref=e163]: 38 (reserved)
                  - generic [ref=e164]:
                    - term [ref=e165]: Blunt
                    - definition [ref=e166]: "Says exactly what she thinks. Intended: clear deals, but slower to win trust. (effect not active yet)"
                - group [ref=e167]:
                  - generic "Attributes" [ref=e168] [cursor=pointer]
                - group [ref=e169]:
                  - generic "Private (adult)" [ref=e170] [cursor=pointer]
              - region "Actions for Luriel Saffronpath" [ref=e171]:
                - heading "Actions" [level=4] [ref=e172]
                - paragraph [ref=e173]: Actions 5/5
                - generic [ref=e174]:
                  - button "Talk (1 action)" [ref=e176] [cursor=pointer]
                  - generic [ref=e177]:
                    - button "Gift (1 action)" [disabled] [ref=e178]
                    - paragraph [ref=e179]: Select an item in storage.
                  - generic [ref=e180]:
                    - button "Date (1 action)" [disabled] [ref=e181]
                    - paragraph [ref=e182]: An operating Tavern is required for a Date.
                    - paragraph [ref=e183]: Likely
                    - list [ref=e184]:
                      - listitem [ref=e185]: affection
                      - listitem [ref=e186]: Lust
                      - listitem [ref=e187]: obedience
                  - generic [ref=e188]:
                    - button "Intimacy (1 action)" [ref=e189] [cursor=pointer]
                    - paragraph [ref=e190]: Uncertain
                    - list [ref=e191]:
                      - listitem [ref=e192]: affection
                      - listitem [ref=e193]: Lust
                      - listitem [ref=e194]: Intimacy
                  - button "Praise (1 action)" [ref=e196] [cursor=pointer]
                  - button "Discipline (1 action)" [ref=e198] [cursor=pointer]
                  - generic [ref=e199]:
                    - button "Order rest (1 action)" [disabled] [ref=e200]
                    - paragraph [ref=e201]: This NPC has no city post.
```

# Test source

```ts
  119 |     const state = makeLifeWithNpcs();
  120 |     state.npcs[0].postTileId = 'field-1';
  121 |     state.npcs[0].character.skills = { management: 40, technical: 65, medical: 15, combat: 30, negotiation: 25 };
  122 |     state.npcs[0].life.stress = 80;
  123 |     state.npcs[0].life.working = false;
  124 |     state.npcs[1].life.stress = 80;
  125 |     state.npcs[1].life.working = true;
  126 |     state.npcs[2].life.stress = 49;
  127 |     await boot(page, state);
  128 |     await openSheet(page, state.npcs[0].character.id);
  129 |     let skills = await show(page, 'Skills');
  130 |     await expect(skills.locator('dt')).toHaveText(['Management', 'Technical', 'Medical', 'Combat', 'Negotiation']);
  131 |     await expect(skills.locator('dd')).toHaveText(['40', '65', '15', '30', '25']);
  132 |     await expect(skills.getByRole('meter', { name: 'Stress' })).toHaveAttribute('aria-valuetext', '80 of 100, Exhausted');
  133 |     await expect(skills.getByText('80 / 100 · Exhausted', { exact: true })).toBeVisible();
  134 |     await expect(skills.getByText('Not working', { exact: true })).toBeVisible();
  135 |     const work = await selectArea(page, 'Work');
  136 |     await expect(work.getByText('Not working · Post inactive at End Week.', { exact: true })).toBeVisible();
  137 |     await expect(work.getByTestId('npc-post-' + state.npcs[0].character.id)).toHaveText('Post: Manager — Farm (field-1)');
  138 |     await expect(work.getByRole('button', { name: 'Unassign', exact: true })).toBeEnabled();
  139 |     await openSheet(page, state.npcs[1].character.id);
  140 |     skills = await show(page, 'Skills');
  141 |     await expect(skills.getByText('80 / 100 · Exhausted', { exact: true })).toBeVisible();
  142 |     await expect(skills.getByText('Not working', { exact: true })).toHaveCount(0);
  143 |     await openSheet(page, state.npcs[2].character.id);
  144 |     await expect((await show(page, 'Skills')).getByText('49 / 100 · Calm', { exact: true })).toBeVisible();
  145 |   });
  146 | 
  147 |   test('18+ shows the Mind marker and approved numeric rows', async ({ page }) => {
  148 |     const state = makeLifeWithNpcs();
  149 |     adultFixture(state);
  150 |     state.npcs[0].life.mind = 67;
  151 |     await boot(page, state);
  152 |     await openSheet(page, state.npcs[0].character.id);
  153 |     const adult = await show(page, '18+');
  154 |     const mind = adult.getByRole('meter', { name: 'Mind' });
  155 |     await expect(mind).toHaveAttribute('aria-valuemin', '0');
  156 |     await expect(mind).toHaveAttribute('aria-valuemax', '100');
  157 |     await expect(mind).toHaveAttribute('aria-valuenow', '67');
  158 |     await expect(mind).toHaveAttribute('aria-valuetext', '67 of 100, Dark');
  159 |     await expect(adult.getByText('67 / 100 · Dark', { exact: true })).toBeVisible();
  160 |     const track = adult.getByTestId('npc-mind-track'), marker = adult.getByTestId('npc-mind-marker');
  161 |     await expect(track).toHaveCSS('background-image', 'linear-gradient(to right, rgb(255, 255, 255), rgb(239, 180, 200))');
  162 |     const [trackBox, markerBox] = await Promise.all([track.boundingBox(), marker.boundingBox()]);
  163 |     expect(Math.abs(markerBox!.x + markerBox!.width / 2 - (trackBox!.x + trackBox!.width * 0.67))).toBeLessThanOrEqual(2);
  164 |     for (const [name, value] of [['Lust', '42'], ['Arousal', '19'], ['Beauty', '76']]) {
  165 |       await expect(rowValue(adult, name)).toHaveText(value);
  166 |     }
  167 |     const parts = [['Hand', 'Novice', 17, 100], ['Mouth', 'Professional', 110, 200], ['Breast', 'Expert', 300, 300],
  168 |       ['Vagina', 'Novice', 0, 100], ['Ass', 'Novice', 0, 100]] as const;
  169 |     await expect(adult.getByRole('progressbar')).toHaveCount(parts.length);
  170 |     await expect(adult.locator('label')).toHaveText(parts.map(([name]) => name));
  171 |     for (const [name, level, value, cap] of parts) {
  172 |       const progress = adult.getByRole('progressbar', { name, exact: true });
  173 |       const levelText = `${level} · ${value} / ${cap}`;
  174 |       await expect(progress).toHaveAttribute('max', String(cap));
  175 |       await expect(progress).toHaveAttribute('value', String(value));
  176 |       await expect(progress).toHaveAccessibleDescription(levelText);
  177 |       const row = adult.locator('.experience').filter({ has: page.getByRole('progressbar', { name, exact: true }) });
  178 |       await expect(row.getByText(levelText, { exact: true })).toBeVisible();
  179 |     }
  180 |     await expect(adult.locator('button, a, details, input, img, svg, canvas')).toHaveCount(0);
  181 |     await expect(adult).not.toContainText(/Intimate history|Intimacy Knowledge|Health|Not working/);
  182 |   });
  183 | 
  184 |   test('History shows grouped counters and all twenty recent events', async ({ page }) => {
  185 |     const state = makeLifeWithNpcs();
  186 |     historyFixture(state, 20);
  187 |     await boot(page, state);
  188 |     await openSheet(page, state.npcs[0].character.id);
  189 |     const history = await show(page, 'History');
  190 |     const groups = [
  191 |       ['Posts', ['Post assigned', 'Post cleared'], ['8', '2']],
  192 |       ['Wellbeing', ['Exhausted', 'Recovered'], ['4', '3']],
  193 |       ['Milestones', ['Birthday'], ['5']],
  194 |       ['Other', ['Travel note'], ['1']],
  195 |     ] as const;
  196 |     for (const [group, labels, counts] of groups) {
  197 |       const region = history.getByRole('region', { name: group, exact: true });
  198 |       await expect(region.locator('dt')).toHaveText([...labels]);
  199 |       await expect(region.locator('dd')).toHaveText([...counts]);
  200 |     }
  201 |     await expect(history.getByRole('list', { name: 'Recent events', exact: true }).getByRole('listitem'))
  202 |       .toHaveText(Array.from({ length: 20 }, (_, i) => 'Week 1 · Year 1 · ' + (i % 2 ? 'Post assigned' : 'Birthday')));
  203 |     await openSheet(page, state.npcs[1].character.id);
  204 |     await expect((await show(page, 'History')).getByText('No events recorded.', { exact: true })).toBeVisible();
  205 |   });
  206 | 
  207 |   test('NPC sheet has one tab stop and linked keyboard panels', async ({ page }) => {
  208 |     const state = makeLifeWithNpcs();
  209 |     await boot(page, state);
  210 |     await openSheet(page, state.npcs[0].character.id);
  211 |     const outer = characterWindow(page).getByRole('tab', { name: 'Description', exact: true });
  212 |     await tabTo(page, outer);
  213 |     await page.keyboard.press('Tab');
  214 |     await expect(tab(page, 'Profile')).toBeFocused();
  215 |     await page.keyboard.press('Tab');
  216 |     await expect(panel(page, 'Profile').locator('summary').filter({ hasText: /^Attributes$/ })).toBeFocused();
  217 |     await page.keyboard.press('Shift+Tab');
  218 |     await expect(tab(page, 'Profile')).toBeFocused();
> 219 |     await expect(tablist(page).getByRole('tab')).toHaveText([...names]);
      |                                                  ^ Error: expect(locator).toHaveText(expected) failed
  220 |     for (const name of names) {
  221 |       const current = tab(page, name), currentPanel = panel(page, name);
  222 |       await expect(current).toBeFocused();
  223 |       await expect(current).toHaveAttribute('aria-selected', 'true');
  224 |       await expect(current).toHaveAttribute('tabindex', '0');
  225 |       expect(await current.getAttribute('aria-controls')).toBe(await currentPanel.getAttribute('id'));
  226 |       expect(await currentPanel.getAttribute('aria-labelledby')).toBe(await current.getAttribute('id'));
  227 |       await expect(sheet(page).locator('[role="tab"][tabindex="0"]')).toHaveCount(1);
  228 |       await expect(sheet(page).getByRole('tabpanel')).toHaveCount(1);
  229 |       await expect(sheet(page).locator('[role="tabpanel"][hidden]')).toHaveCount(5);
  230 |       expect(await currentPanel.getAttribute('tabindex')).toBeNull();
  231 |       await page.keyboard.press('ArrowRight');
  232 |     }
  233 |     await expect(tab(page, 'Profile')).toBeFocused();
  234 |     await page.keyboard.press('ArrowLeft');
  235 |     await expect(tab(page, 'History')).toBeFocused();
  236 |     await page.keyboard.press('Home');
  237 |     await expect(tab(page, 'Profile')).toBeFocused();
  238 |     await page.keyboard.press('End');
  239 |     await expect(tab(page, 'History')).toBeFocused();
  240 |     await show(page, 'Skills');
  241 |     await openSheet(page, state.npcs[1].character.id);
  242 |     await expect(tab(page, 'Profile')).toHaveAttribute('aria-selected', 'true');
  243 |   });
  244 | 
  245 |   test('Weekly report renders the three NPC life outcomes and keeps full parity', async ({ page }) => {
  246 |     const state = reportFixture();
  247 |     const expected = executeCharacterLifeCommand(state, { type: 'END_WEEK', expectedRevision: state.city.revision, expectedWeek: 1 });
  248 |     if (!expected.success || !expected.report) throw Error('NPC life report fixture did not resolve');
  249 |     expect(expected.report.npcLife).toEqual({
  250 |       exhausted: [state.npcs[0].character.id], recovered: [state.npcs[1].character.id], birthdays: [state.npcs[2].character.id],
  251 |     });
  252 |     await boot(page, state);
  253 |     await page.getByTestId('life-end-week').click();
  254 |     const summary = reportRegion(page).getByRole('region', { name: 'NPC life', exact: true });
  255 |     await expect(summary).toBeVisible();
  256 |     await expect(summary.getByRole('listitem')).toHaveText(['Exhausted', 'Recovered', 'Birthday'].map((label, i) =>
  257 |       label + ' · ' + state.npcs[i].character.name));
  258 |     const actual = await expectReport(page, expected.report);
  259 |     expect(actual.npcLife).toEqual(expected.report.npcLife);
  260 |     await page.getByRole('button', { name: 'Plan next week', exact: true }).click();
  261 |     await go(page, 'city');
  262 |     await page.getByTestId('life-end-week').click();
  263 |     await expect(summary).toHaveCount(0);
  264 |   });
  265 | });
  266 | 
  267 | async function measureSheet(root: Locator) {
  268 |   return root.evaluate(element => {
  269 |     const channels = (color: string) => (color.match(/[\d.]+/g) ?? []).map(Number);
  270 |     const luminance = (values: number[]) => values.slice(0, 3).map(c => c / 255)
  271 |       .map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  272 |       .reduce((a, c, i) => a + c * [0.2126, 0.7152, 0.0722][i], 0);
  273 |     const ratio = (a: string, b: string) => {
  274 |       const values = [luminance(channels(a)), luminance(channels(b))].sort((a, b) => b - a);
  275 |       return (values[0] + 0.05) / (values[1] + 0.05);
  276 |     };
  277 |     const background = (node: Element | null): string => {
  278 |       for (let current = node; current; current = current.parentElement) {
  279 |         const color = getComputedStyle(current).backgroundColor;
  280 |         if (channels(color)[3] !== 0) return color;
  281 |       }
  282 |       return 'rgb(255, 255, 255)';
  283 |     };
  284 |     const geometry = (node: Element) => {
  285 |       const box = node.getBoundingClientRect();
  286 |       return { left: box.left, right: box.right, top: box.top, bottom: box.bottom, width: box.width, height: box.height,
  287 |         scrollWidth: node.scrollWidth, clientWidth: node.clientWidth };
  288 |     };
  289 |     const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  290 |     const text = [];
  291 |     for (let node = walker.nextNode(); node; node = walker.nextNode()) {
  292 |       const parent = node.parentElement, label = node.textContent?.trim();
  293 |       if (!label || !parent || parent.closest('[hidden], [aria-hidden="true"]')) continue;
  294 |       const range = document.createRange();
  295 |       range.selectNodeContents(node);
  296 |       const bounds = range.getBoundingClientRect();
  297 |       if (!bounds.width || !bounds.height) continue;
  298 |       const color = getComputedStyle(parent).color, backdrop = background(parent);
  299 |       text.push({ label, foreground: color, backdrop, ratio: ratio(color, backdrop), left: bounds.left, right: bounds.right });
  300 |     }
  301 |     const buttons = Array.from(element.querySelectorAll('[role="tab"]')).map(button => {
  302 |       const css = getComputedStyle(button), adjacent = background(button.parentElement);
  303 |       return { label: button.textContent, ...geometry(button), fontWeight: Number(css.fontWeight),
  304 |         boundary: Math.max(ratio(css.borderTopColor, adjacent), ratio(background(button), adjacent)),
  305 |         selected: button.getAttribute('aria-selected') === 'true', borderWidth: parseFloat(css.borderTopWidth) };
  306 |     });
  307 |     const focused = document.activeElement!;
  308 |     const css = getComputedStyle(focused);
  309 |     const outline = parseFloat(css.outlineWidth), offset = parseFloat(css.outlineOffset);
  310 |     const focus = { ...geometry(focused), outline, offset, ratio: ratio(css.outlineColor, background(focused.parentElement)) };
  311 |     const track = element.querySelector('[data-testid="npc-mind-track"]');
  312 |     const marker = element.querySelector('[data-testid="npc-mind-marker"]');
  313 |     const markerContrast = track && marker
  314 |       ? [...getComputedStyle(track).backgroundImage.matchAll(/rgb\([^)]+\)/g)]
  315 |         .map(([color]) => ratio(getComputedStyle(marker).backgroundColor, color))
  316 |       : [];
  317 |     return {
  318 |       viewport: { width: innerWidth, height: innerHeight }, text, buttons, focus, markerContrast,
  319 |       sheet: geometry(element), documentScrollWidth: document.documentElement.scrollWidth,
```