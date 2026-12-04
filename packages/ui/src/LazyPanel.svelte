<script lang="ts">
  import type { PanelLoader } from './lazy-panel.js';
  export let panel: PanelLoader;
  $: component = panel.current();
</script>

{#if component}
  <svelte:component this={component} {...$$restProps} />
{:else}
  {#await panel.load()}
    <p role="status">Loading…</p>
  {:then loaded}
    <svelte:component this={loaded} {...$$restProps} />
  {:catch}
    <p role="alert">Could not load this panel.</p>
  {/await}
{/if}
