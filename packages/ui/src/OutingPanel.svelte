<script lang="ts">
  import { tick, untrack } from 'svelte';
  import { WANDER_TEXT, type CharacterLifeSessionState } from '@haven/core';
  import LazyPanel from './LazyPanel.svelte';
  import { AcquaintanceCard } from './lazy-panel.js';
  import { meetingView, outingCopy as text, outingPlaces, outingText, womanView, type OutingPlace } from './outing-view.js';
  let { session, oncommand, visible = true, focusOnCard = null, oncardfocused = () => {} }: {
    session: CharacterLifeSessionState; oncommand: (type: string, fields?: Record<string, unknown>) => boolean;
    visible?: boolean; focusOnCard?: string | null; oncardfocused?: () => void;
  } = $props();
  const id = $props.id();
  const places = $derived(outingPlaces(session)), meeting = $derived(meetingView(session));
  let heading: HTMLElement | undefined = $state(), resultNode: HTMLElement | undefined = $state();
  let opener: HTMLButtonElement | undefined;
  let result = $state('');
  let expanded = $state<Record<string, boolean | undefined>>(untrack(() => Object.fromEntries(session.player.wander.known.filter(row => row.card).map(row => [row.id, true]))));
  let seenCards = $state(untrack(() => session.player.wander.known.filter(row => row.card).map(row => row.id)));
  let resultWeek = $state(untrack(() => session.city.world.week));
  let focusCard = $state<string | null>(null);
  const known = $derived([...session.player.wander.known].sort((a, b) => Number(b.card) - Number(a.card) || a.id.localeCompare(b.id)));
  function womanName(key: string) { return womanView(session, session.player.wander.known.find(row => row.id === key)!).name; }
  $effect.pre(() => {
    // New arrivals open together; unchanged cards retain the player's choice.
    const previous = untrack(() => seenCards), open = untrack(() => expanded);
    expanded = Object.fromEntries(known.map(row => [row.id, row.card && !previous.includes(row.id) ? true : open[row.id]]));
    seenCards = known.filter(row => row.card).map(row => row.id);
    if (session.city.world.week !== untrack(() => resultWeek)) {
      resultWeek = session.city.world.week; result = ''; opener = undefined; focusCard = null;
    } else if (!known.some(row => row.id === untrack(() => focusCard))) focusCard = null;
  });
  $effect(() => {
    if (!visible) focusCard = null;
    else if (focusOnCard) {
      expanded = { ...untrack(() => expanded), [focusOnCard]: true };
      focusCard = focusOnCard;
    }
  });
  async function showPersuadeResult(name: string) {
    const week = session.city.world.week;
    await tick();
    if (session.city.world.week !== week) return;
    result = outingText(text.persuade[session.player.actions.entries.at(-1)?.outcome === 'done' ? 'yes' : 'no'], { name });
    await tick(); if (visible && session.city.world.week === week) resultNode?.focus();
  }
  async function go(place: OutingPlace, button: HTMLButtonElement) {
    if (places.find(row => row.place === place)?.reason) return;
    const week = session.city.world.week;
    opener = button;
    if (!oncommand('GO_OUT', { place })) return;
    await tick();
    if (session.city.world.week !== week) return;
    result = session.player.wander.meeting ? '' : text.empty[place];
    await tick();
    if (!visible || session.city.world.week !== week) return;
    if (session.player.wander.meeting) heading?.focus(); else resultNode?.focus();
  }
  async function answer(choice: 'introduce' | 'walk') {
    const place = meeting?.place, week = session.city.world.week;
    if (meeting?.reason || !oncommand('ANSWER_MEETING', { choice })) return;
    await tick(); if (visible && session.city.world.week === week) (opener ?? document.getElementById(id + place + 'button'))?.focus();
  }
</script>

<section aria-label={WANDER_TEXT.labels.goOut}>
  <div class="places">{#each places as place (place.place)}<div>
    <button id={id + place.place + 'button'} type="button" aria-disabled={!!place.reason} aria-describedby={place.reason ? id + place.place : undefined}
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
  {#if known.length}<h3>{text.ui.acquaintances}</h3>{/if}
  {#each known as row (row.id)}
    <details open={expanded[row.id] ?? false} ontoggle={event => {
      expanded = { ...expanded, [row.id]: event.currentTarget.open };
      if (!event.currentTarget.open && focusCard === row.id) { focusCard = null; if (focusOnCard === row.id) oncardfocused(); }
    }}>
      <summary data-acquaintance-summary onclick={() => { if (!expanded[row.id]) focusCard = row.id; }}>{womanName(row.id)}</summary>
      {#if expanded[row.id] !== undefined}<LazyPanel panel={AcquaintanceCard} {session} {row} {oncommand} onresult={showPersuadeResult} focusOnOpen={visible && expanded[row.id] === true && focusCard === row.id} onfocused={() => { focusCard = null; if (focusOnCard === row.id) oncardfocused(); }} />{/if}
    </details>
  {/each}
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
