VERDICT: FAIL

# Independent review of Dependabot PR #122, round 1

Astra · 2026-12-06 · [PR #122](https://github.com/tanntran2000/Build-Settlement/pull/122) · author `app/dependabot` · branch `dependabot/npm_and_yarn/npm-minor-patch-d16be87d59`

| Git object | Commit | Tree |
| --- | --- | --- |
| Reviewed head | `3ea70509d04bb6b667bf7a6f7c5905cb1d368deb` | `9a08fac85df3c9399a074b491e25e03476c66f2e` |
| Parent and PR base, main | `73694fdae8c08db7e19f4148131d658c7b248ebb` | `c21a22858274a0c57945e209d23f0ff1652fa6e0` |
| Required CI checkout, synthetic PR merge | `58b631ac30bd908dfd9ca90131d98d062676e98d` | `9a08fac85df3c9399a074b491e25e03476c66f2e` |

Owner decisions in order, verbatim: “Dependabot trước rồi tới R-032”, “b đi”, “Duyệt G1”, “Duyệt #122”. The last decision authorizes review of this PR. [DEPS-03, D5 and known issue](https://github.com/tanntran2000/Build-Settlement/blob/1bc55d6efea3a79e5506627a9d92f027b370f9d1/docs/superpowers/plans/2026-12-05-deps-03-dependabot.md#L21-L22)

## P1 — Hold for the owner on the failed-check explanation

The requested missing-secret-only finding is contradicted by run 47545018415. At 16:57:56 UTC the OAuth input and bot allowlist were both empty. At 16:57:58 UTC the action identified Dependabot as a bot, explicitly refused that actor and exited 1. Credential authentication was never reached. Supplying a credential alone would leave the observed refusal in place. The workflow calls the action at `.github/workflows/claude-code-review.yml:36` and references the Actions secret at line 38. [Failed job log](https://github.com/tanntran2000/Build-Settlement/actions/runs/47545018415/job/145751608146) · [Workflow at reviewed head](https://github.com/tanntran2000/Build-Settlement/blob/3ea70509d04bb6b667bf7a6f7c5905cb1d368deb/.github/workflows/claude-code-review.yml#L36-L43)

D5 sends a failure to the owner. The WP anticipates a red non-required check and gives a different cause. Record the bot rejection and empty credential separately and refer that discrepancy to Tân before G5. This hold concerns the round-1 evidence. The dependency diff passed scope and compatibility review, and the required job succeeded. There is no package or workflow edit requested in #122. The Tester's local gates, full smoke, bundle comparison and Git evidence remain outstanding for G5. [Standing decision](https://github.com/tanntran2000/Build-Settlement/blob/1bc55d6efea3a79e5506627a9d92f027b370f9d1/docs/superpowers/plans/2026-12-05-deps-03-dependabot.md#L21-L22)

## P2 — No dependency correction identified

## P3 — Scope and the six direct updates

The diff contains three files, 1,047 insertions and 1,743 deletions. The manifests change only six existing devDependency values. Workspace definitions, root/UI scripts, engines, overrides, CI, tests and application sources have identical contents across the two trees. Three direct updates are patches and three are minors when comparing resolved versions. The existing `.github/dependabot.yml:14–20` groups minor/patch updates and ignores direct semver majors. The separately discussed devalue major is selected by Svelte. LAW-01, LAW-08 and D5 scope pass. [Three-file diff](https://github.com/tanntran2000/Build-Settlement/pull/122/files) · [Dependabot config](https://github.com/tanntran2000/Build-Settlement/blob/73694fdae8c08db7e19f4148131d658c7b248ebb/.github/dependabot.yml#L14-L20)

| Dependency and manifest location | Declaration, base → head | Upstream change and Haven exposure |
| --- | --- | --- |
| @playwright/test · `package.json:28` | `^1.63.0 → ^1.65.1` (minor) | 1.64 forwards device screen dimensions and changes hidden-iframe visibility. Haven spreads Desktop Chrome at `playwright.config.ts:18`, so screen-dependent queries can change. 1.65 follows TS class-field initialization settings, waits for actionable elements to leave inert subtrees, and changes accessible names for unrendered text. Role/name locators in the smoke exercise this. 1.65.1 fixes decorated static fields and ships Chromium 159.0.8154.6. CI uses Node 24, installs revision 1255 with `npx playwright install --with-deps chromium` at `.github/workflows/ci.yml:184`, then runs the suite. [1.64 notes](https://github.com/microsoft/playwright/releases/tag/v1.64.0) · [1.65 notes](https://github.com/microsoft/playwright/releases/tag/v1.65.0) · [1.65.1](https://github.com/microsoft/playwright/releases/tag/v1.65.1) |
| @types/node · `package.json:29` | `^26.6.3 → ^26.6.11` (patch) | Declaration updates include assertion-message signatures, readable stream types for styleText, and a failed count in Node test summaries. They can change TypeScript diagnostics. Runtime Node is selected independently by CI. The unchanged workspace typecheck passed. [DefinitelyTyped history](https://github.com/DefinitelyTyped/DefinitelyTyped/commits/HEAD/types/node/) · [Version-by-version declaration changes](https://since.dev/packages/npm/%40types/node) |
| eslint-plugin-svelte · `package.json:32` | `3.23.1 → 3.24.1` (minor) | Navigation tracking, prop-use detection, ESLint 10 compatibility, event-prefix exemptions and derived autofixes change. Haven loads the base config and six core error rules, with no autofix in its lint gate. Parser effects are discussed below. [3.24.0](https://github.com/sveltejs/eslint-plugin-svelte/releases/tag/eslint-plugin-svelte%403.24.0) · [3.24.1](https://github.com/sveltejs/eslint-plugin-svelte/releases/tag/eslint-plugin-svelte%403.24.1) |
| svelte-check · `package.json:33` | `^4.7.6 → ^4.7.8` (patch) | 4.7.7 corrects include defaults, symlinked Svelte imports, script/style detection, CSS diagnostics and failure reporting. Most 4.7.8 changes concern tsgo and incremental mode. Haven runs `svelte-check --tsconfig ./tsconfig.json` at `packages/ui/package.json:11`. CI reported zero Svelte errors and warnings. [4.7.7](https://github.com/sveltejs/language-tools/releases/tag/svelte-check%404.7.7) · [4.7.8](https://github.com/sveltejs/language-tools/releases/tag/svelte-check%404.7.8) |
| svelte · `packages/ui/package.json:21` | `^5.0.0 → ^5.59.2` (locked `5.57.1 → 5.59.2`, minor) | 5.58 adds dev metadata and changes AST lifetime, effect ordering and batch handling. 5.58.1 changes listener propagation and file-input reset behavior. Its experimental async mode now requires getAbortSignal before await. No matching call or mode configuration was found. 5.59 adds an opt-in custom renderer. 5.59.2 changes derived/batch scheduling, zero-duration transitions, mixed-outro list removal, deferred await error handling and CSS output. Those can affect mounted UI and generated bytes. [Pinned Svelte changelog](https://github.com/sveltejs/svelte/blob/svelte%405.59.2/packages/svelte/CHANGELOG.md) |
| vite · `packages/ui/package.json:22` | `6.4.5 → 6.4.6` (patch) | Escapes IDs in resolver-generated virtual modules. The critical upstream advisory concerns explicitly network-exposed dev servers. Both previous resolutions (6.4.5 and 8.3.4) fall in affected ranges, and the sole new resolution is patched. Haven config sets a port, with no host override. [Vite advisory](https://github.com/vitejs/vite/security/advisories/GHSA-p4f5-76q4-ffq7) · [6.4.6 release](https://github.com/vitejs/vite/releases/tag/v6.4.6) |

## P3 — Lockfile accounting and compatibility

The two complete v3 lockfile objects contain 270 and 237 package keys. There are **28 added, 61 removed and 13 changed**. The 13 comprise 11 external records plus the root key `""` and `packages/ui`, whose only changed field is `devDependencies`. The other 196 keys compare equal. All other top-level lockfile fields compare equal. Every external record in the head (226 of 226) resolves under `https://registry.npmjs.org/` and has a SHA-512 SRI value. Local records comprise five unchanged `node_modules/@haven/*` links (content, core, persistence, simulation, ui), their five workspace manifest records and the root. These local records have no tarball integrity field.

- **Hoisting and Vitest.** Twenty-seven entries (esbuild 0.25.12 and its 26 optional platform binaries) moved from `packages/ui/node_modules` to the root with identical records, including their integrities. Vite 6.4.5 moved from UI and became 6.4.6. The nested `node_modules/vitest/node_modules/vite@8.3.4` disappeared along with its Rolldown, Oxc types and Lightning CSS chain. The separate `cssesc` removal comes from the selector parser. The unchanged `node_modules/vitest@4.1.12` declares Vite `^6.0.0 || ^7.0.0 || ^8.0.0` in both dependencies and peers. The Svelte plugin 5.1.1 requires `^6.0.0`. Hoisted 6.4.6 satisfies both. Vitest's version-4 migration guide sets a Vite 6 minimum. `vitest.config.ts:3` only selects test paths. `packages/ui/vite.config.ts:4` uses the Svelte plugin, build constants and port, and `packages/ui/svelte.config.js:4` uses vitePreprocess. No config references a Vite 7/8-only option, Rolldown or Lightning CSS. Supported for this repo, with 3,719 passing tests on the reviewed tree. [Vitest v4 migration guide](https://v4.vitest.dev/guide/migration) · [Vitest config](https://github.com/tanntran2000/Build-Settlement/blob/3ea70509d04bb6b667bf7a6f7c5905cb1d368deb/vitest.config.ts)
- **Install scripts.** The only head records with `hasInstallScript: true` are `node_modules/esbuild@0.25.12` and `node_modules/fsevents@2.3.3`. Both existed on main at the same version and integrity. npm ci printed an allowScripts warning naming the existing esbuild postinstall, then succeeded. [Required run](https://github.com/tanntran2000/Build-Settlement/actions/runs/47545018362/job/145751608057)
- **devalue 5.9.4 → 6.0.4.** Svelte explicitly requests `^6.0.4`. Version 6 changes the custom uneval replacer API to use a tagged template. The initial Node 22.17 floor was lowered to 18 in 6.0.3. Haven mounts its DOM app at `packages/ui/src/main.ts:21` and its portable save paths call JSON directly at `packages/persistence/src/character-life-save.ts:20` and `world-session-save.ts:52`. No Haven package imports devalue or calls hydratable. A test does compile a real panel for server render at `packages/ui/src/__tests__/mansion-review-r3.test.ts:16`; all three cases passed. No consumer of the breaking custom serialization API was found in the app, save format or test. [devalue changelog](https://github.com/sveltejs/devalue/blob/v6.0.4/CHANGELOG.md) · [Svelte integration](https://github.com/sveltejs/svelte/pull/18857)
- **Lint diagnostics can change.** `eslint.config.mjs:33` adopts flat/base, with the parser and six core rules configured for Svelte files. The parser 1.9.0 → 1.13.0 changes directive parsing, binding setter types, CSS parsing and error locations. postcss-selector-parser 7.1.6 → 7.2.1 changes selector escapes, whitespace and the case-sensitive attribute flag, internalizes cssesc, and reverts the 7.2.0 double-escaping regression. These changes can affect the syntax tree or diagnostics even with identical rules. esrap 2.4.0 → 2.4.2 is Svelte's code printer: fixes to parentheses, TypeScript output and source maps affect compiler output and mapped locations. The unchanged `eslint . --max-warnings=0` passed for this tree. The log records the result on the current sources. [Parser changelog](https://github.com/sveltejs/svelte-eslint-parser/blob/v1.13.0/CHANGELOG.md) · [Selector parser changelog](https://raw.githubusercontent.com/postcss/postcss-selector-parser/main/CHANGELOG.md) · [esrap changelog](https://github.com/sveltejs/esrap/blob/v2.4.2/CHANGELOG.md)

### Complete external-key inventory

Added entries, with the literal head keys and locked versions:

```text
node_modules/@esbuild/aix-ppc64 0.25.12
node_modules/@esbuild/android-arm 0.25.12
node_modules/@esbuild/android-arm64 0.25.12
node_modules/@esbuild/android-x64 0.25.12
node_modules/@esbuild/darwin-arm64 0.25.12
node_modules/@esbuild/darwin-x64 0.25.12
node_modules/@esbuild/freebsd-arm64 0.25.12
node_modules/@esbuild/freebsd-x64 0.25.12
node_modules/@esbuild/linux-arm 0.25.12
node_modules/@esbuild/linux-arm64 0.25.12
node_modules/@esbuild/linux-ia32 0.25.12
node_modules/@esbuild/linux-loong64 0.25.12
node_modules/@esbuild/linux-mips64el 0.25.12
node_modules/@esbuild/linux-ppc64 0.25.12
node_modules/@esbuild/linux-riscv64 0.25.12
node_modules/@esbuild/linux-s390x 0.25.12
node_modules/@esbuild/linux-x64 0.25.12
node_modules/@esbuild/netbsd-arm64 0.25.12
node_modules/@esbuild/netbsd-x64 0.25.12
node_modules/@esbuild/openbsd-arm64 0.25.12
node_modules/@esbuild/openbsd-x64 0.25.12
node_modules/@esbuild/openharmony-arm64 0.25.12
node_modules/@esbuild/sunos-x64 0.25.12
node_modules/@esbuild/win32-arm64 0.25.12
node_modules/@esbuild/win32-ia32 0.25.12
node_modules/@esbuild/win32-x64 0.25.12
node_modules/esbuild 0.25.12
node_modules/vite 6.4.6
```

Removed entries, with the literal base keys and locked versions:

```text
node_modules/@oxc-project/types 0.154.0
node_modules/@rolldown/binding-android-arm-eabi 1.2.14
node_modules/@rolldown/binding-android-arm64 1.2.14
node_modules/@rolldown/binding-darwin-arm64 1.2.14
node_modules/@rolldown/binding-darwin-x64 1.2.14
node_modules/@rolldown/binding-freebsd-x64 1.2.14
node_modules/@rolldown/binding-linux-arm-gnueabihf 1.2.14
node_modules/@rolldown/binding-linux-arm64-gnu 1.2.14
node_modules/@rolldown/binding-linux-arm64-musl 1.2.14
node_modules/@rolldown/binding-linux-ppc64-gnu 1.2.14
node_modules/@rolldown/binding-linux-s390x-gnu 1.2.14
node_modules/@rolldown/binding-linux-x64-gnu 1.2.14
node_modules/@rolldown/binding-linux-x64-musl 1.2.14
node_modules/@rolldown/binding-openharmony-arm64 1.2.14
node_modules/@rolldown/binding-win32-arm64-msvc 1.2.14
node_modules/@rolldown/binding-win32-x64-msvc 1.2.14
node_modules/@rolldown/pluginutils 1.0.1
node_modules/cssesc 3.0.0
node_modules/detect-libc 2.1.2
node_modules/lightningcss 1.33.0
node_modules/lightningcss-android-arm64 1.33.0
node_modules/lightningcss-darwin-arm64 1.33.0
node_modules/lightningcss-darwin-x64 1.33.0
node_modules/lightningcss-freebsd-x64 1.33.0
node_modules/lightningcss-linux-arm-gnueabihf 1.33.0
node_modules/lightningcss-linux-arm64-gnu 1.33.0
node_modules/lightningcss-linux-arm64-musl 1.33.0
node_modules/lightningcss-linux-x64-gnu 1.33.0
node_modules/lightningcss-linux-x64-musl 1.33.0
node_modules/lightningcss-win32-arm64-msvc 1.33.0
node_modules/lightningcss-win32-x64-msvc 1.33.0
node_modules/rolldown 1.2.14
node_modules/vitest/node_modules/vite 8.3.4
packages/ui/node_modules/@esbuild/aix-ppc64 0.25.12
packages/ui/node_modules/@esbuild/android-arm 0.25.12
packages/ui/node_modules/@esbuild/android-arm64 0.25.12
packages/ui/node_modules/@esbuild/android-x64 0.25.12
packages/ui/node_modules/@esbuild/darwin-arm64 0.25.12
packages/ui/node_modules/@esbuild/darwin-x64 0.25.12
packages/ui/node_modules/@esbuild/freebsd-arm64 0.25.12
packages/ui/node_modules/@esbuild/freebsd-x64 0.25.12
packages/ui/node_modules/@esbuild/linux-arm 0.25.12
packages/ui/node_modules/@esbuild/linux-arm64 0.25.12
packages/ui/node_modules/@esbuild/linux-ia32 0.25.12
packages/ui/node_modules/@esbuild/linux-loong64 0.25.12
packages/ui/node_modules/@esbuild/linux-mips64el 0.25.12
packages/ui/node_modules/@esbuild/linux-ppc64 0.25.12
packages/ui/node_modules/@esbuild/linux-riscv64 0.25.12
packages/ui/node_modules/@esbuild/linux-s390x 0.25.12
packages/ui/node_modules/@esbuild/linux-x64 0.25.12
packages/ui/node_modules/@esbuild/netbsd-arm64 0.25.12
packages/ui/node_modules/@esbuild/netbsd-x64 0.25.12
packages/ui/node_modules/@esbuild/openbsd-arm64 0.25.12
packages/ui/node_modules/@esbuild/openbsd-x64 0.25.12
packages/ui/node_modules/@esbuild/openharmony-arm64 0.25.12
packages/ui/node_modules/@esbuild/sunos-x64 0.25.12
packages/ui/node_modules/@esbuild/win32-arm64 0.25.12
packages/ui/node_modules/@esbuild/win32-ia32 0.25.12
packages/ui/node_modules/@esbuild/win32-x64 0.25.12
packages/ui/node_modules/esbuild 0.25.12
packages/ui/node_modules/vite 6.4.5
```

Changed external entries, with the literal keys and both versions:

```text
node_modules/@playwright/test 1.63.0 → 1.65.1
node_modules/@types/node 26.6.3 → 26.6.11
node_modules/devalue 5.9.4 → 6.0.4
node_modules/eslint-plugin-svelte 3.23.1 → 3.24.1
node_modules/esrap 2.4.0 → 2.4.2
node_modules/playwright 1.63.0 → 1.65.1
node_modules/playwright-core 1.63.0 → 1.65.1
node_modules/postcss-selector-parser 7.1.6 → 7.2.1
node_modules/svelte 5.57.1 → 5.59.2
node_modules/svelte-check 4.7.6 → 4.7.8
node_modules/svelte-eslint-parser 1.9.0 → 1.13.0
```

## P3 — Required CI and first-download evidence

Both Actions runs report PR head `3ea70509d04bb6b667bf7a6f7c5905cb1d368deb`, attempt 1. The required run succeeded. Its checkout tree equals the reviewed head tree. The first npm audit attempt returned a valid report with zero vulnerabilities at every severity (236 dependencies in the audit metadata). Vitest passed **3,719/3,719 tests in 179/179 files**. Chromium passed **473/473 smoke tests** with retries disabled, including first-download test #155. The lint, strict typecheck and production build steps also succeeded. The separate local architecture gates required by §6 are the Tester's responsibility. [Required quality-gate log](https://github.com/tanntran2000/Build-Settlement/actions/runs/47545018362/job/145751608057)

The budget is strictly **less than 200,000 bytes**. `tests/e2e/first-download.spec.ts:15` collects module scripts, preloads and stylesheets from the built entry HTML and gzips each file separately. The assertions start at line 48. Production CI printed entry JS at **186.96 kB gzip** and entry CSS at **6.67 kB gzip**, rounded. Svelte's shipped runtime, compiled components and emitted CSS are the likely sources of a byte delta. Removing Vitest's nested build tools does not itself subtract their installed size from a player's download. The Tester should compare the exact initial byte sum and eager file list on main and head, and track lazy panel chunks separately. CI verified the ceiling; the signed byte difference still needs the two-build comparison. [Budget test](https://github.com/tanntran2000/Build-Settlement/blob/3ea70509d04bb6b667bf7a6f7c5905cb1d368deb/tests/e2e/first-download.spec.ts#L15-L58) · [Build and smoke log](https://github.com/tanntran2000/Build-Settlement/actions/runs/47545018362/job/145751608057)

## Commands and method

Read-only repository and GitHub commands are listed below with their shell exit codes. The lock comparison parsed stdout from the two complete `git show` reads in memory. No checkout, install, build, test or project script was run by the reviewer. The release references above were read as public web sources. The requested local draft is the review output.

```text
git fetch origin  [0]
git show 1bc55d6efea3a79e5506627a9d92f027b370f9d1:docs/superpowers/plans/2026-12-05-deps-03-dependabot.md  [0]
git diff --stat 73694fdae8c08db7e19f4148131d658c7b248ebb 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb  [0]
git diff 73694fdae8c08db7e19f4148131d658c7b248ebb 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb -- package.json packages/ui/package.json  [0]
git show 73694fdae8c08db7e19f4148131d658c7b248ebb:.github/dependabot.yml  [0]
git show -s --format="%H %T %P" 73694fdae8c08db7e19f4148131d658c7b248ebb 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb  [0]
git show 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb:.github/workflows/ci.yml  [0]
git show 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb:tests/e2e/first-download.spec.ts  [0]
git grep -n -i vite 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb -- '*.config.*' 'vitest*'  [0]
gh pr checks 122 --repo tanntran2000/Build-Settlement  [1]
gh pr view 122 --repo tanntran2000/Build-Settlement --json title,author,headRefName,headRefOid,baseRefName,baseRefOid,body,url,state  [0]
git show 73694fdae8c08db7e19f4148131d658c7b248ebb:package-lock.json  [0]
git show 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb:package-lock.json  [0]
gh run view 47545018362 --repo tanntran2000/Build-Settlement --log  [0]
gh run view 47545018415 --repo tanntran2000/Build-Settlement --log  [0]
git show 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb:eslint.config.js  [1]
git show 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb:vitest.config.ts  [0]
git show 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb:packages/ui/vite.config.ts  [0]
git show 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb:packages/ui/src/main.ts  [0]
git show 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb:playwright.config.ts  [0]
git grep -n -E 'devalue|svelte/server|@sveltejs/kit|hydrate\(' 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb -- packages ':!**/package-lock.json' tests/e2e '*.config.*'  [0]
git grep -n -E 'eslint-plugin-svelte|svelte-eslint-parser' 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb -- '*eslint*'  [0]
git grep -n -E 'devalue|hydratable|svelte/server|svelte/compiler|\$app/server' 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb -- packages ':!**/*.md'  [0]
git show 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb:packages/ui/src/__tests__/mansion-review-r3.test.ts  [0]
git grep -n -E 'claude-code-action|allowed_bots|claude_code_oauth_token|anthropic_api_key' 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb -- .github/workflows  [0]
git show 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb:packages/ui/package.json  [0]
git grep -n -E 'JSON\.(parse|stringify)' 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb -- 'packages/persistence/src/*' ':!*.test.ts'  [0]
git grep -n -E 'svelte-check|npm run lint|playwright install|run: npm test|run: npm run test:smoke|node-version:' 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb -- .github/workflows/ci.yml package.json packages/ui/package.json  [0]
gh api --method GET repos/tanntran2000/Build-Settlement/actions/runs/47545018362 --jq '{event,head_sha,conclusion,run_attempt}'  [0]
gh api --method GET repos/tanntran2000/Build-Settlement/actions/runs/47545018415 --jq '{event,head_sha,conclusion,run_attempt}'  [0]
git show 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb:eslint.config.mjs  [0]
git grep -n -E 'getAbortSignal|experimental\.async|createRenderer|--update-snapshots|frameLocator\(' 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb -- packages tests playwright.config.ts package.json  [1]
git grep -n -E 'vite|rolldown|lightningcss|esbuild' 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb -- '*.config.*' 'vitest*'  [0]
git diff --check 73694fdae8c08db7e19f4148131d658c7b248ebb 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb  [0]
git show 3ea70509d04bb6b667bf7a6f7c5905cb1d368deb:package.json  [0]
gh api --method GET repos/tanntran2000/Build-Settlement/git/commits/58b631ac30bd908dfd9ca90131d98d062676e98d --jq '.tree.sha'  [0]
```

`gh pr checks` exited 1 because one of the two checks failed. The exit-1 `git show` lookup used the wrong ESLint filename; `git grep` located `eslint.config.mjs` and the subsequent object read succeeded. The exit-1 feature grep returned no matches.
