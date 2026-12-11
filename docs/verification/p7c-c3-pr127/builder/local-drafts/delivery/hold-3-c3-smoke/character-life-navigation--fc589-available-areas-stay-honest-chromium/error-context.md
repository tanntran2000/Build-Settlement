# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: character-life-navigation.spec.ts >> inventory shows equipment and player unavailable areas stay honest
- Location: tests\e2e\character-life-navigation.spec.ts:497:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).locator('.profile > [role="tabpanel"]').locator('p')
Timeout: 5000ms
- Expected  - 1
+ Received  + 1

  Array [
    "Leader of Haven.",
-   "Player work and interactions are not available yet.",
+   "Player work is not available yet.",
  ]

Call log:
  - Expect "toHaveText" locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).locator('.profile > [role="tabpanel"]').locator('p') with timeout 5000ms
  - waiting for locator('[data-life-view="characters"]').getByRole('region', { name: 'Character window', exact: true }).locator('.profile > [role="tabpanel"]').locator('p')
    14 × locator resolved to 2 elements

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
        - button "You · Leader of Haven" [pressed] [ref=e34] [cursor=pointer]
        - button "Luriel Saffronpath · Unassigned" [ref=e36] [cursor=pointer]
        - button "Bressa Willowfen · Unassigned" [ref=e38] [cursor=pointer]
        - button "Elsara Emberloom · Unassigned" [ref=e40] [cursor=pointer]
      - region "Character window" [ref=e41]:
        - generic [ref=e42]:
          - heading "Ana" [level=3] [ref=e43]
          - paragraph [ref=e44]: You · Leader of Haven
          - button "Previous" [disabled] [ref=e45]
          - button "Next" [ref=e46] [cursor=pointer]
        - generic [ref=e47]:
          - group "Full-body character display" [ref=e48]:
            - paragraph [ref=e49]: Character artwork unavailable.
          - tablist "Ana profile" [ref=e50]:
            - tab "Description" [ref=e51] [cursor=pointer]
            - tab "Inventory" [ref=e52] [cursor=pointer]
            - tab "Work" [active] [selected] [ref=e53] [cursor=pointer]
            - tab "Relations" [ref=e54] [cursor=pointer]
          - tabpanel "Work" [ref=e55]:
            - paragraph [ref=e56]: Leader of Haven.
            - paragraph [ref=e57]: Player work is not available yet.
```

# Test source

```ts
  413 |   const initial = makeLifeWithNpcs();
  414 |   initial.player.profile.private = { intimateHistory: { value: 'some', disclosure: 'known' } };
  415 |   await page.goto('/?mode=world-life'); await importLife(page, initial);
  416 |   await selectPerson(page, 'player');
  417 |   const disclosure = characterWindow(page).locator('details').filter({ hasText: 'Private (adult)' });
  418 |   await disclosure.locator('summary').click();
  419 |   const handle = (await disclosure.elementHandle())!;
  420 |   for (const role of ['player', 'npc']) {
  421 |     const invalid = JSON.parse(encodedLife(initial));
  422 |     const character = role === 'player' ? invalid.state.player.character : invalid.state.npcs[0].character;
  423 |     const profile = role === 'player' ? invalid.state.player.profile : invalid.state.profiles[0];
  424 |     character.age = 17; character.name = 'RejectedMinor';
  425 |     delete profile.private; delete profile.traits.intimacyKnowledge;
  426 |     await go(page, 'session'); const before = await lifeUiSnapshot(page);
  427 |     await putFile(page, JSON.stringify(invalid));
  428 |     await expect(page.getByTestId('life-shell').locator('[data-life-error][role="alert"]')).toHaveText('This checkpoint file is damaged or was changed and cannot be loaded. Your game was preserved.');
  429 |     await expectCheckpointRejectionPreservesUi(page, before, initial.city.world.week);
  430 |     expect(await handle.evaluate(el => el.isConnected && el.hasAttribute('open'))).toBe(true);
  431 |     await expect(page.getByText('RejectedMinor', { exact: false })).toHaveCount(0);
  432 |     await go(page, 'characters'); await expectOneCharacterWindow(page);
  433 |     await expect(characterWindow(page)).toHaveAttribute('data-character-id', 'player');
  434 |     await expect(disclosure.getByText('Intimate history: Some', { exact: true })).toBeVisible();
  435 |   }
  436 |   expect(await exportLife(page)).toEqual(initial);
  437 | });
  438 | 
  439 | test('one character window remembers areas and closes new-person disclosures', async ({ page }) => {
  440 |   await page.goto('/?mode=world-life');
  441 |   const session = makeLifeWithNpcs();
  442 |   await importLife(page, session);
  443 |   const before = await exportLife(page);
  444 |   await go(page, 'characters');
  445 |   await expectOneCharacterWindow(page);
  446 |   const characters = charactersView(page), window = characterWindow(page);
  447 |   const roster = characters.getByRole('navigation', { name: 'Character roster', exact: true });
  448 |   await expect(roster.getByRole('button').first()).toHaveText('You · Leader of Haven');
  449 |   await expect(window).toHaveAttribute('data-character-id', 'player');
  450 |   await expect(window.getByRole('heading', { name: 'Ana', exact: true })).toBeVisible();
  451 |   await expect(window.getByRole('button', { name: 'Previous', exact: true })).toBeDisabled();
  452 |   await expectOneCharacterWindow(page);
  453 |   await window.getByRole('button', { name: 'Next', exact: true }).click();
  454 |   await expect(window).toHaveAttribute('data-character-id', BROWSER_NPC_IDS[0]);
  455 |   await selectArea(page, 'Work');
  456 |   await expectOneCharacterWindow(page);
  457 |   await selectPerson(page, 'player');
  458 |   await selectArea(page, 'Inventory');
  459 |   await selectPerson(page, BROWSER_NPC_IDS[0]);
  460 |   await expect(window.getByRole('tab', { name: 'Work', exact: true })).toHaveAttribute('aria-selected', 'true');
  461 |   await selectPerson(page, 'player');
  462 |   await expect(window.getByRole('tab', { name: 'Inventory', exact: true })).toHaveAttribute('aria-selected', 'true');
  463 |   for (const id of ['player', ...session.npcs.map(n => n.character.id)]) {
  464 |     await selectPerson(page, id);
  465 |     await expectOneCharacterWindow(page);
  466 |     await selectArea(page, 'Description');
  467 |     const details = window.locator('details');
  468 |     await expect(details.locator('summary')).toHaveText(id === 'player' ? ['Attributes', 'Skills', 'History', 'Private (adult)'] : ['Attributes', 'Private (adult)']);
  469 |     for (const disclosure of await details.all()) await expect(disclosure).not.toHaveAttribute('open', /.*/);
  470 |     await window.getByText('Private (adult)', { exact: true }).click();
  471 |     for (const destination of ['city', 'reports', 'session', 'help', 'characters'] as const) await go(page, destination);
  472 |     await expect(details.filter({ hasText: 'Private (adult)' })).toHaveAttribute('open', '');
  473 |     await selectArea(page, 'Work'); await selectArea(page, 'Description');
  474 |     for (const disclosure of await details.all()) {
  475 |       await expect(disclosure).not.toHaveAttribute('open', /.*/);
  476 |       await disclosure.locator('summary').click();
  477 |     }
  478 |     await selectPerson(page, id === 'player' ? BROWSER_NPC_IDS[0] : 'player');
  479 |     await selectPerson(page, id);
  480 |     for (const disclosure of await details.all()) await expect(disclosure).not.toHaveAttribute('open', /.*/);
  481 |   }
  482 |   await expect(window.getByRole('button', { name: 'Next', exact: true })).toBeDisabled();
  483 |   await window.getByRole('button', { name: 'Previous', exact: true }).click();
  484 |   await expect(window).toHaveAttribute('data-character-id', BROWSER_NPC_IDS[1]);
  485 |   const description = window.getByRole('tab', { name: 'Description', exact: true });
  486 |   await description.focus(); await page.keyboard.press('ArrowLeft');
  487 |   await expect(window.getByRole('tab', { name: 'Relations', exact: true })).toBeFocused();
  488 |   await page.keyboard.press('ArrowRight'); await expect(description).toBeFocused();
  489 |   await page.keyboard.press('End');
  490 |   await expect(window.getByRole('tab', { name: 'Relations', exact: true })).toHaveAttribute('tabindex', '0');
  491 |   await expect(description).toHaveAttribute('tabindex', '-1');
  492 |   await page.keyboard.press('Home'); await expect(description).toBeFocused();
  493 |   await expect(characterTabs(page).locator('[role="tab"][tabindex="0"]')).toHaveCount(1);
  494 |   expect(await exportLife(page)).toEqual(before);
  495 | });
  496 | 
  497 | test('inventory shows equipment and player unavailable areas stay honest', async ({ page }) => {
  498 |   await page.goto('/?mode=world-life');
  499 |   const session = makeLifeWithNpcs();
  500 |   await importLife(page, session);
  501 |   for (const id of ['player', ...session.npcs.map(n => n.character.id)]) {
  502 |     await selectPerson(page, id);
  503 |     await expectOneCharacterWindow(page);
  504 |     const panel = await selectArea(page, 'Inventory');
  505 |     const equipment = panel.getByRole('region', { name: 'Equipment', exact: true });
  506 |     await expect(equipment).toBeVisible();
  507 |     await expect(equipment.locator('[data-item-slot]')).toHaveCount(id === 'player' ? 8 : 11);
  508 |     await expect(equipment.locator('[data-item-slot][data-locked="true"]')).toHaveCount(id === 'player' ? 0 : 3);
  509 |     await expect(equipment.getByRole('group', { name: 'Inventory filters', exact: true }).getByRole('button')).toHaveText(['All', 'Player', 'NPC', 'This slot', 'Equipment', 'Accessory', 'Outfit']);
  510 |   }
  511 |   await selectPerson(page, 'player');
  512 |   const work = await selectArea(page, 'Work');
> 513 |   await expect(work.locator('p')).toHaveText(['Leader of Haven.', 'Player work and interactions are not available yet.']);
      |                                   ^ Error: expect(locator).toHaveText(expected) failed
  514 |   await expect(work.locator('button,input,select')).toHaveCount(0);
  515 |   const relations = await selectArea(page, 'Relations');
  516 |   await expect(relations).toHaveText('Your own relationships are not tracked yet. Open a person to see how they regard you.');
  517 |   await expect(relations.locator('button,input,select,meter')).toHaveCount(0);
  518 | });
  519 | 
  520 | test('NPC Work uses the displayed post and reports stale choices locally', async ({ page }) => {
  521 |   await page.goto('/?mode=world-life');
  522 |   const session = makeLifeWithNpcs();
  523 |   session.city.tiles.find(t=>t.id==='spec-1')!.building=null;
  524 |   await importLife(page, session);
  525 |   await page.getByRole('button', { name: 'Select field-1', exact: true }).click();
  526 |   await page.getByLabel('Assigned workers (WF)', { exact: true }).fill('999');
  527 |   await page.getByRole('button', { name: 'Assign workers', exact: true }).click();
  528 |   await expect(page.locator('#trial-workers-error')).toBeVisible();
  529 |   const window = await selectPerson(page, BROWSER_NPC_IDS[0]);
  530 |   await selectArea(page, 'Work');
  531 |   const slots = window.getByRole('combobox');
  532 |   await slots.selectOption('plain-1');
  533 |   await selectPerson(page, BROWSER_NPC_IDS[1]); await selectArea(page, 'Work');
  534 |   await slots.selectOption('plain-1');
  535 |   await window.getByRole('button', { name: 'Assign', exact: true }).click();
  536 |   await expect(window.getByTestId(`npc-post-${BROWSER_NPC_IDS[1]}`)).toHaveText('Post: Manager — Food Processor (plain-1)');
  537 |   await selectPerson(page, BROWSER_NPC_IDS[0]);
  538 |   await expect(slots).toHaveValue('plain-1');
  539 |   await expect(slots.locator('option:checked')).toContainText('Unavailable');
  540 |   const revision = await page.getByTestId('life-shell').getAttribute('data-revision');
  541 |   await window.getByRole('button', { name: 'Assign', exact: true }).click();
  542 |   await expect(window.getByRole('alert')).toContainText('already');
  543 |   await expect(page.getByTestId('life-shell')).toHaveAttribute('data-revision', revision!);
  544 |   await expect(slots).toHaveValue('field-1');
  545 |   await expect(slots.locator('option')).toHaveText(['Manager — Farm (field-1)']);
  546 |   await go(page, 'help'); await go(page, 'characters');
  547 |   await expect(window.getByRole('alert')).toContainText('already');
  548 |   await selectPerson(page, BROWSER_NPC_IDS[1]);
  549 |   await expect(window.getByRole('alert')).toHaveCount(0);
  550 |   await window.getByRole('button', { name: 'Unassign', exact: true }).click();
  551 |   await expect(slots).toHaveValue('field-1');
  552 |   await slots.selectOption('plain-1');
  553 |   await window.getByRole('button', { name: 'Assign', exact: true }).click();
  554 |   await selectPerson(page, BROWSER_NPC_IDS[0]);
  555 |   await window.getByRole('button', { name: 'Assign', exact: true }).click();
  556 |   await expect(window.getByRole('alert')).toHaveCount(0);
  557 |   await expect(charactersView(page).getByTestId(`character-${BROWSER_NPC_IDS[0]}`)).toContainText('Manager — Farm (field-1)');
  558 |   await expect(window.locator('header')).toContainText('Manager — Farm (field-1)');
  559 |   await selectArea(page, 'Description');
  560 |   await expect(window.getByTestId(`profile-${BROWSER_NPC_IDS[0]}-long`)).toContainText('currently manages the Farm.');
  561 |   await go(page, 'city');
  562 |   await expect(page.getByTestId('trial-tile-field-1')).toContainText(session.npcs[0].character.name);
  563 |   await expect(page.getByLabel('Assigned workers (WF)', { exact: true })).toHaveValue('999');
  564 |   await expect(page.locator('#trial-workers-error')).toBeVisible();
  565 |   await selectPerson(page, BROWSER_NPC_IDS[2]); await selectArea(page, 'Work');
  566 |   await expect(window.getByText('No free manager post. Build a Farm, Processor, Logging Camp, Mine, Workshop or Market.', { exact: true })).toBeVisible();
  567 |   await expect(window.getByRole('combobox')).toHaveCount(0);
  568 |   await selectPerson(page, BROWSER_NPC_IDS[0]); await selectArea(page, 'Work');
  569 |   await page.getByTestId('life-end-week').click(); await go(page, 'characters');
  570 |   await expect(window.getByRole('button', { name: 'Unassign', exact: true })).toBeDisabled();
  571 |   await selectPerson(page, BROWSER_NPC_IDS[1]);
  572 |   await expect(window.getByRole('button', { name: 'Unassign', exact: true })).toBeDisabled();
  573 |   await go(page, 'reports'); await page.getByRole('button', { name: 'Plan next week', exact: true }).click();
  574 |   await selectPerson(page, BROWSER_NPC_IDS[0]);
  575 |   await window.getByRole('button', { name: 'Unassign', exact: true }).click();
  576 |   await expect(slots).toHaveValue('field-1');
  577 |   await expect(window.locator('header')).toContainText('Unassigned');
  578 |   await expect(charactersView(page).getByTestId(`character-${BROWSER_NPC_IDS[0]}`)).toContainText('Unassigned');
  579 |   await selectArea(page, 'Description');
  580 |   await expect(window.getByTestId(`profile-${BROWSER_NPC_IDS[0]}-long`)).toContainText('currently holds no post.');
  581 |   await go(page, 'city'); await expect(page.getByTestId('trial-tile-field-1')).toContainText('Unassigned');
  582 |   await page.getByTestId('life-end-week').click();
  583 |   await selectPerson(page, BROWSER_NPC_IDS[0]); await selectArea(page, 'Work');
  584 |   await expect(slots).toBeDisabled();
  585 |   await expect(window.getByRole('button', { name: 'Assign', exact: true })).toBeDisabled();
  586 | });
  587 | 
  588 | test('life shell navigation is read-only', async ({ page }) => {
  589 |   await page.goto('/?mode=world-life');
  590 |   const initial = makeLife();
  591 |   await importLife(page, initial);
  592 |   const shell = page.getByTestId('life-shell');
  593 |   await expect(page.getByRole('heading', { level: 1 })).toHaveText('Character Life');
  594 |   await expect(page.getByRole('navigation', { name: 'Main' }).locator('[id^="life-nav-"]')).toHaveText(['Information', 'Player', 'Population', 'Session', 'Help', 'Options', 'Main menu']);
  595 |   await expect(page.locator('[data-life-view]')).toHaveCount(5);
  596 |   const beforeSession = await exportLife(page), beforeRevision = await shell.getAttribute('data-revision');
  597 |   await go(page, 'city');
  598 |   await page.getByRole('button', { name: 'Select field-1', exact: true }).click();
  599 |   await page.getByLabel('Assigned workers (WF)', { exact: true }).fill('3');
  600 |   await page.getByLabel('Building type', { exact: true }).selectOption('workshop');
  601 |   const outside = page.getByRole('region', { name: 'Outside world', exact: true }).locator('details');
  602 |   await expect(outside).not.toHaveAttribute('open', /.*/);
  603 |   await outside.locator('summary').click();
  604 |   for (const destination of ['characters', 'reports', 'session', 'help', 'city'] as const) {
  605 |     await go(page, destination);
  606 |     await expect(page.locator('[data-life-view]:not([hidden])')).toHaveCount(1);
  607 |     await expect(shell).toHaveAttribute('data-revision', beforeRevision!);
  608 |     await expect(page.locator(`#life-${destination}-heading`)).toBeVisible();
  609 |   }
  610 |   await expect(page.getByLabel('Assigned workers (WF)', { exact: true })).toHaveValue('3');
  611 |   await expect(page.getByLabel('Building type', { exact: true })).toHaveValue('workshop');
  612 |   await expect(outside).toHaveAttribute('open', '');
  613 |   await expect(page.locator('#trial-workers-draft')).toHaveText('Unapplied draft. Assigned workforce remains 2 WF. Select Assign workers to apply.');
```