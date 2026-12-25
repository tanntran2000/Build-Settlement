// Tester-only override for the cloud container: the repo pins @playwright/test 1.65.1 (Chromium 1255);
// this container ships Chromium 1243 at /opt/pw-browsers/chromium. Everything else comes from the repo config.
import base from '/home/user/haven-c15/playwright.config.ts';
const W = '/home/user/haven-c15';
export default {
  ...base,
  testDir: '/tmp/claude-0/s/168926433196/scratchpad/c4-tester/contrast',
  outputDir: '/tmp/claude-0/s/168926433196/scratchpad/c4-tester/contrast-results',
  projects: base.projects!.map(p => ({ ...p, use: { ...p.use, launchOptions: { executablePath: '/opt/pw-browsers/chromium' } } })),
  webServer: (base.webServer as any[]).map(s => ({ ...s, cwd: W })),
};
