<script lang="ts">
  import { onMount } from 'svelte';
  import { createCharacterLifeSession, type CharacterLifeSessionState, type DifficultyId, type PlayerDraft } from '@haven/core';
  import { deserializeCharacterLifeSave, TILE_SAVE_MAX_BYTES } from '@haven/persistence';
  import CharacterCreation from './CharacterCreation.svelte';
  import TitleScreen from './TitleScreen.svelte';
  import TileManagement from './TileManagement.svelte';
  import { readLocalCharacterLife, isPlayableCheckpoint, upgradeNotice, OLD_CHECKPOINT_MESSAGE, DAMAGED_CHECKPOINT_MESSAGE } from './character-life-session.js';

  let screen: 'start' | 'create' = 'start';
  let session: CharacterLifeSessionState | null = null;
  let cachedCheckpoint: CharacterLifeSessionState | null = null;
  let checkpoint: 'playable' | 'none' | 'old' | 'damaged' = 'none';
  let checkpointReady = false;
  let volatileCheckpoint = false;
  let error = '';
  let openingNotice = '';
  // Any later choice invalidates a file read still pending.
  let importRead = 0;

  async function readSlot() {
    checkpointReady = false;
    cachedCheckpoint = null;
    const result = await readLocalCharacterLife();
    if (result.success && isPlayableCheckpoint(result.state)) {
      cachedCheckpoint = result.state; checkpoint = 'playable';
      if (result.warning) error = result.warning;
    } else if (!result.success && result.message === DAMAGED_CHECKPOINT_MESSAGE) {
      checkpoint = 'damaged';
    } else checkpoint = result.success || result.message.includes(OLD_CHECKPOINT_MESSAGE) ? 'old' : 'none';
    if (!result.success && result.message.startsWith('Could not')) error = result.message;
    checkpointReady = true;
  }
  onMount(() => { void readSlot(); });
  function newGame() { importRead++; error = ''; screen = 'create'; }
  function create(draft: PlayerDraft, difficulty: DifficultyId) {
    // A repeated Create (or one after Cancel) must not start a second session.
    if (session || screen !== 'create') return;
    try {
      const result = createCharacterLifeSession(crypto.getRandomValues(new Uint32Array(1))[0], draft, difficulty);
      if (result.success) { openingNotice = ''; session = result.value; return; }
      error = result.error.message;
    } catch { error = 'Could not start a Character Life session. Choose New Game to try again.'; }
    screen = 'start';
  }
  function continueLocally() {
    if (session || screen !== 'start' || !cachedCheckpoint) return;
    importRead++;
    openingNotice = upgradeNotice(cachedCheckpoint); session = cachedCheckpoint;
  }
  async function importCheckpoint(file: File) {
    const ticket = ++importRead; error = '';
    if (file.size > TILE_SAVE_MAX_BYTES) { error = 'Checkpoint exceeds the 1 MiB limit.'; return; }
    try {
      const text = await file.text();
      if (ticket !== importRead || session) return;
      const result = deserializeCharacterLifeSave(text);
      if (result.success && isPlayableCheckpoint(result.state)) { openingNotice = upgradeNotice(result.state, text); session = result.state; }
      else error = result.success || result.error.code === 'INCOMPATIBLE_SAVE' ? OLD_CHECKPOINT_MESSAGE : DAMAGED_CHECKPOINT_MESSAGE;
    } catch { if (ticket === importRead) error = 'Could not read the checkpoint file.'; }
  }
</script>

{#if session}
  <TileManagement lifeMode initialLife={session} {openingNotice} onnewgame={() => { session = null; readSlot(); newGame(); }} onexit={volatile => { importRead++; volatileCheckpoint = volatile; session = null; screen = 'start'; error = ''; readSlot(); }} />
{:else if screen === 'create'}
  <main lang="en">
    <header class="card"><h1>Character Life</h1></header>
    <CharacterCreation oncreate={create} oncancel={() => { screen = 'start'; }} />
  </main>
{:else if checkpointReady}
  <TitleScreen {checkpoint} {error} {volatileCheckpoint} oncontinue={continueLocally} onnewgame={newGame} onquit={() => { importRead++; error = ''; }} onload={importCheckpoint} />
{:else}
  <main class="ledger-shell storage-loading" lang="en" aria-busy="true"></main>
{/if}

<style>
  main { max-width: 1180px; margin: auto; padding: 24px; }
  .card { margin-bottom: 16px; } h1 { font-size: 1.9rem; }
  .storage-loading { max-width: none; min-height: 100dvh; padding: 0; background: var(--wood-dark); }
  @media(max-width: 750px) { main { padding: 12px; } }
</style>
