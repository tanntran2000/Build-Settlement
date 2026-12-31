<script lang="ts">
  import { tick } from 'svelte';
  import { MANSION_CATALOG, furnitureSlotsUsed, isSkillKey, trainingYard, type CharacterLifeSessionState, type MansionRoomTypeId, type PlayerCharacter, type SkillKey, type TileTrialState, type WorldNpc } from '@haven/core';
  import { mansionRoomChoices, mansionSceneReason, mansionTrainingView, mansionView } from './mansion-view.js';
  import FurnishPanel from './FurnishPanel.svelte';

  export let session: CharacterLifeSessionState | undefined = undefined;
  export let city: TileTrialState;
  export let npcs: WorldNpc[];
  export let player: PlayerCharacter;
  export let locked: boolean;
  export let managementError: { action: string; message: string } | null;
  export let oncommand: (type: string, fields: Record<string, unknown>) => boolean;
  export let onopenreports: () => void;
  let heading: HTMLHeadingElement;
  let buildType: MansionRoomTypeId = MANSION_CATALOG.defaultBuildType;
  let assignments: Record<string, string> = {};
  let openRoomId: string | null = null;
  let skills: Record<string, SkillKey | null> = {};

  $: model = mansionView(city, npcs, session);
  $: build = model.builds.find(option => option.id === buildType)!;
  $: training = mansionTrainingView(city, npcs, player, locked, session);
  $: yard = trainingYard(city);

  async function moveNpc(npcId: string, roomId: string) {
    if (!oncommand('MOVE_TO_ROOM', { npcId, roomId })) return;
    const next = { ...assignments };
    delete next[npcId];
    assignments = next;
    await tick();
    heading?.focus();
  }
</script>

<section aria-labelledby="mansion-rooms-heading" class="mansion">
  <h3 id="mansion-rooms-heading" bind:this={heading} tabindex="-1">Mansion rooms</h3>

  {#if model.summary}
    <section aria-label="Mansion household" class="household">
      <h4>Household summary</h4>
      <p>Comfort {model.summary.comfort}</p>
      <div class="household-ledgers">
        <dl aria-label="Weekly upkeep">
          {#each model.summary.upkeep as row}<div><dt>{row.label}</dt><dd>{row.value}</dd></div>{/each}
        </dl>
        <dl aria-label="Safe amount">
          {#each model.summary.safeAmount as row}<div><dt>{row.label}</dt><dd>{row.value}</dd></div>{/each}
        </dl>
      </div>
    </section>
  {/if}

  <div class="mansion-build">
    <label for="mansion-build-type">Build room type</label>
    <select id="mansion-build-type" bind:value={buildType} disabled={locked} aria-describedby={build.reason ? 'mansion-build-reason' : undefined}>
      {#each model.builds as option (option.id)}
        <option value={option.id}>{option.name}</option>
      {/each}
    </select>
    <p>Build cost · <span>{build.cost}</span></p>
    {#if build.reason}<p id="mansion-build-reason" class="reason">{build.reason}</p>{/if}
    <button type="button" disabled={!!build.reason} aria-describedby={build.reason ? 'mansion-build-reason' : undefined}
      onclick={() => oncommand('BUILD_ROOM', { typeId: build.id })}>Build room</button>
  </div>

  {#if managementError && ['BUILD_ROOM', 'UPGRADE_ROOM', 'MOVE_TO_ROOM', 'BUY_FURNITURE', 'MOVE_FURNITURE', 'SELL_FURNITURE', 'SET_TRAINING'].includes(managementError.action)}
    <p class="room-error" role="alert">{managementError.message}</p>
  {/if}

  {#each model.rooms as room (room.id)}
    <article class="room">
      <h4>{room.name} · Level {room.level}</h4>
      <p>Beds used: {room.occupied ?? room.residents.length} / {room.beds}</p>
      <p>Furniture slots: {furnitureSlotsUsed(room)} / {MANSION_CATALOG.roomTypes[room.typeId].furnitureSlots[room.level - 1]}</p>
      <p>Placed: {room.furniture.map(id => MANSION_CATALOG.furniture[id].name).join(', ') || 'None'}</p>
      {#if room.residents.length}
        <ul>
          {#each room.residents as resident (resident.character.id)}
            {@const name = resident.character.name}
            {@const id = resident.character.id}
            {@const options = mansionRoomChoices(city, npcs, resident, session).filter(choice => !choice.reason && choice.id !== room.id)}
            {@const choice = assignments[id] ?? ''}
            {@const reason = mansionSceneReason(session, resident) || (locked ? 'Plan next week to move residents.' : !options.length ? 'No other eligible room has a free bed.'
              : options.some(option => option.id === choice) ? '' : 'Choose a destination room.')}
            <li>
              <strong>{name}</strong>
              <label for={'mansion-room-for-' + id}>Move to room for {name}</label>
              <select id={'mansion-room-for-' + id} value={choice} disabled={locked || !options.length}
                aria-describedby={reason ? 'mansion-move-reason-' + id : undefined}
                onchange={event => { assignments = { ...assignments, [id]: event.currentTarget.value }; }}>
                <option value="">Choose a destination room</option>
                {#each options as option (option.id)}<option value={option.id}>{option.label}</option>{/each}
              </select>
              {#if reason}<p id={'mansion-move-reason-' + id} class="reason">{reason}</p>{/if}
              <button type="button" disabled={!!reason} aria-label={'Move ' + name + ' to room'}
                aria-describedby={reason ? 'mansion-move-reason-' + id : undefined} onclick={() => void moveNpc(id, choice)}>Move to room</button>
            </li>
          {/each}
        </ul>
      {:else if room.beds}
        <p>No residents.</p>
      {/if}
      {#if room.upgradeCost}<p>Upgrade cost · <span>{room.upgradeCost}</span></p>{/if}
      {#if room.upgradeReason}<p id={'mansion-upgrade-' + room.id} class="reason">{room.upgradeReason}</p>{/if}
      <button type="button" disabled={!!room.upgradeReason} aria-label={'Upgrade ' + room.name}
        aria-describedby={room.upgradeReason ? 'mansion-upgrade-' + room.id : undefined}
        onclick={() => oncommand('UPGRADE_ROOM', { roomId: room.id })}>Upgrade</button>
      <button type="button" aria-label={'Furnish ' + room.name} aria-expanded={openRoomId === room.id}
        onclick={() => { openRoomId = openRoomId === room.id ? null : room.id; }}>Furnish</button>
      {#if room.id === yard?.id}
        <section aria-label="Training Yard trainees">
          <h5>Trainees · {training.used} / {training.limit}</h5>
          {#each [...training.candidates].reverse() as trainee (trainee.id)}
            {@const chosen = Object.hasOwn(skills, trainee.id) ? skills[trainee.id] : trainee.skill}
            {@const option = trainee.options.find(row => row.skill === chosen)!}
            <div class="trainee">
              <strong>{trainee.name}</strong>
              <p>{trainee.tenure}</p>
              <label for={'training-' + trainee.id}>Training skill for {trainee.name}</label>
              <select id={'training-' + trainee.id} value={chosen ?? ''} disabled={locked || !!(trainee.npc && mansionSceneReason(session, trainee.npc))}
                aria-describedby={option.reason ? 'training-reason-' + trainee.id : undefined}
                onchange={event => { const value = event.currentTarget.value; skills = { ...skills, [trainee.id]: isSkillKey(value) ? value : null }; }}>
                {#each trainee.options as choice}<option value={choice.skill ?? ''} disabled={!!choice.reason}>{choice.name}{choice.reason ? ' · ' + choice.reason : ''}</option>{/each}
              </select>
              {#if option.reason}<p id={'training-reason-' + trainee.id} class="reason">{option.reason}</p>{/if}
              <button type="button" aria-label={'Set training for ' + trainee.name} disabled={!!option.reason}
                aria-describedby={option.reason ? 'training-reason-' + trainee.id : undefined}
                onclick={() => oncommand('SET_TRAINING', { npcId: trainee.id, skill: chosen })}>Set training</button>
            </div>
          {/each}
        </section>
      {/if}
      {#if openRoomId === room.id}<FurnishPanel {session} {city} {npcs} {player} roomId={room.id} {locked} {oncommand} />{/if}
      {#if room.reportAccess}<button type="button" onclick={onopenreports}>Open Report</button>{/if}
    </article>
  {/each}
</section>

<style>
  .mansion { margin-block: 1.35rem; min-width: 0; }
  .mansion-build, .room { border-top: 1px solid var(--life-control-border); padding-block: .8rem; }
  .household { padding-block: .65rem; overflow-wrap: anywhere; }
  .household-ledgers { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr)); gap: .75rem; }
  dl { margin: 0; padding: .5rem; border: 1px solid var(--life-control-border); }
  dl > div { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: .45rem; padding: .25rem; }
  dd { margin: 0; text-align: end; font-variant-numeric: tabular-nums; }
  h3 { font-size: var(--life-card-heading); }
  h4 { margin: 0 0 .45rem; }
  p { margin-block: .45rem; line-height: 1.4; }
  .reason { font-size: .9em; }
  .room-error { border-left: 3px solid var(--accent-red); padding-inline-start: .6rem; }
  label { display: block; margin-block: .45rem; }
  ul { padding-inline-start: 1.2rem; }
  li + li { margin-top: .8rem; }
  .trainee { padding-block: .5rem; border-top: 1px solid var(--life-control-border); }
  select, button { font: inherit; color: var(--text-main); border: 1px solid var(--life-control-border); border-radius: 8px; padding: .5rem; max-width: 100%; }
  select { background: var(--bg-tertiary); }
  button { margin: .25rem .3rem .15rem 0; background: transparent; cursor: pointer; }
  button:disabled { cursor: default; }
  :focus-visible { outline: 3px solid var(--accent-blue); outline-offset: 3px; }
</style>
