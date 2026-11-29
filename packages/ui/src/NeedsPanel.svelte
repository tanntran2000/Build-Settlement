<script lang="ts">
  import type { PlayerCharacter, WorldNpc } from '@haven/core';
  import { mansionNeedsView } from './mansion-view.js';

  export let player: PlayerCharacter;
  export let npcs: readonly WorldNpc[];
  export let week: number;

  $: needs = mansionNeedsView(player, npcs, week);
</script>

<section aria-label="Player needs">
  <h3>Player needs</h3>
  <dl>
    <div><dt>Stress</dt><dd>{needs.stress}</dd></div>
    <div><dt>Lust</dt><dd>{needs.lust}</dd></div>
    <div><dt>Arousal</dt><dd>{needs.arousal}</dd></div>
    <div><dt>Lust points</dt><dd>{needs.points} / {needs.requirement}</dd></div>
  </dl>
  {#if needs.graceWeeks > 0}
    <p>Grace: {needs.graceWeeks} {needs.graceWeeks === 1 ? 'week' : 'weeks'} left</p>
  {/if}
</section>

<style>
  dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(6rem, 1fr)); gap: 0.5rem 1rem; }
  dt { font-weight: 600; }
  dd { margin: 0; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
</style>
