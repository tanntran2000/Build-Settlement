<script lang="ts">
  import CityFallen from './CityFallen.svelte';
  import { healthLine, itemError } from './items-view.js';
  import { planningOrderCity } from './society-view.js';
  import { tick } from 'svelte';
  import { get } from 'svelte/store';
  import { options } from './options.js';
  import CharacterLifeShell from './CharacterLifeShell.svelte';
  import CharacterLifeCity from './CharacterLifeCity.svelte';
  import CharacterLifeCharacters from './CharacterLifeCharacters.svelte';
  import LazyPanel from './LazyPanel.svelte';
  import { SoloWeekReport, type PanelLoader } from './lazy-panel.js';
  import { homeRobberyReportText } from './report-labels.js';
  import type { WeekReportNpcContext, WanderReportContext } from './report-letters.js';
  import { TRIAL_BUILDINGS } from '@haven/core';
  import type { LifeDestination, LifeWindow, PostDraftEntry } from './character-life-navigation.js';
  import { WANDER_TEXT, type OutsideWorldState, type NpcWorldSessionState, type WorldNpc, type TileTrialReport, type CharacterLifeSessionState, type CharacterProfile as Profile, type PlayerCharacter } from '@haven/core';
  import { executeCharacterLifeCommand } from '@haven/simulation';
  import { serializeCharacterLifeSave, deserializeCharacterLifeSave, TILE_SAVE_MAX_BYTES } from '@haven/persistence';
  import { errorLog } from './error-log.js';
  import { formatFulfillment, formatMilli as units } from './milli-format.js';
  import { formatLifeWeek } from './life-calendar.js';
  import { clearFallenCharacterLifeCheckpoint, prepareCharacterLifeLoad, readLocalCharacterLife, saveLocalCharacterLife, isPlayableCheckpoint, upgradeNotice, OLD_CHECKPOINT_MESSAGE, DAMAGED_CHECKPOINT_MESSAGE, SESSION_ONLY_CHECKPOINT_MESSAGE } from './character-life-session.js';

  export let onnewgame:()=>void;
  export let onexit:(volatile: boolean)=>void;
  export let lifeMode = true;
  export let initialLife: CharacterLifeSessionState;
  export let openingNotice = '';
  let state = initialLife.city;
  let selectedId = 'forest-1';
  let typeId = 'logging';
  let workers = '0';
  let error = '';
  let workforceError = '';
  let managementError: { action: string; message: string } | null = null;
  let destination: LifeDestination = 'city';
  let activeWindow: LifeWindow = null;
  let lifeShell: CharacterLifeShell;
  let lifeStatus = openingNotice;
  // Every window repeats the status line, so the notice about an old save ends when the first window opens.
  let oldSaveNotice = openingNotice;
  $: if (activeWindow && lifeStatus === oldSaveNotice) lifeStatus = '';
  let lifeCity: CharacterLifeCity;
  let lifeCharacters: CharacterLifeCharacters;
  let uiEpoch = 0;
  let postDrafts: PostDraftEntry[] = [];
  let saveNotice = '';
  let leaveDialog: HTMLDialogElement;
  let leavePromptOpen = false;
  let importRead = 0;
  let checkpointAction = 0;
  let report: Readonly<TileTrialReport> | null = null;
  let reportNpcs: WeekReportNpcContext[] = [];
  let reportWander: WanderReportContext | null = null;
  let reportOpened = false;
  let reportLoad: ReturnType<typeof SoloWeekReport.load> | undefined;
  const reportPanel: PanelLoader = {
    name: SoloWeekReport.name,
    current: SoloWeekReport.current,
    load: () => (reportLoad ??= SoloWeekReport.load()),
  };
  let outside: OutsideWorldState | null = null;
  let npcs: WorldNpc[] | null = null;
  let bonds = initialLife.bonds;
  let camp = initialLife.camp;
  let player: PlayerCharacter | null = null;
  let profiles: Profile[] | null = null;
  ({ outside, npcs, bonds, player, profiles, camp } = initialLife);
  $: if (destination === 'reports' && !reportOpened) void focusLoadedReport();
  $: checkpointLocked = locked || !(outside && npcs && player && profiles);
  $: settlement = state.world.settlements[state.world.activeSettlementId!];
  $: selected = state.tiles.find(t => t.id === selectedId)!;
  $: locked = state.phase === 'report';
  $: unapplied = [
    ...(selected.building && workers !== String(selected.building.workers)
      ? [{ id: 'workforce', label: `Workforce · ${selectedId}`, onopen: () => { void openLifeCity(); } }] : []),
    ...postDrafts.map(entry => ({ id: entry.npcId, label: `Post · ${entry.name}`, onopen: () => { void openLifePost(entry.npcId); } })),
  ];
  errorLog.setContext('weekly', { week: state.world.week });

  function selectTile(id: string) {
    selectedId = id;
    workers = String(state.tiles.find(t => t.id === id)!.building?.workers ?? 0);
    error = '';
    workforceError = '';
    managementError = null;
  }
  function command(type: string, fields: Record<string, unknown> = {}, expectedRevision = state.revision) {
    saveNotice = '';
    workforceError = '';
    managementError = null;
    const action = { type, expectedRevision, ...fields };
    let result: ReturnType<typeof executeCharacterLifeCommand>;
    try {
      result = executeCharacterLifeCommand({ city: state, outside, npcs, bonds, player, profiles, camp }, action);
    } catch {
      error = 'The action failed. Download the error log for review.';
      errorLog.record(type === 'END_WEEK' ? 'END_WEEK' : 'RUNTIME', 'UNEXPECTED_ACTION_ERROR');
      return false;
    }
    if (!result.success) {
      const known = ['INVALID_COMMAND', 'STALE_COMMAND', 'FORBIDDEN', 'UNSUPPORTED_RULESET', 'INVALID_STATE', 'INVALID_WORKFORCE', 'INVALID_PLAN', 'EXECUTION_ERROR', 'WEEK_MISMATCH', 'INVALID_TILE', 'INVALID_BUILDING', 'INVALID_PLACEMENT', 'OCCUPIED', 'EMPTY_TILE', 'MAX_LEVEL', 'INSUFFICIENT_RESOURCES', 'LOCKED_PLOT', 'NOT_AVAILABLE', 'WRONG_TIER', 'WALL_COMPLETE', 'PREREQUISITE_MISSING', 'UNSUPPORTED_ACTION', 'CARD_PENDING', 'CITY_FALLEN', 'UNKNOWN_CARD', 'UNKNOWN_OPTION', 'OPTION_UNAVAILABLE', 'SLOT_MISMATCH', 'KIND_MISMATCH', 'NOT_ENOUGH_GOLD', 'NOT_ENOUGH_MONEY', 'INVALID_AMOUNT', 'INVENTORY_FULL', 'NO_SHOP', 'ITEM_UNKNOWN', 'NOT_SELLABLE', 'RECIPE_UNKNOWN', 'NO_WORKSHOP', 'MISSING_INPUT', 'QUEUE_FULL', 'ORDER_UNKNOWN', 'WORKSHOP_BUSY', 'FIXED_BUILDING', 'HOME_OCCUPIED', 'ONE_PER_CITY', 'HALL_LIMIT', 'UNKNOWN_NPC', 'NO_BED', 'ROOM_LOCKED', 'ROOM_LIMIT', 'ROOM_MAX_LEVEL', 'ROOM_FULL', 'MANSION_FULL', 'SUITE_ROLE_ONLY', 'NOT_A_HOME', 'NO_BUILDING', 'OFFER_GONE', 'NPC_CAP', 'NOT_A_SLAVE', 'STORAGE_FULL', 'NO_CONDOM', 'GAGGED', 'LET_GO', 'NOTICE_MISSING', 'NOTICE_CHOICE', 'CHASE_UNAVAILABLE', 'SLOT_FULL', 'FURNITURE_LIMIT', 'BED_IN_USE', 'TRAINEE_LIMIT', 'REFUSAL_OPEN', 'SCENE_OPEN', 'NPC_LOCKED', 'NO_ACTION_POINTS', 'BAD_PART', 'WRONG_NOTICE'];
      if (!known.includes(result.error.code) && !Object.hasOwn(WANDER_TEXT.errors, result.error.code) && result.error.code !== 'TOO_EARLY') {
        error = 'The action failed. Download the error log for review.';
        errorLog.record(type === 'END_WEEK' ? 'END_WEEK' : 'RUNTIME', 'UNKNOWN_COMMAND_FAILURE');
        return false;
      }
      error = '';
      if (type === 'SET_WORKERS') workforceError = result.error.message;
      else if (['BUY_ITEM','SELL_ITEM','SELL_MATERIAL','BUY_POTION','USE_CONSUMABLE','CLAIM_STORED_ITEM','DESTROY_ITEM','EQUIP_ITEM','UNEQUIP_ITEM','PLACE_CRAFT_ORDER','CANCEL_CRAFT_ORDER'].includes(type)) managementError = {action:type,message:itemError(result.error.code)};
      else if (['BUILD', 'REPLACE', 'UPGRADE', 'SET_ENABLED', 'EXTEND_WALL', 'SET_TRAINING', 'CLEAR', 'MOVE_NPC_HOME', 'BUILD_ROOM', 'UPGRADE_ROOM', 'MOVE_TO_ROOM', 'BUY_FURNITURE', 'MOVE_FURNITURE', 'SELL_FURNITURE', 'BUY_NPC', 'BID_NPC', 'WITHDRAW_BID', 'SELL_NPC', 'RELEASE_NPC', 'ANSWER_NOTICE'].includes(type)) managementError = { action: type, message: result.error.message };
      else error = result.error.message;
      errorLog.record(type === 'END_WEEK' ? 'END_WEEK' : 'RUNTIME', result.error.code === 'INVALID_WORKFORCE' ? 'INVALID_WORKFORCE_INPUT' : 'INVALID_COMMAND');
      return false;
    }
    if (result.report) {
      reportWander = player ? { seed: state.world.worldMetadata.worldSeed, rows: structuredClone(player.wander.known), entries: structuredClone(player.actions.entries) } : null;
      report = result.report;
      reportNpcs = [...result.next.npcs, ...(npcs ?? []).filter(npc => !result.next.npcs.some(nextNpc => nextNpc.character.id === npc.character.id))]
        .map(npc=>({...npc,postBuildingName:TRIAL_BUILDINGS[result.next.city.tiles.find(t=>t.id===npc.postTileId)?.building?.typeId??'']?.name}));
      const acquisition = state.society?.acquisition;
      if (acquisition?.week === state.world.week) {
        for (const { id, name } of acquisition.departures) if (!reportNpcs.some(npc => npc.character.id === id)) reportNpcs.push({ character: { id, name } });
      }
    }
    if (result.robberyResolution) {
      const { week, ...robbery } = result.robberyResolution;
      if (report?.purse?.robbery?.outcome === 'pending' && report.week === week) {
        report = Object.freeze({ ...report, purse: Object.freeze({ ...report.purse, robbery: Object.freeze(robbery) }) });
      }
      lifeStatus = 'Robbery · ' + homeRobberyReportText(robbery);
    }
    ({ city: state, outside, npcs, bonds, player, profiles, camp } = result.next);
    // Keep the last report mounted so a repeated pointer click cannot fall onto End Week.
    if (type === 'LOAD_TRIAL') report = null;
    workers = String(state.tiles.find(t => t.id === selectedId)!.building?.workers ?? 0);
    errorLog.setContext('weekly', { week: state.world.week });
    error = '';
    return true;
  }
  async function endLifeWeek(opener: HTMLButtonElement): Promise<void> {
    if (state.phase !== 'planning' || state.society?.pendingCard || player?.purse.robbery) return;
    if (command('END_WEEK', { expectedWeek: state.world.week })) {
      lifeStatus = '';
      const resolvedRevision = state.revision, resolvedReport = report;
      if(state.society?.crisis.stage === 'fallen') {
        const cleared = await clearFallenCharacterLifeCheckpoint(true, state.society.crisis.stage);
        if (!cleared.success) errorLog.record('RUNTIME', 'INVALID_COMMAND');
        return;
      }
      destination = 'reports';
      await focusLoadedReport();
      if (state.revision === resolvedRevision && report === resolvedReport && destination === 'reports') {
        lifeStatus = `${formatLifeWeek(resolvedReport!.week)} report ready.`;
      }
    }
  }
  async function nextLifeWeek(): Promise<void> {
    if (state.phase !== 'report') return;
    if (!command('NEXT_WEEK')) return;
    const savedRevision = state.revision, savedWeek = state.world.week;
    lifeStatus = `Planning ${formatLifeWeek(state.world.week)}. Previous report retained.`;
    await tick();
    if (get(options).autosave && !checkpointLocked && outside && npcs && player && profiles) {
      const result = await saveLocalCharacterLife({ city: state, outside, npcs, bonds, player, profiles, camp });
      if (state.revision === savedRevision && state.world.week === savedWeek) {
        if (!result.success) lifeStatus = 'Autosave failed. Your last save is kept.';
        else if (result.volatile) lifeStatus = 'Autosaved for this session only. Use Export checkpoint to keep your progress.';
      }
    }
  }
  async function openLifeCity(fromTile = false): Promise<void> {
    destination = 'city';
    await tick();
    lifeCity.focusManage(fromTile);
  }
  async function openLifePost(npcId: string): Promise<void> {
    destination = 'characters';
    await tick();
    lifeCharacters.openWork(npcId);
    await tick();
    const post = document.getElementById(`npc-slot-${npcId}`) as HTMLSelectElement | null;
    (post && !post.disabled ? post : document.getElementById(`profile-${npcId}-tab-work`))?.focus();
  }
  async function focusLoadedReport(): Promise<void> {
    const previousFocus = document.activeElement;
    const savedRevision = state.revision, savedReport = report;
    reportOpened = true;
    try { await reportPanel.load(); } catch { /* LazyPanel renders the shared failure. */ }
    await tick();
    if (destination === 'reports' && !activeWindow && state.revision === savedRevision &&
      report === savedReport && document.activeElement === previousFocus) {
      document.getElementById('life-reports-heading')?.focus();
    }
  }
  async function focusLifeReport(): Promise<void> {
    await tick();
    const id = activeWindow === 'information' ? 'life-window-heading' : 'life-reports-heading';
    document.getElementById(id)?.focus();
  }
  async function focusLifeCityNavigation(): Promise<void> {
    await tick();
    document.getElementById('life-nav-city')?.focus();
  }
  function checkpointError(message: string) {
    error = message; saveNotice = '';
    errorLog.record('RUNTIME', 'INVALID_COMMAND');
  }
  function exportCheckpoint() {
    const result = serializeCharacterLifeSave({ city: state, outside, npcs, bonds, player, profiles, camp });
    if (!result.success) { checkpointError(result.error.message); return; }
    let url: string | undefined; let anchor: HTMLAnchorElement | undefined;
    try {
      url = URL.createObjectURL(new Blob([result.text], { type: 'application/json' }));
      anchor = document.createElement('a'); anchor.href = url; anchor.download = `haven-world-life-week-${state.world.week}.json`;
      document.body.append(anchor); anchor.click(); error = ''; saveNotice = 'Checkpoint download requested.';
    } catch { checkpointError('Could not download the checkpoint. Your game was preserved.'); }
    finally { anchor?.remove(); if (url) URL.revokeObjectURL(url); }
  }
  function loadWorldSession(loaded: unknown, expectedRevision: number, notice: string, upgrade: string, invalidateReads = false) {
    if (!(outside && npcs && player && profiles)) { checkpointError('A world session is not available. Reload to try New Game again.'); return false; }
    const prepared = prepareCharacterLifeLoad({ city: state, outside, npcs, bonds, player, profiles, camp }, loaded, expectedRevision);
    if (!prepared.success) { checkpointError(prepared.message); return false; }
    let nextWorkers: string;
    try { nextWorkers = String(prepared.next.city.tiles.find(t => t.id === selectedId)!.building?.workers ?? 0); }
    catch { checkpointError('Could not prepare the checkpoint. Your game was preserved.'); return false; }
    // Publish all prepared parts before UI effects, with no fallible work between.
    state = prepared.next.city;
    outside = prepared.next.outside;
    if (npcs) ({ npcs, bonds } = prepared.next as NpcWorldSessionState);
    if (lifeMode) ({ player, profiles, camp } = prepared.next as CharacterLifeSessionState);
    if (invalidateReads) importRead++;
    report = null; workers = nextWorkers;
    if (lifeMode) {
      uiEpoch++; postDrafts = []; destination = 'city'; oldSaveNotice = lifeStatus = upgrade;
      lifeShell?.closeWindow();
      void focusLifeCityNavigation();
    }
    errorLog.setContext('weekly', { week: state.world.week });
    error = ''; workforceError = ''; managementError = null; saveNotice = notice;
    return true;
  }
  async function importCheckpoint(event: Event) {
    const input = event.currentTarget as HTMLInputElement; const file = input.files?.[0]; input.value = '';
    if (!file) return;
    const ticket = ++importRead, expectedRevision = state.revision;
    error = ''; saveNotice = '';
    if (state.phase !== 'planning') { checkpointError('Choose Plan next week before importing.'); return; }
    if (file.size > TILE_SAVE_MAX_BYTES) { checkpointError('Checkpoint exceeds the 1 MiB limit.'); return; }
    try {
      const text = await file.text();
      if (ticket !== importRead) return;
      const result = deserializeCharacterLifeSave(text);
      if (!result.success) {
        checkpointError(result.error.code === 'INCOMPATIBLE_SAVE' ? OLD_CHECKPOINT_MESSAGE : DAMAGED_CHECKPOINT_MESSAGE);
        return;
      }
      if (!isPlayableCheckpoint(result.state)) { checkpointError(OLD_CHECKPOINT_MESSAGE); return; }
      loadWorldSession(result.state, expectedRevision, 'Checkpoint imported. Planning restored.', upgradeNotice(result.state, text));
    } catch { if (ticket === importRead) checkpointError('Could not read the checkpoint file. Your game was preserved.'); }
  }
  async function saveLocally() {
    const ticket = ++checkpointAction, fileTicket = importRead, expectedRevision = state.revision;
    const result = await saveLocalCharacterLife({ city: state, outside, npcs, bonds, player, profiles, camp });
    if (ticket !== checkpointAction || fileTicket !== importRead || state.revision !== expectedRevision) return;
    if (!result.success) { checkpointError(result.message); return; }
    error = ''; saveNotice = result.volatile ? SESSION_ONLY_CHECKPOINT_MESSAGE
      : result.replaced ? 'Saved in this browser. Replaced the previous local checkpoint.' : 'Saved in this browser.';
  }
  async function continueLocally() {
    const ticket = ++checkpointAction, fileTicket = importRead, expectedRevision = state.revision;
    const result = await readLocalCharacterLife();
    if (ticket !== checkpointAction || fileTicket !== importRead || state.revision !== expectedRevision) return;
    if (!result.success) {
      checkpointError(result.message === DAMAGED_CHECKPOINT_MESSAGE
        ? 'Local checkpoint not loaded; it was left unchanged. ' + result.message
        : result.message);
      return;
    }
    if (loadWorldSession(result.state, expectedRevision, 'Local checkpoint loaded. Planning restored.', upgradeNotice(result.state), true) && result.warning) error = result.warning;
  }
  async function mainMenu() {
    if (checkpointLocked) return;
    const ticket = ++checkpointAction, fileTicket = importRead, expectedRevision = state.revision;
    const result = await saveLocalCharacterLife({ city: state, outside, npcs, bonds, player, profiles, camp });
    if (ticket !== checkpointAction || fileTicket !== importRead || state.revision !== expectedRevision) return;
    if (!result.success) { checkpointError(result.message); return; }
    if (result.volatile) {
      importRead++;
      error = ''; saveNotice = '';
      leavePromptOpen = true;
      await tick();
      leaveDialog.showModal();
      return;
    }
    onexit(false);
  }
</script>

{#if state.society?.crisis.stage === 'fallen'}
  <CityFallen fallCause={state.society.crisis.fallCause!} weeks={state.world.week-1} {onnewgame} />
{:else if lifeMode && outside && npcs && player && profiles}
  <CharacterLifeShell bind:this={lifeShell}
    state={activeWindow === 'information' ? planningOrderCity({ city: state, outside, npcs, bonds, player, profiles, camp }) : state}
    {report} storageSession={{city:state,outside,npcs,bonds,player,profiles,camp}} recoveryLine={healthLine({city:state,outside,npcs,bonds,player,profiles,camp})} bind:destination bind:activeWindow {error} status={lifeStatus} {unapplied} onchoose={(cardId,option)=>command('CHOOSE_CARD_OPTION',{cardId,option})} onanswerrobbery={option => { if (command('ANSWER_ROBBERY', { option })) void focusLifeReport(); }} onendweek={endLifeWeek} onmainmenu={mainMenu} onpurse={command}>
    {#snippet playerInfo()}
      <p>{player!.character.name}</p><p>Leader of Haven</p>
    {/snippet}
    {#snippet city()}
      {#snippet requirements()}
      <section class="card life-requirements" aria-label="City Requirements">
        <header><h3>City Requirements</h3>
        {#if report}<p>Last resolved week: {formatLifeWeek(report.week)}</p>
        {:else}<p>No resolved week yet</p>{/if}
        </header>
        <div class="requirements-strip">
          <div>
            {#if report}
              {@const fulfillment = formatFulfillment(report.foodConsumedMilli, report.foodDemandMilli)}
              <div class="requirement-heading"><h4>Food</h4><p data-testid="life-requirement-food">{units(report.foodConsumedMilli)} / {units(report.foodDemandMilli)} · {fulfillment}</p></div>
              {#if fulfillment.endsWith('%')}<div class="fulfillment-track" data-fulfillment-track="food" aria-hidden="true"><span style:width={fulfillment}></span></div>{/if}
            {:else}<h4>Food</h4>{/if}
            <details><summary>Food requirements</summary>
              <h3>Current inventory</h3>
              <dl><div><dt>Food stock</dt><dd data-testid="trial-stock-food">{units(settlement.inventory.food)}</dd></div></dl>
            </details>
          </div>
          <div>
            {#if report}
              {@const fulfillment = formatFulfillment(report.goods.servedMilli, report.goods.demandMilli)}
              <div class="requirement-heading"><h4>Goods</h4><p data-testid="life-requirement-goods">{units(report.goods.servedMilli)} / {units(report.goods.demandMilli)} · {fulfillment}</p></div>
              {#if fulfillment.endsWith('%')}<div class="fulfillment-track" data-fulfillment-track="goods" aria-hidden="true"><span style:width={fulfillment}></span></div>{/if}
            {:else}<h4>Goods</h4>{/if}
            {#if state.goodsStock}<details><summary>Goods requirements</summary>
              <h3>Current inventory</h3><dl><div><dt>Goods stock</dt><dd data-testid="trial-stock-goods">{units(state.goodsStock.amountMilli)}</dd></div></dl>
            </details>{/if}
          </div>
        </div>
      </section>
      {/snippet}
      {#if npcs && outside && player && profiles}
      <CharacterLifeCity {requirements} visible={destination === 'city' && activeWindow === null} session={{city:state,outside,npcs,bonds,player,profiles,camp}} bind:this={lifeCity} {state} {npcs} player={player!} {selectedId} {uiEpoch} bind:typeId bind:workers bind:workforceError {managementError} {outside}
        onselect={id => { selectTile(id); void openLifeCity(true); }} onworkersinput={() => { workforceError = ''; }} onworkersinvalid={() => errorLog.record('RUNTIME','INVALID_WORKFORCE_INPUT')} oncommand={command} onopenreports={() => { destination = 'reports'; activeWindow = null; void focusLifeReport(); }} />
      {/if}
    {/snippet}
    {#snippet characters()}
      {#if outside && npcs && player && profiles}
        {#key uiEpoch}
        <CharacterLifeCharacters visible={destination === 'characters' && activeWindow === null} bind:this={lifeCharacters} ntrContext={report} session={{ city: state, outside, npcs, bonds, player, profiles, camp }} {locked} onpostdrafts={entries => { postDrafts = entries; }}
          onapply={next => { ({ city: state, outside, npcs, bonds, player, profiles, camp } = next); saveNotice = ''; error = ''; }} />
        {/key}
      {/if}
    {/snippet}
    {#snippet reports()}
      {#if reportOpened}
        <LazyPanel panel={reportPanel} {report} difficulty={state.society!.difficulty} npcs={reportNpcs} planningWeek={state.world.week} {locked} wanderLog={reportWander} />
      {/if}
      <button class="ledger-wax" aria-disabled={!locked} onclick={event => { if (event.detail < 2) nextLifeWeek(); }}>Plan next week</button>
    {/snippet}
    {#snippet session()}
  <section class="card" aria-label="Planning checkpoints">
    <h3>Planning checkpoint</h3>
    <p>Difficulty: {state.society?.difficulty === 'easy' ? 'Easy' : 'Normal'}</p>
    <p>Save or restore a Planning checkpoint in this browser or a JSON file.</p>
    <details><summary>About checkpoints</summary>
    <p>Save locally keeps one checkpoint in this browser profile and site, replacing the previous one; clearing site data removes it. Export a JSON file as a portable backup; Import replaces the current plan after validation. Version 14 checkpoints upgrade when loaded.</p>
</details>
    {#if locked}<p>Choose Plan next week before saving, continuing, exporting or importing.</p>{/if}
    <button disabled={checkpointLocked} onclick={saveLocally}>Save locally</button>
    <button disabled={checkpointLocked} onclick={() => continueLocally()}>Continue locally</button>
    <button disabled={checkpointLocked} onclick={exportCheckpoint}>Export checkpoint</button>
    <label for="tile-save-file">Import checkpoint</label>
    <input id="tile-save-file" type="file" accept=".json,application/json" disabled={checkpointLocked} onchange={importCheckpoint} />
    {#if saveNotice}<p role="status">{saveNotice}</p>{/if}
  </section>

    {/snippet}
    {#snippet help()}
<details class="card"><summary>Getting started</summary><p>Your 100 residents are Free residents, Makers, Luminaries and Merchants, each with their own housing. Farm and Food Processor start with 2 WF each; the Market on spec-1 distributes stored Goods. Build inside the walls on plots of the matching tier, and extend the wall to open more plots.</p></details>
<details class="card"><summary>Weekly rules</summary><p>TRIAL: each class eats and uses Goods separately; the Bound eat last. Missing Food, Goods or housing lowers that class's satisfaction and stops its arrivals. Each class supplies 1 WF per 10 residents; Elites do not work.</p></details>
<details class="card"><summary>About this build</summary><p>Balance and building policies are TRIAL. Character profiles are TRIAL content. NPC life events appear in History when they occur. Household interactions are available in the NPC sheet.</p></details>
    {/snippet}
  </CharacterLifeShell>
  <dialog bind:this={leaveDialog} aria-labelledby="session-only-checkpoint-title" onclose={() => { leavePromptOpen = false; }}>
    {#if leavePromptOpen}
      <h2 id="session-only-checkpoint-title">Session-only checkpoint</h2>
      <p>{SESSION_ONLY_CHECKPOINT_MESSAGE}</p>
      <button onclick={exportCheckpoint}>Export checkpoint</button>
      <button onclick={() => { leaveDialog.close(); onexit(true); }}>Return to title</button>
      <button onclick={() => leaveDialog.close()}>Stay in game</button>
      {#if saveNotice}<p role="status">{saveNotice}</p>{/if}
      {#if error}<p role="alert">{error}</p>{/if}
    {/if}
  </dialog>
{/if}

<style>
  dialog { max-width: min(420px, calc(100vw - 32px)); }
  dialog button { margin: 4px; }
  dialog::backdrop { background: rgb(0 0 0 / 65%); }
p{margin:8px 0;line-height:1.5}.card{margin-bottom:16px}.requirements-strip{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.requirements-strip>div{min-width:0;overflow-wrap:anywhere}.life-requirements{background:var(--bg-tertiary);padding:20px;margin-bottom:22px}.life-requirements header{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px}.requirement-heading{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px}.fulfillment-track{height:8px;background:var(--bg-primary);border-radius:4px;overflow:hidden}.fulfillment-track span{display:block;height:100%;background:var(--accent-green)}label{display:block;margin:12px 0}input{max-width:100%}@media(max-width:500px){.requirements-strip{grid-template-columns:minmax(0,1fr)}}
</style>
