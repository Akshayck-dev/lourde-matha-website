import { chromium } from 'playwright-core';
const EXE = process.env.HOME + '/.cache/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-linux64/chrome-headless-shell';
const b = await chromium.launch({ executablePath: EXE });
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await p.goto('file:///home/hatch/workspace/lourde-matha-website/ui-design/homepage.html', { waitUntil: 'networkidle' });
await p.waitForTimeout(2000);
await p.screenshot({ path: '/home/hatch/workspace/lourde-matha-website/ui-design/lourde-matha-homepage-ui.png', fullPage: true });
console.log('done');
await b.close();
