<script lang="ts">
  import type { SecretAnswer } from '@haven/core';
  import type { NpcSecretView } from './npc-bonds-view.js';
  export let npcId: string;
  export let name: string;
  export let secret: NpcSecretView;
  export let oncommand: ((type: string, fields: Record<string, unknown>) => boolean) | undefined = undefined;
  let status: HTMLParagraphElement;
  const labels = { accept: 'Accept', punish: 'Punish', use: 'Use' };
  function answer(choice: NpcSecretView['choices'][number]): void {
    if (!choice.enabled || !oncommand) return;
    if (oncommand('ANSWER_SECRET', { npcId, answer: choice.answer as SecretAnswer })) status?.focus();
  }
</script>

<section aria-label={'Secret for ' + name}>
  <p role="status" tabindex="-1" bind:this={status}>{secret.answered ?? ''}</p>
  {#if !secret.answered}
    <h4>Secret revealed</h4>
    <p>{secret.text}</p>
    <div class="choices">
      {#each secret.choices as choice}
        {@const reason = oncommand ? choice.reason : 'Actions unavailable.'}
        <div>
          <button type="button" aria-disabled={!oncommand || !choice.enabled}
            aria-describedby={reason ? 'secret-' + npcId + '-' + choice.answer : undefined}
            onclick={() => answer(choice)}>{labels[choice.answer]}</button>
          <p>{choice.effect}</p>
          {#if reason}<p id={'secret-' + npcId + '-' + choice.answer}>{reason}</p>{/if}
        </div>
      {/each}
    </div>
  {/if}
</section>

<style>
  section, .choices > div { min-width: 0; overflow-wrap: anywhere; }
  section { margin-block: 16px; }
  .choices { display: flex; flex-wrap: wrap; gap: 12px; }
  .choices > div { flex: 1 1 10rem; }
  button { font: inherit; min-width: 44px; min-height: 44px; max-width: 100%; padding: 8px 12px; border: 1px solid var(--life-control-border); color: var(--text-main); background: var(--bg-tertiary); cursor: pointer; }
  p { margin-block: 8px; }
  :focus-visible { outline: 3px solid var(--accent-blue); outline-offset: 3px; }
</style>
