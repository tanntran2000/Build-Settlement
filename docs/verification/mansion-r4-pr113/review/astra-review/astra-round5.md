VERDICT: PASS

# Mansion R4 · PR #113 · Independent review, round 5

P1: 0. P2: 0. P3: 0.

Reviewed by Astra on 2026-12-01. The comparison starts at the round 4 accepted head `0163ec5840a641beeeb32b4529195204845ef83f` and ends at `11f68138d4a0985565c35b30d129e5c272d455c7`, tree `de2ba9e372320c0ace3f4b0b37d728f896da747a`. The base is `27ea1c99f37add27c1a33168bcf88e32891a7091`.

## Correction 37 — save before reload

The sole change in the first commit is the exact approved assertion at mansion-furniture.spec.ts:56, immediately after the save click and before reload. It covers both viewport widths. Yes, this closes the specific race recorded for CI run 46563989393. Correction 37 reports that reload began 2.7 ms after the click returned and the checkpoint was missing on reload. The test now waits for an observable consequence of the completed write. The preceding export sets a different notice, so a stale save confirmation cannot satisfy this assertion. If saving fails, execution cannot advance past the assertion to reload.

The source chain is explicit. `saveLocalCharacterLife` awaits `replaceSlot('main', ...)` before returning success. `saveLocally` awaits that result, checks that the action and revision are current, then sets the exact notice for a successful first persistent save. The named Planning checkpoints section renders the notice with `role="status"`. The character-life test uses the identical assertion before reload.

````text
> git diff --no-ext-diff 0163ec5840a641beeeb32b4529195204845ef83f 4f0c3935e365ab8d3f4ab607bb9719e170807fc7
diff --git a/tests/e2e/mansion-furniture.spec.ts b/tests/e2e/mansion-furniture.spec.ts
index 4a89e975..e3caadb1 100644
--- a/tests/e2e/mansion-furniture.spec.ts
+++ b/tests/e2e/mansion-furniture.spec.ts
@@ -53,6 +53,7 @@ for(const width of [1280,1600]){
     await page.keyboard.press('Tab');const set=yard.getByRole('button',{name:'Set training for Player',exact:true});await expect(set).toBeFocused();await page.keyboard.press('Enter');
     expect((await exportLife(page)).player.needs.trainingSkill).toBe('management');
     await go(page,'session');await page.getByRole('button',{name:'Save locally',exact:true}).click();
+    await expect(page.getByRole('region', { name: 'Planning checkpoints', exact: true }).getByRole('status')).toHaveText('Saved in this browser.');
     await page.reload();await page.getByRole('button',{name:'Continue',exact:true}).click();
     expect((await exportLife(page)).player.needs.trainingSkill).toBe('management');
     await go(page,'city');await page.getByTestId('trial-tile-estate-1').click();
[exit 0]
````

Source evidence (commands and relevant output, all exit 0):

```text
> git show 11f6813:packages/ui/src/character-life-session.ts
    await d.store.replaceSlot('main',sessionToRecords('main',JSON.parse(result.text).state));
    return volatileStores.has(d) ? { success: true,replaced,volatile: true } : { success: true,replaced };

> git show 11f6813:packages/ui/src/TileManagement.svelte
    document.body.append(anchor); anchor.click(); error = ''; saveNotice = 'Checkpoint download requested.';
    const result = await saveLocalCharacterLife({ city: state, outside, npcs, player, profiles });
    if (ticket !== checkpointAction || fileTicket !== importRead || state.revision !== expectedRevision) return;
    if (!result.success) { checkpointError(result.message); return; }
    error = ''; saveNotice = result.volatile ? SESSION_ONLY_CHECKPOINT_MESSAGE
      : result.replaced ? 'Saved in this browser. Replaced the previous local checkpoint.' : 'Saved in this browser.';
<section class="card" aria-label="Planning checkpoints">
    {#if saveNotice}<p role="status">{saveNotice}</p>{/if}

> git show 11f6813:tests/e2e/character-life.spec.ts
  await button(page, 'Save locally').click();
  await expect(page.getByRole('region', { name: 'Planning checkpoints', exact: true }).getByRole('status')).toHaveText('Saved in this browser.');
  await page.reload();
```

## Correction 38 — merge of main

The parents are the reviewed one-line fix and the main commit for DEPS-01 PR #114, in that order. The two unrestricted raw diffs have the same sole path, mode and full before/after blob IDs. This establishes byte identity for the lockfile update and rules out any additional merge-resolution edit in the resulting tree. The only three replacements are the cross-spawn version (7.0.6 → 7.1.2), tarball URL and integrity digest.

````text
> git show -s --format="%H %T %P %s" 11f68138d4a0985565c35b30d129e5c272d455c7 4f0c3935e365ab8d3f4ab607bb9719e170807fc7 27ea1c99f37add27c1a33168bcf88e32891a7091 3c956f7
11f68138d4a0985565c35b30d129e5c272d455c7 de2ba9e372320c0ace3f4b0b37d728f896da747a 4f0c3935e365ab8d3f4ab607bb9719e170807fc7 27ea1c99f37add27c1a33168bcf88e32891a7091 Merge main (DEPS-01 cross-spawn update) into feat/mansion-furniture
4f0c3935e365ab8d3f4ab607bb9719e170807fc7 70adfdb9233a7a4ea8381561082d9aed982a8306 0163ec5840a641beeeb32b4529195204845ef83f test(mansion): wait for the local save before reload
27ea1c99f37add27c1a33168bcf88e32891a7091 2445212c0a56a456802535ad4970924eebe7891d 3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9 34db76e2e20773d311e8976fbf29a429a62159d4 Merge pull request #114 from tanntran2000/chore/deps-01-cross-spawn
3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9 2809ad0ecab5d01de194ce1ee618cc97c5558f07 ac47c9cb9957e37a8e0cb2466b54fbf79a8c57fb 238712456afa98c4cb9aff5925f264162e59ca58 Merge pull request #112 from tanntran2000/feat/mansion-needs
[exit 0]
````

````text
> git diff --raw --no-abbrev 4f0c3935e365ab8d3f4ab607bb9719e170807fc7 11f68138d4a0985565c35b30d129e5c272d455c7
:100644 100644 a15436be23b23df81e93c1ade6397766951360e9 7e88b3a73c8048de42d29dadaf5dc9cb4f53ce17 M	package-lock.json
[exit 0]
````

````text
> git diff --raw --no-abbrev 3c956f7 27ea1c99f37add27c1a33168bcf88e32891a7091
:100644 100644 a15436be23b23df81e93c1ade6397766951360e9 7e88b3a73c8048de42d29dadaf5dc9cb4f53ce17 M	package-lock.json
[exit 0]
````

````text
> git diff --no-ext-diff 4f0c3935e365ab8d3f4ab607bb9719e170807fc7 11f68138d4a0985565c35b30d129e5c272d455c7
diff --git a/package-lock.json b/package-lock.json
index a15436be..7e88b3a7 100644
--- a/package-lock.json
+++ b/package-lock.json
@@ -1490,9 +1490,9 @@
       "license": "MIT"
     },
     "node_modules/cross-spawn": {
-      "version": "7.0.6",
-      "resolved": "https://registry.npmjs.org/cross-spawn/-/cross-spawn-7.0.6.tgz",
-      "integrity": "sha512-uV2QOWP2nWzsy2aMp8aRibhi9dlzF5Hgh5SHaB9OiTGEyDTiJJyx0uy51QXdyWbtAHNua4XJzUKca3OzKUd3vA==",
+      "version": "7.1.2",
+      "resolved": "https://registry.npmjs.org/cross-spawn/-/cross-spawn-7.1.2.tgz",
+      "integrity": "sha512-8BPK2r+sKWC8sDinRwLwrFMq2lXTBBwzYYEB9LiCznfMurOi4FOvQflq3XOLGG+HPdMSVpe+k/s96+AtDEOgPg==",
       "dev": true,
       "license": "MIT",
       "dependencies": {
[exit 0]
````

## Scope and line endings

Across the entire round, the only changes are the approved assertion and the inherited lockfile update. Product code, timeouts, retry settings, CI configuration and audit behavior have no edits. The diff satisfies LAW-01 and LAW-08. Both changed files contain LF line endings throughout at the reviewed head.

````text
> git diff --raw --no-abbrev 0163ec5840a641beeeb32b4529195204845ef83f 11f68138d4a0985565c35b30d129e5c272d455c7
:100644 100644 a15436be23b23df81e93c1ade6397766951360e9 7e88b3a73c8048de42d29dadaf5dc9cb4f53ce17 M	package-lock.json
:100644 100644 4a89e97552ddc583028fc882b998d71a80ab3d68 e3caadb12912ef2afc3bef9e1b56097de256329a M	tests/e2e/mansion-furniture.spec.ts
[exit 0]
````

````text
> git diff --check 0163ec5840a641beeeb32b4529195204845ef83f 11f68138d4a0985565c35b30d129e5c272d455c7
(no output)
[exit 0]
````

````text
> python -c "import subprocess; paths=['package-lock.json','tests/e2e/mansion-furniture.spec.ts']; blobs=[(p,subprocess.check_output(['git','show','11f68138d4a0985565c35b30d129e5c272d455c7:'+p])) for p in paths]; print('\n'.join('%s: CRLF=%d CR=%d LF=%d'%(p,b.count(bytes([13,10])),b.count(bytes([13])),b.count(bytes([10]))) for p,b in blobs))"
package-lock.json: CRLF=0 CR=0 LF=4137
tests/e2e/mansion-furniture.spec.ts: CRLF=0 CR=0 LF=117
[exit 0]
````

## Basis of review

Binding plan read with `git show 391796e54402e2ed66766231df7942e737b7ea76:docs/superpowers/plans/2026-11-28-mansion-rooms.md`, sections “Correction 37” and “Correction 38”. Owner decisions: "Tải artifact trước", "Duyệt sửa 1 dòng", "Chạy lại khi máy rảnh", "Mở PR deps riêng", "Dot đã merg và xanh". The historical CI diagnosis comes from Correction 37. This is a source-review verdict. Exact-head gate, smoke and CI results are separate from this review.
