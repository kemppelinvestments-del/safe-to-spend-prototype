import { chromium } from '/workspace/handshake_missions/work/bughunt/node_modules/playwright-core/index.mjs';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' }); const p = await b.newPage({ viewport: { width: 430, height: 900 } });
const errs=[]; p.on('pageerror', e => errs.push(e.message));
await p.goto(process.argv[2] || 'file:///workspace/handshake_missions/work/safe/index.html');
console.log('hero:', (await p.locator('#hero').innerText()).replace(/\n/g,' | ')); console.log(await p.locator('#math').innerText().then(t=>t.replace(/\n/g,' ')));
await p.screenshot({ path: process.argv[3] || '/tmp/safe.png', fullPage: true }); console.log('errors', errs); await b.close();
