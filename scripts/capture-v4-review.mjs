/**
 * Capturas representativas para PORTFOLIO-V4-REVIEW (Chromium via Playwright).
 * Uso: node scripts/capture-v4-review.mjs
 * Requiere next start en BASE_URL (default http://127.0.0.1:3302) con AI_MOCK=1.
 */
import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const BASE = process.env.BASE_URL || "http://127.0.0.1:3302";
const OUT = path.resolve("review-v4/captures");

const viewports = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
};

const routes = [
  { id: "home", path: "/es", full: true },
  { id: "home-en", path: "/en", full: true },
  { id: "work", path: "/es/work", full: true },
  { id: "work-filter-ai", path: "/es/work?cat=ai", full: false },
  { id: "work-filter-web", path: "/es/work?cat=web", full: false },
  { id: "case-dys", path: "/es/work/dys-importadora", full: true },
  { id: "case-chatbot", path: "/es/work/chatbot-inmobiliario-rag", full: true },
  { id: "case-arcoiris", path: "/es/work/arcoiris", full: true },
  { id: "case-beresoft", path: "/es/work/beresoft", full: false },
  { id: "case-beresoapi", path: "/es/work/beresoapi", full: false },
];

async function shot(page, name, fullPage = false) {
  const file = path.join(OUT, `${name}.png`);
  await page.screenshot({ path: file, fullPage });
  return file;
}

async function setTheme(page, theme) {
  await page.evaluate((t) => {
    localStorage.setItem("theme", t);
    document.documentElement.classList.toggle("dark", t === "dark");
    document.documentElement.style.colorScheme = t;
  }, theme);
  await page.waitForTimeout(200);
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const browser = await chromium.launch();
  const list = [];

  for (const [vpName, vp] of Object.entries(viewports)) {
    const context = await browser.newContext({
      viewport: vp,
      colorScheme: "light",
    });
    const page = await context.newPage();

    for (const theme of ["light", "dark"]) {
      for (const route of routes) {
        // Skip some combinations to stay ~30–45 images
        if (vpName === "mobile" && theme === "dark" && !route.id.startsWith("home") && route.id !== "work" && !route.id.startsWith("case-dys") && !route.id.startsWith("case-chatbot")) {
          continue;
        }
        if (vpName === "desktop" && theme === "dark" && route.id.startsWith("work-filter")) {
          continue;
        }
        if (vpName === "mobile" && route.id.startsWith("work-filter") && theme === "dark") {
          continue;
        }

        await page.goto(`${BASE}${route.path}`, { waitUntil: "networkidle" });
        await setTheme(page, theme);
        const name = `${vpName}-${theme}-${route.id}`;
        await shot(page, name, route.full && vpName === "desktop" && theme === "light");
        list.push(name);
      }
    }

    // Sections on home (desktop light only)
    if (vpName === "desktop") {
      await page.goto(`${BASE}/es`, { waitUntil: "networkidle" });
      await setTheme(page, "light");
      for (const [hash, label] of [
        ["#experiencia", "experiencia"],
        ["#sobre-mi", "sobre-mi"],
        ["#contacto", "contacto"],
      ]) {
        await page.locator(hash).scrollIntoViewIfNeeded().catch(() => {});
        await page.waitForTimeout(300);
        const name = `desktop-light-section-${label}`;
        await shot(page, name, false);
        list.push(name);
      }

      // Ask Martin open
      await page.goto(`${BASE}/es`, { waitUntil: "networkidle" });
      await setTheme(page, "light");
      const launcher = page.getByRole("button", { name: /ask martin|preguntar|asistente/i });
      if (await launcher.count()) {
        await launcher.first().click();
        await page.waitForTimeout(400);
        const name = "desktop-light-ask-martin";
        await shot(page, name, false);
        list.push(name);
      }
    }

    await context.close();
  }

  // Extra responsive widths (light home only)
  for (const w of [320, 768, 1024, 1920]) {
    const context = await browser.newContext({
      viewport: { width: w, height: Math.round(w * 0.7) },
    });
    const page = await context.newPage();
    await page.goto(`${BASE}/es`, { waitUntil: "networkidle" });
    await setTheme(page, "light");
    const name = `responsive-${w}-home`;
    await shot(page, name, false);
    list.push(name);
    await context.close();
  }

  await browser.close();
  await writeFile(
    path.join(OUT, "manifest.json"),
    JSON.stringify({ count: list.length, files: list }, null, 2),
  );
  console.log(`Captured ${list.length} screenshots → ${OUT}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
