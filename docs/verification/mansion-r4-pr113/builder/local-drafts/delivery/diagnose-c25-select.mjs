import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
const require = createRequire('C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/package.json');
const { chromium } = require('@playwright/test');
const browser = await chromium.launch();
const rows = [];
try {
  for (const keys of [['Home', 'ArrowDown', 'Enter', 'Tab'], ['Enter', 'Home', 'ArrowDown', 'Enter', 'Tab']]) {
    const page = await browser.newPage();
    await page.setContent('<button id="before">Furnish</button><select id="destination"><option value="">Choose</option><option value="room-2">Throne</option></select><button id="move" disabled>Move</button><script>destination.onchange=()=>move.disabled=!destination.value</script>');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    const events = [];
    for (const key of keys) {
      await page.keyboard.press(key);
      events.push(await page.evaluate(key => ({ key, active: document.activeElement.id, selected: document.querySelector('select').value, moveDisabled: document.querySelector('#move').disabled }), key));
    }
    rows.push({ keys, events });
    await page.close();
  }
} finally { await browser.close(); }
const result = { utc: new Date().toISOString(), browser: 'Playwright Chromium, headless, Windows', rows };
writeFileSync(new URL('R4.3-c25-native-select-diagnosis.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result, null, 2));
