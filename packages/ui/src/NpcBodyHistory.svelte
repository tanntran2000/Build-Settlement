<script lang="ts">
  import { onMount } from 'svelte';
  import type { SexPart, WorldNpc } from '@haven/core';
  import { npcBodyView } from './npc-ntr-view.js';

  // The details page of one part. The body map opens it and owns the way back.
  interface Props { npc: WorldNpc; part: SexPart; onback: () => void; onpart: (part: SexPart) => void }
  let { npc, part: selected, onback, onpart }: Props = $props();
  const id = $props.id();
  const { parts } = $derived(npcBodyView({ npcs: [npc] }, npc.character.id)!);
  const index = $derived(parts.findIndex(row => row.id === selected));
  const part = $derived(parts[index]);
  let backButton = $state<HTMLButtonElement>();
  const howLabels = { together: 'Together', cheating: 'Cheating', shared: 'Shared' } as const;
  onMount(() => { backButton?.focus(); });

  function move(direction: number) {
    const next = parts[index + direction];
    if (next) onpart(next.id as SexPart);
  }
</script>

<section class="body-history" aria-label={'Body history for ' + npc.character.name}>
  <section aria-label={part.name + ' details'}>
    <div class="navigation">
      <button type="button" bind:this={backButton} onclick={onback}>Back to map</button>
      <button type="button" aria-disabled={index === 0}
        aria-describedby={index === 0 ? `${id}-first` : undefined} onclick={() => move(-1)}>Previous part</button>
      <button type="button" aria-disabled={index === parts.length - 1}
        aria-describedby={index === parts.length - 1 ? `${id}-last` : undefined} onclick={() => move(1)}>Next part</button>
    </div>
    {#if index === 0}<p id={`${id}-first`}>This is the first part.</p>{/if}
    {#if index === parts.length - 1}<p id={`${id}-last`}>This is the last part.</p>{/if}
    <h4>{part.name}</h4>
    <p>{part.tier} · Recorded: {part.recorded}</p>
    <div class="art-frame" role="img" aria-label={part.name + ' image slot'}>No image</div>
    <div class="how" role="group" aria-label="How it happened">
      <h5>How it happened</h5>
      <div class="how-labels">
        {#each Object.entries(howLabels) as [key, label]}
          <p>{label}: {part.how[key as keyof typeof howLabels]}</p>
        {/each}
      </div>
      <div class="segments">
        {#each Object.entries(howLabels) as [key, label]}
          {@const count = part.how[key as keyof typeof howLabels]}
          <span class={key} role="meter" aria-label={label} aria-valuemin="0"
            aria-valuemax={Math.max(1, part.recorded)} aria-valuenow={count} aria-valuetext={`${count} of ${part.recorded}`}
            style:width={`${part.recorded === 0 ? 0 : count / part.recorded * 100}%`}></span>
        {/each}
      </div>
    </div>
    <table aria-label={part.name + ' acts'}>
      <thead><tr><th scope="col">Act</th><th scope="col">Count</th><th scope="col">Partners</th></tr></thead>
      <tbody>{#each part.acts as act (act.label)}<tr><th scope="row">{act.label}</th><td>{act.count}</td><td>{act.partners.length ? act.partners.join(' · ') : 'No recorded partners'}</td></tr>{/each}</tbody>
    </table>
  </section>
</section>

<style>
  .body-history { padding: 6px; }
  section, .how { min-width: 0; overflow-wrap: anywhere; }
  .navigation, .how-labels { display: flex; flex-wrap: wrap; gap: 12px; }
  .navigation { padding: 6px; }
  button { min-width: 44px; min-height: 44px; max-width: 100%; padding: 8px 12px; margin-block: 6px; font: inherit; cursor: pointer; border: 1px solid var(--life-control-border); color: var(--text-main); background: var(--bg-tertiary); }
  h4, h5 { font: inherit; font-weight: bold; margin-block: 8px; }
  p { margin-block: 8px; }
  .art-frame { border: 1px dashed var(--ink-muted); min-height: 80px; padding: 16px; text-align: center; }
  .how { margin-block: 12px; }
  .segments { display: flex; height: 16px; border: 2px solid var(--ink); background: var(--paper); }
  .segments span { display: block; min-width: 0; height: 100%; }
  .together { background: var(--ink-gain); } .cheating { background: var(--ink-loss); } .shared { background: var(--ink); }
  table { width: 100%; table-layout: fixed; border-collapse: collapse; }
  th, td { padding: 8px; text-align: left; vertical-align: top; border-bottom: 1px solid var(--ink-muted); overflow-wrap: anywhere; }
  th:nth-child(2), td:nth-child(2) { width: calc(5ch + 16px); }
  thead th:nth-child(2) { white-space: nowrap; }
  :focus-visible { outline: 3px solid var(--accent-blue); outline-offset: 3px; }
</style>
