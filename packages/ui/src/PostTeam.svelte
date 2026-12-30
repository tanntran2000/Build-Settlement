<script lang="ts">
  import { tick } from 'svelte';
  import { TRIAL_BUILDINGS, type CharacterLifeSessionState } from '@haven/core';
  import { executeCharacterLifeCommand } from '@haven/simulation';
  import { postChoices, postTeamView, postText, postSuffix, leadReason, POSTS_TEXT as copy } from './posts-view.js';
  export let session: CharacterLifeSessionState;
  export let locked = false;
  export let tileId = '';
  export let npcId = '';
  export let draft: string | undefined = undefined;
  export let memory: Record<string,string> = {};
  export let onpick: (value:string|undefined)=>void = () => {};
  export let onapply: ((next:CharacterLifeSessionState)=>void) | undefined = undefined;
  export let oncommand: ((type:string,fields:Record<string,unknown>)=>boolean) | undefined = undefined;
  let heading: HTMLHeadingElement;
  $: error = memory[npcId]??'';
  $: npc = session.npcs.find(n=>n.character.id===npcId);
  $: choices = npc && !npc.postTileId ? postChoices(session,npcId) : [];
  $: selected = draft ?? choices.find(c=>!c.reason)?.tileId ?? '';
  $: selectedBuilding = session.city.tiles.find(t=>t.id===selected)?.building;
  $: selectedLabel = choices.find(choice=>choice.tileId===selected)?.label??postText(copy.proposed.unavailable,{building:selectedBuilding?`${TRIAL_BUILDINGS[selectedBuilding.typeId].name} (${selected})`:selected});
  $: shownTile = npc?.postTileId ?? tileId;
  $: team = postTeamView(session,shownTile);
  $: reason = locked ? copy.proposed.workLock : npc ? leadReason(session,npcId) : '';
  $: choiceReason = choices.find(choice=>choice.tileId===selected)?.reason??'';
  async function run(type:string,id:string,fields:Record<string,unknown>={}) {
    if(oncommand){ if(!oncommand(type,{npcId:id,...fields}))return; }
    else {
      const result=executeCharacterLifeCommand(session,{type,npcId:id,...fields,expectedRevision:session.city.revision});
      if(!result.success){memory[npcId]=result.error.message;onpick(undefined);return;}
      onapply?.(result.next);
    }
    memory[npcId]=''; if(type==='ASSIGN_NPC'||type==='UNASSIGN_NPC')onpick(undefined);
    await tick(); heading?.focus();
  }
</script>
<section aria-label={copy.proposed.team}>
  <h4 bind:this={heading} tabindex="-1">{copy.proposed.team}</h4>
  {#if npc}
    {#if reason}<p id={`post-lock-${npcId}`}>{reason}</p>{/if}
    {#if npc.postTileId}
      <button disabled={!!reason} aria-describedby={reason?`post-lock-${npcId}`:undefined} onclick={()=>run('UNASSIGN_NPC',npcId)}>{copy.proposed.unassign}</button>
    {:else}
      <label for={`npc-slot-${npcId}`}>{postText(copy.proposed.postLabel,{name:npc.character.name})}</label>
      <select id={`npc-slot-${npcId}`} value={selected} disabled={!!reason} aria-describedby={reason?`post-lock-${npcId}`:undefined} onchange={e=>onpick(e.currentTarget.value)}>
        {#if draft&&!choices.some(c=>c.tileId===draft)}<option value={draft}>{selectedLabel}</option>{/if}
        {#each choices as choice}<option value={choice.tileId} disabled={!!choice.reason}>{choice.label}</option>{/each}
      </select>
      {#if selected}<p data-post-selected>{selectedLabel}</p>{/if}
      {#if choiceReason}<p id={`post-choice-${npcId}`} data-post-choice-reason>{choiceReason}</p>{/if}
      <button disabled={!!reason||!selected} aria-describedby={reason?`post-lock-${npcId}`:error?'life-assign-error':choiceReason?`post-choice-${npcId}`:!choices.some(c=>!c.reason)?`post-empty-${npcId}`:undefined} onclick={()=>run('ASSIGN_NPC',npcId,{tileId:selected})}>{copy.proposed.assign}</button>
      {#if !choices.some(c=>!c.reason)}<p id={`post-empty-${npcId}`}>{copy.proposed.none}</p>{/if}
    {/if}
  {/if}
  {#if team.leadWarning}<p role="status">{team.leadWarning}</p>{/if}
  <ul>
    {#each team.members as member (member.id)}
      <li data-post-member={member.id}>
        <strong>{member.name}</strong> · {member.lead?copy.leads:copy.helps} · {copy.proposed[team.unit]} +{member.part}{postSuffix(team.unit)}
        <p>{member.reason}</p>
        {#if !member.lead}
          {#if member.counted}<p>{copy.helperPart}</p>{/if}
          <button disabled={!!member.makeLeadReason} aria-describedby={member.makeLeadReason?`lead-reason-${member.id}`:undefined} onclick={()=>run('SET_POST_LEAD',member.id)}>{copy.proposed.makeLead}</button>
          {#if member.makeLeadReason}<p id={`lead-reason-${member.id}`}>{member.makeLeadReason}</p>{/if}
        {/if}
      </li>
    {/each}
  </ul>
  {#if team.members.length}<p><strong>{copy.proposed.total}: {copy.proposed[team.unit]} +{team.total}{postSuffix(team.unit)}</strong></p><p>{copy.proposed.sum}</p>{/if}
  {#each team.relations as relation}<p>{relation}</p>{/each}
  {#if error}<p id="life-assign-error" role="alert">{error}</p>{/if}
</section>
<style>
  section,li{min-width:0;overflow-wrap:anywhere}ul{list-style:none;padding:0}li{padding:12px 0;border-bottom:1px solid var(--border-color)}p{margin:8px 0}h4{margin:12px 0}label{display:block}select,button{font:inherit;max-width:100%;padding:10px;margin:8px 4px 8px 0}select{width:100%;background:var(--bg-tertiary);color:var(--text-main)}button:disabled{cursor:default}:focus-visible{outline:3px solid var(--accent-blue);outline-offset:3px}
</style>
