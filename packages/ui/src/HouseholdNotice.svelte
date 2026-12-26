<script lang="ts">
  import { sceneOpen, type CharacterLifeSessionState, type SexPart, type TileTrialState, type WorldNpc } from '@haven/core';
  import { departureReason } from './acquisition-view.js';
  import { requestAnswerAvailability } from '../../simulation/src/household-week.js';
  import { condomChoices } from './npc-gift-view.js';
  import { requestActionsView } from './npc-request-view.js';

  let { city, session, npc, locked, onanswer, onanswered }: {
    city: TileTrialState; session: CharacterLifeSessionState; npc: WorldNpc; locked: boolean;
    onanswer: (choice: string, part?: SexPart, condom?: number) => boolean; onanswered: (choice: string) => void;
  } = $props();
  const id = $props.id();
  let part: SexPart = $state('hand');
  let condom = $state('');
  const notice = $derived(npc.household.notice);
  const request = $derived(requestActionsView(session, npc.character.id));
  const condoms = $derived(notice === 'request' ? condomChoices(session) : []);
  // A used or sold condom falls back to the first choice.
  const chosen = $derived(condoms.some(row => row.value === condom) ? condom : '');
  const choices = $derived(notice === 'request' ? [] : notice === 'renewal'
    ? [{ value: 'renew', label: 'Renew contract' }, { value: 'release', label: 'Let her go' }]
    : [{ value: 'accept', label: 'Accept lifelong service' }, { value: 'decline', label: 'Decline lifelong service' }]);
  const phaseReason = $derived(locked ? 'Plan next week to answer notices.' : '');
  const sceneReason = $derived(sceneOpen(session, npc.character.id) ? requestAnswerAvailability(session, npc.character.id, notice === 'renewal' ? 'renew' : 'accept')?.message ?? '' : '');
  const releaseReason = $derived(departureReason(city, npc, false, false));
  const acceptReason = $derived(phaseReason || request.accept.reason);
  const partReason = $derived(acceptReason || (notice === 'request' ? requestAnswerAvailability(session, npc.character.id, 'accept', part, true, chosen ? Number(chosen) : undefined)?.message ?? null : null));
  const declineReason = $derived(phaseReason || request.decline.reason);

  function answer(choice: string, reason: string | null, selectedPart?: SexPart) {
    const previousFocus = document.activeElement;
    if (reason || !onanswer(choice, selectedPart, choice === 'accept' && chosen ? Number(chosen) : undefined)) return;
    // Focus a stable parent control before Svelte removes this notice.
    if (document.activeElement === previousFocus) onanswered(choice);
  }
</script>

{#if notice}
  <div role="group" aria-label={'Notice for ' + npc.character.name} class="notice" data-household-notice={notice}>
    <p><strong>{notice === 'request' ? 'Request notice' : notice === 'renewal' ? 'Renewal notice' : 'Lifelong service offer'}</strong></p>
    {#if notice === 'request'}
      <label for={id + '-part'}>Part</label><select id={id + '-part'} value={part} aria-disabled={!!acceptReason} aria-describedby={acceptReason ? id + '-accept' : undefined} onchange={event => { if (!acceptReason) part = event.currentTarget.value as SexPart; event.currentTarget.value = part; }}>{#each request.parts as entry}<option value={entry.id}>{entry.label}</option>{/each}</select>
      {#if condoms.length > 1}
        <label for={id + '-condom'}>Condom</label><select id={id + '-condom'} value={chosen} aria-disabled={!!acceptReason} aria-describedby={acceptReason ? id + '-accept' : undefined} onchange={event => { if (!acceptReason) condom = event.currentTarget.value; event.currentTarget.value = chosen; }}>{#each condoms as row (row.value)}<option value={row.value}>{row.label}</option>{/each}</select>
      {/if}
      <button type="button" aria-disabled={!!partReason} aria-describedby={partReason ? id + '-accept' : undefined} onclick={() => answer('accept', partReason, part)}>Accept (1 action)</button>
      {#if partReason}<p id={id + '-accept'}>{partReason}</p>{/if}
      <button type="button" aria-disabled={!!declineReason} aria-describedby={declineReason ? id + '-decline' : undefined} onclick={() => answer('decline', declineReason)}>Refuse</button>
      {#if declineReason}<p id={id + '-decline'}>{declineReason}</p>{/if}
    {/if}
    {#if notice === 'renewal' && releaseReason}
      <p>If she leaves at End Week, she takes equipped gear that cannot be stored together.</p>
    {/if}
    {#each choices as choice (choice.value)}
      {@const reason = sceneReason || phaseReason || (choice.value === 'release' ? releaseReason : '')}
      <button type="button" data-notice-choice={choice.value} aria-disabled={!!reason}
        aria-describedby={reason ? id + '-' + choice.value : undefined}
        onclick={() => answer(choice.value, reason)}>{choice.label}</button>
      {#if reason}<p id={id + '-' + choice.value}>{reason}</p>{/if}
    {/each}
  </div>
{/if}

<style>
  .notice { min-width: 0; overflow-wrap: anywhere; }
  button, select { max-width: 100%; min-height: 44px; margin: 4px 4px 4px 0; font: inherit; white-space: normal; }
  select { color: var(--text-main); background: var(--bg-tertiary); }
  button[aria-disabled='true'] { opacity: .65; }
  :focus-visible { outline: 3px solid var(--accent-blue); outline-offset: 3px; }
</style>
