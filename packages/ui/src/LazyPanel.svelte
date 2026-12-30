<script lang="ts">
  import type { PanelLoader } from './lazy-panel.js';
  import { retry } from './posts-summary-text.json';
  export let panel: PanelLoader;
  export let retryable=false;
  $: request = panel.current() ?? panel.load();
</script>

  {#await request}
    <p role="status">Loading…</p>
  {:then loaded}
    <svelte:component this={loaded} {...$$restProps} />
  {:catch}
    <p role="alert">Could not load this panel.</p>
    {#if retryable}<button onclick={()=>{request=panel.load();}}>{retry}</button>{/if}
  {/await}
