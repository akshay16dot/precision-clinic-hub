// Save stills of a reel at given seconds, to check a template before the full render.
// Usage: node social/render/stills.mjs social/posts/<file>.html out/dir 1.5,6,12
import { chromium } from "playwright"; import fs from "node:fs"; import { serve } from "./serve.mjs";
const [, , page, dir, times] = process.argv; const port = 4811;
const server = await serve(port); fs.mkdirSync(dir, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || (fs.existsSync("/usr/bin/google-chrome") ? "/usr/bin/google-chrome" : undefined) });
const tab = await (await browser.newContext({ viewport: { width: 1080, height: 1920 } })).newPage();
await tab.goto(`http://127.0.0.1:${port}/${page}`); await tab.evaluate(() => document.fonts.ready); await tab.waitForTimeout(400);
for (const t of times.split(",").map(Number)) { await tab.evaluate((t) => window.render(t), t); await tab.screenshot({ path: `${dir}/t-${t}.jpg`, type: "jpeg", quality: 85 }); }
await browser.close(); server.close(); console.log("stills saved to", dir);
