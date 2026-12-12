// Render a carousel template to PNG slides (1080 x 1350).
// Usage: node social/render/carousel.mjs social/posts/<file>.html out/<dir>
// The page must define window.SLIDES (count) and window.show(i).
import { chromium } from "playwright"; import fs from "node:fs"; import { serve } from "./serve.mjs";
const [, , page, dir] = process.argv; const port = 4812;
const server = await serve(port); fs.mkdirSync(dir, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || (fs.existsSync("/usr/bin/google-chrome") ? "/usr/bin/google-chrome" : undefined) });
const tab = await (await browser.newContext({ viewport: { width: 1080, height: 1350 } })).newPage();
await tab.goto(`http://127.0.0.1:${port}/${page}`); await tab.evaluate(() => document.fonts.ready); await tab.waitForTimeout(400);
const n = await tab.evaluate(() => window.SLIDES);
for (let i = 0; i < n; i++) { await tab.evaluate((i) => window.show(i), i); await tab.screenshot({ path: `${dir}/slide-${i + 1}.png` }); }
await browser.close(); server.close(); console.log(`Saved ${n} slides to ${dir}`);
