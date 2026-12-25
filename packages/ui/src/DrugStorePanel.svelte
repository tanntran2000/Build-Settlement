<script lang="ts">
  import { canSpendMoney, ITEM_CATALOG, type CharacterLifeSessionState, type PlayerCharacter } from '@haven/core';
  import { itemTitle } from './items-view.js';
  import { formatMilli } from './milli-format.js';
  import { drugGoods, type ShopGood } from './npc-gift-view.js';
  import { heldMoneyNotice } from './purse-view.js';

  let { session, tileId, purse, locked, oncommand }: {
    session: CharacterLifeSessionState; tileId: string; purse: PlayerCharacter['purse']; locked: boolean;
    oncommand: (type: string, fields?: Record<string, unknown>) => boolean;
  } = $props();
  const id = $props.id();
  const shop = $derived(drugGoods(session, tileId));
  const hold = $derived(heldMoneyNotice(purse));
  const headings: Record<string, HTMLElement> = $state({});
  // Money that the robbers hold has its own explanation.
  const why = (good: ShopGood) => hold && !canSpendMoney(purse, good.priceMilli) ? hold : good.reason;
  function buy(good: ShopGood, list: string) {
    if (locked || why(good) || !oncommand(good.type, good.fields)) return;
    // A bought shelf offer disappears, so the focus goes to its heading.
    if (good.type === 'BUY_SHELF') headings[list]?.focus();
  }
</script>

{#snippet rows(goods: ShopGood[], list: string)}
  <ul>{#each goods as good (good.key)}
    {@const name = ITEM_CATALOG[good.defId].name}
    {@const reason = why(good)}
    <li><strong>{name}</strong><span>{good.line ?? itemTitle(ITEM_CATALOG[good.defId].category)} · {formatMilli(good.priceMilli)} Money</span>
      <button type="button" disabled={locked} aria-disabled={reason ? true : undefined} aria-describedby={reason ? `${id}-${good.key}` : undefined}
        onclick={() => buy(good, list)}>Buy {name}</button>
      {#if reason}<p id={`${id}-${good.key}`}>{reason}</p>{/if}</li>
  {/each}</ul>
{/snippet}

<section aria-label="Goods for NPCs"><h4 tabindex="-1" bind:this={headings.goods}>Goods for NPCs</h4>{@render rows(shop.goods, 'goods')}</section>
{#if shop.shelf}
  <section aria-label="Weekly shelf"><h4 tabindex="-1" bind:this={headings.shelf}>Weekly shelf · {shop.shelf.length} remaining</h4>
    {#if shop.shelf.length}{@render rows(shop.shelf, 'shelf')}{:else}<p>The shelf is empty. Return after End Week.</p>{/if}
  </section>
{/if}

<style>
  section { min-width: 0; border: 4px double #6b4f2e; background: #ead8ae; color: #3b2a17; padding: 16px; margin: 16px 0; overflow-wrap: anywhere; }
  h4 { font-size: 1.3rem; margin: 0 0 10px; }
  ul { list-style: none; padding: 0; margin: 12px 0; }
  li { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; padding: 12px 0; border-bottom: 1px solid #6b4f2e; }
  li span { flex: 1; min-width: 140px; }
  li p { flex-basis: 100%; margin: 0; }
  button { min-height: 44px; }
</style>
