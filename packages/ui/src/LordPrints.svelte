<script lang="ts">
  import type { CharacterLifeSessionState } from '@haven/core';
  import { batheAvailability } from '../../simulation/src/npc-lipstick-command.js';
  import { tick } from 'svelte';
  let { session, oncommand }: { session: CharacterLifeSessionState; oncommand: (type: string, fields?: Record<string, unknown>) => boolean } = $props();
  const id = $props.id();
  const reason = $derived(batheAvailability(session, { type: 'BATHE', expectedRevision: session.city.revision })?.message ?? null);
  let heading: HTMLElement | undefined = $state();
  async function bathe() { if (reason || !oncommand('BATHE')) return; await tick(); heading?.focus(); }
</script>
<section aria-label="On you now">
  <h4 tabindex="-1" bind:this={heading}>On you now</h4>
  {#if session.player.prints.length}<ul>{#each session.player.prints as print, index (index)}<li>{print.region[0].toUpperCase() + print.region.slice(1)}: {print.name}'s {print.colour} print · Through week {print.untilWeek}</li>{/each}</ul>{/if}
  <button type="button" aria-disabled={!!reason} aria-describedby={reason ? id : undefined} onclick={bathe}>Bath (1 action point)</button>
  {#if reason}<p {id}>{reason}</p>{/if}
</section>
<style>
  section { min-width: 0; overflow-wrap: anywhere; border: 1px solid var(--ink-muted); padding: 12px; margin-block: 12px; }
  h4, p { margin: 8px 0; } ul { padding-inline-start: 20px; }
  button { min-height: 44px; max-width: 100%; font: inherit; white-space: normal; color: var(--text-main); background: var(--bg-tertiary); border: 1px solid var(--life-control-border); }
  :focus-visible { outline: 3px solid var(--accent-blue); outline-offset: 3px; }
</style>
