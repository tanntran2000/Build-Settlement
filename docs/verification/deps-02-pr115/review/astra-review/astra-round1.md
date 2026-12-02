VERDICT: PASS

# DEPS-02 independent review, round 1

**P1:** None. **P2:** None. **P3:** None.

Astra reviewed [PR #115](https://github.com/tanntran2000/Build-Settlement/pull/115) at 2026-12-02T10:27:22Z. The [binding WP](https://github.com/tanntran2000/Build-Settlement/blob/23bf0c73186ef1164e77befa2483fbb897e0c870/docs/superpowers/plans/2026-12-02-deps-02-minimatch.md) records the decision of owner Tân verbatim: "Duyệt cách A".

1. **Commit and diff.** Head `a0b8f2729b27fc4df44a9fb9a1c576f60056b07b`, tree `74af591e4a9567559b543e47b4054546bb145730`, is a direct child of main base `78b663228a977c623943fb7466db5d30ac4ba6a3`. The subject matches the WP verbatim. One root manifest line raises the global override from 11.0.3 to 11.0.10. The lockfile changes five minimatch lines (version, resolved URL, integrity, helper range, engine) and three helper lines (version, resolved URL, integrity). Numstat is exactly 1+/1− and 8+/8−. Both files contain zero CR bytes at both commits.
2. **Registry artifacts.** Both integrity strings equal npm view output and both resolved URLs equal the official npm tarball URLs. The SHA-512 digests computed directly from the two compressed tarballs also match the lock.
3. **Resolution.** Published minimatch dependencies match the lock entry. The existing brace-expansion 5.0.12 satisfies ^5.0.12 and the updated helper 1.1.0 satisfies ^1.1.0. The helper has no downstream runtime, optional or peer dependency. CI selects Node 24, which satisfies the >=22 branch of the published and locked `20 || >=22` engine. The only minimatch requesters are eslint 10.12.0 (^10.2.5), @eslint/config-array 0.23.5 (^10.2.4) and @typescript-eslint/typescript-estree 8.71.2 (^10.2.2). The unscoped exact root override covers all three. The lock contains one minimatch installation and one helper installation. No additional lockfile change is required.
4. **Advisories.** All three GitHub records identify minimatch and return `withdrawn_at: null`. The inclusive ranges below all contain 11.0.3 and exclude 11.0.10.
5. **Game bundle.** The only minimatch reference across committed non-documentation files outside the lock is the override itself. All three consumers and both changed packages are dev-only. Production dependencies of the UI and all its Haven workspace dependencies close over those workspaces. There is no runtime import path into the game bundle. The WP assigns the built-bundle comparison to the Tester.
6. **LAW-01 and LAW-08.** The complete patch matches the approved two-file diff. It introduces no audit exception or CI weakening, and changes no test, workflow or project source.

| Advisory | Inclusive affected range | First patch |
| --- | --- | --- |
| [GHSA-cf2h-pxjq-68xw](https://github.com/advisories/GHSA-cf2h-pxjq-68xw) | 11.0.0 through 11.0.6 | 11.0.7 |
| [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4) | 7.4.0 through 11.0.7 | 11.0.8 |
| [GHSA-hqmv-qgp3-jx75](https://github.com/advisories/GHSA-hqmv-qgp3-jx75) | 11.0.3 through 11.0.7 | 11.0.8 |

**Release history.** npm lists isaacs as the sole maintainer for every examined version. The recorded minimatch publisher changed from isaacs on 11.0.3 to GitHub Actions by 11.0.7. Versions 11.0.8, 11.0.9 and 11.0.10 share a GitHub trusted-publisher configuration and each advertises attestations. They were published November 11, 16 and 30 UTC, respectively, before the December 1 advisory publication. Helper 1.1.0 was published November 5 by isaacs and advertises no attestation, consistent with 1.0.3. None of these releases carries a deprecation notice. [minimatch registry metadata](https://registry.npmjs.org/minimatch) · [helper registry metadata](https://registry.npmjs.org/@isaacs%2fnonrecursive-glob-match)

## Commands and outputs

First read: `git show 23bf0c73186ef1164e77befa2483fbb897e0c870:docs/superpowers/plans/2026-12-02-deps-02-minimatch.md` (exit 0). Its expected diff is “`package.json` 1+/1−, `package-lock.json` 8+/8−.” This review used committed objects and read-only network requests. No installs, tests or builds were run.

### identity

```powershell
git show -s --format="%H %T %P%n%s" a0b8f2729b27fc4df44a9fb9a1c576f60056b07b
```

Exit 0.

```text
a0b8f2729b27fc4df44a9fb9a1c576f60056b07b 74af591e4a9567559b543e47b4054546bb145730 78b663228a977c623943fb7466db5d30ac4ba6a3
chore(deps): bump minimatch override to 11.0.10 for GHSA-cf2h-pxjq-68xw
```

### base

```powershell
git show -s --format="%H %T" 78b663228a977c623943fb7466db5d30ac4ba6a3
```

Exit 0.

```text
78b663228a977c623943fb7466db5d30ac4ba6a3 de2ba9e372320c0ace3f4b0b37d728f896da747a
```

### diff

```powershell
git diff --no-ext-diff --no-textconv 78b663228a977c623943fb7466db5d30ac4ba6a3...a0b8f2729b27fc4df44a9fb9a1c576f60056b07b
```

Exit 0.

```text
diff --git a/package-lock.json b/package-lock.json
index 7e88b3a7..e5f06853 100644
--- a/package-lock.json
+++ b/package-lock.json
@@ -240,9 +240,9 @@
       }
     },
     "node_modules/@isaacs/nonrecursive-glob-match": {
-      "version": "1.0.3",
-      "resolved": "https://registry.npmjs.org/@isaacs/nonrecursive-glob-match/-/nonrecursive-glob-match-1.0.3.tgz",
-      "integrity": "sha512-SI7kyKHq4XXDRozw+r9GlRZkia1ZkFrpLW98r2IC2Bpr8YkFGE3fvjzmxCG0x78A++69HmDNrDvSMYBZmHGpKA==",
+      "version": "1.1.0",
+      "resolved": "https://registry.npmjs.org/@isaacs/nonrecursive-glob-match/-/nonrecursive-glob-match-1.1.0.tgz",
+      "integrity": "sha512-GPm/Dbvk5RLmhRnxXIa7nTpK0xtl4E0wj0MslsuNiJ1FIROU+2+9lgUC/dgF7Ey4QCWhfEsgxilMRMCdHPfDfw==",
       "dev": true,
       "license": "BlueOak-1.0.0"
     },
@@ -2449,17 +2449,17 @@
       }
     },
     "node_modules/minimatch": {
-      "version": "11.0.3",
-      "resolved": "https://registry.npmjs.org/minimatch/-/minimatch-11.0.3.tgz",
-      "integrity": "sha512-iny/40PEGkNJQ5/Pv6z3nm6FbRAby32GeZRjCUJk2WnNDbgPSTcdI+DDvLqsgBdD4cD5sMtMheqPPnehCCa8Nw==",
+      "version": "11.0.10",
+      "resolved": "https://registry.npmjs.org/minimatch/-/minimatch-11.0.10.tgz",
+      "integrity": "sha512-L3/cjhQ5E6lft0VCp/2mO3Ic74RnutKy3rz7iGwp/6w1hKcO262g2rbfacFyw6eBig5OdI0nu5PpuA0/WQs9Tw==",
       "dev": true,
       "license": "BlueOak-1.0.0",
       "dependencies": {
-        "@isaacs/nonrecursive-glob-match": "^1.0.3",
+        "@isaacs/nonrecursive-glob-match": "^1.1.0",
         "brace-expansion": "^5.0.12"
       },
       "engines": {
-        "node": "18 || 20 || >=22"
+        "node": "20 || >=22"
       },
       "funding": {
         "url": "https://github.com/sponsors/isaacs"
diff --git a/package.json b/package.json
index de3ed121..f66e466f 100644
--- a/package.json
+++ b/package.json
@@ -36,6 +36,6 @@
     "yaml": "^2.4.2"
   },
   "overrides": {
-    "minimatch": "11.0.3"
+    "minimatch": "11.0.10"
   }
 }
```

### stat

```powershell
git diff --numstat 78b663228a977c623943fb7466db5d30ac4ba6a3...a0b8f2729b27fc4df44a9fb9a1c576f60056b07b
```

Exit 0.

```text
8	8	package-lock.json
1	1	package.json
```

### ci

```powershell
git grep -n -E 'node-version|npm audit|npm run build' a0b8f2729b27fc4df44a9fb9a1c576f60056b07b -- .github/workflows
```

Exit 0.

```text
a0b8f2729b27fc4df44a9fb9a1c576f60056b07b:.github/workflows/ci.yml:30:          node-version: 24
a0b8f2729b27fc4df44a9fb9a1c576f60056b07b:.github/workflows/ci.yml:71:      - name: Verify dependencies (npm audit)
a0b8f2729b27fc4df44a9fb9a1c576f60056b07b:.github/workflows/ci.yml:181:        run: npm run build
```

### refs

```powershell
git grep -n -i minimatch a0b8f2729b27fc4df44a9fb9a1c576f60056b07b -- ':!docs/**' ':!*.md' ':!package-lock.json'
```

Exit 0.

```text
a0b8f2729b27fc4df44a9fb9a1c576f60056b07b:package.json:39:    "minimatch": "11.0.10"
```

### pr

```powershell
gh api repos/tanntran2000/Build-Settlement/pulls/115 --jq '{head:.head.sha,base:.base.sha,branch:.base.ref,state:.state}'
```

Exit 0.

```text
{"base":"78b663228a977c623943fb7466db5d30ac4ba6a3","branch":"main","head":"a0b8f2729b27fc4df44a9fb9a1c576f60056b07b","state":"open"}
```

### lock

```powershell
@'
import json, subprocess
def read(commit, path):
    return subprocess.check_output(['git','show',commit+':'+path])
for commit in ('78b663228a977c623943fb7466db5d30ac4ba6a3', 'a0b8f2729b27fc4df44a9fb9a1c576f60056b07b'):
    for path in ('package.json','package-lock.json'):
        blob=read(commit,path)
        print(commit[:7],path,'CR',blob.count(bytes([13])),'LF',blob.count(bytes([10])))
p=json.loads(read('a0b8f2729b27fc4df44a9fb9a1c576f60056b07b','package-lock.json'))['packages']
for name, info in p.items():
    for field in ('dependencies','devDependencies','optionalDependencies','peerDependencies'):
        for dep in ('minimatch','@isaacs/nonrecursive-glob-match'):
            if dep in info.get(field,{}):
                print('consumer', name, info.get('version'), field, dep, info[field][dep], 'dev',info.get('dev',False))
    if name.endswith(('/minimatch','/brace-expansion','/nonrecursive-glob-match')):
        print('installed', name, info['version'], 'dev',info.get('dev',False))
    if 'node_modules' not in name and 'version' in info:
        print('workspace', name or '.', 'runtime dependencies',info.get('dependencies',{}), 'optional',info.get('optionalDependencies',{}))
'@ | python -
```

Exit 0.

```text
78b6632 package.json CR 0 LF 41
78b6632 package-lock.json CR 0 LF 4137
a0b8f27 package.json CR 0 LF 41
a0b8f27 package-lock.json CR 0 LF 4137
workspace . runtime dependencies {} optional {}
consumer node_modules/@eslint/config-array 0.23.5 dependencies minimatch ^10.2.4 dev True
installed node_modules/@isaacs/nonrecursive-glob-match 1.1.0 dev True
consumer node_modules/@typescript-eslint/typescript-estree 8.71.2 dependencies minimatch ^10.2.2 dev True
installed node_modules/brace-expansion 5.0.12 dev True
consumer node_modules/eslint 10.12.0 dependencies minimatch ^10.2.5 dev True
consumer node_modules/minimatch 11.0.10 dependencies @isaacs/nonrecursive-glob-match ^1.1.0 dev True
installed node_modules/minimatch 11.0.10 dev True
workspace packages/content runtime dependencies {} optional {}
workspace packages/core runtime dependencies {} optional {}
workspace packages/persistence runtime dependencies {'@haven/core': '*'} optional {}
workspace packages/simulation runtime dependencies {'@haven/core': '*'} optional {}
workspace packages/ui runtime dependencies {'@haven/content': '*', '@haven/core': '*', '@haven/persistence': '*', '@haven/simulation': '*'} optional {}
```

### releases

```powershell
@'
import json, urllib.request
for name, versions in [('minimatch', ['11.0.3','11.0.7','11.0.8','11.0.9','11.0.10']),('@isaacs/nonrecursive-glob-match',['1.0.3','1.1.0'])]:
    source='https://registry.npmjs.org/'+name
    with urllib.request.urlopen(source, timeout=20) as resp:
        data=json.load(resp)
    print(source, 'current maintainers', [m['name'] for m in data['maintainers']])
    for version in versions:
        item=data['versions'][version]
        publisher=item.get('_npmUser') or {}
        print(version,data['time'][version], 'publisher',publisher.get('name'), 'trustedPublisher',publisher.get('trustedPublisher'), 'maintainers',[m['name'] for m in item.get('maintainers',[])], 'deprecated',item.get('deprecated'), 'attestations',bool(item['dist'].get('attestations')))
'@ | python -
```

Exit 0.

```text
https://registry.npmjs.org/minimatch current maintainers ['isaacs']
11.0.3 2026-10-28T20:00:34.713Z publisher isaacs trustedPublisher None maintainers ['isaacs'] deprecated None attestations False
11.0.7 2026-11-10T23:03:46.619Z publisher GitHub Actions trustedPublisher {'id': 'github', 'oidcConfigId': '0641b694-7c8b-47ba-9c97-7dc1897b9deb'} maintainers ['isaacs'] deprecated None attestations True
11.0.8 2026-11-11T09:50:19.549Z publisher GitHub Actions trustedPublisher {'id': 'github', 'oidcConfigId': '0641b694-7c8b-47ba-9c97-7dc1897b9deb'} maintainers ['isaacs'] deprecated None attestations True
11.0.9 2026-11-16T21:52:08.927Z publisher GitHub Actions trustedPublisher {'id': 'github', 'oidcConfigId': '0641b694-7c8b-47ba-9c97-7dc1897b9deb'} maintainers ['isaacs'] deprecated None attestations True
11.0.10 2026-11-30T19:39:15.988Z publisher GitHub Actions trustedPublisher {'id': 'github', 'oidcConfigId': '0641b694-7c8b-47ba-9c97-7dc1897b9deb'} maintainers ['isaacs'] deprecated None attestations True
https://registry.npmjs.org/@isaacs/nonrecursive-glob-match current maintainers ['isaacs']
1.0.3 2026-10-28T19:50:48.349Z publisher isaacs trustedPublisher None maintainers ['isaacs'] deprecated None attestations False
1.1.0 2026-11-05T21:38:25.286Z publisher isaacs trustedPublisher None maintainers ['isaacs'] deprecated None attestations False
```

### GHSA-cf2h-pxjq-68xw

```powershell
gh api advisories/GHSA-cf2h-pxjq-68xw --jq '{ghsa_id,withdrawn_at,published_at,severity,vulnerabilities:[.vulnerabilities[]|{package:.package.name,vulnerable_version_range,first_patched_version}]}'
```

Exit 0.

```text
{"ghsa_id":"GHSA-cf2h-pxjq-68xw","published_at":"2026-12-01T18:00:15Z","severity":"high","vulnerabilities":[{"first_patched_version":"11.0.7","package":"minimatch","vulnerable_version_range":"\u003e= 11.0.0, \u003c= 11.0.6"}],"withdrawn_at":null}
```

### GHSA-c859-jr93-m5j4

```powershell
gh api advisories/GHSA-c859-jr93-m5j4 --jq '{ghsa_id,withdrawn_at,published_at,severity,vulnerabilities:[.vulnerabilities[]|{package:.package.name,vulnerable_version_range,first_patched_version}]}'
```

Exit 0.

```text
{"ghsa_id":"GHSA-c859-jr93-m5j4","published_at":"2026-12-01T18:06:47Z","severity":"medium","vulnerabilities":[{"first_patched_version":"11.0.8","package":"minimatch","vulnerable_version_range":"\u003e= 7.4.0, \u003c= 11.0.7"}],"withdrawn_at":null}
```

### GHSA-hqmv-qgp3-jx75

```powershell
gh api advisories/GHSA-hqmv-qgp3-jx75 --jq '{ghsa_id,withdrawn_at,published_at,severity,vulnerabilities:[.vulnerabilities[]|{package:.package.name,vulnerable_version_range,first_patched_version}]}'
```

Exit 0.

```text
{"ghsa_id":"GHSA-hqmv-qgp3-jx75","published_at":"2026-12-01T18:05:29Z","severity":"medium","vulnerabilities":[{"first_patched_version":"11.0.8","package":"minimatch","vulnerable_version_range":"\u003e= 11.0.3, \u003c= 11.0.7"}],"withdrawn_at":null}
```

### minimatch

```powershell
npm.cmd view minimatch@11.0.10 dist.integrity dist.tarball dependencies optionalDependencies peerDependencies bundledDependencies engines --registry=https://registry.npmjs.org --json
```

Exit 0.

```text
{
  "dist.integrity": "sha512-L3/cjhQ5E6lft0VCp/2mO3Ic74RnutKy3rz7iGwp/6w1hKcO262g2rbfacFyw6eBig5OdI0nu5PpuA0/WQs9Tw==",
  "dist.tarball": "https://registry.npmjs.org/minimatch/-/minimatch-11.0.10.tgz",
  "dependencies": {
    "brace-expansion": "^5.0.12",
    "@isaacs/nonrecursive-glob-match": "^1.1.0"
  },
  "engines": {
    "node": "20 || >=22"
  }
}
```

### @isaacs/nonrecursive-glob-match

```powershell
npm.cmd view @isaacs/nonrecursive-glob-match@1.1.0 dist.integrity dist.tarball dependencies optionalDependencies peerDependencies bundledDependencies engines --registry=https://registry.npmjs.org --json
```

Exit 0.

```text
{
  "dist.integrity": "sha512-GPm/Dbvk5RLmhRnxXIa7nTpK0xtl4E0wj0MslsuNiJ1FIROU+2+9lgUC/dgF7Ey4QCWhfEsgxilMRMCdHPfDfw==",
  "dist.tarball": "https://registry.npmjs.org/@isaacs/nonrecursive-glob-match/-/nonrecursive-glob-match-1.1.0.tgz"
}
```

### tar

```powershell
@'
import base64, hashlib, json, subprocess, urllib.request
p=json.loads(subprocess.check_output(['git','show','a0b8f2729b27fc4df44a9fb9a1c576f60056b07b:package-lock.json']))['packages']
for name in ('minimatch','@isaacs/nonrecursive-glob-match'):
    lock=p['node_modules/'+name]
    with urllib.request.urlopen(lock['resolved'],timeout=20) as response:
        digest='sha512-'+base64.b64encode(hashlib.sha512(response.read()).digest()).decode()
        print(name,'final URL',response.geturl(),'matches lock integrity',digest==lock['integrity'])
'@ | python -
```

Exit 0.

```text
minimatch final URL https://registry.npmjs.org/minimatch/-/minimatch-11.0.10.tgz matches lock integrity True
@isaacs/nonrecursive-glob-match final URL https://registry.npmjs.org/@isaacs/nonrecursive-glob-match/-/nonrecursive-glob-match-1.1.0.tgz matches lock integrity True
```

### check

```powershell
git diff --check 78b663228a977c623943fb7466db5d30ac4ba6a3...a0b8f2729b27fc4df44a9fb9a1c576f60056b07b
```

Exit 0.

```text
(no output)
```
