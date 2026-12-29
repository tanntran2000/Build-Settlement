<script lang="ts">
  import type { PanelLoader } from './lazy-panel.js';
  export let panel: PanelLoader;
  export let retryable=false;
  let attempt=0;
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
    {#if retryable}<button onclick={()=>{attempt++;}}>Try again</button>{/if}
  {/await}
  {/key}
{/if}
