<script lang="ts">
  import LazyPanel from './LazyPanel.svelte';
  import { team, barracks, tileLock, resume } from './posts-summary-text.json';
  import { AcquisitionPanel, MansionPanel, OutingPanel, PostTeam, BarracksCard } from './lazy-panel.js';
  import { WANDER_TEXT } from '@haven/core';
  import { tick, type Snippet } from 'svelte';
  import { campResidents, SCENE_OPEN, sceneOpen, applyDifficulty, difficultyProfile, buildingWorkerCap, homeBeds, homeResidents, isAcquisitionSource, managerSlotTileIds, mansionRecruitment, MANSION_TILE_ID, summarizeOutside, societyPlot, TRIAL_BUILDINGS, type PlayerCharacter, type TileTrialState, type WorldNpc, type OutsideWorldState } from '@haven/core';
  import {workerDigits,assignBuildingWorkers} from './clearing-workers.js';
  import OutsideCity from './OutsideCity.svelte';
  import CouncilPanel from './CouncilPanel.svelte';
  import LibraryPanel from './LibraryPanel.svelte';
  import InsideCity from './InsideCity.svelte';
  import HouseholdNotice from './HouseholdNotice.svelte';
  import NeedsPanel from './NeedsPanel.svelte';
  import { mansionRoomChoices } from './mansion-view.js';
  import { buildOptions } from './society-view.js';
  import { formatMilli as units } from './milli-format.js';
  import type { OutingMemory } from './outing-view.js';

  export let state: TileTrialState;
  export let session: import('@haven/core').CharacterLifeSessionState;
  export let player: PlayerCharacter;
  $: purse = player.purse;
  export let npcs: WorldNpc[];
  export let selectedId: string;
  export let uiEpoch: number;
  export let visible = true;
  export let requirements: Snippet | undefined = undefined;
  export let typeId: string;
  export let workers: string;
  export let workforceError: string;
  export let managementError: { action: string; message: string } | null;
  export let outside: OutsideWorldState;
  export let onselect: (id: string) => void;
  export let onworkersinput: () => void;
  export let onworkersinvalid: () => void = () => {};
  export let oncommand: (type: string, fields?: Record<string, unknown>) => boolean;
  export let onopenreports: () => void;
  $: upkeepBps = difficultyProfile(state.society!.difficulty).upkeepBps;
  let managementHeading: HTMLHeadingElement | undefined;
  let teamOpen = false;
  let barracksOpen = false;
  let barracksAction: {type:string;fields:Record<string,unknown>;opener:HTMLButtonElement}|null=null;
  let teamTile = '';
  $: if (teamTile !== selectedId) { teamTile = selectedId; teamOpen = false; barracksOpen=false; barracksAction=null; }
  let outingOpen = false;
  let wanderFocusId: string | null = null;
  let wanderEpoch = -1;
  let outingMemory: OutingMemory = { expanded: {}, seen: [], choices: {} };
  $: {
    const cards = session.player.wander.known.filter(row => row.card).map(row => row.id).sort();
    const matters = [...cards, ...(session.player.wander.meeting ? [session.player.wander.meeting.id] : [])];
    if (wanderEpoch !== uiEpoch) {
      wanderEpoch = uiEpoch; outingOpen = !!matters.length; wanderFocusId = null;
      outingMemory = { expanded: {}, seen: [], choices: {} };
    }
    else {
      if (matters.some(id => !outingMemory.seen.includes(id))) outingOpen = true;
      wanderFocusId = cards.find(id => !outingMemory.seen.includes(id)) ?? (wanderFocusId && cards.includes(wanderFocusId) ? wanderFocusId : null);
    }
    outingMemory.expanded = Object.fromEntries(session.player.wander.known.map(row => [row.id, row.card && !outingMemory.seen.includes(row.id) ? true : outingMemory.expanded[row.id]]));
    outingMemory.seen = matters;
  }
  let moveDrafts: Record<string, string> = {};
  let roomDrafts: Record<string, string> = {};
  let moveContext = '';
  $: {
    const context = `${selectedId}:${uiEpoch}`;
    if (context !== moveContext) {
      moveContext = context;
      moveDrafts = {};
      roomDrafts = {};
    }
  }
  $: selected = state.tiles.find(tile => tile.id === selectedId)!;
  $: fixedEstate = societyPlot(selectedId)?.tier === 'estate';
  $: bedCount = homeBeds(state, selectedId);
  $: home = bedCount > 0;
  $: occupancy = campResidents(session);
  $: residents = npcs.filter(npc => npc.household.home === selectedId);
  $: destinations = state.tiles
    .filter(tile => tile.id !== selectedId && homeBeds(state, tile.id) > 0)
    .map(tile => ({
      id: tile.id,
      label: `${TRIAL_BUILDINGS[tile.building!.typeId].name} (${tile.id})`,
      free: tile.id === MANSION_TILE_ID ? mansionRecruitment(state, occupancy).free > 0 : homeResidents(occupancy, tile.id) < homeBeds(state, tile.id),
    }));
  $: hasDestination = destinations.some(destination => destination.free);
  $: definition = selected.building ? TRIAL_BUILDINGS[selected.building.typeId] : null;
  $: options = buildOptions(state,selectedId);
  $: if (!options.some(o=>o.typeId===typeId&&o.available)) typeId=options.find(o=>o.available)?.typeId??'';
  $: chosen = TRIAL_BUILDINGS[typeId];
  $: locked = state.phase === 'report';
  $: replaceReason = !locked && selected.building && npcs.some(npc => npc.postTileId === selectedId && sceneOpen(session, npc.character.id)) ? SCENE_OPEN.message : '';
  $: slots = managerSlotTileIds(state);
  $: outsideSummary = summarizeOutside(outside, 'player');

  function assignWorkers():void {
    const message=assignBuildingWorkers(workers,selectedId,oncommand);
    if(message){workforceError=message;onworkersinvalid();}
  }
  function changeBuilding(type:string,fields:Record<string,unknown>,opener:HTMLButtonElement) {
    if(selected.building?.typeId==='military-barracks'&&state.society!.garrison[selectedId]&&(type==='REPLACE'||type==='SET_ENABLED'&&selected.building.enabled)){
      barracksAction={type,fields:{...fields,expectedRevision:state.revision},opener};return;
    }
    oncommand(type,fields);
  }
  async function answerBarracks(confirm:boolean) {
    const action=barracksAction;barracksAction=null;if(!action)return;
    if(confirm)oncommand(action.type,action.fields);
    await tick();(action.opener.isConnected?action.opener:managementHeading)?.focus();
  }
  export async function focusManage(fromTile = false): Promise<void> {
    if (fromTile && selected.building?.enabled && isAcquisitionSource(selected.building.typeId)) {
      const previousFocus = document.activeElement;
      try { await AcquisitionPanel.load(); await tick(); }
      catch {
        if (document.activeElement === previousFocus) managementHeading?.focus();
        return;
      }
      if (document.activeElement !== previousFocus) return;
    }
    const acquisitionHeading = fromTile ? document.getElementById(`acquisition-panel-${selectedId}`) : null;
    (acquisitionHeading ?? managementHeading)?.focus();
  }
  function pickHome(npcId: string, destination: string): void {
    moveDrafts = { ...moveDrafts, [npcId]: destination };
    roomDrafts = { ...roomDrafts, [npcId]: '' };
  }
  async function moveResident(npcId: string, homeTileId: string, roomId: string): Promise<void> {
    const fields = homeTileId === MANSION_TILE_ID ? { npcId, homeTileId, roomId } : { npcId, homeTileId };
    if (!oncommand('MOVE_NPC_HOME', fields)) return;
    const nextDrafts = { ...moveDrafts };
    delete nextDrafts[npcId];
    moveDrafts = nextDrafts;
    roomDrafts = { ...roomDrafts, [npcId]: '' };
    await tick();
    focusManage();
  }
  function revealManagementError(node: HTMLParagraphElement, failure: typeof managementError) {
    const reveal = (current: typeof failure) => { if (current) node.scrollIntoView({ block: 'nearest' }); };
    reveal(failure);
    return { update: reveal };
  }
</script>

  {#key uiEpoch}<details open={outingOpen} ontoggle={event => { outingOpen = event.currentTarget.open; if (!outingOpen) wanderFocusId = null; }}>
    <summary>{WANDER_TEXT.labels.goOut}</summary>
    {#if outingOpen}<LazyPanel panel={OutingPanel} {session} {oncommand} {visible} memory={outingMemory} focusOnCard={wanderFocusId} oncardfocused={() => { wanderFocusId = null; }} />{/if}
  </details>{/key}
  {@render requirements?.()}
  <InsideCity {session} {state} {npcs} {purse} {selectedId} {uiEpoch} {locked} {visible} {managementError} {onselect} {oncommand} />
  <LibraryPanel {state} {locked} {managementError} {oncommand} />
  <div class="layout">
    <OutsideCity {state} {npcs} {selectedId} {locked} {managementError} {onselect} {oncommand} />

    <section class="card" aria-label="Manage tile">
      <h3 bind:this={managementHeading} tabindex="-1">{selected.id} · {selected.terrain}</h3>
      {#if selected.building && definition}
        <h3>{definition.name} · Level {selected.building.level}</h3>
        {#if slots.includes(selectedId)}
          <details bind:open={teamOpen}><summary>{team}</summary>
            {#if teamOpen && visible}<LazyPanel panel={PostTeam} retryable {session} {locked} tileId={selectedId} {oncommand} />{/if}
          </details>
        {/if}
        {#if selected.building.typeId==='military-barracks'}
          <details bind:open={barracksOpen}><summary>{barracks}</summary></details>
          {#if visible&&(barracksOpen||barracksAction)}<LazyPanel panel={BarracksCard} retryable {session} tileId={selectedId} {workers} showCard={barracksOpen} pending={barracksAction?.type??''} onanswer={answerBarracks} />{/if}
        {/if}
        {#if home}
          <p>Household upkeep: {units(applyDifficulty(definition.upkeepMilli * selected.building.level, upkeepBps))} Gold/week, paid after city operations. Skipped when Gold runs short.</p>
          <section aria-label="Home residents">
            <p>Beds used: {homeResidents(occupancy,selectedId)} / {bedCount}</p>
            {#if residents.length === 0}
              <p>No residents.</p>
            {:else}
              <ul class="home-residents">
                {#each residents as resident (resident.character.id)}
                  {@const id = resident.character.id}
                  {@const destination = moveDrafts[id] ?? ''}
                  {@const roomId = roomDrafts[id] ?? ''}
                  {@const rooms = destination === MANSION_TILE_ID ? mansionRoomChoices(state, npcs, resident, session).filter(option => !option.reason) : []}
                  {@const reason = locked ? 'Plan next week to move residents.'
                    : sceneOpen(session, id) ? SCENE_OPEN.message
                    : !hasDestination ? 'No other home has a free bed.'
                    : !destination ? 'Choose a destination home.'
                    : !destinations.some(option => option.id === destination && option.free) ? 'That home has no free bed.'
                    : destination === MANSION_TILE_ID && !rooms.some(room => room.id === roomId) ? 'Choose a Mansion room.'
                    : ''}
                  <li>
                    <strong>{resident.character.name}</strong>
                    {#if resident.secret?.revealed && resident.secret.answer === null}<span><span aria-hidden="true">◆</span> <span>Secret unanswered</span></span>{/if}
                    {#if resident.household.notice}
                      <HouseholdNotice {session} city={state} npc={resident} {locked}
                        onanswer={(choice, part, condom) => oncommand('ANSWER_NOTICE', { npcId: id, choice, ...(part === undefined ? {} : { part }), ...(condom === undefined ? {} : { condom }) })}
                        onanswered={() => void focusManage()} />
                    {/if}
                    <label for={`npc-home-destination-${id}`}>Destination for {resident.character.name}</label>
                    <select id={`npc-home-destination-${id}`} value={destination} disabled={locked || !hasDestination}
                      aria-describedby={reason ? `npc-home-reason-${id}` : undefined}
                      onchange={event => pickHome(id, event.currentTarget.value)}>
                      <option value="" disabled>Choose a destination home</option>
                      {#each destinations as option (option.id)}
                        <option value={option.id} disabled={!option.free}>{option.label}{option.free ? '' : ' — No free bed'}</option>
                      {/each}
                    </select>
                    {#if destination === MANSION_TILE_ID}
                      <label for={'npc-home-room-' + id}>Room for {resident.character.name}</label>
                      <select id={'npc-home-room-' + id} value={roomId} disabled={locked || !rooms.length}
                        aria-describedby={reason ? 'npc-home-reason-' + id : undefined}
                        onchange={event => { roomDrafts = { ...roomDrafts, [id]: event.currentTarget.value }; }}>
                        <option value="">Choose a Mansion room</option>
                        {#each rooms as room (room.id)}<option value={room.id}>{room.label}</option>{/each}
                      </select>
                    {/if}
                    {#if reason}<p id={`npc-home-reason-${id}`}>{reason}</p>{/if}
                    <button disabled={!!reason} aria-describedby={reason ? `npc-home-reason-${id}` : undefined}
                      onclick={() => void moveResident(id, destination, roomId)}>Move</button>
                  </li>
                {/each}
              </ul>
            {/if}
            {#if managementError?.action === 'MOVE_NPC_HOME' || managementError?.action === 'ANSWER_NOTICE'}
              <p id="trial-management-error" role="alert" use:revealManagementError={managementError}>{managementError.message}</p>
            {/if}
          </section>
          {#if selectedId === MANSION_TILE_ID}
            {#key uiEpoch}<LazyPanel panel={MansionPanel} {session} city={state} {npcs} {player} {locked} {managementError} {oncommand} {onopenreports} />{/key}
            <NeedsPanel {player} {npcs} week={state.world.week} />
          {/if}
        {:else}
        <p>Upkeep: {units(applyDifficulty(definition.upkeepMilli * selected.building.level, upkeepBps))} Gold/week. Farm batch Gold credits this Farm's upkeep.</p>
        {/if}
        {#if fixedEstate}
          <p>This estate is fixed. You can only upgrade its building.</p>
        {:else}
        <p id="trial-workers-confirmed">Assigned: <strong>{selected.building.workers} WF</strong>. Kept for future weeks until changed.</p>
        <label for="trial-workers">Assigned workers (WF)</label>
        <input id="trial-workers" type="text" inputmode="numeric" pattern="[0-9]*" bind:value={workers} oninput={event=>{workers=workerDigits(event.currentTarget.value);event.currentTarget.value=workers;workforceError='';onworkersinput();}} disabled={locked || !selected.building.enabled}
          aria-invalid={workforceError ? 'true' : 'false'}
          aria-describedby={`trial-workers-confirmed${workers !== String(selected.building.workers) ? ' trial-workers-draft' : ''}${workforceError ? ' trial-workers-error' : ''}`} />
        {#if workforceError}<p id="trial-workers-error" role="alert">{workforceError}</p>{/if}
        {#if workers !== String(selected.building.workers)}<p id="trial-workers-draft">Unapplied draft. Assigned workforce remains {selected.building.workers} WF. Select Assign workers to apply.</p>{/if}
        <p>Capacity: {buildingWorkerCap(selected.building.typeId, selected.building.level)} WF.</p>
        {#if locked}<p id="trial-tile-lock">{tileLock}</p>{:else if !selected.building.enabled}<p id="trial-tile-lock">{resume}</p>{/if}
        <details><summary>Building limits</summary><p>Maximum level: {definition.maxLevel}.</p></details>
        <button disabled={locked || !selected.building.enabled} aria-describedby={locked||!selected.building.enabled?'trial-tile-lock':undefined} onclick={assignWorkers}>Assign workers</button>
        <button disabled={locked} aria-describedby={managementError?.action === 'SET_ENABLED' ? 'trial-management-error' : undefined}
          onclick={event => changeBuilding('SET_ENABLED', { tileId: selectedId, enabled: !selected.building!.enabled },event.currentTarget)}>{selected.building.enabled ? 'Pause' : 'Resume'}</button>
        {#if managementError?.action === 'SET_ENABLED'}<p id="trial-management-error" role="alert" use:revealManagementError={managementError}>{managementError.message}</p>{/if}
        {/if}
        {#if selected.building.level < definition.maxLevel}
          {#if home}
            <p>Upgrade cost: {units(definition.cost.gold)} Gold.</p>
          {:else}
            <p>Upgrade cost: {units(definition.cost.gold * (selected.building.level + 1))} Gold, {units(definition.cost.wood * (selected.building.level + 1))} Wood, {units(definition.cost.iron * (selected.building.level + 1))} Iron.</p>
          {/if}
          {#if fixedEstate && locked}<p id="trial-estate-upgrade-lock">Plan next week to upgrade this estate.</p>{/if}
          <button disabled={locked} aria-describedby={managementError?.action === 'UPGRADE' ? 'trial-management-error' : fixedEstate && locked ? 'trial-estate-upgrade-lock' : undefined}
            onclick={() => oncommand('UPGRADE', { tileId: selectedId })}>Upgrade</button>
          {#if managementError?.action === 'UPGRADE'}<p id="trial-management-error" role="alert" use:revealManagementError={managementError}>{managementError.message}</p>{/if}
        {:else}<p>Maximum trial level.</p>{/if}
      {:else}<p>Empty tile. Choose a compatible building.</p>{/if}

      {#if selected.building?.typeId === 'town-hall'}<CouncilPanel {state} {locked} {oncommand} {managementError} />{/if}
      {#if !fixedEstate}
      <p>Replace pays full cost and resets level and workers; no refund</p>
      <label for="trial-type">Building type</label>
      <select id="trial-type" bind:value={typeId} disabled={locked}>
        {#each options as option}<option value={option.typeId} disabled={!option.available}>{option.label}</option>{/each}
      </select>
      {#if chosen}<p>Requires {chosen.terrain.join(' or ')} terrain. Cost: {units(chosen.cost.gold)} Gold, {units(chosen.cost.wood)} Wood, {units(chosen.cost.iron)} Iron. Upkeep: {units(applyDifficulty(chosen.upkeepMilli, upkeepBps))} Gold/week at level 1.</p>{/if}
      <button disabled={locked || !!replaceReason || !chosen || !options.some(o=>o.typeId===typeId&&o.available)} aria-describedby={replaceReason ? 'trial-replace-scene-reason' : managementError?.action === 'BUILD' || managementError?.action === 'REPLACE' ? 'trial-management-error' : undefined}
        onclick={event => changeBuilding(selected.building ? 'REPLACE' : 'BUILD', { tileId: selectedId, typeId },event.currentTarget)}>{selected.building ? 'Replace' : 'Build'}</button>
      {#if replaceReason}<p id="trial-replace-scene-reason">{replaceReason}</p>{/if}
      {/if}
      {#if managementError?.action === 'BUILD' || managementError?.action === 'REPLACE'}<p id="trial-management-error" role="alert" use:revealManagementError={managementError}>{managementError.message}</p>{/if}
    </section>
  </div>

<details class="planning-notes"><summary>Planning settings</summary>
  <p>Enabled is a planning setting, not proof of operation last week. Assigned workforce and capacity are planning values, not work completed.</p>
</details>
<section class="card" aria-label="Outside world">
  <details>
    <summary>Outside world</summary>
    <p>Outside tiles: {outsideSummary.total} · Yours: {outsideSummary.mine} · Held by other factions: {outsideSummary.others} · Neutral: {outsideSummary.neutral} · Explored by you: {outsideSummary.explored}</p>
    <p>Exploration is not available yet.</p>
  </details>
</section>
<style>
  section { min-width: 0; overflow-wrap: anywhere; }
  summary { min-height: 44px; cursor: pointer; padding-block: 12px; }
  .card { margin-bottom: 16px; background: var(--bg-tertiary); padding: 20px; } h3 { font-size: var(--life-card-heading); margin-bottom: 12px; }
  p { margin: 8px 0; line-height: 1.5; }
  .layout { display: grid; grid-template-columns: minmax(0, 1.66fr) minmax(0, 1fr); gap: 22px; align-items: start; }
  label { display: block; margin: 12px 0 8px; } input, select, button { font: inherit; border-radius: 8px; padding: 10px; border: 1px solid var(--life-control-border); }
  input, select { color: var(--text-main); background: transparent; max-width: 100%; } input { width: 7rem; }
  button { background: transparent; color: var(--text-main); cursor: pointer; margin: 4px 4px 4px 0; } button:disabled { cursor: default; }
  .home-residents { padding-inline-start: 20px; }
  .home-residents li + li { margin-block-start: 12px; }
  .planning-notes { margin: 4px 0 16px; }
  :focus-visible { outline: 3px solid var(--accent-blue); outline-offset: 3px; } [role='alert'] { padding: 12px; border-left: 3px solid var(--accent-red); }
  #trial-management-error { scroll-margin-block: 1px; }
  @media(min-width: 1440px) { .card { padding: 24px; } }
  @media(max-width: 1100px) { .layout { grid-template-columns: minmax(0, 1fr); } }
  @media(max-width: 500px) { .card { padding: 16px; } }
</style>
