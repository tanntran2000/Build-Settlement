<script lang="ts">
  import { tick } from 'svelte';
  import { WANDER_TEXT, type CharacterLifeSessionState } from '@haven/core';
  import { meetingView, outingCopy as text, outingPlaces, outingText, type OutingPlace } from './outing-view.js';
  let { session, oncommand }: { session: CharacterLifeSessionState; oncommand: (type: string, fields?: Record<string, unknown>) => boolean } = $props();
  const id = $props.id();
  const places = $derived(outingPlaces(session)), meeting = $derived(meetingView(session));
  let heading: HTMLElement | undefined = $state(), resultNode: HTMLElement | undefined = $state();
  let opener: HTMLButtonElement | undefined;
  let result = $state('');
  async function go(place: OutingPlace, button: HTMLButtonElement) {
    if (places.find(row => row.place === place)?.reason) return;
    opener = button;
    if (!oncommand('GO_OUT', { place })) return;
    await tick();
    result = session.player.wander.meeting ? '' : text.empty[place];
    await tick();
    if (session.player.wander.meeting) heading?.focus(); else resultNode?.focus();
  }
  async function answer(choice: 'introduce' | 'walk') {
    if (meeting?.reason || !oncommand('ANSWER_MEETING', { choice })) return;
    await tick(); opener?.focus();
  }
</script>

<section aria-label={WANDER_TEXT.labels.goOut}>
  <div class="places">{#each places as place (place.place)}<div>
    <button type="button" aria-disabled={!!place.reason} aria-describedby={place.reason ? id + place.place : undefined}
      onclick={event => go(place.place, event.currentTarget)}>{place.label} · {place.percent}% · {outingText(text.ui.cost, { points: place.cost })}</button>
    {#if place.reason}<p id={id + place.place}>{place.reason}</p>{/if}
  </div>{/each}</div>
  {#if places.every(place => place.percent === 0)}<p>{text.full}</p>{/if}
  {#if result}<p tabindex="-1" bind:this={resultNode} data-outing-result>{result}</p>{/if}
  {#if meeting}
    <section data-testid="outing-meeting" aria-labelledby={id + 'meeting'}>
      <h3 id={id + 'meeting'} tabindex="-1" bind:this={heading} data-testid="outing-meeting-heading">{meeting.name} · {meeting.age}</h3>
      <div class="frame" aria-hidden="true"></div>
      <p>{meeting.looks}</p><p>{meeting.opening}</p>
      <p>{outingText(text.ui.husband, { name: meeting.husband, class: meeting.socialClass })}</p><p>{meeting.likes}</p>
      <button type="button" aria-disabled={!!meeting.reason} aria-describedby={meeting.reason ? id + 'answer' : undefined} onclick={() => answer('introduce')}>{text.ui.introduce}</button>
      <button type="button" aria-disabled={!!meeting.reason} aria-describedby={meeting.reason ? id + 'answer' : undefined} onclick={() => answer('walk')}>{text.ui.walk}</button>
      {#if meeting.reason}<p id={id + 'answer'}>{meeting.reason}</p>{/if}
    </section>
  {/if}
</section>
<style>
  section { min-width: 0; overflow-wrap: anywhere; padding: 16px; margin-block: 12px; border: 1px solid var(--ink-muted); }
  h3, p { margin-block: 10px; }
  .places { display: flex; flex-wrap: wrap; gap: 12px; } .places > div { flex: 1 1 180px; min-width: 0; }
  .frame { min-height: 100px; border: 1px dashed var(--ink-muted); }
  button { min-height: 44px; max-width: 100%; white-space: normal; font: inherit; padding: 10px; margin: 4px; background: var(--bg-tertiary); color: var(--text-main); border: 1px solid var(--life-control-border); }
  button[aria-disabled='true'] { cursor: not-allowed; }
  :focus-visible { outline: 3px solid var(--accent-blue); outline-offset: 3px; }
</style>
