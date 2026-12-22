<script lang="ts">
  import { tick } from 'svelte';
  import type { WorldNpc } from '@haven/core';
  import { npcBodyView } from './npc-ntr-view.js';

  let { npc }: { npc: WorldNpc } = $props();
  const id = $props.id();
  const view = $derived(npcBodyView({ npcs: [npc] }, npc.character.id)!);
  let selected = $state<number | null>(null);
  let openerIndex = 0;
  const part = $derived(selected === null ? null : view.parts[selected]);
  const buttons: HTMLButtonElement[] = [];
  let backButton = $state<HTMLButtonElement>();
  const howLabels = { together: 'Together', cheating: 'Cheating', shared: 'Shared' } as const;

  async function open(index: number) {
    openerIndex = index; selected = index; await tick(); backButton?.focus();
  }
  async function back() {
    selected = null; await tick();
    buttons[openerIndex]?.focus();
  }
  function move(direction: number) {
    if (selected === null) return;
    const next = selected + direction;
    if (next >= 0 && next < view.parts.length) selected = next;
  }
</script>

<section class="body-history" aria-label={'Body history for ' + npc.character.name}>
  {#if part && selected !== null}
    <section aria-label={part.name + ' details'}>
      <div class="navigation">
        <button type="button" bind:this={backButton} onclick={back}>Back to grid</button>
        <button type="button" aria-disabled={selected === 0}
          aria-describedby={selected === 0 ? `${id}-first` : undefined} onclick={() => move(-1)}>Previous part</button>
        <button type="button" aria-disabled={selected === view.parts.length - 1}
          aria-describedby={selected === view.parts.length - 1 ? `${id}-last` : undefined} onclick={() => move(1)}>Next part</button>
      </div>
      {#if selected === 0}<p id={`${id}-first`}>This is the first part.</p>{/if}
      {#if selected === view.parts.length - 1}<p id={`${id}-last`}>This is the last part.</p>{/if}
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
  {:else}
    <h4>Body history</h4>
    <div class="grid" role="group" aria-label="Body history grid">
      {#each view.parts as card, index (card.id)}
        <div class="part-card" role="group" aria-label={card.name}>
          <div class="art-frame" role="img" aria-label={card.name + ' image slot'}>No image</div>
          <h5>{card.name}</h5><p>{card.tier}</p><p>Recorded: {card.recorded}</p>
          <button type="button" aria-label={'Open details: ' + card.name} bind:this={buttons[index]} onclick={() => open(index)}>Open details</button>
        </div>
      {/each}
    </div>
  {/if}
</section>

<style>
  .body-history { padding: 6px; }
  section, .grid, .part-card, .how { min-width: 0; overflow-wrap: anywhere; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr)); gap: 12px; padding: 6px; }
  .part-card { padding: 10px; border: 1px solid var(--ink-muted); }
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
