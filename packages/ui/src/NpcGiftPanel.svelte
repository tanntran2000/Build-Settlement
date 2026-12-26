<script lang="ts">
  import type { CharacterLifeSessionState, Skill, WorldNpc } from '@haven/core';
  import { tick } from 'svelte';
  import { buildNpcSheetView } from './npc-sheet-view.js';
  import { giveChoices, giveReason, type GiveChoice } from './npc-gift-view.js';

  let { npc, session, oncommand }: {
    npc: WorldNpc; session: CharacterLifeSessionState; oncommand: (type: string, fields?: Record<string, unknown>) => boolean;
  } = $props();
  const id = $props.id();
  const currentLipstick = $derived(buildNpcSheetView(npc, session.city.world.week).lipstick);
  const choices = $derived(giveChoices(session, npc.character.id));
  let skill: Skill | '' = $state('');
  let heading: HTMLElement | undefined = $state();
  const reasonOf = (choice: GiveChoice) => giveReason(choice, skill);
  async function give(choice: GiveChoice) {
    if (reasonOf(choice) || !oncommand(choice.type, { itemId: choice.itemId, npcId: npc.character.id, ...(choice.skills.length ? { skill } : {}) })) return;
    // The button disappears with the last item of its kind.
    await tick(); heading?.focus();
  }
</script>

<section aria-label={'Potions and books for ' + npc.character.name}>
  <h4 tabindex="-1" bind:this={heading}>Potions and books</h4>
  {#if currentLipstick}<p>{currentLipstick}</p>{/if}
  {#each choices as choice (choice.defId)}
    {@const reason = reasonOf(choice)}
    <div class="choice">
      <p id={`${id}-${choice.defId}-line`}><strong>{choice.name}</strong> ({choice.count}) · {choice.line}</p>
      {#if choice.skills.length}
        <label for={`${id}-skill`}>Skill to learn</label>
        <select id={`${id}-skill`} bind:value={skill}>
          <option value="">Choose a skill</option>
          {#each choice.skills as row (row.id)}<option value={row.id}>{row.label} {npc.character.skills[row.id]}</option>{/each}
        </select>
      {/if}
      <button type="button" aria-disabled={!!reason} aria-describedby={`${id}-${choice.defId}-line${reason ? ` ${id}-${choice.defId}` : ''}`}
        onclick={() => give(choice)}>{choice.type === 'APPLY_LIPSTICK' ? 'Apply' : 'Give'} {choice.name}</button>
      {#if reason}<p id={`${id}-${choice.defId}`}>{reason}</p>{/if}
    </div>
  {:else}<p>You have no potions or books. A Drug Store sells them.</p>{/each}
</section>

<style>
  section { min-width: 0; margin-top: 16px; overflow-wrap: anywhere; }
  h4 { margin: 12px 0 6px; }
  p { margin: 6px 0; }
  .choice { padding-block: 8px; border-top: 1px solid var(--ink-muted, currentColor); }
  label { display: block; }
  button, select { font: inherit; min-height: 44px; min-width: 44px; max-width: 100%; margin-block: 4px; white-space: normal; }
  select { display: block; width: 100%; color: var(--text-main); background: var(--bg-tertiary); }
  :focus-visible { outline: 3px solid var(--accent-blue); outline-offset: 3px; }
</style>
