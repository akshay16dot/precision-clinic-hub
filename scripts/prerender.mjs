// Prerender: renders every route of the built SPA to static HTML.
// Runs after `vite build`. Output: dist/<route>/index.html with full body
// content and correct per-route head tags, so crawlers that do not execute
// JavaScript (GPTBot, ClaudeBot, PerplexityBot, social preview bots) receive
// the real page.
import { createServer } from "node:http";
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { chromium } from "playwright";

const DIST = new URL("../dist", import.meta.url).pathname;
const PORT = 4173;
const shell = readFileSync(join(DIST, "index.html"));

const ROUTES = [
  "/",
  "/dental-exams-hamilton-nj",
  "/new-patients-hamilton-nj",
  "/dental-crowns-bridges-hamilton-nj",
  "/tooth-colored-fillings-hamilton-nj",
  "/implant-restoration-hamilton-nj",
  "/dental-second-opinion-hamilton-nj",
  "/preventive-dental-care-hamilton-nj",
  "/about",
  "/meet-the-team",
  "/refer-a-patient",
  "/contact",
  "/traveling-for-care",
  "/locations/hamilton",
  "/dental-implants-new-jersey",
  "/full-arch-implants-new-jersey",
  "/immediate-implant-rehabilitation",
  "/full-mouth-reconstruction-new-jersey",
  "/veneers-aesthetic-reconstruction",
  "/maxillofacial-rehabilitation",
  "/smile-design",
  "/tooth-wear-rehabilitation",
  "/teeth-whitening",
  "/clinical-assessment",
  "/virtual-consultation",
  "/patients-traveling-to-hamilton",
  "/prosthodontist-princeton-nj",
  "/prosthodontist-mercer-county-nj",
  "/prosthodontist-robbinsville-cranbury-nj",
  "/prosthodontist-bucks-county-pa",
  "/prosthodontist-new-brunswick-edison-nj",
  "/clinical-cases",
  "/clinical-case/full-mouth-rehabilitation",
  "/clinical-case/bite-reconstruction",
  "/clinical-case/full-arch-implant-reconstruction",
  "/clinical-case/failed-implant-rehabilitation",
  "/clinical-case/implant-overdenture",
  "/clinical-case/anterior-implant-aesthetics",
  "/testimonials",
  "/professional-testimonials",
  "/leave-review",
  "/patient-education",
  "/patient-questions",
  "/professional-education",
  // Maxillofacial prosthetics
  "/nasal-prosthesis",
  "/auricular-prosthesis",
  "/orbital-prosthesis",
  "/facial-prosthesis-insurance-coverage",
  // Revision and specialist choice
  "/failed-dental-implant-revision",
  "/prosthodontist-vs-oral-surgeon",
  // Full-arch commercial cluster
  "/all-on-4-cost-new-jersey",
  "/all-on-4-vs-all-on-6",
  // The STABLE Protocol
  "/stable-protocol",
  // Anterior aesthetics
  "/front-tooth-implant-new-jersey",
  // Legacy URLs: emit static HTML at the old paths so GitHub Pages does not
  // return a 404 before React can redirect to the canonical destination.
  "/education",
  "/aesthetic-dentistry",
  "/guide/dental-implants",
  "/guide/immediate-implants",
  "/guide/full-arch-implants",
  "/guide/teeth-whitening",
  "/guide/veneers",
  "/guide/maxillofacial-rehabilitation",
  "/locations/jersey-city",
];

const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".webmanifest": "application/manifest+json", ".xml": "application/xml", ".txt": "text/plain", ".woff2": "font/woff2" };

// tiny static server with SPA fallback
const server = createServer((req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url, "http://x").pathname);
  let file = join(DIST, urlPath);
  if (!existsSync(file) || statSync(file).isDirectory()) file = join(DIST, "index.html");
  res.setHeader("content-type", MIME[extname(file)] ?? "application/octet-stream");
  res.end(file === join(DIST, "index.html") ? shell : readFileSync(file));
});

await new Promise((r) => server.listen(PORT, "127.0.0.1", r));

// GitHub Pages has no SPA fallback: serve the app shell as 404.html so
// unknown URLs return a real 404 status but still render the branded
// NotFound page client-side.
writeFileSync(join(DIST, "404.html"), readFileSync(join(DIST, "index.html")));

// CI note: on a fresh runner, `npx playwright install chromium` first.
// Locally/container: reuse a preinstalled Chromium via env override.
const executablePath = process.env.CHROMIUM_PATH || undefined;
const browser = await chromium.launch(executablePath ? { executablePath } : {});
const page = await browser.newPage();
await page.route("**/*", route => {
  const { origin } = new URL(route.request().url());
  return origin === `http://127.0.0.1:${PORT}` ? route.continue() : route.abort();
});
let failures = 0;

for (const route of ROUTES) {
  try {
    await page.goto(`http://127.0.0.1:${PORT}${route}`, { waitUntil: "networkidle", timeout: 30000 });
    // let framer-motion entrance animations settle so text is in the DOM
    await page.waitForTimeout(700);
    // Each page already has its own HTML. Keep it readable before JavaScript runs.
    await page.evaluate(() => {
      document.querySelector("body > noscript")?.remove();
      document.querySelector(".meraki-intro")?.remove();
      for (const section of document.querySelectorAll(".reveal-up")) {
        section.classList.remove("reveal-up","is-revealed");
        section.removeAttribute("data-reveal-done");
      }
      for (const element of document.querySelectorAll("main [style]")) {
        if (element.style.opacity === "0" && !element.closest("dialog, form, [aria-hidden=true]")) {
          element.style.removeProperty("opacity");
          element.style.removeProperty("transform");
        }
      }
      for (const anchor of document.querySelectorAll('a[href^="/"]')) {
        const url = new URL(anchor.href);
        if (url.origin === location.origin && !url.pathname.endsWith("/") && !url.pathname.includes(".")) {
          anchor.setAttribute("href", url.pathname + "/" + url.search + url.hash);
        }
      }
    });
    const html = await page.content();
    // absolute-ify nothing; asset URLs are already root-relative from Vite
    const outDir = route === "/" ? DIST : join(DIST, route);
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "index.html"), "<!DOCTYPE html>\n" + html.replace(/^<!DOCTYPE html>\s*/i, ""));
    const title = await page.title();
    const textLen = (await page.evaluate(() => document.body.innerText.length));
    console.log(`ok  ${route}  title="${title.slice(0, 60)}"  bodyText=${textLen}`);
  } catch (e) {
    failures++;
    console.error(`FAIL ${route}: ${e.message}`);
  }
}

await browser.close();
server.close();
if (failures) { console.error(`${failures} route(s) failed`); process.exit(1); }
console.log(`\nPrerendered ${ROUTES.length} routes into dist/`);
