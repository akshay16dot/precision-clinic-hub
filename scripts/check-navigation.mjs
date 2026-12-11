import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chromium } from "playwright";

const base = process.env.SITE_URL ?? "http://127.0.0.1:4173";
const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
const viewports = [
  { width: 320, height: 568 },
  { width: 390, height: 844 },
  { width: 740, height: 360 },
  { width: 1024, height: 600 },
  { width: 1440, height: 600 },
];
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });

try {
  const result = await Promise.allSettled(viewports.map(async (viewport) => {
    const page = await browser.newPage({ viewport, reducedMotion: "reduce" });
    try {
      for (const route of routes) {
        const response = await page.goto(new URL(route, base).href, { waitUntil: "domcontentloaded" });
        assert(response?.ok(), `${route} returned ${response?.status()}`);
        const header = page.getByRole("navigation", { name: "Main navigation", exact: true });
        await header.waitFor();
        await page.waitForFunction(() => {
          const heading = document.querySelector("#root h1");
          return heading && Object.keys(heading).some((key) => key.startsWith("__reactFiber"));
        });
        await page.evaluate(() => document.fonts.ready);
        const issues = await header.evaluate((nav) => {
          const bounds = nav.getBoundingClientRect();
          const issues = [];
          if (bounds.top < -1 || bounds.left < -1 || bounds.right > innerWidth + 1) issues.push("header outside viewport");
          if (document.documentElement.scrollWidth > innerWidth + 1) issues.push("horizontal scrolling");
          for (const element of nav.querySelectorAll("img, a, button, span")) {
            const box = element.getBoundingClientRect();
            if (!box.width || !box.height) continue;
            if (box.top < bounds.top - 1 || box.bottom > bounds.bottom + 1 ||
                box.left < bounds.left - 1 || box.right > bounds.right + 1) {
              issues.push(`clipped header item ${element.textContent?.trim() || element.getAttribute("aria-label") || element.tagName}`);
            }
          }
          const heading = document.querySelector("#root h1");
          const opening = heading.closest("section, article") ?? heading.parentElement;
          for (const element of opening.querySelectorAll("h1, p")) {
            const range = document.createRange();
            range.selectNodeContents(element);
            for (const line of range.getClientRects()) {
              if (!line.width || !line.height) continue;
              if (line.top < bounds.bottom - 2 || line.left < -1 || line.right > innerWidth + 1) {
                issues.push(`clipped opening text ${element.textContent?.trim()}`);
              }
            }
          }
          return issues;
        });
        assert.deepEqual(issues, [], `${route} at ${viewport.width}×${viewport.height}: ${issues.join(", ")}`);
        if (route === "/maxillofacial-rehabilitation/") {
          const treatment = await header.evaluate((nav) => {
            const mark = nav.querySelector("a svg");
            return [getComputedStyle(nav).backgroundColor, mark?.querySelector("path")?.getAttribute("stroke") ?? ""];
          });
          // Dark header, with the Meraki mark drawn in cream.
          assert.match(treatment[0], /^rgb\(\d{1,2}, \d{1,2}, \d{1,2}\)$/);
          assert.equal(treatment[1].toUpperCase(), "#F4EEE2");
        }
      }
    } finally {
      await page.close();
    }
  }));
  const failures = result.filter((entry) => entry.status === "rejected");
  if (failures.length) throw new AggregateError(failures.map((entry) => entry.reason), "Header checks failed");
  console.log(`Checked the navigation, opening text and page width on ${routes.length} routes across ${viewports.length} viewport sizes.`);
} finally {
  await browser.close();
}
