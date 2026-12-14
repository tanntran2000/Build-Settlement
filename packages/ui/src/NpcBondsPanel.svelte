<script lang="ts">
  import type { CharacterLifeSessionState } from '@haven/core';
  import { npcBondsView } from './npc-bonds-view.js';
  import NpcSecretCard from './NpcSecretCard.svelte';
  export let session: CharacterLifeSessionState;
  export let npcId: string;
  export let oncommand: ((type: string, fields?: Record<string, unknown>) => boolean) | undefined = undefined;
  $: view = npcBondsView(session, npcId);
  $: npc = session.npcs.find(row => row.character.id === npcId);
</script>

{#if view && npc}
  <section aria-label={'Bonds for ' + npc.character.name}>
    {#if view.intent}
      <p>This week: {view.intent.label}</p>
      <ul data-intent-factors>{#each view.intent.reasons as reason}<li>{reason}</li>{/each}</ul>
    {/if}
    <p>Bond arc: {view.arc.template} — {view.arc.stage} ({npc.arc.stage}/5) · Road: {view.arc.road ?? 'None'}</p>
    {#if view.arc.next}<p>Next: {view.arc.next}</p>{:else}<p>Arc complete.</p>{/if}
    <h4>Bonds</h4>
    {#if view.bonds.length}
      <ul>{#each view.bonds as bond}<li data-npc-bond>{bond.name} — {bond.band} · Closeness {bond.closeness} · Rivalry {bond.rivalry}</li>{/each}</ul>
    {:else}<p>No bonds yet.</p>{/if}
    {#if view.secret}<NpcSecretCard {npcId} name={npc.character.name} secret={view.secret} {oncommand} />{/if}
  </section>
{/if}

<style>
  section { min-width: 0; overflow-wrap: anywhere; margin-block: 16px; }
  p { margin-block: 8px; }
  ul { padding-inline-start: 24px; }
</style>
