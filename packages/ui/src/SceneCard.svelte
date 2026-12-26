<script lang="ts">
  import type { CharacterLifeSessionState } from '@haven/core';
  import { tick } from 'svelte';
  import { sceneView } from './scene-view.js';
  let { session, oncommand, focusOnOpen = false, onfocused = () => {} }: {
    session: CharacterLifeSessionState; oncommand: (type: string, fields?: Record<string, unknown>) => boolean;
    focusOnOpen?: boolean; onfocused?: () => void;
  } = $props();
  const id = $props.id();
  const view = $derived(sceneView(session));
  let heading: HTMLElement | undefined = $state(), result: HTMLElement | undefined = $state();
  $effect(() => { if (focusOnOpen && heading && session.player.scene?.answer === null) { heading.focus(); onfocused(); } });
  async function answer(button: NonNullable<ReturnType<typeof sceneView>>['buttons'][number]) {
    if (button.reason || !oncommand('ANSWER_SCENE', { answer: button.answer })) return;
    await tick(); result?.focus();
  }
</script>
{#if view}
  <section class="scene" aria-label="Clue scene">
    <h4 tabindex="-1" bind:this={heading}>{view.title}</h4>
    <div class="frame" aria-hidden="true"></div>
    <p>{view.opening}</p><p>{view.clue}</p>
    {#if view.result.length}
      <div tabindex="-1" data-scene-result bind:this={result}>{#each view.result as line, index (index)}<p>{line}</p>{/each}</div>
    {:else}
      <div class="choices">{#each view.buttons as button (button.answer)}<div>
        <button type="button" aria-disabled={!!button.reason} aria-describedby={button.reason ? id + button.answer : undefined} onclick={() => answer(button)}>{button.label}</button>
        {#if button.reason}<p id={id + button.answer}>{button.reason}</p>{/if}
      </div>{/each}</div>
    {/if}
  </section>
{/if}
<style>
  .scene { min-width: 0; overflow-wrap: anywhere; padding: 16px; margin-block: 12px; border: 4px double #6b4f2e; background: #ead8ae; color: #3b2a17; }
  h4 { font-size: 1.3rem; margin: 0 0 12px; } p { margin-block: 10px; }
  .frame { min-height: 100px; border: 1px dashed #6b4f2e; }
  .choices { display: flex; flex-wrap: wrap; gap: 12px; } .choices > div { flex: 1 1 180px; min-width: 0; }
  button { min-height: 44px; width: 100%; max-width: 100%; white-space: normal; font: inherit; padding: 10px; background: #f5e7c5; color: #3b2a17; border: 1px solid #6b4f2e; }
  button[aria-disabled='true'] { cursor: not-allowed; }
  :focus-visible { outline: 3px solid #2d4a65; outline-offset: 3px; }
</style>
