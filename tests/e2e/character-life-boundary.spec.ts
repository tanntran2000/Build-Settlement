import { expect,test,type Locator,type Page } from '@playwright/test';
import {
isCharacterLifeSessionState,
SOCIETY_PLOT_IDS,societyPlot,societyStaff,outsidePlot,
WEEKLY_RESOURCE_KEYS,npcAgeTitle,
type CharacterLifeSessionState,
type NpcLife,
type TileTrialReport
} from '../../packages/core/src/index.ts';
import { serializeCharacterLifeSave } from '../../packages/persistence/src/character-life-save.ts';
import { executeCharacterLifeCommand } from '../../packages/simulation/src/character-life-command.ts';
import type { Observation, VisibleCharacter } from '../../packages/simulation/src/character-life-observation.ts';
import { formatMilli } from '../../packages/ui/src/milli-format.ts';
import { BROWSER_NPC_IDS, makeLifeWithNpcs,openReportDetails, characterPanel,charactersView,characterWindow,expectOneCharacterWindow,expectReport,go,observeSheetLife,reportFulfillment,reportRegion,selectArea,selectNpcSheetTab,selectPerson } from './character-life-navigation.helpers.ts';

const button = (scope: Page | Locator, name: string) => scope.getByRole('button', { name, exact: true });
const region = (page: Page, name: string) => page.getByRole('region', { name, exact: true });
const title = (key: string) => key[0].toUpperCase() + key.slice(1);
const numbers = (values: VisibleCharacter['stats']['skills' | 'needs' | 'emotions']) => Object.entries(values).map(([key, n]) => `${title(key)} ${n}`).join(' · ');

function fixture() {
  const session = makeLifeWithNpcs();
  expect(isCharacterLifeSessionState(session)).toBe(true);
  session.player.character.age = 25;
  session.player.profile.appearance.measurements = { chestCm: 94, waistCm: 76, hipsCm: 101, disclosure: 'known' };
  session.player.profile.private = { intimateHistory: { value: 'none', disclosure: 'known' } };
  session.player.profile.traits.intimacyKnowledge = 42;
  for (const [i, age] of [27, 31, 24].entries()) {
    session.npcs[i].character.age = age;
    session.npcs[i].life.birthWeek = session.city.world.week - age * 40;
  }
  const [known, unknown, absent] = session.profiles;
  expect(session.profiles.map(p => p.id)).toEqual(BROWSER_NPC_IDS);
  known.appearance.measurements = { chestCm: 88, waistCm: 67, hipsCm: 96, disclosure: 'known' };
  known.private = { intimateHistory: { value: 'some', disclosure: 'known' } };
  known.traits.intimacyKnowledge = 63;
  unknown.appearance.measurements = { chestCm: 63, waistCm: 47, hipsCm: 169, disclosure: 'unknown' };
  unknown.private = { intimateHistory: { value: 'some', disclosure: 'unknown' } };
  unknown.traits.intimacyKnowledge = 71;
  unknown.traits.attractiveness = 50;
  unknown.traits.learningAptitude = 55;
  unknown.traits.warmth = 78;
  delete absent.appearance.measurements;
  delete absent.private;
  delete absent.traits.intimacyKnowledge;
  expect(isCharacterLifeSessionState(session)).toBe(true);
  return session;
}

async function profileParity(page: Page, scope: Locator, c: VisibleCharacter, life?: NpcLife) {
  const panel = characterPanel(page);
  await expectOneCharacterWindow(page);
  await selectArea(page, 'Description');
  if (life) await selectNpcSheetTab(page, 'Profile');
  await expect(scope.getByTestId(`profile-${c.id}-short`)).toHaveText(c.shortDescription);
  await expect(scope.getByTestId(`profile-${c.id}-long`)).toHaveText(c.longDescription);
  await expect(panel.getByRole('heading', { name: 'Identity and appearance', exact: true })).toBeVisible();
  const identity = panel.locator('[data-character-identity]');
  await expect(identity.locator('dt')).toHaveText([...c.profileRows.map(r => r.label), ...c.traits.map(t => t.name)]);
  await expect(identity.locator('dd')).toHaveText([...c.profileRows.map(r => r.value), ...c.traits.map(t => t.summary)]);
  for (const trait of c.traits) {
    await expect(panel.getByText(trait.name, { exact: true })).toHaveCount(1);
    await expect(panel.getByText(trait.summary, { exact: true })).toHaveCount(1);
  }
  await expect(panel.locator('details details')).toHaveCount(0);
  const privateDetails = panel.locator('details').filter({ hasText: 'Private (adult)' });
  await expect(privateDetails).not.toHaveAttribute('open', /.*/);
  await panel.getByText('Private (adult)', { exact: true }).click();
  const disclosure = {
    player: ['94 / 76 / 101 cm', 'None', 42],
    [BROWSER_NPC_IDS[0]]: ['88 / 67 / 96 cm', 'Some', 63],
    [BROWSER_NPC_IDS[1]]: ['Unknown', 'Unknown', 71],
    [BROWSER_NPC_IDS[2]]: ['Unknown', 'Not recorded', null],
  } as const;
  const [measurements, history, knowledge] = disclosure[c.id as keyof typeof disclosure];
  expect(c.profileRows.find(r => r.label === 'Measurements')?.value).toBe(measurements);
  expect(c.adult).toEqual({ intimacyKnowledge: knowledge, intimateHistory: history });
  const measurementRow = panel.locator('dl > div').filter({ has: page.getByText('Measurements', { exact: true }) });
  await expect(measurementRow.locator('dd')).toHaveText(measurements);
  await expect(panel.getByText(`Intimate history: ${c.adult.intimateHistory}`, { exact: true })).toBeVisible();
  await expect(panel.getByText(`Intimacy Knowledge: ${c.adult.intimacyKnowledge ?? 'Not recorded'}`, { exact: true })).toBeVisible();
  expect(await page.content()).not.toContain('63 / 47 / 169');
  if (c.id === BROWSER_NPC_IDS[1]) {
    expect(await panel.evaluate(el => el.outerHTML)).not.toMatch(/\b(?:63|47|169)\b/);
    await expect(panel.getByText('Intimate history: Some', { exact: true })).toHaveCount(0);
    await expect(panel.getByText('Intimate history: None', { exact: true })).toHaveCount(0);
    await expect(panel.getByText('Intimate history: Unknown', { exact: true })).toHaveCount(1);
  }
  const attributes = panel.locator('details').filter({ hasText: 'Attributes' });
  await attributes.locator('summary').click();
  const emotions = Object.entries(c.stats.emotions).filter(([key]) => !life || key !== 'stress');
  await expect(attributes.locator('p')).toHaveText([...(life ? [] : [`Health ${c.stats.health}`]), `Needs: ${numbers(c.stats.needs)}`, `Emotions: ${emotions.map(([key, value]) => `${title(key)} ${value}`).join(' · ')}`]);
  if (life) {
    await expect(panel.getByText(/^Health \d/)).toHaveCount(0);
    const skills = await selectNpcSheetTab(page, 'Skills');
    await expect(skills.locator('dt')).toHaveText(Object.keys(c.stats.skills).map(title));
    await expect(skills.locator('dd')).toHaveText(Object.values(c.stats.skills).map(String));
    const history = await selectNpcSheetTab(page, 'History');
    if (life.history.recent.length) {
      const labels: Record<string, string> = { 'post-assigned': 'Post assigned', 'post-cleared': 'Post cleared', exhausted: 'Exhausted', recovered: 'Recovered', birthday: 'Birthday' };
      const events = life.history.recent.slice().reverse().map(({ week, kind }) =>
        `Week ${(week - 1) % 40 + 1} · Year ${Math.floor((week - 1) / 40) + 1} · ${labels[kind]}`);
      await expect(history.getByRole('list', { name: 'Recent events', exact: true }).getByRole('listitem')).toHaveText(events);
    } else await expect(history.getByText('No events recorded.', { exact: true })).toBeVisible();
  } else {
    const skills = panel.locator('details').filter({ hasText: 'Skills' });
    await skills.locator('summary').click();
    await expect(skills.locator('p')).toHaveText(`Skills: ${numbers(c.stats.skills)}`);
    const memories = panel.locator('details').filter({ has: page.getByText('History', { exact: true }) });
    await memories.locator('summary').click();
    await expect(memories.locator('p')).toHaveText('No memories yet.');
  }
  await selectArea(page, 'Relations');
  if (c.relationship) {
    await expect(panel.getByText('Toward you:', { exact: true })).toBeVisible();
    await expect(panel.locator('dt')).toHaveText(Object.keys(c.relationship).map(title));
    await expect(panel.locator('dd')).toHaveText(Object.values(c.relationship).map(String));
  } else await expect(panel).toHaveText('Your own relationships are not tracked yet. Open a person to see how they regard you.');
  await expect(panel.getByRole('meter')).toHaveCount(0);
  await selectArea(page, 'Inventory');
  const equipment = panel.getByRole('region', { name: 'Equipment', exact: true });
  await expect(equipment).toBeVisible();
  await expect(equipment.locator('[data-item-slot]')).toHaveCount(c.id === 'player' ? 8 : 14);
  await expect(equipment.getByRole('group', { name: 'Intimate', exact: true }).locator('[data-item-slot]')).toHaveCount(c.id === 'player' ? 0 : 6);
  await expect(equipment.getByRole('group', { name: 'Inventory filters', exact: true }).getByRole('button')).toHaveText(['All', 'Player', 'NPC', 'This slot', 'Equipment', 'Accessory', 'Outfit']);
  await expectOneCharacterWindow(page);
}

async function reportParity(page: Page, o: Observation, fullReport: Readonly<TileTrialReport> | null, expected: CharacterLifeSessionState) {
  await go(page, 'reports');
  await expect(button(page, 'Plan next week')).toHaveAttribute('aria-disabled', String(!o.actionTypes.includes('NEXT_WEEK')));
  const panel = reportRegion(page), r = o.lastReport;
  if (!r) { await expect(panel.getByText('No resolved week yet', { exact: true })).toBeVisible(); await expect(panel.getByRole('table',{name:'Weekly stock ledger',exact:true})).toHaveCount(0); return; }
  expect(fullReport).not.toBeNull();
  if (!fullReport) throw new Error('Missing complete executor report for parity');
  await expectReport(page, fullReport);
  expect(r.immigration).toBeDefined();
  const immigration = r.immigration!;
  await expect(panel.getByTestId('trial-immigration')).toHaveText(`Population: ${immigration.populationBefore} → ${immigration.populationAfter} · ${immigration.arrivals} arrivals · Available next week.`);
  const g = r.goods;
  await expect(panel.getByTestId('trial-goods')).toHaveText(`Goods service: ${formatMilli(g.servedMilli)} / ${formatMilli(g.demandMilli)} · ${g.demandMilli === 0 ? 'No demand' : `${g.fulfillmentBps / 100}%`}. Materials used once: ${formatMilli(g.woodUsed)} Wood, ${formatMilli(g.ironUsed)} Iron. Revenue: ${formatMilli(g.revenueMilli)} Gold.`);
  await expect(panel.getByText(/^Tax:/)).toHaveText(`Tax: ${formatMilli(r.taxMilli)} Gold. Upkeep covered: ${formatMilli(r.upkeepPaidMilli)} Gold; unfunded: ${formatMilli(r.unpaidUpkeepMilli)} Gold (no debt). Farm batch payment: ${formatMilli(r.farmBatchGoldMilli)} Gold; extra Farm upkeep: ${formatMilli(r.farmExtraUpkeepMilli)} Gold.`);
  await expect(panel.getByText(/^Food consumed:/)).toHaveText(`Food consumed: ${formatMilli(r.foodConsumedMilli)} / ${formatMilli(r.foodDemandMilli)} · ${reportFulfillment(r.foodConsumedMilli, r.foodDemandMilli)}.`);
  await expect(panel.getByText(/^Happiness:/)).toHaveText(`Happiness: ${r.happinessBefore} → ${r.happinessAfter}.`);
  await openReportDetails(page, 'quartermaster');
  const rows = panel.getByRole('table', { name: 'Weekly stock ledger' }).locator('tbody tr');
  await expect(rows).toHaveCount(WEEKLY_RESOURCE_KEYS.length);
  for (const [i, key] of WEEKLY_RESOURCE_KEYS.entries()) {
    await expect(rows.nth(i).getByRole('rowheader')).toHaveText(key);
    await expect(rows.nth(i).getByRole('cell')).toHaveText([r.before[key], r.after[key] - r.before[key], r.after[key]].map(formatMilli));
  }
  const activity = panel.locator('details:has(> summary:text-is("Building activity"))');
  if (await activity.getAttribute('open') === null) await activity.locator(':scope > summary').click();
  await expect(activity.locator('li')).toHaveText(r.activities);
  for (const item of await activity.locator('li').all()) await expect(item).toBeVisible();
  await expect(panel.getByText('Previous report · Planning is active.', { exact: true })).toHaveCount(o.phase === 'planning' ? 1 : 0);
}

async function uiParity(page: Page, o: Observation, fullReport: Readonly<TileTrialReport> | null, expected: CharacterLifeSessionState) {
  await go(page, 'city');
  const s = o.settlement;
  const shell = page.getByTestId('life-shell');
  await expect(shell).toHaveAttribute('data-revision', String(o.revision));
  await expect(shell.locator('aside').getByText(/^Week \d+ · Year \d+ · (Planning|Report)$/)).toHaveText(`Week ${((o.week - 1) % 40) + 1} · Year ${Math.floor((o.week - 1) / 40) + 1} · ${title(o.phase)}`);
  await page.locator('#life-nav-information').click();
  for (const key of WEEKLY_RESOURCE_KEYS.filter(key => key !== 'food')) await expect(page.getByTestId(key==='gold'?'trial-stock-gold':`trial-storage-${key}`)).toHaveText(formatMilli(s.stocks[key]));
  await expect(region(page, 'City stocks').locator('p strong')).toHaveText(String(s.happiness));
  await go(page, 'city');
  const c=expected.city.society!.classes;
  const available={basic:Math.floor(c.free/10)+Math.floor(Object.values(c.bound).reduce((a,b)=>a+b,0)/10),makers:Math.floor(c.makers.common/10),luminaries:Math.floor(c.luminaries.common/10),merchants:Math.floor(c.merchants.common/10)};
  const poolText=Object.entries(available).map(([id,n])=>`${title(id)} ${expected.city.tiles.reduce((sum,t)=>sum+(t.building?.enabled&&societyStaff(t.building.typeId)===id?t.building.workers:0),0)}/${n}`).join(' '+String.fromCharCode(183)+' ')+' WF assigned';
  await page.locator('#life-nav-population').click();
  await expect(page.getByRole('dialog', { name: 'Population', exact: true }).getByText(/^\d+ residents/)).toHaveText(`${s.residents} residents · ${poolText}`);
  await go(page, 'city');
  const food = page.locator('[data-life-view="city"] details').filter({ has: page.getByText('Food requirements', { exact: true }) });
  if (await food.getAttribute('open') === null) await food.locator('summary').click();
  await expect(food.getByTestId('trial-stock-food')).toHaveText(formatMilli(s.stocks.food));
  const outside = o.outside;
  const disclosure = region(page, 'Outside world').locator('details');
  if (await disclosure.getAttribute('open') === null) await disclosure.locator('summary').click();
  await expect(region(page, 'Outside world').getByText(/^Outside tiles:/)).toHaveText(`Outside tiles: ${outside.total} · Yours: ${outside.mine} · Held by other factions: ${outside.others} · Neutral: ${outside.neutral} · Explored by you: ${outside.explored}`);
  const openOutside=o.tiles.filter(t=>t.terrain!=='town').filter(t=>outsidePlot(t.id)!.ring<=expected.city.society!.wallRing);
  await expect(region(page, 'Outside tiles').getByRole('button',{name:/^Select /})).toHaveCount(openOutside.length);
  expect(await region(page, 'Outside tiles').getByRole('button',{name:/^Select /}).evaluateAll(buttons => buttons.map(b => b.getAttribute('aria-label')))).toEqual(openOutside.map(t => `Select ${t.id}`));
  for(const tile of o.tiles.filter(t=>t.terrain!=='town'&&!openOutside.includes(t))){
    const card=page.locator(`[data-outside-plot="${tile.id}"]`);
    await expect(card).toContainText(`Locked ${String.fromCharCode(183)} opens with Ring ${outsidePlot(tile.id)!.ring}`);
    await expect(page.getByTestId(`trial-tile-${tile.id}`)).toHaveCount(0);
  }
  for (const tile of openOutside) {
    const element = page.getByTestId(`trial-tile-${tile.id}`), b = tile.building;
    await expect(element).toHaveAttribute('aria-label', `Select ${tile.id}`);
    await expect(element.locator('strong')).toHaveText(tile.id);
    const manager = b ? o.npcs.find(n => n.postTileId === tile.id)?.name ?? 'Unassigned' : 'No manager post';
    await expect(element.locator('span')).toHaveText(b ? [tile.terrain, o.buildings.find(d => d.typeId === b.typeId)!.name,
      `Level ${b.level} · ${b.workers} WF · ${b.enabled ? 'Enabled' : 'Paused'}`, manager] : [tile.terrain, 'Empty', manager]);
    await element.click();
    const manage = region(page, 'Manage tile');
    await expect(manage.getByRole('heading').first()).toHaveText(`${tile.id} · ${tile.terrain}`);
    if (b) {
      const definition = o.buildings.find(d => d.typeId === b.typeId)!;
      await expect(manage.getByRole('heading').nth(1)).toHaveText(`${definition.name} · Level ${b.level}`);
      await expect(manage.getByText(/^Upkeep:/)).toHaveText(`Upkeep: ${formatMilli(definition.upkeepMilli * b.level)} Gold/week. Farm batch Gold credits this Farm's upkeep.`);
      await expect(manage.getByText(/^Capacity:/)).toHaveText(`Capacity: ${definition.maxWorkers * b.level} WF.`);
      await expect(manage.getByText(/^Maximum level:/)).toHaveText(`Maximum level: ${definition.maxLevel}.`);
      if (b.level < definition.maxLevel) await expect(manage.getByText(/^Upgrade cost:/)).toHaveText(`Upgrade cost: ${formatMilli(definition.cost.gold * (b.level + 1))} Gold, ${formatMilli(definition.cost.wood * (b.level + 1))} Wood, ${formatMilli(definition.cost.iron * (b.level + 1))} Iron.`);
      else await expect(manage.getByText('Maximum trial level.', { exact: true })).toBeVisible();
    }
  }
  for(const id of SOCIETY_PLOT_IDS){
    const plot=societyPlot(id)!;
    if(plot.ring>expected.city.society!.wallRing){
      await expect(page.getByTestId(`trial-tile-${id}`)).toHaveCount(0);
      await expect(page.locator(`[data-inside-plot="${id}"]`)).toContainText(`Locked · opens with Ring ${plot.ring}`);
      continue;
    }
    const card=page.getByTestId(`trial-tile-${id}`);await expect(card).toHaveAttribute('aria-label',`Select ${id}`);await expect(card.locator('strong')).toHaveText(id);
  }
  const outsideBuildings=o.buildings.filter(b=>!b.terrain.includes('town')&&b.typeId!=='market');
  const catalogue = page.getByLabel('Building type', { exact: true });
  expect(await catalogue.locator('option').evaluateAll(options => options.map(o => (o as HTMLOptionElement).value))).toEqual(outsideBuildings.map(b => b.typeId));
  await expect(catalogue.locator('option')).toHaveText(outsideBuildings.map(b => b.name));
  const locked = o.phase === 'report';
  await expect(catalogue).toBeEnabled({ enabled: !locked });
  if (!locked) {
    for (const definition of outsideBuildings) {
      await catalogue.selectOption(definition.typeId);
      await expect(region(page, 'Manage tile').getByText(/^Requires /)).toHaveText(`Requires ${definition.terrain.join(' or ')} terrain. Cost: ${formatMilli(definition.cost.gold)} Gold, ${formatMilli(definition.cost.wood)} Wood, ${formatMilli(definition.cost.iron)} Iron. Upkeep: ${formatMilli(definition.upkeepMilli)} Gold/week at level 1.`);
    }
  }
  await expect(page.getByTestId('life-end-week')).toHaveAttribute('aria-disabled', String(!o.actionTypes.includes('END_WEEK')));
  const manage = region(page, 'Manage tile');
  for (const control of await manage.getByRole('button').all()) await expect(control).toBeEnabled({ enabled: !locked });
  const workers = manage.getByLabel('Assigned workers (WF)', { exact: true });
  if (await workers.count()) await expect(workers).toBeEnabled({ enabled: !locked });
  await go(page, 'session');
  const checkpoints = region(page, 'Planning checkpoints');
  for (const name of ['Save locally', 'Continue locally', 'Export checkpoint']) await expect(button(checkpoints, name)).toBeEnabled({ enabled: !locked });
  await expect(checkpoints.getByLabel('Import checkpoint', { exact: true })).toBeEnabled({ enabled: !locked });
  for (const reason of o.disabledReasons.filter(r => r.startsWith('Choose Plan'))) await expect(checkpoints.getByText(reason, { exact: true })).toBeVisible();
  await go(page, 'characters');
  await selectPerson(page, o.player.id);
  const window = characterWindow(page);
  await expect(window.getByRole('heading', { name: o.player.name, exact: true })).toBeVisible();
  await profileParity(page, window, o.player);
  const roster = charactersView(page).getByRole('navigation', { name: 'Character roster', exact: true });
  await expect(roster.getByRole('button')).toHaveCount(o.npcs.length + 1);
  await expect(roster.getByRole('button')).toHaveText(['You · Leader of Haven', ...o.npcs.map(n => `${n.name} · ${n.postLabel}`)]);
  for (const npc of o.npcs) {
    const card = await selectPerson(page, npc.id);
    await selectArea(page, 'Description');
    await expect(card.getByRole('heading', { name: npc.name, exact: true })).toBeVisible();
    await expect(characterPanel(page).getByText(/^Age /)).toHaveText(`Age ${npc.age} · ${npcAgeTitle(npc.age)} · Background: ${npc.occupation} · ${npc.socialClass} · ${npc.legalStatus.replace('_', ' ')}`);
    const life = expected.npcs.find(entry => entry.character.id === npc.id)!.life;
    await profileParity(page, card, npc, life);
    await selectArea(page, 'Work');
    await expect(card.getByTestId(`npc-post-${npc.id}`)).toHaveText(`Post: ${npc.postLabel}`);
    await expect(card.locator('header > p')).toHaveText(npc.postLabel);
    const note = life.working ? 'NPC post skills apply at End Week.' :
      npc.postTileId ? 'Not working · Post inactive at End Week.' : 'Not working';
    await expect(card.getByText(note, { exact: true })).toBeVisible();
    if (npc.postTileId) {
      await expect(button(card, 'Unassign')).toBeEnabled({ enabled: !locked });
      await expect(card.getByRole('combobox')).toHaveCount(0);
    } else if (o.freeManagerSlots.length) {
      const slots = card.getByLabel(`Manager post for ${npc.name}`, { exact: true });
      const free = slots.locator('option:not([disabled])'), full = slots.locator('option[disabled]');
      await expect(free).toHaveCount(o.freeManagerSlots.length);
      expect(await free.evaluateAll(options => options.map(o => (o as HTMLOptionElement).value))).toEqual(o.freeManagerSlots.map(s => s.tileId));
      for (const [i, slot] of o.freeManagerSlots.entries()) {
        const text = await free.nth(i).textContent(), place = slot.label.replace('Manager — ', '');
        expect(text!.startsWith(`${place} · `)).toBe(true);
        expect(text!.slice(place.length)).toMatch(/^ · [1-3] of [1-3] places free · (leads|helps) · (output|item discount|Security|Authority|orders) \+\d+( %)?$/);
      }
      for (const text of await full.allTextContents()) expect(text).toMatch(/ · Every place there is taken\.$/);
      expect(await slots.locator('option').evaluateAll(options => options.map(o => (o as HTMLOptionElement).disabled))).toEqual([...o.freeManagerSlots.map(() => false), ...Array(await full.count()).fill(true)]);
      await expect(slots).toBeEnabled({ enabled: !locked });
      await expect(button(card, 'Assign')).toBeEnabled({ enabled: !locked });
    } else {
      for (const option of await card.getByRole('combobox').locator('option').all()) await expect(option).toBeDisabled();
      for (const reason of o.disabledReasons.filter(r => !r.startsWith('Choose Plan'))) await expect(card.getByText(reason, { exact: true })).toBeVisible();
    }
  }
  await reportParity(page, o, fullReport);
  await go(page, 'characters');
  expect(await page.content()).not.toContain('63 / 47 / 169');
  await expect(page.getByRole('alert', { includeHidden: true })).toHaveCount(0);
}

test('same-session UI projection through assignment and full week', async ({ page }) => {
  test.setTimeout(240_000);
  const initial = fixture(), saved = serializeCharacterLifeSave(initial);
  expect(saved.success).toBe(true);
  if (!saved.success) throw new Error(saved.error.message);
  let expectedSession = structuredClone(initial), expectedReport: Readonly<TileTrialReport> | null = null;
  const act = (type: string, fields: Record<string, unknown> = {}) => {
    const result = executeCharacterLifeCommand(expectedSession, { type, expectedRevision: expectedSession.city.revision, ...fields });
    expect(result.success).toBe(true);
    if (!result.success) throw new Error(result.error.message);
    expectedSession = result.next;
    if (result.report) expectedReport = result.report;
  };
  const compare = () => uiParity(page, observeSheetLife(expectedSession, expectedReport), expectedReport, expectedSession);
  const importInitial = async () => {
    if (await page.getByTestId('life-shell').count()) await go(page, 'session');
    await page.getByLabel('Import checkpoint', { exact: true }).setInputFiles({
    name: 'adult-life-fixture.json', mimeType: 'application/json', buffer: Buffer.from(saved.text),
    });
  };
  await page.goto('/?mode=world-life');
  await importInitial();
  await compare();
  const npc = await selectPerson(page, BROWSER_NPC_IDS[0]);
  await selectArea(page, 'Work');
  await npc.getByLabel('Manager post', { exact: false }).selectOption('field-1');
  await button(npc, 'Assign').click();
  act('ASSIGN_NPC', { npcId: BROWSER_NPC_IDS[0], tileId: 'field-1' });
  await compare();
  await selectPerson(page, BROWSER_NPC_IDS[0]); await selectArea(page, 'Work');
  await button(npc, 'Unassign').click();
  act('UNASSIGN_NPC', { npcId: BROWSER_NPC_IDS[0] });
  await compare();
  await go(page, 'city');
  await page.getByTestId('trial-tile-forest-1').click();
  await page.getByLabel('Building type', { exact: true }).selectOption('logging');
  await button(page, 'Build').click();
  act('BUILD', { tileId: 'forest-1', typeId: 'logging' });
  await compare();
  for (let week = 1; week <= 2; week++) {
    await page.getByTestId('life-end-week').click();
    act('END_WEEK', { expectedWeek: expectedSession.city.world.week });
    await compare();
    await go(page, 'reports');
    await button(page, 'Plan next week').click();
    act('NEXT_WEEK');
    await compare();
  }
  await importInitial();
  await expect(page.locator('[aria-label="Planning checkpoints"] [role="status"]')).toHaveText('Checkpoint imported. Planning restored.');
  const restoredRevision = expectedSession.city.revision + 1;
  expectedSession = structuredClone(initial); expectedSession.city.revision = restoredRevision; expectedReport = null;
  await compare();
});
