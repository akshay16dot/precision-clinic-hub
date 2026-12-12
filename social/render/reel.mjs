// Render a reel template to MP4.
// Usage: node social/render/reel.mjs social/posts/<file>.html out/<name>.mp4
// The page must define window.render(t) (seconds) and window.CUTS = [0, ..., totalSeconds].
import { chromium } from "playwright"; import { spawn, execFileSync } from "node:child_process";
import fs from "node:fs"; import path from "node:path"; import { serve } from "./serve.mjs";
const [, , page, out] = process.argv; if (!page || !out) throw new Error("usage: reel.mjs <page.html> <out.mp4>");
const FPS = 30, port = 4810, work = fs.mkdtempSync("/tmp/meraki-reel-");
const server = await serve(port);
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || (fs.existsSync("/usr/bin/google-chrome") ? "/usr/bin/google-chrome" : undefined) });
const tab = await (await browser.newContext({ viewport: { width: 1080, height: 1920 } })).newPage();
await tab.goto(`http://127.0.0.1:${port}/${page}`); await tab.evaluate(() => document.fonts.ready); await tab.waitForTimeout(500);
const cuts = await tab.evaluate(() => window.CUTS);
const list = [];
for (let s = 0; s < cuts.length - 1; s++) {
  const tmp = path.join(work, `s${s}.tmp.mp4`), fin = path.join(work, `s${s}.mp4`);
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", `${FPS}`, "-c:v", "mjpeg", "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", "-r", `${FPS}`, tmp]);
  for (let f = Math.round(cuts[s] * FPS); f < Math.round(cuts[s + 1] * FPS); f++) {
    await tab.evaluate((t) => window.render(t), f / FPS);
    const buf = await tab.screenshot({ type: "jpeg", quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
  }
  ff.stdin.end(); const code = await new Promise((r) => ff.on("close", r));
  if (code !== 0) throw new Error(`ffmpeg failed on scene ${s}`);
  fs.renameSync(tmp, fin); list.push(`file '${fin}'`);
}
await browser.close(); server.close();
fs.writeFileSync(path.join(work, "list.txt"), list.join("\n"));
fs.mkdirSync(path.dirname(out), { recursive: true });
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", path.join(work, "list.txt"), "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-shortest", "-movflags", "+faststart", out]);
console.log(`Rendered ${out} (${cuts.at(-1)} s)`);
