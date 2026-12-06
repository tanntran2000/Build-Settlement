Bumps the npm-minor-patch group with 6 updates:

| Package | From | To |
| --- | --- | --- |
| [@playwright/test](https://github.com/microsoft/playwright) | `1.63.0` | `1.65.1` |
| [@types/node](https://github.com/DefinitelyTyped/DefinitelyTyped/tree/HEAD/types/node) | `26.6.3` | `26.6.11` |
| [eslint-plugin-svelte](https://github.com/sveltejs/eslint-plugin-svelte/tree/HEAD/packages/eslint-plugin-svelte) | `3.23.1` | `3.24.1` |
| [svelte-check](https://github.com/sveltejs/language-tools) | `4.7.6` | `4.7.8` |
| [svelte](https://github.com/sveltejs/svelte/tree/HEAD/packages/svelte) | `5.57.1` | `5.59.2` |
| [vite](https://github.com/vitejs/vite/tree/HEAD/packages/vite) | `6.4.5` | `6.4.6` |

Updates `@playwright/test` from 1.63.0 to 1.65.1
<details>
<summary>Release notes</summary>
<p><em>Sourced from <a href="https://github.com/microsoft/playwright/releases">@​playwright/test's releases</a>.</em></p>
<blockquote>
<h2>v1.65.1</h2>
<h3>Bug Fixes</h3>
<ul>
<li><a href="https://redirect.github.com/microsoft/playwright/issues/43936">#43936</a> [Regression]: decorated class with a static field fails to load in 1.65 (&quot;_initClass is not a function&quot;) with useDefineForClassFields: false</li>
<li><a href="https://redirect.github.com/microsoft/playwright/issues/43934">#43934</a> [Bug]: Test locations are one column off under Bun 1.4.4+</li>
</ul>
<h3>Browser Versions</h3>
<ul>
<li>Chromium 159.0.8154.6</li>
<li>Mozilla Firefox 159.0</li>
<li>WebKit 27.2</li>
</ul>
<h2>v1.65.0</h2>
<h2>🥟 Run tests with Bun</h2>
<p>The test runner now runs under <a href="https://bun.com">Bun</a>. Bun transpiles your TypeScript test files itself, so Playwright does not use Babel or its compilation cache. Pass the <code>--bun</code> flag, because without it <code>bunx playwright test</code> runs on Node.js:</p>
<pre lang="bash"><code>bunx --bun playwright test
</code></pre>
<p>Our CI runs the test runner tests under Bun 1.4.3 on Linux. Some features work differently under Bun:</p>
<ul>
<li>There is no watch mode. UI mode does not run tests again when files change, and <code>--only-changed</code> does not follow imports.</li>
<li>Bun loads modules itself, so <code>--tsconfig</code> and the JSX options in <code>tsconfig.json</code> have no effect, and custom ESM loaders are not supported.</li>
<li>Stack traces do not include async frames, and API names do not include the class name: <code>click</code> instead of <code>locator.click</code>. This changes some step locations, step titles and error messages.</li>
<li>Console output of a test does not get into the trace and UI mode.</li>
</ul>
<h2>🚨 Reports with only failures</h2>
<p>New <a href="https://playwright.dev/docs/test-reporters#failures-reporter"><code>failures</code></a> reporter prints failures and successful retries as they occur, followed by a summary, without progress output.</p>
<p>New <code>onlyFailures</code> option of the HTML, JSON and JUnit reporters <a href="https://playwright.dev/docs/test-reporters#report-only-failures">keeps only</a> tests with unexpected outcomes, flaky tests and interrupted tests:</p>
<pre lang="js"><code>// playwright.config.ts
import { defineConfig } from '@playwright/test';
<p>export default defineConfig({
reporter: [
['failures'],
['html', { onlyFailures: true }],
],
});
</code></pre></p>
<h2>🎯 Test runner</h2>
<ul>
<li>New built-in <code>-exclusive-</code> <a href="https://playwright.dev/docs/test-parallel#test-locks">test lock</a> runs a test only when no other tests are running. All other tests continue to run in parallel with each other:</li>
</ul>
<!-- raw HTML omitted -->
</blockquote>
<p>... (truncated)</p>
</details>
<details>
<summary>Commits</summary>
<ul>
<li><a href="https://github.com/microsoft/playwright/commit/bbd948344ea9a60bf1e6f125c02ca99b2b51593b"><code>bbd9483</code></a> chore: mark v1.65.1</li>
<li><a href="https://github.com/microsoft/playwright/commit/cb1c1d0e6bcd407d0c8b189ad828f560cb485476"><code>cb1c1d0</code></a> cherry-pick(<a href="https://redirect.github.com/microsoft/playwright/issues/44051">#44051</a>): test: do not depend on outline shorthand serialization o...</li>
<li><a href="https://github.com/microsoft/playwright/commit/54575dd8bafcf403382d645c75e572683e697679"><code>54575dd</code></a> cherry-pick(<a href="https://redirect.github.com/microsoft/playwright/issues/44098">#44098</a>): browser(chromium): roll to r1255, v159.0.8154.6</li>
<li><a href="https://github.com/microsoft/playwright/commit/661223866445cb09ff856785ff2d0233beab8950"><code>6612238</code></a> cherry-pick(<a href="https://redirect.github.com/microsoft/playwright/issues/44077">#44077</a>): devops: add publish_manual.yml workflow for patch releases</li>
<li><a href="https://github.com/microsoft/playwright/commit/31cf0236d4af5b4f96291dd0d5d82866c3bad78a"><code>31cf023</code></a> cherry-pick(<a href="https://redirect.github.com/microsoft/playwright/issues/44009">#44009</a>): devops: move the npm dist-tag in the publish workflow</li>
<li><a href="https://github.com/microsoft/playwright/commit/8a25cfb1d405f1f060bb27a170108aa16a4183af"><code>8a25cfb</code></a> cherry-pick(<a href="https://redirect.github.com/microsoft/playwright/issues/43979">#43979</a>): devops: publish npm packages under a pending dist-tag, p...</li>
<li><a href="https://github.com/microsoft/playwright/commit/2af2c4ecc874311ce3e7c5d27102585814f76eb1"><code>2af2c4e</code></a> cherry-pick(<a href="https://redirect.github.com/microsoft/playwright/issues/43933">#43933</a>): devops: publish npm packages in dependency order and wai...</li>
<li><a href="https://github.com/microsoft/playwright/commit/41087f2f447feb3558cebcf03600d6a9b62be3f1"><code>41087f2</code></a> cherry-pick(<a href="https://redirect.github.com/microsoft/playwright/issues/44059">#44059</a>): fix(docker): upgrade base image packages during the build</li>
<li><a href="https://github.com/microsoft/playwright/commit/665671f9941f74cd515a266a7b70e34906682ccd"><code>665671f</code></a> cherry-pick(<a href="https://redirect.github.com/microsoft/playwright/issues/44054">#44054</a>): docs: release notes for v1.65 .NET</li>
<li><a href="https://github.com/microsoft/playwright/commit/1bcafa52b4f5af6b64219bbf52025faa306b349c"><code>1bcafa5</code></a> cherry-pick(<a href="https://redirect.github.com/microsoft/playwright/issues/44003">#44003</a>): docs(dotnet): document PlaywrightAssertionException and ...</li>
<li>Additional commits viewable in <a href="https://github.com/microsoft/playwright/compare/v1.63.0...v1.65.1">compare view</a></li>
</ul>
</details>
<br />

Updates `@types/node` from 26.6.3 to 26.6.11
<details>
<summary>Commits</summary>
<ul>
<li>See full diff in <a href="https://github.com/DefinitelyTyped/DefinitelyTyped/commits/HEAD/types/node">compare view</a></li>
</ul>
</details>
<br />

Updates `eslint-plugin-svelte` from 3.23.1 to 3.24.1
<details>
<summary>Release notes</summary>
<p><em>Sourced from <a href="https://github.com/sveltejs/eslint-plugin-svelte/releases">eslint-plugin-svelte's releases</a>.</em></p>
<blockquote>
<h2>eslint-plugin-svelte@3.24.1</h2>
<h3>Patch Changes</h3>
<ul>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1665">#1665</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/4b06717073886233988a45acfbb21b4bae743091"><code>4b06717</code></a> Thanks <a href="https://github.com/officialasishkumar"><code>@​officialasishkumar</code></a>! - fix(prefer-derived-over-derived-by): keep type annotations, comments and sequence expressions in the autofix, and skip it when it would change the code</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1414">#1414</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/fbae40a620aababf9f8dc95ba5caf20619368894"><code>fbae40a</code></a> Thanks <a href="https://github.com/ai"><code>@​ai</code></a>! - fix(require-event-prefix): ignore function props that return a value (e.g. <code>getHref: (item: T) =&gt; string</code>). This also changes two cases: <code>() =&gt; Promise&lt;void&gt;</code> is now ignored unless <code>checkAsyncFunctions</code> is enabled, and functions that return a Promise of a value (e.g. <code>Promise&lt;string&gt;</code>) are now ignored even when <code>checkAsyncFunctions</code> is enabled.</p>
<p>Only known no-value returns are checked; <code>any</code>, <code>unknown</code>, <code>never</code>, and unresolved generic returns are ignored. In generic components, only explicit no-value annotations and their Promise wrappers are checked to avoid false positives from parser substitutions.</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1666">#1666</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/d5ad32ad7af04443bcd9e7770e2f3a769049a553"><code>d5ad32a</code></a> Thanks <a href="https://github.com/officialasishkumar"><code>@​officialasishkumar</code></a>! - fix: recognize <code>&lt;script module&gt;</code> in <code>no-export-load-in-svelte-module-in-kit-pages</code> and <code>prefer-destructured-store-props</code></p>
</li>
</ul>
<h2>eslint-plugin-svelte@3.24.0</h2>
<h3>Minor Changes</h3>
<ul>
<li><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1553">#1553</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/8cca2e0db0f58a121dfa22f1cb8f1bdda4cfbdd1"><code>8cca2e0</code></a> Thanks <a href="https://github.com/marekdedic"><code>@​marekdedic</code></a>! - feat(no-navigation-without-resolve): track resolve() through array elements, object properties and {#each} iteration variables</li>
</ul>
<h3>Patch Changes</h3>
<ul>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1380">#1380</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/9944910f4957118ce65b07103f47366dfce56fa8"><code>9944910</code></a> Thanks <a href="https://github.com/baseballyama"><code>@​baseballyama</code></a>! - fix(no-navigation-without-resolve): check complete <code>rel</code> tokens before exempting external links</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1566">#1566</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/e49015da617f6683ad5f9878690ed4f7b050eac8"><code>e49015d</code></a> Thanks <a href="https://github.com/arpitjain099"><code>@​arpitjain099</code></a>! - fix(no-unused-props): fix false positives and negatives around spreads, aliases, dotted keys, and props that share a type</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1516">#1516</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/7538afa76d6f0661e28fa295c85d23990ecdc658"><code>7538afa</code></a> Thanks <a href="https://github.com/kevin-easygo"><code>@​kevin-easygo</code></a>! - fix(no-reactive-functions): use <code>isSpaceBetween</code> instead of <code>isSpaceBetweenTokens</code>, which was removed in ESLint v10</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1618">#1618</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/7999ad4e60dde9abf6b4969007b672c7f37480ef"><code>7999ad4</code></a> Thanks <a href="https://github.com/baseballyama"><code>@​baseballyama</code></a>! - fix(valid-compile): read the parser from <code>context.languageOptions.parserOptions</code>, since <code>context.parserOptions</code> was removed in ESLint v10</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1606">#1606</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/78def781262e4d947d9dbd797c7614d363fd552d"><code>78def78</code></a> Thanks <a href="https://github.com/ozenyunus35"><code>@​ozenyunus35</code></a>! - Allow a comment before a closing token in <code>svelte/indent</code> to be aligned with the previous line instead of requiring the indentation of the closing token.</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1581">#1581</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/3b308f3979a3538b7e11364910a78ae5943d6dca"><code>3b308f3</code></a> Thanks <a href="https://github.com/badreddinesaadioui"><code>@​badreddinesaadioui</code></a>! - fix(prefer-svelte-reactivity): stop reporting in legacy (non-runes) components, where the <code>svelte/reactivity</code> classes are not tracked</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1627">#1627</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/36abd30a4e541b85980d392c9c4e22887371bc6d"><code>36abd30</code></a> Thanks <a href="https://github.com/baseballyama"><code>@​baseballyama</code></a>! - Fix false positives in <code>svelte/no-unused-props</code>:</p>
<ul>
<li>The props object is destructured (e.g. <code>const { a } = props</code>). A destructured key now counts as used when its binding is used, and an unused one is reported. Nested destructuring (e.g. <code>const { name } = user</code>) can now report unused nested properties, the same as <code>user.name</code>.</li>
<li>The props object is used as a whole (e.g. <code>$inspect(props)</code> or <code>fn(props)</code>). Every property now counts as used. A type query like <code>typeof props.a</code> is not counted as a use.</li>
<li>A dynamic key like <code>user[key]</code> now counts as using every property of <code>user</code>.</li>
<li>Numeric and template literal keys like <code>props[0].a</code> and <code>props[`a`]</code>, and wrapped values like <code>props!.a</code>, <code>(props as Props).a</code> and <code>(props satisfies Props).a</code> are now tracked.</li>
<li>Instances of generic classes are now skipped like other class instances.</li>
<li>With <code>allowUnusedNestedProperties</code>, nested properties are never reported.</li>
<li>Class members that cannot be read from outside (<code>#foo</code>, <code>private</code>, <code>protected</code>) are no longer reported, e.g. in intersections.</li>
</ul>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1629">#1629</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/5e0c7bfb8b58693df6c5115803d6e60dcee59a95"><code>5e0c7bf</code></a> Thanks <a href="https://github.com/baseballyama"><code>@​baseballyama</code></a>! - Stop <code>svelte/no-unused-svelte-ignore</code> from reporting <code>svelte-ignore</code> comments for runtime warnings (e.g. <code>ownership_invalid_binding</code>), which the compiler can't report.</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1626">#1626</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/9aa3a7a37e44001b0133335f289111a2718d3d0a"><code>9aa3a7a</code></a> Thanks <a href="https://github.com/baseballyama"><code>@​baseballyama</code></a>! - Require <code>postcss@^8.5.10</code> to avoid GHSA-qx2v-qp2m-jg93.</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1613">#1613</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/80e66ec8db99e9ff8e3bbc39a76b7f631746cb6d"><code>80e66ec</code></a> Thanks <a href="https://github.com/smile-alive"><code>@​smile-alive</code></a>! - fix(sort-attributes): do not report or move shorthand attributes and directives across spread attributes</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1635">#1635</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/cf1199538dfd1e0e528fc1ee146c9c640a977d72"><code>cf11995</code></a> Thanks <a href="https://github.com/baseballyama"><code>@​baseballyama</code></a>! - fix(require-store-reactive-access): with type information, don't report callable stores used as functions, actions, transitions, or event handlers, and stores from function calls such as <code>getContext()</code> checked with <code>??</code> / <code>??=</code> with a store fallback. Don't auto-fix stores that are not declared at the top level, are used in the module script, or are on the left side of <code>||=</code> / <code>&amp;&amp;=</code> / <code>??=</code>.</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1616">#1616</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/a972353352d2fa675db34fe445160965847dcb6e"><code>a972353</code></a> Thanks <a href="https://github.com/eknathdj"><code>@​eknathdj</code></a>! - Honor <code>svelte-ignore</code> comments on nested script nodes in <code>svelte/no-unused-svelte-ignore</code> and <code>svelte/valid-compile</code> (Svelte 5), and no longer treat a comment at the end of the previous line as an ignore comment for the next node.</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1648">#1648</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/ae85b366b4485006fa5e9a18a4b5626cb156815e"><code>ae85b36</code></a> Thanks <a href="https://github.com/baseballyama"><code>@​baseballyama</code></a>! - chore: update <code>svelte-eslint-parser</code> to 1.10.1</p>
</li>
</ul>
<!-- raw HTML omitted -->
</blockquote>
<p>... (truncated)</p>
</details>
<details>
<summary>Changelog</summary>
<p><em>Sourced from <a href="https://github.com/sveltejs/eslint-plugin-svelte/blob/main/packages/eslint-plugin-svelte/CHANGELOG.md">eslint-plugin-svelte's changelog</a>.</em></p>
<blockquote>
<h2>3.24.1</h2>
<h3>Patch Changes</h3>
<ul>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1665">#1665</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/4b06717073886233988a45acfbb21b4bae743091"><code>4b06717</code></a> Thanks <a href="https://github.com/officialasishkumar"><code>@​officialasishkumar</code></a>! - fix(prefer-derived-over-derived-by): keep type annotations, comments and sequence expressions in the autofix, and skip it when it would change the code</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1414">#1414</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/fbae40a620aababf9f8dc95ba5caf20619368894"><code>fbae40a</code></a> Thanks <a href="https://github.com/ai"><code>@​ai</code></a>! - fix(require-event-prefix): ignore function props that return a value (e.g. <code>getHref: (item: T) =&gt; string</code>). This also changes two cases: <code>() =&gt; Promise&lt;void&gt;</code> is now ignored unless <code>checkAsyncFunctions</code> is enabled, and functions that return a Promise of a value (e.g. <code>Promise&lt;string&gt;</code>) are now ignored even when <code>checkAsyncFunctions</code> is enabled.</p>
<p>Only known no-value returns are checked; <code>any</code>, <code>unknown</code>, <code>never</code>, and unresolved generic returns are ignored. In generic components, only explicit no-value annotations and their Promise wrappers are checked to avoid false positives from parser substitutions.</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1666">#1666</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/d5ad32ad7af04443bcd9e7770e2f3a769049a553"><code>d5ad32a</code></a> Thanks <a href="https://github.com/officialasishkumar"><code>@​officialasishkumar</code></a>! - fix: recognize <code>&lt;script module&gt;</code> in <code>no-export-load-in-svelte-module-in-kit-pages</code> and <code>prefer-destructured-store-props</code></p>
</li>
</ul>
<h2>3.24.0</h2>
<h3>Minor Changes</h3>
<ul>
<li><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1553">#1553</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/8cca2e0db0f58a121dfa22f1cb8f1bdda4cfbdd1"><code>8cca2e0</code></a> Thanks <a href="https://github.com/marekdedic"><code>@​marekdedic</code></a>! - feat(no-navigation-without-resolve): track resolve() through array elements, object properties and {#each} iteration variables</li>
</ul>
<h3>Patch Changes</h3>
<ul>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1380">#1380</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/9944910f4957118ce65b07103f47366dfce56fa8"><code>9944910</code></a> Thanks <a href="https://github.com/baseballyama"><code>@​baseballyama</code></a>! - fix(no-navigation-without-resolve): check complete <code>rel</code> tokens before exempting external links</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1566">#1566</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/e49015da617f6683ad5f9878690ed4f7b050eac8"><code>e49015d</code></a> Thanks <a href="https://github.com/arpitjain099"><code>@​arpitjain099</code></a>! - fix(no-unused-props): fix false positives and negatives around spreads, aliases, dotted keys, and props that share a type</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1516">#1516</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/7538afa76d6f0661e28fa295c85d23990ecdc658"><code>7538afa</code></a> Thanks <a href="https://github.com/kevin-easygo"><code>@​kevin-easygo</code></a>! - fix(no-reactive-functions): use <code>isSpaceBetween</code> instead of <code>isSpaceBetweenTokens</code>, which was removed in ESLint v10</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1618">#1618</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/7999ad4e60dde9abf6b4969007b672c7f37480ef"><code>7999ad4</code></a> Thanks <a href="https://github.com/baseballyama"><code>@​baseballyama</code></a>! - fix(valid-compile): read the parser from <code>context.languageOptions.parserOptions</code>, since <code>context.parserOptions</code> was removed in ESLint v10</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1606">#1606</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/78def781262e4d947d9dbd797c7614d363fd552d"><code>78def78</code></a> Thanks <a href="https://github.com/ozenyunus35"><code>@​ozenyunus35</code></a>! - Allow a comment before a closing token in <code>svelte/indent</code> to be aligned with the previous line instead of requiring the indentation of the closing token.</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1581">#1581</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/3b308f3979a3538b7e11364910a78ae5943d6dca"><code>3b308f3</code></a> Thanks <a href="https://github.com/badreddinesaadioui"><code>@​badreddinesaadioui</code></a>! - fix(prefer-svelte-reactivity): stop reporting in legacy (non-runes) components, where the <code>svelte/reactivity</code> classes are not tracked</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1627">#1627</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/36abd30a4e541b85980d392c9c4e22887371bc6d"><code>36abd30</code></a> Thanks <a href="https://github.com/baseballyama"><code>@​baseballyama</code></a>! - Fix false positives in <code>svelte/no-unused-props</code>:</p>
<ul>
<li>The props object is destructured (e.g. <code>const { a } = props</code>). A destructured key now counts as used when its binding is used, and an unused one is reported. Nested destructuring (e.g. <code>const { name } = user</code>) can now report unused nested properties, the same as <code>user.name</code>.</li>
<li>The props object is used as a whole (e.g. <code>$inspect(props)</code> or <code>fn(props)</code>). Every property now counts as used. A type query like <code>typeof props.a</code> is not counted as a use.</li>
<li>A dynamic key like <code>user[key]</code> now counts as using every property of <code>user</code>.</li>
<li>Numeric and template literal keys like <code>props[0].a</code> and <code>props[`a`]</code>, and wrapped values like <code>props!.a</code>, <code>(props as Props).a</code> and <code>(props satisfies Props).a</code> are now tracked.</li>
<li>Instances of generic classes are now skipped like other class instances.</li>
<li>With <code>allowUnusedNestedProperties</code>, nested properties are never reported.</li>
<li>Class members that cannot be read from outside (<code>#foo</code>, <code>private</code>, <code>protected</code>) are no longer reported, e.g. in intersections.</li>
</ul>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1629">#1629</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/5e0c7bfb8b58693df6c5115803d6e60dcee59a95"><code>5e0c7bf</code></a> Thanks <a href="https://github.com/baseballyama"><code>@​baseballyama</code></a>! - Stop <code>svelte/no-unused-svelte-ignore</code> from reporting <code>svelte-ignore</code> comments for runtime warnings (e.g. <code>ownership_invalid_binding</code>), which the compiler can't report.</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1626">#1626</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/9aa3a7a37e44001b0133335f289111a2718d3d0a"><code>9aa3a7a</code></a> Thanks <a href="https://github.com/baseballyama"><code>@​baseballyama</code></a>! - Require <code>postcss@^8.5.10</code> to avoid GHSA-qx2v-qp2m-jg93.</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1613">#1613</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/80e66ec8db99e9ff8e3bbc39a76b7f631746cb6d"><code>80e66ec</code></a> Thanks <a href="https://github.com/smile-alive"><code>@​smile-alive</code></a>! - fix(sort-attributes): do not report or move shorthand attributes and directives across spread attributes</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1635">#1635</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/cf1199538dfd1e0e528fc1ee146c9c640a977d72"><code>cf11995</code></a> Thanks <a href="https://github.com/baseballyama"><code>@​baseballyama</code></a>! - fix(require-store-reactive-access): with type information, don't report callable stores used as functions, actions, transitions, or event handlers, and stores from function calls such as <code>getContext()</code> checked with <code>??</code> / <code>??=</code> with a store fallback. Don't auto-fix stores that are not declared at the top level, are used in the module script, or are on the left side of <code>||=</code> / <code>&amp;&amp;=</code> / <code>??=</code>.</p>
</li>
<li>
<p><a href="https://redirect.github.com/sveltejs/eslint-plugin-svelte/pull/1616">#1616</a> <a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/a972353352d2fa675db34fe445160965847dcb6e"><code>a972353</code></a> Thanks <a href="https://github.com/eknathdj"><code>@​eknathdj</code></a>! - Honor <code>svelte-ignore</code> comments on nested script nodes in <code>svelte/no-unused-svelte-ignore</code> and <code>svelte/valid-compile</code> (Svelte 5), and no longer treat a comment at the end of the previous line as an ignore comment for the next node.</p>
</li>
</ul>
<!-- raw HTML omitted -->
</blockquote>
<p>... (truncated)</p>
</details>
<details>
<summary>Commits</summary>
<ul>
<li><a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/a18a0e43f1d31a01f102208e75249ce5d401e983"><code>a18a0e4</code></a> chore: release eslint-plugin-svelte (<a href="https://github.com/sveltejs/eslint-plugin-svelte/tree/HEAD/packages/eslint-plugin-svelte/issues/1670">#1670</a>)</li>
<li><a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/fbae40a620aababf9f8dc95ba5caf20619368894"><code>fbae40a</code></a> fix(require-event-prefix): ignore function props that return a value (<a href="https://github.com/sveltejs/eslint-plugin-svelte/tree/HEAD/packages/eslint-plugin-svelte/issues/1414">#1414</a>)</li>
<li><a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/d5ad32ad7af04443bcd9e7770e2f3a769049a553"><code>d5ad32a</code></a> fix: recognize <code>\&lt;script module&gt;</code> in two more rules (<a href="https://github.com/sveltejs/eslint-plugin-svelte/tree/HEAD/packages/eslint-plugin-svelte/issues/1666">#1666</a>)</li>
<li><a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/4b06717073886233988a45acfbb21b4bae743091"><code>4b06717</code></a> fix(prefer-derived-over-derived-by): stop the autofix from changing code (<a href="https://github.com/sveltejs/eslint-plugin-svelte/tree/HEAD/packages/eslint-plugin-svelte/issues/1665">#1665</a>)</li>
<li><a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/bed247045636e1af73fec186daaacd0e72702765"><code>bed2470</code></a> chore: release eslint-plugin-svelte (<a href="https://github.com/sveltejs/eslint-plugin-svelte/tree/HEAD/packages/eslint-plugin-svelte/issues/1611">#1611</a>)</li>
<li><a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/ae85b366b4485006fa5e9a18a4b5626cb156815e"><code>ae85b36</code></a> chore: update <code>svelte-eslint-parser</code> to 1.10.1 (<a href="https://github.com/sveltejs/eslint-plugin-svelte/tree/HEAD/packages/eslint-plugin-svelte/issues/1648">#1648</a>)</li>
<li><a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/5e0c7bfb8b58693df6c5115803d6e60dcee59a95"><code>5e0c7bf</code></a> fix(no-unused-svelte-ignore): skip runtime warning codes (<a href="https://github.com/sveltejs/eslint-plugin-svelte/tree/HEAD/packages/eslint-plugin-svelte/issues/1629">#1629</a>)</li>
<li><a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/cf1199538dfd1e0e528fc1ee146c9c640a977d72"><code>cf11995</code></a> fix(require-store-reactive-access): allow callable stores and <code>??</code> fallbacks ...</li>
<li><a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/36abd30a4e541b85980d392c9c4e22887371bc6d"><code>36abd30</code></a> fix(no-unused-props): handle props object destructuring and generic class ins...</li>
<li><a href="https://github.com/sveltejs/eslint-plugin-svelte/commit/9b859e3793ddc2a581ac36163ec868bf9f17e6eb"><code>9b859e3</code></a> fix(valid-compile): respect compilerOptions.runes from svelte config (<a href="https://github.com/sveltejs/eslint-plugin-svelte/tree/HEAD/packages/eslint-plugin-svelte/issues/1625">#1625</a>)</li>
<li>Additional commits viewable in <a href="https://github.com/sveltejs/eslint-plugin-svelte/commits/eslint-plugin-svelte@3.24.1/packages/eslint-plugin-svelte">compare view</a></li>
</ul>
</details>
<br />

Updates `svelte-check` from 4.7.6 to 4.7.8
<details>
<summary>Release notes</summary>
<p><em>Sourced from <a href="https://github.com/sveltejs/language-tools/releases">svelte-check's releases</a>.</em></p>
<blockquote>
<h2>svelte-check@4.7.8</h2>
<h3>Patch Changes</h3>
<ul>
<li>
<p>Preserve TypeScript files listed in <code>tsconfig.json</code> when running with <code>--tsgo</code>. (<a href="https://redirect.github.com/sveltejs/language-tools/pull/3146">#3146</a>)</p>
</li>
<li>
<p>fix: update --tsgo-experimental-api for typescript 7.1 (<a href="https://redirect.github.com/sveltejs/language-tools/pull/3168">#3168</a>)</p>
</li>
<li>
<p>Report a tsconfig parse error instead of an internal error on <code>--incremental</code> and <code>--tsgo</code> runs when the tsconfig path is not normalized. (<a href="https://redirect.github.com/sveltejs/language-tools/pull/3169">#3169</a>)</p>
</li>
<li>
<p>fix: type the exports of <code>src/hooks.server</code> with <code>--tsgo-experimental-api</code> (<a href="https://redirect.github.com/sveltejs/language-tools/pull/3154">#3154</a>)</p>
</li>
</ul>
<h2>svelte-check@4.7.7</h2>
<h3>Patch Changes</h3>
<ul>
<li>
<p>fix: recognise modern CSS properties such as corner-shape by updating vscode-css-languageservice (<a href="https://redirect.github.com/sveltejs/language-tools/pull/3122">#3122</a>)</p>
</li>
<li>
<p>fix: recognise the real <code>&lt;script&gt;</code> and <code>&lt;style&gt;</code> start tags when a matching token also appears inside the other tag (<a href="https://redirect.github.com/sveltejs/language-tools/pull/3079">#3079</a>)</p>
</li>
<li>
<p>fix: resolve symlinked packages when importing their <code>.svelte</code> files, so their types are not duplicated (<a href="https://redirect.github.com/sveltejs/language-tools/pull/3119">#3119</a>)</p>
</li>
<li>
<p>fix: align default tsconfig &quot;include&quot; logic with tsc/tsserver (<a href="https://redirect.github.com/sveltejs/language-tools/pull/3110">#3110</a>)</p>
</li>
<li>
<p>fix: report a failed TypeScript compiler process and exit non-zero when a run fails (<a href="https://redirect.github.com/sveltejs/language-tools/pull/3133">#3133</a>)</p>
</li>
<li>
<p>fix: ignore the <code>.svelte-check</code> cache directory in <code>--watch</code> with <code>--tsgo</code> / <code>--incremental</code> (<a href="https://redirect.github.com/sveltejs/language-tools/pull/3128">#3128</a>)</p>
</li>
<li>
<p>fix: check all files with <code>--tsgo</code> / <code>--incremental</code> when the tsconfig has no <code>include</code> (<a href="https://redirect.github.com/sveltejs/language-tools/pull/3138">#3138</a>)</p>
</li>
<li>
<p>fix: disallow <code>--tsgo</code> together with <code>--tsgo-experimental-api</code> (<a href="https://redirect.github.com/sveltejs/language-tools/pull/3128">#3128</a>)</p>
</li>
<li>
<p>fix: type elements from Svelte's <code>svelte-html.d.ts</code> with <code>--tsgo</code> / <code>--incremental</code>, like the language server (<a href="https://redirect.github.com/sveltejs/language-tools/pull/3141">#3141</a>)</p>
</li>
</ul>
</blockquote>
</details>
<details>
<summary>Commits</summary>
<ul>
<li><a href="https://github.com/sveltejs/language-tools/commit/e7826d325d734e6be6bfd7694acc3804ea264a1e"><code>e7826d3</code></a> Merge pull request <a href="https://redirect.github.com/sveltejs/language-tools/issues/3148">#3148</a> from sveltejs/changeset-release/master</li>
<li><a href="https://github.com/sveltejs/language-tools/commit/6a44b382b0a564e8eb5fa2ad516f505cc244a386"><code>6a44b38</code></a> Version Packages</li>
<li><a href="https://github.com/sveltejs/language-tools/commit/e980054bc66ecc0f6a5fd9b7e229baef3882fbf2"><code>e980054</code></a> fix: show inlay hints in scripts that come after other content (<a href="https://redirect.github.com/sveltejs/language-tools/issues/3150">#3150</a>)</li>
<li><a href="https://github.com/sveltejs/language-tools/commit/54ac0c02ee32d75dc7f946a2d77fa2680d377280"><code>54ac0c0</code></a> fix: type <code>hooks.server</code> exports with <code>--tsgo-experimental-api</code> (<a href="https://redirect.github.com/sveltejs/language-tools/issues/3154">#3154</a>)</li>
<li><a href="https://github.com/sveltejs/language-tools/commit/704ee0cf12cf7084a74dc66df5cc4335fff7ef96"><code>704ee0c</code></a> fix: report a tsconfig parse error instead of an internal error with --increm...</li>
<li><a href="https://github.com/sveltejs/language-tools/commit/fda3f39950e71d3371fdc9ebc811c444b8714ad4"><code>fda3f39</code></a> fix: resolve dts map sources relative to map file (<a href="https://redirect.github.com/sveltejs/language-tools/issues/3173">#3173</a>)</li>
<li><a href="https://github.com/sveltejs/language-tools/commit/55e5410298aa8c1a2a36ffc02ffd06ea440b27ed"><code>55e5410</code></a> fix: update --tsgo-experimental-api for typescript 7.1 (<a href="https://redirect.github.com/sveltejs/language-tools/issues/3168">#3168</a>)</li>
<li><a href="https://github.com/sveltejs/language-tools/commit/c2a9be791be9229401b3f488058f1d12e930f6f7"><code>c2a9be7</code></a> fix: hide imports from document symbols (<a href="https://redirect.github.com/sveltejs/language-tools/issues/3113">#3113</a>)</li>
<li><a href="https://github.com/sveltejs/language-tools/commit/5682d2ac1ac9867f784486d6701d76ec1a8ea2b3"><code>5682d2a</code></a> fix: Preserve ts files listed in <code>tsconfig.json</code> with --tsgo (<a href="https://redirect.github.com/sveltejs/language-tools/issues/3146">#3146</a>)</li>
<li><a href="https://github.com/sveltejs/language-tools/commit/b1ab06379bca7d96f64f4c2063ffc3c28c060148"><code>b1ab063</code></a> Version Packages (<a href="https://redirect.github.com/sveltejs/language-tools/issues/3107">#3107</a>)</li>
<li>Additional commits viewable in <a href="https://github.com/sveltejs/language-tools/compare/svelte-check@4.7.6...svelte-check@4.7.8">compare view</a></li>
</ul>
</details>
<br />

Updates `svelte` from 5.57.1 to 5.59.2
<details>
<summary>Release notes</summary>
<p><em>Sourced from <a href="https://github.com/sveltejs/svelte/releases">svelte's releases</a>.</em></p>
<blockquote>
<h2>svelte@5.59.2</h2>
<h3>Patch Changes</h3>
<ul>
<li>
<p>fix: catch errors in deferred await block branches with error boundaries (<a href="https://redirect.github.com/sveltejs/svelte/pull/19028">#19028</a>)</p>
</li>
<li>
<p>chore: bump devalue to 6.0.4 (<a href="https://redirect.github.com/sveltejs/svelte/pull/18857">#18857</a>)</p>
</li>
<li>
<p>fix: don't keep a stale value for a derived that disconnects while another batch is pending (<a href="https://redirect.github.com/sveltejs/svelte/pull/19426">#19426</a>)</p>
</li>
<li>
<p>fix: treat <code>&lt;!--</code> and <code>--&gt;</code> in <code>&lt;style&gt;</code> as CSS tokens, not as a comment (<a href="https://redirect.github.com/sveltejs/svelte/pull/19370">#19370</a>)</p>
</li>
<li>
<p>fix: exclude comments after the initializer from the <code>{@const}</code> declarator range (<a href="https://redirect.github.com/sveltejs/svelte/pull/19394">#19394</a>)</p>
</li>
<li>
<p>fix: object props on a custom element are set as properties even after spreading onto an unregistered element with the same tag (<a href="https://redirect.github.com/sveltejs/svelte/pull/19441">#19441</a>)</p>
</li>
<li>
<p>fix: avoid naming a component after a reserved <code>$</code>-prefixed binding when its filename starts with <code>$</code> (<a href="https://redirect.github.com/sveltejs/svelte/pull/19414">#19414</a>)</p>
</li>
<li>
<p>perf: process successive batches iteratively instead of recursively, avoiding slow stack capture in dev (<a href="https://redirect.github.com/sveltejs/svelte/pull/19391">#19391</a>)</p>
</li>
<li>
<p>fix: correctly apply styles to elements with <code>duration: 0</code> transitions (<a href="https://redirect.github.com/sveltejs/svelte/pull/19444">#19444</a>)</p>
</li>
<li>
<p>fix: hint at missing <code>lang=&quot;ts&quot;</code> when TypeScript syntax fails to parse (<a href="https://redirect.github.com/sveltejs/svelte/pull/19428">#19428</a>)</p>
</li>
<li>
<p>fix: use comments instead of text for custom renderers (<a href="https://redirect.github.com/sveltejs/svelte/pull/19376">#19376</a>)</p>
</li>
<li>
<p>fix: handle <code>?.</code> in directive names like <code>use:a?.b</code> (<a href="https://redirect.github.com/sveltejs/svelte/pull/19404">#19404</a>)</p>
</li>
<li>
<p>fix: keep the comments around a parenthesized template expression in its <code>leadingComments</code> and <code>trailingComments</code> (<a href="https://redirect.github.com/sveltejs/svelte/pull/19389">#19389</a>)</p>
</li>
<li>
<p>fix: avoid quadratic work when flushing effects that write state (<a href="https://redirect.github.com/sveltejs/svelte/pull/19395">#19395</a>)</p>
</li>
<li>
<p>fix: escape comment terminators in all commented-out CSS (<a href="https://redirect.github.com/sveltejs/svelte/pull/19380">#19380</a>)</p>
</li>
<li>
<p>fix: handle attribute name casing consistently between server and client (<a href="https://github.com/sveltejs/svelte/commit/967218863c0565f7677cb86c55efad1a20a732da"><code>9672188</code></a>)</p>
</li>
<li>
<p>fix: respect length bound when destructuring array-like values (<a href="https://github.com/sveltejs/svelte/commit/dba8d14bfa2b26e0fdbb03b31f967e37ac185f59"><code>dba8d14</code></a>)</p>
</li>
<li>
<p>fix: leave reactive classes and <code>$state</code> proxies unchanged when a write is refused with <code>state_unsafe_mutation</code> (<a href="https://redirect.github.com/sveltejs/svelte/pull/19405">#19405</a>)</p>
</li>
<li>
<p>fix: remove <code>{#each}</code> items when outros of zero and non-zero duration run together (<a href="https://redirect.github.com/sveltejs/svelte/pull/19042">#19042</a>)</p>
</li>
<li>
<p>fix: prevent <code>hydratable</code> promise placeholders from colliding with serialized strings (<a href="https://redirect.github.com/sveltejs/svelte/pull/19406">#19406</a>)</p>
</li>
<li>
<p>fix: give class static blocks their own scope (<a href="https://redirect.github.com/sveltejs/svelte/pull/19335">#19335</a>)</p>
</li>
<li>
<p>fix: make dev element metadata non-enumerable to avoid traversing component graphs during structural comparisons (<a href="https://redirect.github.com/sveltejs/svelte/pull/19316">#19316</a>)</p>
</li>
<li>
<p>fix: escape double quotes in attribute values when printing (<a href="https://redirect.github.com/sveltejs/svelte/pull/19365">#19365</a>)</p>
</li>
<li>
<p>fix: ignore commas in comments when removing unused CSS selectors (<a href="https://redirect.github.com/sveltejs/svelte/pull/19382">#19382</a>)</p>
</li>
</ul>
<!-- raw HTML omitted -->
</blockquote>
<p>... (truncated)</p>
</details>
<details>
<summary>Changelog</summary>
<p><em>Sourced from <a href="https://github.com/sveltejs/svelte/blob/main/packages/svelte/CHANGELOG.md">svelte's changelog</a>.</em></p>
<blockquote>
<h2>5.59.2</h2>
<h3>Patch Changes</h3>
<ul>
<li>
<p>fix: catch errors in deferred await block branches with error boundaries (<a href="https://redirect.github.com/sveltejs/svelte/pull/19028">#19028</a>)</p>
</li>
<li>
<p>chore: bump devalue to 6.0.4 (<a href="https://redirect.github.com/sveltejs/svelte/pull/18857">#18857</a>)</p>
</li>
<li>
<p>fix: don't keep a stale value for a derived that disconnects while another batch is pending (<a href="https://redirect.github.com/sveltejs/svelte/pull/19426">#19426</a>)</p>
</li>
<li>
<p>fix: treat <code>&lt;!--</code> and <code>--&gt;</code> in <code>&lt;style&gt;</code> as CSS tokens, not as a comment (<a href="https://redirect.github.com/sveltejs/svelte/pull/19370">#19370</a>)</p>
</li>
<li>
<p>fix: exclude comments after the initializer from the <code>{@const}</code> declarator range (<a href="https://redirect.github.com/sveltejs/svelte/pull/19394">#19394</a>)</p>
</li>
<li>
<p>fix: object props on a custom element are set as properties even after spreading onto an unregistered element with the same tag (<a href="https://redirect.github.com/sveltejs/svelte/pull/19441">#19441</a>)</p>
</li>
<li>
<p>fix: avoid naming a component after a reserved <code>$</code>-prefixed binding when its filename starts with <code>$</code> (<a href="https://redirect.github.com/sveltejs/svelte/pull/19414">#19414</a>)</p>
</li>
<li>
<p>perf: process successive batches iteratively instead of recursively, avoiding slow stack capture in dev (<a href="https://redirect.github.com/sveltejs/svelte/pull/19391">#19391</a>)</p>
</li>
<li>
<p>fix: correctly apply styles to elements with <code>duration: 0</code> transitions (<a href="https://redirect.github.com/sveltejs/svelte/pull/19444">#19444</a>)</p>
</li>
<li>
<p>fix: hint at missing <code>lang=&quot;ts&quot;</code> when TypeScript syntax fails to parse (<a href="https://redirect.github.com/sveltejs/svelte/pull/19428">#19428</a>)</p>
</li>
<li>
<p>fix: use comments instead of text for custom renderers (<a href="https://redirect.github.com/sveltejs/svelte/pull/19376">#19376</a>)</p>
</li>
<li>
<p>fix: handle <code>?.</code> in directive names like <code>use:a?.b</code> (<a href="https://redirect.github.com/sveltejs/svelte/pull/19404">#19404</a>)</p>
</li>
<li>
<p>fix: keep the comments around a parenthesized template expression in its <code>leadingComments</code> and <code>trailingComments</code> (<a href="https://redirect.github.com/sveltejs/svelte/pull/19389">#19389</a>)</p>
</li>
<li>
<p>fix: avoid quadratic work when flushing effects that write state (<a href="https://redirect.github.com/sveltejs/svelte/pull/19395">#19395</a>)</p>
</li>
<li>
<p>fix: escape comment terminators in all commented-out CSS (<a href="https://redirect.github.com/sveltejs/svelte/pull/19380">#19380</a>)</p>
</li>
<li>
<p>fix: handle attribute name casing consistently between server and client (<a href="https://github.com/sveltejs/svelte/commit/967218863c0565f7677cb86c55efad1a20a732da"><code>9672188</code></a>)</p>
</li>
<li>
<p>fix: respect length bound when destructuring array-like values (<a href="https://github.com/sveltejs/svelte/commit/dba8d14bfa2b26e0fdbb03b31f967e37ac185f59"><code>dba8d14</code></a>)</p>
</li>
<li>
<p>fix: leave reactive classes and <code>$state</code> proxies unchanged when a write is refused with <code>state_unsafe_mutation</code> (<a href="https://redirect.github.com/sveltejs/svelte/pull/19405">#19405</a>)</p>
</li>
<li>
<p>fix: remove <code>{#each}</code> items when outros of zero and non-zero duration run together (<a href="https://redirect.github.com/sveltejs/svelte/pull/19042">#19042</a>)</p>
</li>
<li>
<p>fix: prevent <code>hydratable</code> promise placeholders from colliding with serialized strings (<a href="https://redirect.github.com/sveltejs/svelte/pull/19406">#19406</a>)</p>
</li>
<li>
<p>fix: give class static blocks their own scope (<a href="https://redirect.github.com/sveltejs/svelte/pull/19335">#19335</a>)</p>
</li>
<li>
<p>fix: make dev element metadata non-enumerable to avoid traversing component graphs during structural comparisons (<a href="https://redirect.github.com/sveltejs/svelte/pull/19316">#19316</a>)</p>
</li>
<li>
<p>fix: escape double quotes in attribute values when printing (<a href="https://redirect.github.com/sveltejs/svelte/pull/19365">#19365</a>)</p>
</li>
</ul>
<!-- raw HTML omitted -->
</blockquote>
<p>... (truncated)</p>
</details>
<details>
<summary>Commits</summary>
<ul>
<li><a href="https://github.com/sveltejs/svelte/commit/fbd5b0f4631814691134052c214c91d0d4315a9d"><code>fbd5b0f</code></a> Version Packages (<a href="https://github.com/sveltejs/svelte/tree/HEAD/packages/svelte/issues/19393">#19393</a>)</li>
<li><a href="https://github.com/sveltejs/svelte/commit/9eab5e865d6af30b4db01140cdc70d0f4424bffd"><code>9eab5e8</code></a> fix: correctly apply styles to elements with <code>duration: 0</code> transitions (<a href="https://github.com/sveltejs/svelte/tree/HEAD/packages/svelte/issues/19444">#19444</a>)</li>
<li><a href="https://github.com/sveltejs/svelte/commit/e7ef54632136d5d21a8cda3bdc950d6be73b46d8"><code>e7ef546</code></a> fix: catch errors in deferred await block branches (<a href="https://github.com/sveltejs/svelte/tree/HEAD/packages/svelte/issues/19028">#19028</a>)</li>
<li><a href="https://github.com/sveltejs/svelte/commit/b3138c9205a0cc7ebd2dccaae9cd2956a834d9ee"><code>b3138c9</code></a> fix: serialize <code>hydratable</code> promises if devalue 5 is resolved (<a href="https://github.com/sveltejs/svelte/tree/HEAD/packages/svelte/issues/19427">#19427</a>)</li>
<li><a href="https://github.com/sveltejs/svelte/commit/36cb19ee1cce958c2e8cf85e97508bc14d0430e0"><code>36cb19e</code></a> fix: do not cache setters for unregistered custom elements (<a href="https://github.com/sveltejs/svelte/tree/HEAD/packages/svelte/issues/19441">#19441</a>)</li>
<li><a href="https://github.com/sveltejs/svelte/commit/c47729b81d045f163ae1df6b84aeca5a1684872b"><code>c47729b</code></a> fix: leave reactive classes and <code>$state</code> proxies unchanged when a write is re...</li>
<li><a href="https://github.com/sveltejs/svelte/commit/1bbeac7c47344434faa8bc9341dffcafc0365f1e"><code>1bbeac7</code></a> fix: hint at missing <code>lang=&quot;ts&quot;</code> when TypeScript syntax fails to parse (<a href="https://github.com/sveltejs/svelte/tree/HEAD/packages/svelte/issues/19428">#19428</a>)</li>
<li><a href="https://github.com/sveltejs/svelte/commit/dba8d14bfa2b26e0fdbb03b31f967e37ac185f59"><code>dba8d14</code></a> Merge commit from fork</li>
<li><a href="https://github.com/sveltejs/svelte/commit/967218863c0565f7677cb86c55efad1a20a732da"><code>9672188</code></a> Merge commit from fork</li>
<li><a href="https://github.com/sveltejs/svelte/commit/b3c9567d952bb08d73afd0f13e1defa8dbed571e"><code>b3c9567</code></a> fix: remove each items when outros of zero and non-zero duration run together...</li>
<li>Additional commits viewable in <a href="https://github.com/sveltejs/svelte/commits/svelte@5.59.2/packages/svelte">compare view</a></li>
</ul>
</details>
<br />

Updates `vite` from 6.4.5 to 6.4.6
<details>
<summary>Release notes</summary>
<p><em>Sourced from <a href="https://github.com/vitejs/vite/releases">vite's releases</a>.</em></p>
<blockquote>
<h2>v6.4.6</h2>
<p>Please refer to <a href="https://github.com/vitejs/vite/blob/v6.4.6/packages/vite/CHANGELOG.md">CHANGELOG.md</a> for details.</p>
</blockquote>
</details>
<details>
<summary>Changelog</summary>
<p><em>Sourced from <a href="https://github.com/vitejs/vite/blob/v6.4.6/packages/vite/CHANGELOG.md">vite's changelog</a>.</em></p>
<blockquote>
<h2><!-- raw HTML omitted -->6.4.6 (2026-11-09)<!-- raw HTML omitted --></h2>
<ul>
<li>fix: escape ids in resolve virtual modules (<a href="https://github.com/vitejs/vite/tree/HEAD/packages/vite/issues/24044">#24044</a>) (<a href="https://github.com/vitejs/vite/commit/4b4291018a34d1591a6a18ab5c406d5b6a7a4ea1">4b42910</a>), closes <a href="https://redirect.github.com/vitejs/vite/issues/24044">#24044</a></li>
</ul>
</blockquote>
</details>
<details>
<summary>Commits</summary>
<ul>
<li><a href="https://github.com/vitejs/vite/commit/129b54cb423c69048f6a9b5d5766033c0173ef77"><code>129b54c</code></a> release: v6.4.6</li>
<li><a href="https://github.com/vitejs/vite/commit/4b4291018a34d1591a6a18ab5c406d5b6a7a4ea1"><code>4b42910</code></a> fix: escape ids in resolve virtual modules (<a href="https://github.com/vitejs/vite/tree/HEAD/packages/vite/issues/24044">#24044</a>)</li>
<li>See full diff in <a href="https://github.com/vitejs/vite/commits/v6.4.6/packages/vite">compare view</a></li>
</ul>
</details>
<br />


Dependabot will resolve any conflicts with this PR as long as you don't alter it yourself. You can also trigger a rebase manually by commenting `@dependabot rebase`.

[//]: # (dependabot-automerge-start)
[//]: # (dependabot-automerge-end)

---

<details>
<summary>Dependabot commands and options</summary>
<br />

You can trigger Dependabot actions by commenting on this PR:
- `@dependabot rebase` will rebase this PR
- `@dependabot recreate` will recreate this PR, overwriting any edits that have been made to it
- `@dependabot show <dependency name> ignore conditions` will show all of the ignore conditions of the specified dependency
- `@dependabot ignore <dependency name> major version` will close this group update PR and stop Dependabot creating any more for the specific dependency's major version (unless you unignore this specific dependency's major version or upgrade to it yourself)
- `@dependabot ignore <dependency name> minor version` will close this group update PR and stop Dependabot creating any more for the specific dependency's minor version (unless you unignore this specific dependency's minor version or upgrade to it yourself)
- `@dependabot ignore <dependency name>` will close this group update PR and stop Dependabot creating any more for the specific dependency (unless you unignore this specific dependency or upgrade to it yourself)
- `@dependabot unignore <dependency name>` will remove all of the ignore conditions of the specified dependency
- `@dependabot unignore <dependency name> <ignore condition>` will remove the ignore condition of the specified dependency and ignore conditions


</details>

---

## Haven verification (DEPS-03 D5), added by Claude (Orchestrator/Tester)

- **Owner (Tân), verbatim, in order:** "Dependabot trước rồi tới R-032"; "b đi"; "Duyệt G1" (DEPS-03 WP with D5); "Duyệt #122"; HOLD 1 release: "Ghi nhận, đi tiếp"; HOLD 2 release: "A: test lại có giờ".
- **Evidence (AGENTS.md §6):** [`docs/verification/dependabot-pr122/`](https://github.com/tanntran2000/Build-Settlement/tree/3dabeb13c2335af6001c8481d7de69764ca3a94b/docs/verification/dependabot-pr122) at `3dabeb1` on `docs/dependabot-pr122` (SHA256SUMS 31/31 OK from `git archive`). Its parent `494e1df` is an empty commit (path error in Claude's commit script); `3dabeb1` adds the files.
- **At head `3ea7050` (tree `9a08fac`), Claude Tester re-run 2 (2026-12-06, per-command UTC times):** gates 1–7 exit 0 (154 architecture, 3,719 unit), full `CI=1` smoke 473/473 (40.1 min), 0 host power events. Bundle (script `compare-bundles.mjs` committed): first download 189,320 → 193,638 B gzip (+4,318, budget < 200,000). Run 1 (2026-12-05) gave the same results; its logs are kept. Scope: 3 package files, 6 direct minor/patch updates; lockfile side effects checked (vitest now uses the root vite 6.4.6; devalue 5 → 6 via svelte).
- **Required CI:** quality-gate success (run 47545018362). **claude-review** (not required) fails: the action rejects the Dependabot bot actor before using its secret; recorded as HOLD 1 and released by the owner; a fix is a separate owner decision.
- **Astra 6.2 high:** round 1 FAIL on the `claude-review` cause (HOLD 1, released); round 2 FAIL on two evidence gaps, bundle script not committed and no per-command UTC time (HOLD 2, released, fixed in `3dabeb1`); round 3 confirmed both gaps closed, one P1 left: this PR body still pointed to `187b8f7` and lacked the HOLD 2 quote (fixed by this update).

Claude does not merge; merge is by dot or Tân (G5).

🤖 Generated with [Claude Code](https://claude.com/claude-code)

