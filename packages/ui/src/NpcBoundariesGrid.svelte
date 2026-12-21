<script lang="ts">
  import type { NtrEventKind } from '@haven/core';
  import type { NpcNtrView } from './npc-ntr-view.js';
  export let npcId: string;
  export let name: string;
  export let rows: NpcNtrView['boundaries'];
  export let oncommand: ((type: string, fields?: Record<string, unknown>) => boolean) | undefined = undefined;
  const kinds = ['harassment', 'encounter'] as const;
  const labels = { harassment: 'Harassment', encounter: 'Encounter' };
  const reason = (cell: NpcNtrView['boundaries'][number]['harassment']) => oncommand ? cell.reason : 'Actions unavailable.';
  function toggle(row: NpcNtrView['boundaries'][number], kind: NtrEventKind) {
    if (!row[kind].enabled || !oncommand) return;
    oncommand('NTR_BOUNDARY', { npcId, laneId: row.laneId, kind, allowed: !row[kind].allowed });
  }
</script>

<table aria-label={'Boundaries for ' + name}>
  <thead><tr><th scope="col">Who</th>{#each kinds as kind}<th scope="col">{labels[kind]}</th>{/each}</tr></thead>
  <tbody>
    {#each rows as row (row.laneId)}
      <tr>
        <th scope="row">{row.name}</th>
        {#each kinds as kind}
          {@const cell = row[kind]}
          {@const disabledReason = reason(cell)}
          {@const id = `boundary-${npcId}-${row.laneId}-${kind}`}
          <td>
            <button type="button" aria-label={`${row.name} · ${labels[kind]}: ${cell.allowed ? 'Allowed' : 'Not allowed'}`}
              aria-pressed={cell.allowed} aria-disabled={!!disabledReason}
              aria-describedby={disabledReason ? id : undefined} onclick={() => toggle(row, kind)}>{cell.allowed ? 'Allowed' : 'Not allowed'}</button>
            {#if disabledReason}<p id={id}>{disabledReason}</p>{/if}
          </td>
        {/each}
      </tr>
    {/each}
  </tbody>
</table>

<style>
  table { width: 100%; table-layout: fixed; border-collapse: collapse; margin-block: 12px; }
  th, td { padding: 8px; border: 1px solid var(--ink-muted); text-align: left; vertical-align: top; overflow-wrap: anywhere; }
  button { width: 100%; min-width: 44px; min-height: 44px; padding: 8px; font: inherit; cursor: pointer; border: 1px solid var(--life-control-border); background: var(--paper); color: var(--ink); }
  p { margin-top: 8px; }
  :focus-visible { outline: 3px solid var(--accent-blue); outline-offset: 3px; }
</style>
