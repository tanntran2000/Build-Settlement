# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: household.spec.ts >> renewal renders in the ledger, roster, sheet and Homes with a keyboard path at 1600
- Location: tests\e2e\household.spec.ts:23:3

# Error details

```
Error: expect(locator).toBeFocused() failed

Locator: getByTestId('npc-sheet').getByRole('tab', { name: 'History' })
Expected: focused
Error: strict mode violation: getByTestId('npc-sheet').getByRole('tab', { name: 'History' }) resolved to 2 elements:
    1) <button role="tab" type="button" id="c1-tab-4" tabindex="-1" class="svelte-g8hst5" aria-selected="false" aria-controls="c1-panel-4">Body history</button> aka getByRole('tab', { name: 'Body history' })
    2) <button role="tab" tabindex="0" type="button" id="c1-tab-5" aria-selected="true" class="svelte-g8hst5" aria-controls="c1-panel-5">History</button> aka getByRole('tab', { name: 'History', exact: true })

Call log:
  - Expect "toBeFocused" getByTestId('npc-sheet').getByRole('tab', { name: 'History' }) with timeout 5000ms
  - waiting for getByTestId('npc-sheet').getByRole('tab', { name: 'History' })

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
          - generic [ref=e13]: Gold 104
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
        - button "Ardis Frostmere · Unassigned" [pressed] [ref=e36] [cursor=pointer]
      - region "Character window" [ref=e37]:
        - generic [ref=e38]:
          - heading "Ardis Frostmere" [level=3] [ref=e39]
          - paragraph [ref=e40]: Unassigned
          - button "Previous" [ref=e41] [cursor=pointer]
          - button "Next" [disabled] [ref=e42]
        - generic [ref=e43]:
          - group "Full-body character display" [ref=e44]:
            - paragraph [ref=e45]: Character artwork unavailable.
          - tablist "Ardis Frostmere profile" [ref=e46]:
            - tab "Description" [selected] [ref=e47] [cursor=pointer]
            - tab "Inventory" [ref=e48] [cursor=pointer]
            - tab "Work" [ref=e49] [cursor=pointer]
            - tab "Relations" [ref=e50] [cursor=pointer]
          - tabpanel "Description" [ref=e51]:
            - generic [ref=e52]:
              - tablist "NPC sheet" [ref=e53]:
                - tab "Profile" [ref=e54] [cursor=pointer]
                - tab "Skills" [ref=e55] [cursor=pointer]
                - tab "18+" [ref=e56] [cursor=pointer]
                - tab "Relationship" [ref=e57] [cursor=pointer]
                - tab "Body history" [ref=e58] [cursor=pointer]
                - tab "History" [active] [selected] [ref=e59] [cursor=pointer]
              - tabpanel "History" [ref=e60]:
                - generic [ref=e61]:
                  - region "Posts" [ref=e62]:
                    - heading "Posts" [level=4] [ref=e63]
                    - generic [ref=e64]:
                      - generic [ref=e65]:
                        - term [ref=e66]: Post assigned
                        - definition [ref=e67]: "0"
                      - generic [ref=e68]:
                        - term [ref=e69]: Post cleared
                        - definition [ref=e70]: "0"
                  - region "Wellbeing" [ref=e71]:
                    - heading "Wellbeing" [level=4] [ref=e72]
                    - generic [ref=e73]:
                      - generic [ref=e74]:
                        - term [ref=e75]: Exhausted
                        - definition [ref=e76]: "0"
                      - generic [ref=e77]:
                        - term [ref=e78]: Recovered
                        - definition [ref=e79]: "0"
                  - region "Milestones" [ref=e80]:
                    - heading "Milestones" [level=4] [ref=e81]
                    - generic [ref=e83]:
                      - term [ref=e84]: Birthday
                      - definition [ref=e85]: "0"
                  - region "Starting past" [ref=e86]:
                    - heading "Starting past" [level=4] [ref=e87]
                    - generic [ref=e88]:
                      - generic [ref=e89]:
                        - term [ref=e90]: Outsider partners
                        - definition [ref=e91]: "2"
                      - generic [ref=e92]:
                        - term [ref=e93]: Brothel customers
                        - definition [ref=e94]: "2"
                      - generic [ref=e95]:
                        - term [ref=e96]: Threesome
                        - definition [ref=e97]: "0"
                      - generic [ref=e98]:
                        - term [ref=e99]: With another NPC
                        - definition [ref=e100]: "0"
                - heading "Recent events" [level=4] [ref=e101]
                - paragraph [ref=e102]: No events recorded.
              - region "Actions for Ardis Frostmere" [ref=e103]:
                - heading "Actions" [level=4] [ref=e104]
                - paragraph [ref=e105]: Actions 5/5
                - generic [ref=e106]:
                  - generic [ref=e107]: Date venue
                  - combobox "Date venue" [ref=e108]:
                    - option "Tavern" [selected]
                  - paragraph [ref=e109]: A built Brothel is required for a Date.
                - generic [ref=e110]:
                  - button "Talk (1 action)" [ref=e112] [cursor=pointer]
                  - generic [ref=e113]:
                    - button "Gift (1 action)" [disabled] [ref=e114]
                    - paragraph [ref=e115]: Select an item in storage.
                  - generic [ref=e116]:
                    - button "Date (1 action)" [disabled] [ref=e117]
                    - paragraph [ref=e118]: An operating Tavern is required for a Date.
                    - paragraph [ref=e119]: Uncertain
                    - list [ref=e120]:
                      - listitem [ref=e121]: affection
                      - listitem [ref=e122]: obedience
                      - listitem [ref=e123]: Lust
                  - generic [ref=e124]:
                    - button "Intimacy (1 action)" [ref=e125] [cursor=pointer]
                    - paragraph [ref=e126]: Uncertain
                    - list [ref=e127]:
                      - listitem [ref=e128]: affection
                      - listitem [ref=e129]: obedience
                      - listitem [ref=e130]: Intimacy
                  - button "Praise (1 action)" [ref=e132] [cursor=pointer]
                  - button "Discipline (1 action)" [ref=e134] [cursor=pointer]
                  - generic [ref=e135]:
                    - button "Order rest (1 action)" [disabled] [ref=e136]
                    - paragraph [ref=e137]: This NPC has no city post.
```

# Test source

```ts
  1  | import { expect, test } from '@playwright/test';
  2  | import { DEFAULT_PLAYER_DRAFT, createCharacterLifeSession, type CharacterLifeSessionState } from '@haven/core';
  3  | import { executeCharacterLifeCommand } from '@haven/simulation';
  4  | import { expectReport, go, importLife, keyActivate, selectPerson } from './character-life-navigation.helpers.js';
  5  | 
  6  | function act(state: CharacterLifeSessionState, type: string, fields: Record<string, unknown> = {}) {
  7  |   const result = executeCharacterLifeCommand(state, { type, expectedRevision: state.city.revision, ...fields });
  8  |   if (!result.success) throw Error(result.error.message);
  9  |   return result;
  10 | }
  11 | 
  12 | function household() {
  13 |   const made = createCharacterLifeSession(42, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Keeper' });
  14 |   if (!made.success) throw Error(made.error.message);
  15 |   let state = act(made.value, 'BUILD', { tileId: 'service-1', typeId: 'guild' }).next;
  16 |   state = act(state, 'BUY_NPC', { source: 'guild', slot: 0, homeTileId: 'estate-2' }).next;
  17 |   state.npcs[0].household.contract!.weeksLeft = 1;
  18 |   state.npcs[0].life.history.counters['partners.outsider'] = 2;
  19 |   return state;
  20 | }
  21 | 
  22 | for (const width of [1280, 1600]) {
  23 |   test('renewal renders in the ledger, roster, sheet and Homes with a keyboard path at ' + width, async ({ page }) => {
  24 |     await page.setViewportSize({ width, height: 900 });
  25 |     const state = household(), npc = state.npcs[0], { id, name } = npc.character;
  26 |     await page.goto('/?mode=world-life');
  27 |     await importLife(page, state);
  28 |     await go(page, 'characters');
  29 |     await selectPerson(page, id);
  30 |     const sheet = page.getByTestId('npc-sheet');
  31 |     for (const [label, value] of [['Status', 'Servant'], ['Home', "Retainers' Hall (estate-2)"], ['Weeks left', '1'], ['Weekly wage', '2 Gold']]) {
  32 |       await expect(sheet.getByText(label, { exact: true }).locator('xpath=following-sibling::dd')).toHaveText(value);
  33 |     }
  34 |     const profile = sheet.getByRole('tab', { name: 'Profile' });
  35 |     await profile.focus();
  36 |     await profile.press('End');
> 37 |     await expect(sheet.getByRole('tab', { name: 'History' })).toBeFocused();
     |                                                               ^ Error: expect(locator).toBeFocused() failed
  38 |     const past = sheet.getByRole('region', { name: 'Starting past', exact: true });
  39 |     const outsiderPartners = past.getByText('Outsider partners', { exact: true });
  40 |     await expect(outsiderPartners.locator('xpath=following-sibling::dd')).toHaveText('2');
  41 |     const result = act(state, 'END_WEEK', { expectedWeek: 1 });
  42 |     await keyActivate(page, page.getByTestId('life-end-week'));
  43 |     await expectReport(page, result.report!);
  44 |     await expect(page.getByRole('region', { name: 'Household activity' }).getByRole('listitem')).toHaveText([
  45 |       'Recruited · ' + name, 'Wages paid · 2 Gold', 'Contract notice · ' + name,
  46 |     ]);
  47 |     await go(page, 'characters');
  48 |     const roster = page.getByRole('navigation', { name: 'Character roster' });
  49 |     await expect(roster.getByRole('button', { name: 'Renew contract' })).toHaveAccessibleDescription('Plan next week to answer notices.');
  50 |     await go(page, 'reports');
  51 |     await keyActivate(page, page.getByRole('button', { name: 'Plan next week', exact: true }));
  52 |     await go(page, 'city');
  53 |     await keyActivate(page, page.getByTestId('trial-tile-estate-2'));
  54 |     const homes = page.getByRole('region', { name: 'Home residents' });
  55 |     await expect(homes.getByRole('button', { name: 'Let her go' })).toBeVisible();
  56 |     await go(page, 'characters');
  57 |     await selectPerson(page, id);
  58 |     await expect(sheet.getByRole('group', { name: 'Notice for ' + name })).toBeVisible();
  59 |     await keyActivate(page, roster.getByRole('button', { name: 'Renew contract' }));
  60 |     await expect(roster.getByTestId('character-' + id)).toBeFocused();
  61 |     await expect(sheet.getByRole('button', { name: 'Renew contract' })).toHaveCount(0);
  62 |     await expect(page.getByTestId('life-end-week')).toBeEnabled();
  63 |     expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  64 |   });
  65 | }
  66 | 
```