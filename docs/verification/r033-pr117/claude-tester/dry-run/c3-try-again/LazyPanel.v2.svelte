<script lang="ts">
  import type { PanelLoader } from './lazy-panel.js';
  export let panel: PanelLoader;
  // A failed load stays mounted (Report, full screens): Try again re-runs the load in place.
  let attempt = 0;
  $: component = panel.current();
</script>

{#if component}
  <svelte:component this={component} {...$$restProps} />
{:else}
  {#key attempt}
    {#await panel.load()}
      <p role="status">Loading…</p>
    {:then loaded}
      <svelte:component this={loaded} {...$$restProps} />
    {:catch}
      <p role="alert">Could not load this panel.</p>
      <button type="button" onclick={() => attempt += 1}>Try again</button>
    {/await}
  {/key}
{/if}
