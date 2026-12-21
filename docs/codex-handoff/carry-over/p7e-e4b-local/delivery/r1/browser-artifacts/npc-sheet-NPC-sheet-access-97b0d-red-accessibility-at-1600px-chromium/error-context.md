# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: npc-sheet.spec.ts >> NPC sheet accessibility at 1600px >> NPC sheet measured accessibility at 1600px
- Location: tests\e2e\npc-sheet.spec.ts:334:3

# Error details

```
Error: expect(locator).toBeFocused() failed

Locator: locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByRole('tablist', { name: 'NPC sheet', exact: true }).getByRole('tab', { name: 'Body history', exact: true })
Expected: focused
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeFocused" locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByRole('tablist', { name: 'NPC sheet', exact: true }).getByRole('tab', { name: 'Body history', exact: true }) with timeout 5000ms
  - waiting for locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).getByTestId('npc-sheet').getByRole('tablist', { name: 'NPC sheet', exact: true }).getByRole('tab', { name: 'Body history', exact: true })

```

```yaml
- main:
  - complementary "Life status and navigation":
    - navigation "Main":
      - heading "Character Life" [level=1]
      - paragraph: Week 1 · Year 1 · Planning
      - button "Actions 5/5"
      - paragraph: Health 100 / 100 · Regen +1/week
      - text: Gold 120 Money 0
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
      - button "Luriel Saffronpath · Unassigned" [pressed]
      - button "Bressa Willowfen · Unassigned"
      - button "Elsara Emberloom · Unassigned"
    - region "Character window":
      - heading "Luriel Saffronpath" [level=3]
      - paragraph: Unassigned
      - button "Previous"
      - button "Next"
      - group "Full-body character display":
        - paragraph: Character artwork unavailable.
      - tablist "Luriel Saffronpath profile":
        - tab "Description" [selected]
        - tab "Inventory"
        - tab "Work"
        - tab "Relations"
      - tabpanel "Description":
        - tablist "NPC sheet":
          - tab "Profile"
          - tab "Skills"
          - tab "18+"
          - tab "Relationship"
          - tab "History" [selected]
        - tabpanel "History":
          - region "Posts":
            - heading "Posts" [level=4]
            - term: Post assigned
            - definition: "8"
            - term: Post cleared
            - definition: "2"
          - region "Wellbeing":
            - heading "Wellbeing" [level=4]
            - term: Exhausted
            - definition: "4"
            - term: Recovered
            - definition: "3"
          - region "Milestones":
            - heading "Milestones" [level=4]
            - term: Birthday
            - definition: "5"
          - region "Other":
            - heading "Other" [level=4]
            - term: Travel note
            - definition: "1"
          - heading "Recent events" [level=4]
          - list "Recent events":
            - listitem: Week 1 · Year 1 · Post assigned
            - listitem: Week 1 · Year 1 · Birthday
            - listitem: Week 1 · Year 1 · Post assigned
            - listitem: Week 1 · Year 1 · Birthday
            - listitem: Week 1 · Year 1 · Post assigned
        - region "Actions for Luriel Saffronpath":
          - heading "Actions" [level=4]
          - paragraph: Actions 5/5
          - button "Talk (1 action)"
          - button "Gift (1 action)" [disabled]
          - paragraph: Select an item in storage.
          - button "Date (1 action)" [disabled]
          - paragraph: An operating Tavern is required for a Date.
          - paragraph: Likely
          - list:
            - listitem: affection
            - listitem: Stress
            - listitem: Lust
          - button "Intimacy (1 action)"
          - paragraph: Uncertain
          - list:
            - listitem: affection
            - listitem: Stress
            - listitem: Lust
          - button "Praise (1 action)"
          - button "Discipline (1 action)"
          - button "Order rest (1 action)" [disabled]
          - paragraph: This NPC has no city post.
```

# Test source

```ts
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
  320 |     };
  321 |   });
  322 | }
  323 | 
  324 | async function writeMetrics(info: TestInfo, name: string, value: unknown) {
  325 |   const path = info.outputPath(name);
  326 |   await writeFile(path, JSON.stringify(value, null, 2) + '\n', 'utf8');
  327 |   await info.attach(name, { path, contentType: 'application/json' });
  328 | }
  329 | 
  330 | const captureNames = ['profile', 'skills', '18plus', 'relationship', 'body-history', 'history'];
  331 | 
  332 | for (const viewport of desktops) test.describe('NPC sheet accessibility at ' + viewport.width + 'px', () => {
  333 |   test.use({ viewport });
  334 |   test('NPC sheet measured accessibility at ' + viewport.width + 'px', async ({ page }, info) => {
  335 |     const state = profileFixture(), npc = state.npcs[0];
  336 |     historyFixture(state, 5);
  337 |     adultFixture(state);
  338 |     npc.life.stress = 82;
  339 |     npc.life.working = false;
  340 |     await boot(page, state);
  341 |     await openSheet(page, npc.character.id);
  342 |     await tabTo(page, tab(page, 'Profile'));
  343 |     const measured = [];
  344 |     for (const [i, name] of names.entries()) {
> 345 |       await expect(tab(page, name)).toBeFocused();
      |                                     ^ Error: expect(locator).toBeFocused() failed
  346 |       await expect(panel(page, name)).toBeVisible();
  347 |       const sample = await measureSheet(sheet(page));
  348 |       measured.push({ name, ...sample });
  349 |       expect(sample.text.length).toBeGreaterThan(4);
  350 |       for (const text of sample.text) expect(text.ratio, text.label).toBeGreaterThanOrEqual(4.5);
  351 |       for (const button of sample.buttons) {
  352 |         expect(button.width).toBeGreaterThanOrEqual(44);
  353 |         expect(button.height).toBeGreaterThanOrEqual(44);
  354 |         expect(button.boundary, button.label ?? '').toBeGreaterThanOrEqual(3);
  355 |         if (button.selected) expect(button.fontWeight >= 600 || button.borderWidth >= 3).toBe(true);
  356 |       }
  357 |       expect(sample.focus.outline).toBeGreaterThanOrEqual(3);
  358 |       expect(sample.focus.ratio).toBeGreaterThanOrEqual(3);
  359 |       if (name === '18+') {
  360 |         expect(sample.markerContrast).toHaveLength(2);
  361 |         for (const ratio of sample.markerContrast) expect(ratio).toBeGreaterThanOrEqual(3);
  362 |       }
  363 |       if (viewport.width === 1280) {
  364 |         await tablist(page).evaluate(node => node.scrollIntoView({ block: 'start' }));
  365 |         const path = info.outputPath('npc-sheet-' + captureNames[i] + '-1280.png');
  366 |         await page.screenshot({ path, animations: 'disabled' });
  367 |         await info.attach(captureNames[i], { path, contentType: 'image/png' });
  368 |       }
  369 |       await page.keyboard.press('ArrowRight');
  370 |     }
  371 |     await writeMetrics(info, 'npc-sheet-accessibility-' + viewport.width + '.json', measured);
  372 |   });
  373 | });
  374 | 
  375 | for (const viewport of narrow) test.describe('NPC sheet reflow at ' + viewport.width + 'px', () => {
  376 |   test.use({ viewport });
  377 |   test('NPC sheet and NPC life report reflow at ' + viewport.width + 'px', async ({ page }, info) => {
  378 |     const state = reportFixture(), npc = state.npcs[0];
  379 |     state.city.world.week += 1;
  380 |     state.city.society!.acquisition = emptyAcquisition();
  381 |     npc.character.name = 'W'.repeat(64);
  382 |     state.profiles[0].identity.biography = 'B'.repeat(1000);
  383 |     historyFixture(state, 20);
  384 |     adultFixture(state);
  385 |     await boot(page, state);
  386 |     await openSheet(page, npc.character.id);
  387 |     await tabTo(page, tab(page, 'Profile'));
  388 |     const measured = [];
  389 |     for (const name of names) {
  390 |       await expect(tab(page, name)).toBeFocused();
  391 |       await expect(panel(page, name)).toBeVisible();
  392 |       const sample = await measureSheet(sheet(page));
  393 |       expect(sample.documentScrollWidth).toBeLessThanOrEqual(viewport.width);
  394 |       expect(sample.sheet.scrollWidth).toBeLessThanOrEqual(sample.sheet.clientWidth);
  395 |       const ring = sample.focus.outline + sample.focus.offset;
  396 |       expect(sample.focus.left - ring).toBeGreaterThanOrEqual(0);
  397 |       expect(sample.focus.right + ring).toBeLessThanOrEqual(viewport.width);
  398 |       for (const button of sample.buttons) {
  399 |         expect(button.width).toBeGreaterThanOrEqual(44);
  400 |         expect(button.height).toBeGreaterThanOrEqual(44);
  401 |       }
  402 |       for (const text of sample.text) {
  403 |         expect(text.left, text.label).toBeGreaterThanOrEqual(0);
  404 |         expect(text.right, text.label).toBeLessThanOrEqual(viewport.width);
  405 |       }
  406 |       measured.push({ name, ...sample });
  407 |       await page.keyboard.press('ArrowRight');
  408 |     }
  409 |     await go(page, 'city');
  410 |     await page.getByTestId('life-end-week').click();
  411 |     const notes = reportRegion(page).getByRole('region', { name: 'NPC life', exact: true });
  412 |     await expect(notes.getByText(npc.character.name, { exact: true })).toBeVisible();
  413 |     const report = await notes.evaluate(node => ({
  414 |       width: innerWidth, documentScroll: document.documentElement.scrollWidth, client: node.clientWidth, scroll: node.scrollWidth,
  415 |     }));
  416 |     expect(report.documentScroll).toBeLessThanOrEqual(report.width);
  417 |     expect(report.scroll).toBeLessThanOrEqual(report.client);
  418 |     await writeMetrics(info, 'npc-sheet-reflow-' + viewport.width + '.json', { measured, report });
  419 |   });
  420 | });
  421 | 
```