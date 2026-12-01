VERDICT: PASS

# DEPS-01 independent review, round 1

Astra reviewed [PR #114](https://github.com/tanntran2000/Build-Settlement/pull/114) on 2026-12-01 at head `34db76e2e20773d311e8976fbf29a429a62159d4`, tree `2445212c0a56a456802535ad4970924eebe7891d`, against parent and main base `3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9`.

| Severity | Findings |
| --- | --- |
| P1 | None |
| P2 | None |
| P3 | None |

## Review evidence

1. **Diff and commit message.** The sole commit has the subject specified in the WP and an empty body. One hunk in `package-lock.json` changes `version`, `resolved`, and `integrity` in the `node_modules/cross-spawn` entry. Replacing those three values in the base blob reproduces the head blob byte for byte. Both have 4,137 LF characters and zero CR characters.
2. **Registry identity.** The locked URL matches the registry's official tarball URL. The SHA-512 integrity string in the lockfile matches both the output of `npm view` and the digest calculated directly from the downloaded tarball. [Published npm metadata](https://registry.npmjs.org/cross-spawn/7.1.2)
3. **Dependency closure.** ESLint 10.12.0 is the sole lockfile consumer. Its published and locked range `^7.0.6` accepts 7.1.2 (at least 7.0.6 and below 8.0.0). The locked child versions satisfy all three published ranges. `which` 2.0.2 satisfies `^2.0.1`, `path-key` 3.1.1 satisfies `^3.1.0`, and `shebang-command` 2.0.0 satisfies `^2.0.0`. The Node engine requirement also matches. No other lockfile entry needs an update. [ESLint manifest](https://registry.npmjs.org/eslint/10.12.0) · [cross-spawn manifest](https://registry.npmjs.org/cross-spawn/7.1.2)
4. **Advisory and release sequence.** GitHub reports critical severity and `withdrawn_at: null`. The affected 7.x range is `>= 7.0.0, < 7.1.0`, which includes 7.0.6. The first patched 7.x version is 7.1.0, and 7.1.2 carries the patch. After more than two years since 7.0.6, all three 7.1.x versions appeared within 9 hours 9 minutes on November 29 Bangkok time (November 28–29 UTC). Upstream identifies 7.1.1 as a separate Windows security fix and 7.1.2 as the fix for a Windows batch-file path regression introduced in 7.1.0. At review time the registry tagged 7.1.2 as `7x` and 8.0.0 as `latest`. [GitHub advisory](https://github.com/advisories/GHSA-ghv9-86vm-4v8m) · [Registry publication history](https://registry.npmjs.org/cross-spawn) · [7.1.0](https://github.com/moxystudio/node-cross-spawn/releases/tag/v7.1.0) · [7.1.1](https://github.com/moxystudio/node-cross-spawn/releases/tag/v7.1.1) · [7.1.2](https://github.com/moxystudio/node-cross-spawn/releases/tag/v7.1.2)
5. **LAW-01 and LAW-08.** The complete diff contains only the three approved substitutions. It introduces no CI change, audit exception, or other change outside the WP. This verdict covers the requested static review. Test, build, smoke and bundle evidence belongs to the Tester.

## Commands and outputs

The binding plan was read first (exit 0).

```powershell
git show 9f613354491e438ab95719c7acf8d8375b527f32:docs/superpowers/plans/2026-12-01-deps-01-cross-spawn.md
```

The plan authorizes only the three lockfile fields and specifies the commit message reproduced below.

```powershell
git show -s --format="%H%n%T%n%P%n%B" 34db76e2e20773d311e8976fbf29a429a62159d4
```

Exit 0.

```text
34db76e2e20773d311e8976fbf29a429a62159d4
2445212c0a56a456802535ad4970924eebe7891d
3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9
chore(deps): bump cross-spawn to 7.1.2 for GHSA-ghv9-86vm-4v8m
```

```powershell
gh api repos/tanntran2000/Build-Settlement/pulls/114 --jq '[.state,.head.sha,.base.ref,.base.sha,.changed_files,.additions,.deletions]'
```

Exit 0.

```text
["open","34db76e2e20773d311e8976fbf29a429a62159d4","main","3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9",1,3,3]
```

```powershell
git diff --no-ext-diff --no-textconv --full-index 3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9...34db76e2e20773d311e8976fbf29a429a62159d4
```

Exit 0.

```text
diff --git a/package-lock.json b/package-lock.json
index a15436be23b23df81e93c1ade6397766951360e9..7e88b3a73c8048de42d29dadaf5dc9cb4f53ce17 100644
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
```

```powershell
git diff --check 3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9...34db76e2e20773d311e8976fbf29a429a62159d4
```

Exit 0.

```text
(no output)
```

```powershell
@'
import json, subprocess
def blob(sha):
    return subprocess.check_output(["git", "show", sha + ":package-lock.json"])
base = blob("3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9")
head = blob("34db76e2e20773d311e8976fbf29a429a62159d4")
key = "node_modules/cross-spawn"
packages = json.loads(head)["packages"]
before, after = json.loads(base)["packages"][key], packages[key]
start = base.index(b'"node_modules/cross-spawn": {')
end = base.index(b'"dev":', start)
part = base[start:end]
for field in ("version", "resolved", "integrity"):
    part = part.replace(json.dumps(before[field]).encode(), json.dumps(after[field]).encode())
print("Three field substitutions reproduce head:", base[:start] + part + base[end:] == head)
for label, data in [("base", base), ("head", head)]:
    print(label, "bytes", len(data), "LF", data.count(b"\n"), "CR", data.count(b"\r"))
for name, required in after["dependencies"].items():
    print(name, required, packages["node_modules/" + name]["version"])
for name, pkg in packages.items():
    for kind in ("dependencies", "devDependencies", "optionalDependencies", "peerDependencies"):
        if "cross-spawn" in pkg.get(kind, {}):
            print("consumer", name, pkg["version"], kind, pkg[kind]["cross-spawn"])
print("dev", after["dev"], "engines", after["engines"])
'@ | python -
```

Exit 0.

```text
Three field substitutions reproduce head: True
base bytes 137235 LF 4137 CR 0
head bytes 137235 LF 4137 CR 0
path-key ^3.1.0 3.1.1
shebang-command ^2.0.0 2.0.0
which ^2.0.1 2.0.2
consumer node_modules/eslint 10.12.0 dependencies ^7.0.6
dev True engines {'node': '>= 8'}
```

```powershell
npm view cross-spawn@7.1.2 dist.integrity --registry=https://registry.npmjs.org
```

Exit 0.

```text
sha512-8BPK2r+sKWC8sDinRwLwrFMq2lXTBBwzYYEB9LiCznfMurOi4FOvQflq3XOLGG+HPdMSVpe+k/s96+AtDEOgPg==
```

```powershell
@'
import base64, hashlib, json, urllib.request
def get(url):
    with urllib.request.urlopen(url) as r: return r.read()
registry = "https://registry.npmjs.org/"
p = json.loads(get(registry + "cross-spawn"))
v = p["versions"]["7.1.2"]
print("dist-tags", p["dist-tags"])
for ver in ("7.0.6", "7.1.0", "7.1.1", "7.1.2"):
    print(ver, p["time"][ver], "deprecated", p["versions"][ver].get("deprecated"))
print("dependencies", v["dependencies"], "engines", v["engines"])
print("tarball", v["dist"]["tarball"])
print("tarball SHA-512", "sha512-" + base64.b64encode(hashlib.sha512(get(v["dist"]["tarball"])).digest()).decode())
eslint = json.loads(get(registry + "eslint/10.12.0"))
print("eslint 10.12.0 cross-spawn dependency", eslint["dependencies"]["cross-spawn"])
'@ | python -
```

Exit 0.

```text
dist-tags {'7x': '7.1.2', 'latest': '8.0.0', '6x': '6.0.10'}
7.0.6 2024-11-18T13:59:52.129Z deprecated None
7.1.0 2026-11-28T18:48:48.179Z deprecated None
7.1.1 2026-11-28T23:09:49.985Z deprecated None
7.1.2 2026-11-29T03:57:00.653Z deprecated None
dependencies {'which': '^2.0.1', 'path-key': '^3.1.0', 'shebang-command': '^2.0.0'} engines {'node': '>= 8'}
tarball https://registry.npmjs.org/cross-spawn/-/cross-spawn-7.1.2.tgz
tarball SHA-512 sha512-8BPK2r+sKWC8sDinRwLwrFMq2lXTBBwzYYEB9LiCznfMurOi4FOvQflq3XOLGG+HPdMSVpe+k/s96+AtDEOgPg==
eslint 10.12.0 cross-spawn dependency ^7.0.6
```

```powershell
gh api advisories/GHSA-ghv9-86vm-4v8m --jq '{ghsa_id,published_at,withdrawn_at,severity,vulnerabilities}'
```

Exit 0.

```text
{"ghsa_id":"GHSA-ghv9-86vm-4v8m","published_at":"2026-12-01T02:58:48Z","severity":"critical","vulnerabilities":[{"first_patched_version":"7.1.0","package":{"ecosystem":"npm","name":"cross-spawn"},"vulnerable_functions":[],"vulnerable_version_range":"\u003e= 7.0.0, \u003c 7.1.0"},{"first_patched_version":"6.0.7","package":{"ecosystem":"npm","name":"cross-spawn"},"vulnerable_functions":[],"vulnerable_version_range":"\u003c 6.0.7"}],"withdrawn_at":null}
```

Upstream release records were retrieved with `GET https://api.github.com/repos/moxystudio/node-cross-spawn/releases/tags/{tag}` (exit 0). Selected output follows.

```text
v7.1.0  This release fixes two vulnerabilities that affect Windows only:
v7.1.1  This release fixes a command injection vulnerability that affects Windows only (GHSA-w3gc-668g-rf8f, high).
v7.1.2  Batch files found in `PATH` see their own directory again
```
