<script lang="ts">
  import { tick } from 'svelte';
  import type { CharacterLifeSessionState } from '@haven/core';
  import { barracksView,postText,POSTS_TEXT as copy } from './posts-view.js';
  export let session:CharacterLifeSessionState;
  export let tileId:string;
  export let workers:string;
  export let showCard=true;
  export let pending='';
  export let onanswer:(confirm:boolean)=>void=()=>{};
  let dialog:HTMLDialogElement,cancel:HTMLButtonElement;
  $: view=barracksView(session,tileId,/^\d+$/.test(workers)?Number(workers):undefined);
  $: recruits=view.recruits.reduce((n,row)=>n+row.count,0);
  $: if(pending)void openQuestion();
  async function openQuestion(){await tick();if(pending&&!dialog.open){dialog.showModal();cancel.focus();}}
  function answer(confirm:boolean){dialog.close();onanswer(confirm);}
</script>
{#if showCard}
<section aria-label={copy.proposed.barracks}>
  <h4>{copy.proposed.barracks}</h4>
  <p>{copy.proposed.guards}: {view.guards}</p><p>{copy.proposed.soldiers}: {view.soldiers}</p>
  <p>{copy.proposed.recruits}: {recruits}</p>
  <ul>{#each view.recruits as row}<li>{postText(copy.proposed.weeksLeft,{count:row.count,weeks:row.weeksLeft})}</li>{/each}</ul>
  <p>{postText(copy.proposed.nextVolunteers,{count:view.nextVolunteers})}</p>
  <p>{view.reason||copy.proposed.ready}</p>
  {#if Object.values(view.losses).some(n=>n>0)}<p role="status">{postText(copy.proposed.losses,view.losses)}</p>{/if}
</section>
{/if}
<dialog bind:this={dialog} aria-labelledby="barracks-question" oncancel={event=>{event.preventDefault();answer(false);}}>
  <h3 id="barracks-question">{pending==='REPLACE'?copy.proposed.replace:copy.proposed.pause}</h3>
  <p>{postText(copy.close,{soldiers:view.soldiers,recruits})}</p>
  <button bind:this={cancel} onclick={()=>answer(false)}>{copy.proposed.cancel}</button><button onclick={()=>answer(true)}>{copy.proposed.confirm}</button>
</dialog>
<style>
  section{min-width:0;overflow-wrap:anywhere}p{margin:8px 0}ul{padding-left:20px}dialog{max-width:min(32rem,calc(100vw - 32px));box-sizing:border-box;background:var(--bg-secondary);color:var(--text-main);border:2px solid var(--border-color);padding:20px;border-radius:12px;overflow-wrap:anywhere}dialog::backdrop{background:rgba(0,0,0,.7)}button{font:inherit;padding:10px;margin:8px 8px 0 0}button:focus-visible{outline:3px solid var(--accent-blue);outline-offset:3px}
</style>
