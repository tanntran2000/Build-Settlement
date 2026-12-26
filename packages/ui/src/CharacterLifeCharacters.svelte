<script lang="ts">
  import LazyPanel from './LazyPanel.svelte';
  import { EquipmentView, RolePicker, LordPrints, SceneCard } from './lazy-panel.js';
  import HouseholdNotice from './HouseholdNotice.svelte';
  import { tick } from 'svelte';
  import { departureReason } from './acquisition-view.js';
  import { SCENE_OPEN, sceneOpen, homeBeds, managerSlotTileIds, MANSION_TILE_ID, npcAge, npcTrainingSkill, PLAYER_CHARACTER_ID, TRIAL_BUILDINGS, wornOutfitPhrase,
    type CharacterLifeSessionState, type CharacterView, type MansionRole, type SexPart } from '@haven/core';
  import { executeCharacterLifeCommand } from '@haven/simulation';
  import CharacterProfile from './CharacterProfile.svelte';
  import type { NtrUiContext } from './npc-ntr-view.js';
  import type { CharacterArea, PostDraftEntry } from './character-life-navigation.js';

  export let session: CharacterLifeSessionState;
  export let ntrContext: NtrUiContext = null;
  export let locked: boolean;
  export let visible = true;
  export let onapply: (next: CharacterLifeSessionState) => void;
  export let onpostdrafts: (entries: PostDraftEntry[]) => void;
  let requestedCharacterId = PLAYER_CHARACTER_ID;
  let areas: Record<string, CharacterArea> = {};
  let drafts: Record<string, string> = {};
  let assignError: { npcId: string; message: string } | null = null;
  $: slots = managerSlotTileIds(session.city);
  $: held = new Set(session.npcs.map(npc => npc.postTileId));
  $: freeSlots = slots.filter(id => !held.has(id));
  $: roster = [
    { id: PLAYER_CHARACTER_ID, name: 'You', role: 'Leader of Haven', npc: null },
    ...session.npcs.map(npc => ({ id: npc.character.id, name: npc.character.name, role: postLabel(npc.postTileId), npc })),
  ];
  $: selectedCharacterId = roster.some(person => person.id === requestedCharacterId) ? requestedCharacterId : PLAYER_CHARACTER_ID;
  $: selectedIndex = roster.findIndex(person => person.id === selectedCharacterId);
  $: npc = session.npcs.find(person => person.character.id === selectedCharacterId);
  $: sceneReason = !locked && npc && sceneOpen(session, npc.character.id) ? SCENE_OPEN.message : '';
  $: view = (npc ? {
    character: { ...npc.character, age: npcAge(npc.life, session.city.world.week) },
    profile: session.profiles.find(profile => profile.id === npc.character.id)!,
    role: 'npc', postBuildingName: npc.postTileId ? buildingName(npc.postTileId) : null, wornOutfit: wornOutfitPhrase(session, npc),
  } : { character: session.player.character, profile: session.player.profile, role: 'player', postBuildingName: null }) satisfies CharacterView;
  $: displayedPost = drafts[selectedCharacterId] ?? freeSlots[0] ?? '';
  $: npcHome = npc ? session.city.tiles.find(tile => tile.id === npc.household.home) : undefined;
  $: inHall = npcHome?.building?.typeId === 'retainers-hall';
  $: hallIds = new Set(session.npcs.filter(person => session.city.tiles.some(tile =>
    tile.id === person.household.home && tile.building?.typeId === 'retainers-hall')).map(person => person.character.id));
  $: if (Object.keys(drafts).some(id => !hallIds.has(id))) {
    drafts = Object.fromEntries(Object.entries(drafts).filter(([id]) => hallIds.has(id)));
  }
  $: onpostdrafts(session.npcs.filter(person => hallIds.has(person.character.id) && Object.hasOwn(drafts, person.character.id))
    .map(person => ({ npcId: person.character.id, name: person.character.name })));

  function buildingName(tileId: string) {
    return TRIAL_BUILDINGS[session.city.tiles.find(tile => tile.id === tileId)?.building?.typeId ?? '']?.name ?? 'Locked';
  }
  function slotName(tileId: string) { return `Manager — ${buildingName(tileId)} (${tileId})`; }
  function postLabel(tileId: string | null) { return tileId ? slotName(tileId) : 'Unassigned'; }
  export function openWork(npcId: string): void {
    if (!session.npcs.some(npc => npc.character.id === npcId)) return;
    requestedCharacterId = npcId;
    areas[npcId] = 'work';
  }
  let playerButton: HTMLButtonElement;
  const rosterButtons: Record<string, HTMLButtonElement> = {};
  let noticeError: { npcId: string; message: string } | null = null;

  function assignRole(npcId: string, role: MansionRole | null): string | null {
    const result = executeCharacterLifeCommand(session, { type: 'SET_ROLE', expectedRevision: session.city.revision, npcId, role });
    if (!result.success) return result.error.message;
    onapply(result.next);
    return null;
  }

  let sceneFocus = false;
  let interactionError: { npcId: string; message: string } | null = null;
  function interact(type: string, fields: Record<string, unknown> = {}): boolean {
    const result = executeCharacterLifeCommand(session, { type, expectedRevision: session.city.revision, ...fields });
    interactionError = result.success ? null : { npcId: selectedCharacterId, message: result.error.message };
    if (result.success) {
      if (session.player.scene === null && result.next.player.scene?.answer === null) sceneFocus = true;
      onapply(result.next);
    }
    return result.success;
  }
  function answer(npcId: string, choice: string, part?: SexPart, condom?: number): boolean {
    const result = executeCharacterLifeCommand(session, {
      type: 'ANSWER_NOTICE', expectedRevision: session.city.revision, npcId, choice, ...(part === undefined ? {} : { part }), ...(condom === undefined ? {} : { condom }),
    });
    noticeError = result.success ? null : { npcId, message: result.error.message };
    if (!result.success) return false;
    if (choice === 'release' && selectedCharacterId === npcId) requestedCharacterId = PLAYER_CHARACTER_ID;
    onapply(result.next);
    return true;
  }
  async function release(npcId: string, reason: string) {
    if (reason) return;
    const result = executeCharacterLifeCommand(session, { type: 'RELEASE_NPC', expectedRevision: session.city.revision, npcId });
    if (!result.success) { assignError = { npcId, message: result.error.message }; return; }
    assignError = null;
    requestedCharacterId = PLAYER_CHARACTER_ID;
    onapply(result.next);
    await tick();
    playerButton.focus();
  }
  function run(type: 'ASSIGN_NPC' | 'UNASSIGN_NPC', npcId: string) {
    const fields = type === 'ASSIGN_NPC' ? { tileId: displayedPost } : {};
    const result = executeCharacterLifeCommand(session, { type, expectedRevision: session.city.revision, npcId, ...fields });
    delete drafts[npcId];
    drafts = { ...drafts };
    assignError = result.success ? null : { npcId, message: result.error.message };
    if (result.success) onapply(result.next);
  }
</script>

<nav class="roster" aria-label="Character roster">
  {#each roster as person (person.id)}
    {#if person.id === PLAYER_CHARACTER_ID}
      <button bind:this={playerButton} data-testid={`character-${person.id}`} aria-pressed={selectedCharacterId === person.id}
        onclick={() => { requestedCharacterId = person.id; }}>{person.name} · {person.role}</button>
    {:else}
      <div class="roster-entry">
        <button bind:this={rosterButtons[person.id]} data-testid={`character-${person.id}`} aria-pressed={selectedCharacterId === person.id}
          onclick={() => { requestedCharacterId = person.id; }}>{person.name} · {person.role}</button>
        {#if person.npc?.household.notice}
          <HouseholdNotice {session} city={session.city} npc={person.npc} {locked}
            onanswer={(choice, part, condom) => answer(person.id, choice, part, condom)} onanswered={choice => (choice === 'release' ? playerButton : rosterButtons[person.id] ?? playerButton).focus()} />
          {#if noticeError?.npcId === person.id}<p role="alert">{noticeError.message}</p>{/if}
        {/if}
      </div>
    {/if}
  {/each}
</nav>
{#if session.npcs.length === 0}<p>No NPCs yet. Find recruits at the Guild, Auction House or Slave Market.</p>{/if}
<section class="card" aria-label="Character window" data-character-id={selectedCharacterId}>
  <header>
    <h3>{view.character.name}</h3>
    <p>{npc ? postLabel(npc.postTileId) : 'You · Leader of Haven'}</p>
    <button disabled={selectedIndex === 0} onclick={() => { requestedCharacterId = roster[selectedIndex - 1].id; }}>Previous</button>
    <button disabled={selectedIndex === roster.length - 1} onclick={() => { requestedCharacterId = roster[selectedIndex + 1].id; }}>Next</button>
  </header>
  {#if interactionError?.npcId === selectedCharacterId}<p role="alert">{interactionError.message}</p>{/if}
  {#if visible && npc && session.player.scene?.npcId === npc.character.id}<LazyPanel panel={SceneCard} {session} oncommand={interact} focusOnOpen={sceneFocus} onfocused={() => { sceneFocus = false; }} />{/if}
  {#if visible && !npc && (areas[selectedCharacterId] ?? 'description') === 'description'}<LazyPanel panel={LordPrints} {session} oncommand={interact} />{/if}
  {#key selectedCharacterId}
    <CharacterProfile {session} {ntrContext} oncommand={interact} {view} {npc} traitIds={npc?.traits ?? []} relationship={npc?.character.relationshipToPlayer ?? null}
      area={areas[selectedCharacterId] ?? 'description'} onarea={area => { areas[selectedCharacterId] = area; }}>
      {#snippet notice()}
        {#if npc?.household.home === MANSION_TILE_ID}
          {@const id = npc.character.id}
          <LazyPanel panel={RolePicker} {session} city={session.city} npcs={session.npcs} {npc} {locked} onassign={(role: MansionRole | null) => assignRole(id, role)} />
        {/if}
        {#if npc?.household.notice}
          {@const id = npc.character.id}
          <HouseholdNotice {session} city={session.city} {npc} {locked}
            onanswer={(choice, part, condom) => answer(id, choice, part, condom)} onanswered={choice => (choice === 'release' ? playerButton : rosterButtons[id] ?? playerButton).focus()} />
        {/if}
      {/snippet}
      {#snippet inventory()}<LazyPanel panel={EquipmentView} {session} characterId={selectedCharacterId} {locked} {onapply} />{/snippet}
      {#snippet work()}
        {#if npc}
          <p data-testid={`npc-post-${npc.character.id}`}>Post: {postLabel(npc.postTileId)}</p>
          {#if npcTrainingSkill(npc)}<p>Training {npcTrainingSkill(npc)} this week.{npc.postTileId ? ' City post reserved; inactive until next week.' : ''}</p>{/if}
          {#if npcHome?.building && homeBeds(session.city, npcHome.id)}
            <p>Home: {buildingName(npcHome.id)} ({npcHome.id}).</p>
          {/if}
          {#if npc.life.working}
            <p>NPC post skills apply at End Week.</p>
          {:else}
            <p>Not working{npc.postTileId ? ' · Post inactive at End Week.' : ''}</p>
          {/if}
          {#if sceneReason}<p id="npc-post-scene-reason">{sceneReason}</p>{/if}
          {#if assignError?.npcId === npc.character.id}<p id="life-assign-error" role="alert">{assignError.message}</p>{/if}
          {#if !inHall}
            <p>Only Retainers' Hall residents can hold a city post.</p>
          {:else if npc.postTileId}
            <button disabled={locked || !!sceneReason} aria-describedby={sceneReason ? 'npc-post-scene-reason' : assignError?.npcId === npc.character.id ? 'life-assign-error' : undefined}
              onclick={() => run('UNASSIGN_NPC', npc.character.id)}>Unassign</button>
          {:else if freeSlots.length || Object.hasOwn(drafts, npc.character.id)}
            <label for={`npc-slot-${npc.character.id}`}>Manager post for {npc.character.name}</label>
            <select id={`npc-slot-${npc.character.id}`} value={displayedPost} disabled={locked || !!sceneReason}
              aria-describedby={sceneReason ? 'npc-post-scene-reason' : assignError?.npcId === npc.character.id ? 'life-assign-error' : undefined}
              onchange={event => { drafts[npc.character.id] = event.currentTarget.value; }}>
              {#if !freeSlots.includes(displayedPost)}<option value={displayedPost}>Unavailable — {slotName(displayedPost)}</option>{/if}
              {#each freeSlots as id}<option value={id}>{slotName(id)}</option>{/each}
            </select>
            <button disabled={locked || !!sceneReason} aria-describedby={sceneReason ? 'npc-post-scene-reason' : assignError?.npcId === npc.character.id ? 'life-assign-error' : undefined}
              onclick={() => run('ASSIGN_NPC', npc.character.id)}>Assign</button>
          {/if}
          {#if inHall && !npc.postTileId && !freeSlots.length}<p>No free manager post. Build a Farm, Processor, Logging Camp, Mine, Workshop or Market.</p>{/if}
          {@const reason = departureReason(session.city, npc, locked, false, session)}
          <button type="button" data-acquisition-action="RELEASE_NPC" aria-disabled={!!reason}
            aria-describedby={reason ? 'npc-release-reason' : undefined}
            onclick={() => release(npc!.character.id, reason)}>Release</button>
          {#if reason}<p id="npc-release-reason">{reason}</p>{/if}
        {/if}
      {/snippet}
    </CharacterProfile>
  {/key}
</section>

<style>
  section, header, .roster, .roster-entry { min-width: 0; overflow-wrap: anywhere; }
  .roster { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
  h3 { margin: 0; } p { margin: 8px 0; }
  select, button { font: inherit; border-radius: 6px; padding: 10px; border: 1px solid var(--border-color); max-width: 100%; }
  select { color: var(--text-main); background: var(--bg-tertiary); }
  button { background: var(--accent-green); color: #000; cursor: pointer; margin: 4px 4px 4px 0; }
  button:disabled { opacity: .5; cursor: default; }
  [aria-pressed='true'] { border: 3px solid var(--text-main); font-weight: bold; }
  label { display: block; margin: 8px 0 4px; }
  [role='alert'] { padding: 12px; border-left: 3px solid var(--accent-red); }
  :focus-visible { outline: 3px solid var(--accent-blue); outline-offset: 3px; }
</style>
