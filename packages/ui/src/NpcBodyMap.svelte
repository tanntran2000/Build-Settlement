<script lang="ts">
  import { tick } from 'svelte';
  import { NPC_CONDITION, type BodyRegion, type CharacterLifeSessionState, type SexPart, type WorldNpc } from '@haven/core';
  import { careActions, npcBodyMapView, type BodyMapRegion, type CareAction } from './npc-body-map-view.js';
  import NpcBodyHistory from './NpcBodyHistory.svelte';

  interface Props { npc: WorldNpc; session: CharacterLifeSessionState; oncommand?: (type: string, fields?: Record<string, unknown>) => boolean }
  let { npc, session, oncommand }: Props = $props();
  const id = $props.id();
  const npcId = $derived(npc.character.id);
  const view = $derived(npcBodyMapView(session, npcId)!);
  // The pointer and the focus each point at a dot. The newer one shows; when it leaves, the other one shows again.
  let hovered = $state<BodyRegion | null>(null), focused = $state<BodyRegion | null>(null), pointerIsNewer = $state(false);
  const hinted = $derived(pointerIsNewer ? hovered ?? focused : focused ?? hovered);
  let pinned = $state<BodyRegion | null>(null), details = $state<SexPart | null>(null);
  const shown = $derived(pinned ?? hinted);
  const card = $derived(view.regions.find(region => region.id === shown));
  // A preview closes when the pointer or the focus leaves its dot, so only a pinned card has buttons.
  const care = $derived(oncommand && pinned && card?.level ? careActions(session, npcId, card.id as SexPart) : []);
  const perfumes = $derived(oncommand ? careActions(session, npcId, null) : []);
  const dots: Partial<Record<BodyRegion, HTMLButtonElement>> = {};
  let mapElement = $state<HTMLElement>(), cardElement = $state<HTMLElement>(), scentElement = $state<HTMLElement>();
  let quiet = false;

  // Focus goes back to the dot without opening its card again.
  function focusDot(region: BodyRegion) { quiet = true; dots[region]?.focus(); quiet = false; }
  function hover(region: BodyRegion) { hovered = region; pointerIsNewer = true; }
  function focusOn(region: BodyRegion) { if (!quiet) { focused = region; pointerIsNewer = false; } }
  function dismiss() { pinned = null; hovered = null; focused = null; }
  async function press(region: BodyRegion) {
    const again = pinned === region; dismiss();
    if (again) return;
    pinned = region; await tick(); cardElement?.focus();
  }
  // The pointer can show a card while the focus is anywhere on the page, so Escape is heard everywhere, but not in a dialog or on a hidden view.
  // The shell closes its tip first, including a hover tip while focus stays in this card.
  function tipOpen() {
    return [...document.querySelectorAll<HTMLElement>('[role="tooltip"]')].some(tip => tip.getClientRects().length > 0 && getComputedStyle(tip).visibility !== 'hidden');
  }
  function onkeydowncapture(event: KeyboardEvent) {
    if (event.key !== 'Escape' || event.defaultPrevented || tipOpen() || !shown || !mapElement?.getClientRects().length || document.querySelector('dialog[open]')) return;
    const region = shown, inside = cardElement?.contains(document.activeElement);
    dismiss(); if (inside) focusDot(region);
  }
  async function back() { const region = details!; details = null; dismiss(); await tick(); focusDot(region); }
  // The used button can disappear with the last item, so focus stays on a part of the page that remains.
  async function run(action: CareAction, stay: () => HTMLElement | undefined) {
    if (action.reason || !oncommand?.(action.type, action.fields)) return;
    await tick(); stay()?.focus();
  }
  const dotName = ({ name, level, marks }: BodyMapRegion) => name + (level ? `: ${level.label}, level ${level.index}` : '') + (marks.length ? ', marked' : '');
</script>

{#snippet actions(list: CareAction[], stay: () => HTMLElement | undefined)}
  {#each list as action (action.key)}
    <div>
      <button type="button" aria-disabled={!!action.reason} aria-describedby={action.reason ? `${id}-${action.key}` : undefined}
        onclick={() => run(action, stay)}>{action.label}</button>
      {#if action.reason}<p class="reason" id={`${id}-${action.key}`}>{action.reason}</p>{/if}
    </div>
  {/each}
{/snippet}

<svelte:window {onkeydowncapture} />

{#if details}
  <NpcBodyHistory {npc} part={details} onback={back} onpart={part => { details = part; }} />
{:else}
  <section class="body-map" aria-label={'Body of ' + npc.character.name} bind:this={mapElement}>
    <p tabindex="-1" bind:this={scentElement}>Scent: {view.scent}</p>
    {@render actions(perfumes, () => scentElement)}
    <div class="layout">
      <div class="frame" role="group" aria-label="Body map">
        <div class="art" role="img" aria-label="Full body image slot"></div>
        {#each view.regions as region (region.id)}
          <button type="button" class="dot" data-region={region.id} data-level={region.level?.index ?? 0} style:left={`${region.x}%`} style:top={`${region.y}%`}
            aria-label={dotName(region)} aria-expanded={shown === region.id} aria-controls={shown === region.id ? `${id}-card` : undefined} bind:this={dots[region.id]}
            onpointerenter={event => { if (event.pointerType === 'mouse') hover(region.id); }} onpointerleave={() => { hovered = null; }}
            onfocus={() => focusOn(region.id)} onblur={() => { focused = null; }} onclick={() => press(region.id)}><span aria-hidden="true"><b>{region.level?.index ?? ''}</b></span></button>
        {/each}
      </div>
      {#if card}
        <article class="part" id={`${id}-card`} tabindex="-1" aria-label={card.name + ' card'} bind:this={cardElement}>
          <h4>{card.name}</h4>
          <div class="slot" role="img" aria-label={card.id === 'vagina' ? 'Cover image slot' : card.name + ' image slot'}>No image</div>
          {#if card.level}<p>{card.level.label} · Wear {card.level.wear} / 100</p>{/if}
          {#if card.worn}<p>Worn here: {card.worn}</p>{/if}
          {#if card.warning}<p class="warning">{card.warning}</p>{/if}
          {#if card.gearWarning}<p class="warning">{card.gearWarning}</p>{/if}
          <p>{card.text}</p>
          {#if card.smear}<p>{card.smear}</p>{/if}
          {#if card.prints.length}<ul aria-label="Lip prints">{#each card.prints as print, index (index)}<li>{print}</li>{/each}</ul>{/if}
          {#if card.marks.length}<ul aria-label="Marks">{#each card.marks as mark, index (index)}<li>{mark}</li>{/each}</ul>{/if}
          {#if !pinned}<p>Select the mark to keep this card open.</p>{/if}
          {@render actions(care, () => cardElement)}
          {#if care.some(action => action.type === 'SURGERY')}<p>Surgery heals this part fully. She misses her post this week and gains {NPC_CONDITION.care.surgery.stress} Stress.</p>{/if}
          {#if oncommand && pinned && card.level && !care.length}<p>No ointment in the inventory and no Hospital in the city.</p>{/if}
          {#if pinned && card.level}<button type="button" onclick={() => { details = card.id as SexPart; }}>Open details</button>{/if}
        </article>
      {:else}<p class="part">Point at a mark on the body, or select it, to see that part.</p>{/if}
    </div>
  </section>
{/if}

<style>
  .body-map, .layout, .part { min-width: 0; overflow-wrap: anywhere; }
  .body-map { padding: 6px; }
  .layout { display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start; }
  .frame { position: relative; flex: 0 1 240px; height: 420px; }
  .art { position: absolute; inset: 0; border: 1px dashed var(--ink-muted); }
  .part { flex: 1 1 200px; min-height: 420px; box-sizing: border-box; margin: 0; padding: 10px; }
  article.part { border: 1px solid var(--ink-muted); }
  .slot { border: 1px dashed var(--ink-muted); min-height: 80px; padding: 16px; text-align: center; }
  h4 { margin: 0 0 8px; } p { margin-block: 8px; } .warning { font-weight: bold; color: var(--ink-loss); }
  button { min-width: 44px; min-height: 44px; max-width: 100%; padding: 8px 12px; margin-block: 6px; font: inherit; cursor: pointer; border: 1px solid var(--life-control-border); color: var(--text-main); background: var(--bg-tertiary); }
  button[aria-disabled='true'] { cursor: not-allowed; }
  .dot { position: absolute; width: 44px; height: 44px; margin: 0; padding: 0; transform: translate(-50%, -50%); display: grid; place-items: center; border-radius: 50%; }
  /* The level is a shape and a number as well as a colour: circle, square, diamond, framed square. */
  .dot span { display: grid; place-items: center; width: 26px; height: 26px; box-sizing: border-box; border: 2px solid var(--ink); background: var(--paper); color: var(--ink); }
  .dot[data-level='0'] span { width: 12px; height: 12px; border-radius: 50%; }
  .dot[data-level='1'] span { border-radius: 50%; border-color: var(--ink-gain); }
  .dot[data-level='3'] span { width: 24px; height: 24px; transform: rotate(45deg); } .dot[data-level='3'] b { transform: rotate(-45deg); }
  .dot[data-level='4'] span { border: 5px double var(--ink-loss); width: 30px; height: 30px; }
  .dot[aria-expanded='true'] span { background: var(--ink); color: var(--paper); }
  :focus-visible { outline: 3px solid var(--accent-blue); outline-offset: 3px; }
</style>
