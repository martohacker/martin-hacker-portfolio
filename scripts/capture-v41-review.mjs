/**
 * 15–25 capturas representativas para PORTFOLIO-V4.1-RELEASE-REVIEW
 */
import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const BASE = process.env.BASE_URL || "http://127.0.0.1:3302";
const OUT = path.resolve("review-v41/captures");

async function setTheme(page, theme) {
  await page.evaluate((t) => {
    localStorage.setItem("theme", t);
    document.documentElement.classList.toggle("dark", t === "dark");
    document.documentElement.style.colorScheme = t;
  }, theme);
  await page.waitForTimeout(150);
}

async function shot(page, name) {
  await page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: false });
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const browser = await chromium.launch();
  const list = [];

  // Immediate hero dark/light desktop + mobile
  for (const [vp, size] of [
    ["desktop", { width: 1440, height: 900 }],
    ["mobile", { width: 390, height: 844 }],
  ]) {
    for (const theme of ["light", "dark"]) {
      const ctx = await browser.newContext({ viewport: size });
      const page = await ctx.newPage();
      await page.goto(`${BASE}/es`, { waitUntil: "domcontentloaded" });
      await setTheme(page, theme);
      const name = `${vp}-${theme}-hero-immediate`;
      await shot(page, name);
      list.push(name);
      await page.waitForTimeout(1200);
      const after = `${vp}-${theme}-hero-after-motion`;
      await shot(page, after);
      list.push(after);
      await ctx.close();
    }
  }

  const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await desktop.newPage();
  await page.goto(`${BASE}/es`, { waitUntil: "networkidle" });
  await setTheme(page, "light");

  for (const [hash, id] of [
    ["#contacto", "contacto"],
    ["#experiencia", "experiencia"],
  ]) {
    await page.locator(hash).scrollIntoViewIfNeeded().catch(() => {});
    await page.waitForTimeout(200);
    const name = `desktop-light-${id}`;
    await shot(page, name);
    list.push(name);
  }

  await page.goto(`${BASE}/es/work?cat=ai`, { waitUntil: "networkidle" });
  await setTheme(page, "light");
  await shot(page, "desktop-light-work-filter-ai");
  list.push("desktop-light-work-filter-ai");

  await page.goto(`${BASE}/es/work/dys-importadora`, { waitUntil: "networkidle" });
  await shot(page, "desktop-light-case-dys");
  list.push("desktop-light-case-dys");

  await page.goto(`${BASE}/es/work/arcoiris`, { waitUntil: "networkidle" });
  await shot(page, "desktop-light-case-arcoiris");
  list.push("desktop-light-case-arcoiris");

  await page.goto(`${BASE}/es/work/chatbot-inmobiliario-rag`, { waitUntil: "networkidle" });
  await shot(page, "desktop-light-case-chatbot");
  list.push("desktop-light-case-chatbot");

  await page.goto(`${BASE}/es/work`, { waitUntil: "networkidle" });
  await shot(page, "desktop-light-catalog");
  list.push("desktop-light-catalog");

  // Ask Martin open
  await page.goto(`${BASE}/es`, { waitUntil: "networkidle" });
  const launcher = page.getByRole("button", { name: /ask martin/i });
  if (await launcher.count()) {
    await launcher.first().click();
    await page.waitForTimeout(300);
    await shot(page, "desktop-light-ask-martin-open");
    list.push("desktop-light-ask-martin-open");
  }
  await desktop.close();

  // Mobile ask martin 320 + 390
  for (const w of [320, 390]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 720 } });
    const p = await ctx.newPage();
    await p.goto(`${BASE}/es`, { waitUntil: "networkidle" });
    await setTheme(p, "light");
    await shot(p, `mobile-${w}-home-launcher`);
    list.push(`mobile-${w}-home-launcher`);
    const btn = p.getByRole("button", { name: /ask martin/i });
    if (await btn.count()) {
      await btn.first().click();
      await p.waitForTimeout(300);
      await shot(p, `mobile-${w}-ask-martin-open`);
      list.push(`mobile-${w}-ask-martin-open`);
    }
    await ctx.close();
  }

  // Private cards / more work section
  const ctx2 = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p2 = await ctx2.newPage();
  await p2.goto(`${BASE}/es`, { waitUntil: "networkidle" });
  await p2.getByText("Más proyectos").scrollIntoViewIfNeeded().catch(() => {});
  await p2.waitForTimeout(300);
  await shot(p2, "desktop-light-private-cards");
  list.push("desktop-light-private-cards");
  await ctx2.close();

  await browser.close();
  await writeFile(path.join(OUT, "manifest.json"), JSON.stringify({ count: list.length, files: list }, null, 2));
  console.log(`Captured ${list.length} → ${OUT}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
