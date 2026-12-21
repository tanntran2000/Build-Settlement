<script lang="ts">
  import { tick } from 'svelte';
  import type { CharacterLifeSessionState } from '@haven/core';
  import { npcNtrView, type NtrControl, type NtrUiContext } from './npc-ntr-view.js';
  import NpcBoundariesGrid from './NpcBoundariesGrid.svelte';
  export let session: CharacterLifeSessionState;
  export let npcId: string;
  export let context: NtrUiContext = null;
  export let oncommand: ((type: string, fields?: Record<string, unknown>) => boolean) | undefined = undefined;
  let boundariesOpen = false;
  let boundariesButton: HTMLButtonElement;
  let backButton: HTMLButtonElement;
  let letGoButton: HTMLButtonElement;
  let dialog: HTMLDialogElement;
  let cancelButton: HTMLButtonElement;
  let status: HTMLParagraphElement;
  let cardHeading: HTMLHeadingElement;
  $: view = npcNtrView(session, npcId, context);
  $: name = session.npcs.find(npc => npc.character.id === npcId)?.character.name ?? '';
  const reason = (control: NtrControl) => oncommand ? control.reason : 'Actions unavailable.';
  async function showBoundaries(open: boolean) {
    if (open && !view?.controls.boundaries.enabled) return;
    boundariesOpen = open;
    await tick();
    (open ? backButton : boundariesButton)?.focus();
  }
  function choose(choice: NonNullable<typeof view>['choices'][number]) {
    if (choice.enabled && oncommand) oncommand('NTR_CHOOSE', { npcId, choice: choice.choice });
  }
  async function answer(cardId: string, choice: NonNullable<typeof view>['confrontations'][number]['choices'][number]) {
    if (!choice.enabled || !oncommand) return;
    if (oncommand('NTR_CONFRONT', { npcId, confrontationId: cardId, answer: choice.answer })) {
      await tick(); cardHeading?.focus();
    }
  }
  function openLetGo() {
    if (!view?.controls.letGo.enabled || !oncommand) return;
    dialog.showModal(); cancelButton.focus();
  }
  async function closeLetGo(done = false) {
    dialog.close(); await tick();
    (done ? status : letGoButton)?.focus();
  }
  function trapFocus(event: KeyboardEvent) {
    if (event.key !== 'Tab') return;
    const items = [...dialog.querySelectorAll<HTMLElement>('button')];
    const first = items[0], last = items[items.length - 1];
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
  function confirmLetGo() {
    if (view?.controls.letGo.enabled && oncommand?.('NTR_LET_GO', { npcId })) void closeLetGo(true);
  }
</script>

{#if view}
  <section class="relationship" aria-label={'Relationship for ' + name}>
    {#if boundariesOpen}
      <h4>Boundaries</h4>
      <button type="button" bind:this={backButton} onclick={() => showBoundaries(false)}>Back to Relationship</button>
      <NpcBoundariesGrid {npcId} {name} rows={view.boundaries} {oncommand} />
    {:else}
      <h4>Relationship</h4>
      {#if view.letGo.done}<p role="status" tabindex="-1" bind:this={status}>Let go</p>{/if}
      {#if view.level}<p>Level: {view.level} · Lead: {view.lead}</p>{/if}
      <div class="cards">
        <section class="bar-card" aria-label="Player bond">
          <h5>Player bond</h5><p>Live {view.bond.live} · {view.bond.tier}</p><p>Core: not tracked</p>
          <div class="track" role="meter" aria-label="Player bond" aria-valuemin="0" aria-valuemax="100"
            aria-valuenow={view.bond.live} aria-valuetext={`Live ${view.bond.live}, ${view.bond.tier}, Core not tracked`}>
            <span class="fill" style:width={`${view.bond.live}%`}></span>
          </div>
        </section>
        {#each [...view.lanes, { name: 'Sharing', ...view.sharing }] as bar}
          <section class="bar-card" aria-label={bar.name + ' card'}>
            <h5>{bar.name}</h5><p>Live {bar.live} · Core {bar.core} · {bar.tier}</p>
            <div class="track" role="meter" aria-label={bar.name} aria-valuemin="0" aria-valuemax="100"
              aria-valuenow={bar.live} aria-valuetext={`Live ${bar.live}, Core ${bar.core}, ${bar.tier}`}>
              <span class="fill" style:width={`${bar.live}%`}></span><span class="core" style:left={`${bar.core}%`}></span>
            </div>
          </section>
        {/each}
        <section class="bar-card" aria-label="Style"><h5>Style</h5><p>Style: {view.style}</p></section>
      </div>
      <section aria-label="Warned event">
        <h4>Warned event</h4>
        {#if view.warning}<p>{view.warning}</p>{:else}<p>No warning recorded.</p>{/if}
        {#if !view.letGo.done}
          <div class="choices">
            {#each view.choices as choice}
              {@const disabledReason = reason(choice)}
              {@const id = `ntr-choice-${npcId}-${choice.choice}`}
              <div>
                <button type="button" aria-disabled={!!disabledReason} aria-describedby={disabledReason ? id : undefined}
                  onclick={() => choose(choice)}>{choice.choice === 'intervene' ? 'Intervene' : 'Peek'} (1 action)</button>
                {#if disabledReason}<p id={id}>{disabledReason}</p>{/if}
              </div>
            {/each}
          </div>
        {/if}
      </section>
      {#if view.peek}
        <section role="group" aria-label="Peek scene">
          <h4>Peek scene</h4><p>{view.peek.line}</p>
          <div class="art-frame"><p>{view.peek.spot} · {view.peek.view}</p><p>Artwork unavailable.</p></div>
        </section>
      {/if}
      <section aria-label="Confrontations">
        <h4 tabindex="-1" bind:this={cardHeading}>Confrontations</h4>
        {#each view.confrontations as card (card.id)}
          <section class="confrontation" aria-label={card.text}>
            <p>{card.text}</p>
            <div class="choices">
              {#each card.choices as choice}
                {@const disabledReason = reason(choice)}
                {@const id = `ntr-card-${npcId}-${card.id}-${choice.answer}`}
                <div>
                  <button type="button" aria-disabled={!!disabledReason} aria-describedby={disabledReason ? id : undefined}
                    onclick={() => answer(card.id, choice)}>{choice.answer === 'plead' ? 'Plead' : 'Allow from now'}</button>
                  {#if disabledReason}<p id={id}>{disabledReason}</p>{/if}
                </div>
              {/each}
            </div>
          </section>
        {:else}<p>No unanswered confrontations.</p>{/each}
      </section>
      <section aria-label="Relationship controls">
        <h4>Boundaries</h4><p>Permissions apply to future events.</p>
        <button type="button" bind:this={boundariesButton} aria-disabled={!view.controls.boundaries.enabled}
          aria-describedby={view.controls.boundaries.reason ? `ntr-boundaries-${npcId}` : undefined}
          onclick={() => showBoundaries(true)}>Boundaries</button>
        {#if view.controls.boundaries.reason}<p id={`ntr-boundaries-${npcId}`}>{view.controls.boundaries.reason}</p>{/if}
        {#if view.letGo.offered}
          {@const disabledReason = reason(view.controls.letGo)}
          <div>
            <button type="button" bind:this={letGoButton} aria-disabled={!!disabledReason}
              aria-describedby={disabledReason ? `ntr-let-go-${npcId}` : undefined} onclick={openLetGo}>Let her go</button>
            {#if disabledReason}<p id={`ntr-let-go-${npcId}`}>{disabledReason}</p>{/if}
          </div>
        {/if}
      </section>
    {/if}
    <dialog class="ledger-parchment" bind:this={dialog} aria-labelledby={`ntr-dialog-${npcId}`}
      oncancel={event => { event.preventDefault(); void closeLetGo(); }} onkeydown={trapFocus}>
      <h4 id={`ntr-dialog-${npcId}`}>Let her go?</h4>
      <p>This is lasting. Date and Intimacy end. She stays in the household.</p>
      <div class="choices">
        <button type="button" bind:this={cancelButton} onclick={() => closeLetGo()}>Cancel</button>
        <button type="button" aria-disabled={!!reason(view.controls.letGo)}
          aria-describedby={reason(view.controls.letGo) ? `ntr-confirm-${npcId}` : undefined} onclick={confirmLetGo}>Confirm let go</button>
      </div>
      {#if reason(view.controls.letGo)}<p id={`ntr-confirm-${npcId}`}>{reason(view.controls.letGo)}</p>{/if}
    </dialog>
  </section>
{/if}

<style>
  .relationship, section, .choices > div { min-width: 0; overflow-wrap: anywhere; }
  .relationship { padding: 6px; }
  h4, h5 { font: inherit; font-weight: bold; margin-block: 8px; }
  p { margin-block: 8px; }
  .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr)); gap: 12px; }
  .bar-card, .confrontation { padding: 10px; border: 1px solid var(--ink-muted); margin-block: 8px; }
  .track { position: relative; height: 12px; border: 2px solid var(--ink); background: var(--paper); }
  .fill { display: block; height: 100%; background: var(--ink-gain); }
  .core { position: absolute; top: -2px; bottom: -2px; width: 3px; transform: translateX(-50%); background: var(--ink); }
  .choices { display: flex; flex-wrap: wrap; gap: 12px; padding-block: 6px; }
  .choices > div { flex: 1 1 10rem; }
  button { min-height: 44px; min-width: 44px; max-width: 100%; padding: 8px 12px; margin-block: 6px; font: inherit; cursor: pointer; border: 1px solid var(--life-control-border); color: var(--text-main); background: var(--bg-tertiary); }
  .art-frame { border: 1px dashed var(--ink-muted); padding: 16px; text-align: center; min-height: 100px; }
  dialog { width: min(420px, calc(100vw - 32px)); max-width: calc(100vw - 32px); padding: 20px; margin: auto; color: var(--ink); background: var(--parchment); }
  dialog::backdrop { background: rgb(58 36 20 / .8); }
  :focus-visible { outline: 3px solid var(--accent-blue); outline-offset: 3px; }
</style>
