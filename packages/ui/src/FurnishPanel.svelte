<script lang="ts">
  import { MANSION_CATALOG, type PlayerCharacter, type TileTrialState, type WorldNpc } from '@haven/core';
  import { mansionFurnitureView } from './mansion-view.js';
  export let session: import('@haven/core').CharacterLifeSessionState | undefined = undefined;
  export let city: TileTrialState;
  export let npcs: WorldNpc[];
  export let player: PlayerCharacter;
  export let roomId: string;
  export let locked: boolean;
  export let oncommand: (type: string, fields: Record<string, unknown>) => boolean;
  let destinations: Record<number, string> = {};
  function transfer(type: string, fields: Record<string, unknown>) {
    if (oncommand(type, fields)) destinations = {};
  }
  $: room = city.society!.mansion.rooms.find(row => row.id === roomId)!;
  $: name = MANSION_CATALOG.roomTypes[room.typeId].name;
  $: model = mansionFurnitureView(city, npcs, player, roomId, locked, session);
</script>

<section aria-label={'Furnish ' + name} class="furnish">
  <h5>Furnish {name}</h5>
  <p>Furniture slots: {model.slots.used} / {model.slots.limit}. Single Beds use no slot.</p>
  {#each model.placed as piece (piece.index)}
    {@const selected = destinations[piece.index] ?? ''}
    {@const reason = piece.reason || model.placed[piece.index].destinations.find(row => row.id === selected)?.reason || (!selected ? 'Choose a destination room.' : '')}
    {@const prefix = roomId + '-piece-' + piece.index}
    <div role="group" aria-label={'Placed ' + piece.name} class="placed">
      <h6>{piece.name}</h6>
      <label for={prefix + '-destination'}>Move {piece.name} to</label>
      <select id={prefix + '-destination'} value={selected} disabled={!!piece.reason}
        aria-describedby={reason ? prefix + '-move-reason' : undefined}
        onchange={event => { destinations = { ...destinations, [piece.index]: event.currentTarget.value }; }}>
        <option value="">Choose a destination room</option>
        {#each piece.destinations as destination (destination.id)}
          <option value={destination.id} disabled={!!destination.reason}>{destination.name}{destination.reason ? ' · ' + destination.reason : ''}</option>
        {/each}
      </select>
      {#if reason}<p id={prefix + '-move-reason'}>{reason}</p>{/if}
      <button type="button" aria-label={'Move ' + piece.name} disabled={!!reason} aria-describedby={reason ? prefix + '-move-reason' : undefined}
        onclick={() => transfer('MOVE_FURNITURE', { fromRoomId: roomId, furnitureId: piece.id, toRoomId: selected })}>Move</button>
      <button type="button" aria-label={'Sell ' + piece.name} disabled={!!piece.sellReason} aria-describedby={piece.sellReason ? prefix + '-sell-reason' : undefined}
        onclick={() => transfer('SELL_FURNITURE', { roomId, furnitureId: piece.id })}>Sell · {piece.resale}</button>
      {#if piece.sellReason}<p id={prefix + '-sell-reason'}>{piece.sellReason}</p>{/if}
    </div>
  {:else}<p>No furniture placed.</p>{/each}
  <p>Fit rooms multiply effects by {MANSION_CATALOG.furnitureFitMultiplierBps / 100}%. A matching hobby adds Joy and Stress relief.
    Furniture totals cap at {MANSION_CATALOG.furnitureStatCap} per stat per resident, after fit and hobby bonuses; room and role effects apply separately. Furniture is off when Mansion upkeep is unpaid.</p>
  <ul aria-label="Furniture catalog">
    {#each model.catalog as piece (piece.id)}
      <li>
        <h6>{piece.name} · {piece.price}</h6>
        <p>{piece.effects}</p><p>Fit rooms: {piece.fitRooms}.{piece.hobby ? ' Hobby: ' + piece.hobby + '.' : ''}</p>
        {#if piece.reason}<p id={roomId + '-buy-' + piece.id}>{piece.reason}</p>{/if}
        <button type="button" aria-label={'Buy ' + piece.name} disabled={!!piece.reason} aria-describedby={piece.reason ? roomId + '-buy-' + piece.id : undefined}
          onclick={() => oncommand('BUY_FURNITURE', { roomId, furnitureId: piece.id })}>Buy · {piece.price}</button>
      </li>
    {/each}
  </ul>
</section>

<style>
  .furnish { padding: .8rem; border: 1px solid var(--life-control-border); margin-block: .7rem; min-width: 0; overflow-wrap: anywhere; }
  h5, h6 { font: inherit; font-weight: 700; margin-block: .5rem; }
  ul { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); gap: .8rem; }
  li, .placed { border-top: 1px solid var(--life-control-border); padding-block: .6rem; min-width: 0; }
  p { margin-block: .4rem; line-height: 1.4; }
  label { display: block; margin-block: .4rem; }
  button, select { font: inherit; color: var(--text-main); border: 1px solid var(--life-control-border); border-radius: 8px; padding: .5rem; max-width: 100%; }
  select { background: var(--bg-tertiary); }
  button { margin: .25rem .3rem .15rem 0; background: transparent; cursor: pointer; }
  button:disabled { cursor: default; }
  :focus-visible { outline: 3px solid var(--accent-blue); outline-offset: 3px; }
</style>
