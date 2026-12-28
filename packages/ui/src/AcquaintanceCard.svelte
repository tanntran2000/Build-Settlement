<script lang="ts">
  import { tick, untrack } from 'svelte';
  import { WANDER_TEXT, type Acquaintance, type CharacterLifeSessionState, type SexPart } from '@haven/core';
  import { acquaintanceView, husbandView, outingCopy as text, outingText, type OutingMemory, type VisitDraft } from './outing-view.js';
  let { session, row, memory, oncommand, onresult, focusOnOpen = false, onfocused = () => {} }: {
    session: CharacterLifeSessionState; row: Acquaintance; oncommand: (type: string, fields?: Record<string, unknown>) => boolean;
    memory: OutingMemory;
    onresult: (line: string) => Promise<void>; focusOnOpen?: boolean; onfocused?: () => void;
  } = $props();
  const id = $props.id();
  let item = $state(''), result = $state('');
  let part = $state<SexPart>(untrack(() => memory.choices[row.id]?.part ?? 'hand'));
  let home = $state(untrack(() => memory.choices[row.id]?.home ?? ''));
  let resultWeek = $state(untrack(() => session.city.world.week));
  const draft: VisitDraft = $derived({ itemId: item ? Number(item) : undefined, part, home });
  const view = $derived(acquaintanceView(session, row, draft)), husband = $derived(row.card ? husbandView(session, row) : null);
  let heading: HTMLElement | undefined = $state(), husbandHeading: HTMLElement | undefined = $state(), resultNode: HTMLElement | undefined = $state();
  $effect.pre(() => {
    if (session.city.world.week !== resultWeek) { resultWeek = session.city.world.week; result = ''; item = ''; }
    if (item && !view.gifts.some(gift => String(gift.id) === item)) item = '';
  });
  $effect(() => { memory.choices[row.id] = { home, part }; });
  $effect(() => { if (focusOnOpen && heading) { (husbandHeading ?? heading).focus(); onfocused(); } });
  async function visit(action: typeof view.actions[number]) {
    if (action.reason) return;
    const week = session.city.world.week;
    const fields = { id: row.id, action: action.action,
      ...(action.action === 'gift' ? { itemId: draft.itemId } : {}), ...(action.action === 'intimacy' ? { part } : {}) };
    if (!oncommand('VISIT', fields)) return;
    if (action.action === 'gift') item = '';
    await tick();
    if (session.city.world.week !== week) return;
    const agreed = session.player.actions.entries.at(-1)?.outcome === 'done';
    const copy = action.action === 'talk' || action.action === 'gift' ? text[action.action] : text[action.action][agreed ? 'yes' : 'no'];
    result = outingText(copy, { name: view.name });
    await tick(); if (session.city.world.week === week) resultNode?.focus();
  }
  async function answer(button: NonNullable<typeof husband>['buttons'][number]) {
    const week = session.city.world.week;
    if (button.reason || !oncommand('ANSWER_HUSBAND', { id: row.id, choice: button.choice })) return;
    result = outingText(text[button.choice], { name: view.name });
    await tick(); if (session.city.world.week === week) resultNode?.focus();
  }
  async function persuade() {
    if (view.persuade.reason) return;
    const name = view.name;
    if (!oncommand('PERSUADE', { id: row.id, homeTileId: view.home })) return;
    await onresult(name);
  }
</script>

<section data-testid="acquaintance-card" aria-labelledby={id + 'heading'}>
  <h3 id={id + 'heading'} tabindex="-1" bind:this={heading}>{view.name} · {view.age}</h3>
  {#if husband}<section data-testid="husband-card" aria-labelledby={id + 'husband'}>
    <h4 id={id + 'husband'} tabindex="-1" bind:this={husbandHeading}>{outingText(text.ui.husbandTitle, { name: row.husband.name })}</h4>
    <div class="frame" aria-hidden="true"></div><p>{husband.opening}</p><p>{husband.purse}</p>
    {#each husband.buttons as button (button.choice)}<div>
      <button type="button" aria-disabled={!!button.reason} aria-describedby={button.reason ? id + button.choice : undefined} onclick={() => answer(button)}>{button.label}</button>
      {#if button.reason}<p id={id + button.choice}>{button.reason}</p>{/if}
    </div>{/each}
  </section>{/if}
  <div class="frame" aria-hidden="true"></div>
  <p>{outingText(text.ui.husband, { name: view.husband, class: view.socialClass })}</p><p>{view.likes}</p>
  {#each view.meters as meter (meter.key)}<div class="meter">
    <p id={id + meter.key}>{meter.label}: {meter.value} / 100</p>
    <div class="track" role="progressbar" aria-labelledby={id + meter.key} aria-valuemin="0" aria-valuemax="100" aria-valuenow={meter.value}><span style:width={meter.value + '%'}></span></div>
  </div>{/each}
  <p>{outingText(text.ui.visits, { visits: view.visits, weeks: view.weeksSince })}</p><p>{view.lipstick}</p>
  <label for={id + 'item'}>{outingText(text.ui.item, { name: view.name })}</label>
  <select id={id + 'item'} bind:value={item}><option value="">{text.ui.chooseItem}</option>{#each view.gifts as gift (gift.id)}<option value={String(gift.id)}>{gift.label}</option>{/each}</select>
  <label for={id + 'part'}>{outingText(text.ui.part, { name: view.name })}</label>
  <select id={id + 'part'} bind:value={part}>{#each view.parts as option}<option value={option}>{text.ui.parts[option]}</option>{/each}</select>
  <div class="actions">{#each view.actions as action (action.action)}<div>
    <button type="button" aria-disabled={!!action.reason} aria-describedby={id + action.action} onclick={() => visit(action)}>{action.label}{#if action.percent !== null} · {action.percent}%{/if} · {outingText(text.ui.cost, { points: 1 })}</button>
    <p id={id + action.action}>{outingText(text.ui.suspicionCost, { value: action.suspicion })}{#if action.reason} · {action.reason}{/if}</p>
    {#if action.terms.length}<details><summary>{text.ui.factors}</summary><p>{action.band} · {action.terms.join(' · ')}</p></details>{/if}
  </div>{/each}</div>
  <div data-persuade><label for={id + 'home'}>{outingText(text.ui.home, { name: view.name })}</label>
  <select id={id + 'home'} value={view.home} onchange={event => { home = event.currentTarget.value; }}>{#if !view.homes.length}<option value="">{text.ui.chooseHome}</option>{/if}{#each view.homes as option (option.id)}<option value={option.id}>{option.label} · {outingText(text.ui.freeBeds, { free: option.free })}</option>{/each}</select>
  <p>{view.persuade.failure}</p>
  <button type="button" aria-disabled={!!view.persuade.reason} aria-describedby={view.persuade.reason ? id + 'persuade' : undefined} onclick={persuade}>{WANDER_TEXT.labels.persuade} · {view.persuade.percent}% · {outingText(text.ui.cost, { points: 1 })}</button>
  {#if view.persuade.reason}<p id={id + 'persuade'}>{view.persuade.reason}</p>{/if}</div>
  {#if result}<p tabindex="-1" bind:this={resultNode} data-visit-result>{result}</p>{/if}
</section>
<style>
  section { min-width: 0; overflow-wrap: anywhere; padding: 16px; margin-block: 12px; border: 1px solid var(--ink-muted); }
  h3, h4, p { margin-block: 10px; } label { display: block; margin-block: 12px 6px; }
  .frame { min-height: 100px; border: 1px dashed var(--ink-muted); }
  .actions { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr)); gap: 12px; margin-block: 12px; }
  .track { height: 10px; border: 1px solid var(--ink-muted); } .track span { display: block; height: 100%; background: var(--ink-muted); }
  button, select { min-height: 44px; width: 100%; max-width: 100%; box-sizing: border-box; white-space: normal; font: inherit; padding: 10px; color: var(--text-main); background: var(--bg-tertiary); border: 1px solid var(--life-control-border); }
  button[aria-disabled='true'] { cursor: not-allowed; } summary { min-height: 44px; cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent-blue); outline-offset: 3px; }
</style>
