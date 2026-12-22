<script lang="ts">
  import { ITEM_CATALOG, type CharacterLifeSessionState, type InteractionAction, type SexPart, type WorldNpc } from '@haven/core';
  import { refusalAnswerAvailability } from '../../simulation/src/npc-interaction-command.js';
  import { npcActionsView } from './npc-actions-view.js';
  import { INTERACTION_PARTS } from './npc-request-view.js';
  import { INTERACTION_LABELS } from './report-labels.js';
  export let session: CharacterLifeSessionState;
  export let npc: WorldNpc;
  export let oncommand: (type: string, fields?: Record<string, unknown>) => boolean;
  let mode: 'gift' | 'intimacy' | null = null;
  let itemId = '';
  let part: SexPart = 'hand';
  let dateVenue: 'tavern' | 'brothel' = 'tavern';
  let seenNpc: WorldNpc | undefined;
  let seenRevision = -1;
  $: if (seenNpc !== npc || seenRevision !== session.city.revision) {
    seenNpc = npc; seenRevision = session.city.revision;
    dateVenue = 'tavern'; mode = null; part = 'hand';
    itemId = String(session.city.society!.items.storage[0]?.item.id ?? '');
  }
  $: hasBrothel = session.city.tiles.some(tile => tile.building?.typeId === 'brothel');
  $: if (!hasBrothel && dateVenue === 'brothel') dateVenue = 'tavern';
  $: view = npcActionsView(session, npc.character.id, dateVenue);
  $: storage = session.city.society!.items.storage;
  $: if (!storage.some(row => String(row.item.id) === itemId)) itemId = storage[0] ? String(storage[0].item.id) : '';
  $: target = session.npcs.find(row => row.character.id === session.player.actions.pending?.npcId);
  $: acceptReason = view.refusal ? refusalAnswerAvailability(session, 'accept')?.message : null;
  $: forceReason = view.refusal ? refusalAnswerAvailability(session, 'force')?.message : null;
  function start(action: InteractionAction) {
    if (!view.buttons.find(row => row.action === action)?.enabled) return;
    if (action === 'gift' || action === 'intimacy') mode = action;
    else oncommand('NPC_ACTION', { npcId: npc.character.id, action, ...(action === 'date' ? { venue: dateVenue } : {}) });
  }
  function confirm() {
    if (!mode || !view.buttons.find(row => row.action === mode)?.enabled) return;
    if (oncommand('NPC_ACTION', { npcId: npc.character.id, action: mode, ...(mode === 'gift' ? { itemId: Number(itemId) } : { part }) })) mode = null;
  }
</script>

<section class="actions" aria-label={'Actions for ' + npc.character.name}>
  <h4>Actions</h4>
  <p>Actions {view.left}/{view.budget}</p>
  {#if view.buttons.some(button => button.action === 'date')}
    <div class="date-venue">
      <label for={'date-venue-' + npc.character.id}>Date venue</label>
      <select id={'date-venue-' + npc.character.id} bind:value={dateVenue}
        aria-describedby={!hasBrothel ? 'brothel-reason-' + npc.character.id : undefined}>
        <option value="tavern">Tavern</option>
        {#if hasBrothel}<option value="brothel">Brothel</option>{/if}
      </select>
      {#if !hasBrothel}<p id={'brothel-reason-' + npc.character.id}>A built Brothel is required for a Date.</p>{/if}
    </div>
  {/if}
  <div class="action-list">
    {#each view.buttons as button}
      <div data-consent-action={button.band ? button.action : undefined}>
        <button type="button" data-npc-action={button.action} aria-disabled={!button.enabled}
          aria-describedby={button.reason ? 'action-' + npc.character.id + '-' + button.action : undefined}
          onclick={() => start(button.action)}>{INTERACTION_LABELS[button.action]} (1 action)</button>
        {#if button.action === 'date' && button.enabled}<p>{dateVenue === 'brothel' ? 'Brothel' : 'Tavern'}</p>{/if}
        {#if button.reason}<p id={'action-' + npc.character.id + '-' + button.action}>{button.reason}</p>{/if}
        {#if button.band}<p data-consent-band>{button.band}</p><ul data-consent-factors>{#each button.factors ?? [] as factor}<li>{factor}</li>{/each}</ul>{/if}
      </div>
    {/each}
  </div>
  {#if mode === 'gift'}
    <div role="group" aria-label="Choose a gift">
      <h4>Choose a gift</h4><label for={'gift-' + npc.character.id}>Storage item</label>
      <select id={'gift-' + npc.character.id} bind:value={itemId}>{#each storage as row}<option value={String(row.item.id)}>{ITEM_CATALOG[row.item.defId].name} · {ITEM_CATALOG[row.item.defId].rarity[0].toUpperCase() + ITEM_CATALOG[row.item.defId].rarity.slice(1)} · Expires week {row.expiresWeek}</option>{/each}</select>
      <button type="button" aria-disabled={!view.buttons.find(row => row.action === 'gift')?.enabled} aria-describedby={view.buttons.find(row => row.action === 'gift')?.reason ? 'action-' + npc.character.id + '-gift' : undefined} onclick={confirm}>Give gift (1 action)</button>
      <button type="button" onclick={() => { mode = null; }}>Cancel gift</button>
    </div>
  {:else if mode === 'intimacy'}
    <div role="group" aria-label="Choose a part">
      <h4>Choose a part</h4><label for={'part-' + npc.character.id}>Intimacy part</label>
      <select id={'part-' + npc.character.id} bind:value={part}>{#each INTERACTION_PARTS as entry}<option value={entry.id}>{entry.label}</option>{/each}</select>
      <button type="button" aria-disabled={!view.buttons.find(row => row.action === 'intimacy')?.enabled} aria-describedby={view.buttons.find(row => row.action === 'intimacy')?.reason ? 'action-' + npc.character.id + '-intimacy' : undefined} onclick={confirm}>Continue (1 action)</button>
      <button type="button" onclick={() => { mode = null; }}>Cancel intimacy</button>
    </div>
  {/if}
  {#if view.refusal}
    <div class="refusal" role="group" aria-label={'Refusal from ' + (target?.character.name ?? 'Unknown NPC')}>
      <p role="status">She refuses.</p><p>{target?.character.name ?? 'Unknown NPC'}</p>
      <button type="button" aria-disabled={!!acceptReason} aria-describedby={acceptReason ? 'refusal-' + npc.character.id : undefined} onclick={() => { if (!acceptReason) oncommand('ANSWER_REFUSAL', { choice: 'accept' }); }}>Accept her answer</button>
      {#if acceptReason}<p id={'refusal-' + npc.character.id}>{acceptReason}</p>{/if}
      {#if view.refusal.canForce}<p data-force-band>{view.refusal.forceBand}</p><button type="button" onclick={() => oncommand('ANSWER_REFUSAL', { choice: 'force' })}>Force her</button>
      {:else if forceReason}<p>{forceReason}</p>{/if}
    </div>
  {/if}
</section>

<style>
  .actions { margin-top: 16px; min-width: 0; overflow-wrap: anywhere; }
  .action-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr)); gap: 12px; }
  .action-list > div, .refusal { min-width: 0; }
  .date-venue { max-width: 22rem; padding: 6px; margin-block: 8px; }
  button, select { font: inherit; min-height: 44px; min-width: 44px; max-width: 100%; margin-block: 4px; }
  select { display: block; width: 100%; color: var(--text-main); background: var(--bg-tertiary); }
  p, ul { margin-block: 6px; } label { display: block; }
  :focus-visible { outline: 3px solid var(--accent-blue); outline-offset: 3px; }
</style>
