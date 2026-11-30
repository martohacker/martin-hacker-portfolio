/**
 * Regenerates desktop/mobile/cover WebP for public project sites.
 * Waits for fonts + settled network + non-placeholder images.
 */
import { chromium } from "@playwright/test";
import { mkdir, writeFile, copyFile } from "node:fs/promises";
import path from "node:path";
import { execFileSync } from "node:child_process";

const targets = [
  {
    slug: "dys-importadora",
    url: "https://dys-importadora.com",
    note: "Confirm current live UI still matches Martin’s delivered catalog work before strong attribution.",
  },
  {
    slug: "arcoiris",
    url: "https://geriatricoarcoiris.com.ar/",
    note: "Public WordPress site listed in portfolio.",
  },
  {
    slug: "beresoft",
    url: "https://beresoft.com.ar/",
    note: "Public corporate site.",
  },
];

async function waitForVisualReady(page) {
  await page.waitForLoadState("domcontentloaded");
  await page.evaluate(async () => {
    if (document.fonts?.ready) await document.fonts.ready;
  });
  // Soft wait for images; ignore failures for lazy offscreen.
  await page.waitForLoadState("networkidle", { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const incomplete = await page.evaluate(() => {
    const imgs = [...document.images].filter((img) => {
      const rect = img.getBoundingClientRect();
      if (rect.width < 40 || rect.height < 40) return false;
      if (rect.bottom < 0 || rect.top > window.innerHeight * 1.5) return false;
      return !(img.complete && img.naturalWidth > 0);
    });
    return imgs.length;
  });
  if (incomplete > 0) {
    await page.waitForTimeout(2500);
  }
}

function toWebp(pngPath, webpPath) {
  // Prefer sharp via npx if available; else keep PNG and note — try magick/cwebp.
  try {
    execFileSync(
      "npx",
      ["--yes", "sharp-cli", "--input", pngPath, "--output", webpPath],
      { stdio: "ignore" },
    );
    return true;
  } catch {
    try {
      execFileSync("cwebp", ["-q", "82", pngPath, "-o", webpPath], {
        stdio: "ignore",
      });
      return true;
    } catch {
      return false;
    }
  }
}

async function captureSite(browser, target) {
  const outDir = path.resolve("public/work", target.slug);
  await mkdir(outDir, { recursive: true });
  const report = { slug: target.slug, url: target.url, note: target.note, ok: true, files: [] };

  for (const [name, viewport] of [
    ["desktop", { width: 1440, height: 900 }],
    ["mobile", { width: 390, height: 844 }],
  ]) {
    const context = await browser.newContext({
      viewport,
      deviceScaleFactor: name === "mobile" ? 2 : 1,
    });
    const page = await context.newPage();
    try {
      const res = await page.goto(target.url, {
        waitUntil: "domcontentloaded",
        timeout: 45000,
      });
      if (!res || !res.ok()) {
        report.ok = false;
        report.error = `HTTP ${res?.status()}`;
        await context.close();
        continue;
      }
      await waitForVisualReady(page);
      // Dismiss common cookie banners if present (non-destructive click).
      const banner = page.getByRole("button", {
        name: /aceptar|accept|ok|cerrar|close|entendi/i,
      });
      if (await banner.count()) {
        await banner.first().click({ timeout: 1000 }).catch(() => {});
        await page.waitForTimeout(400);
      }
      const png = path.join(outDir, `${name}.png`);
      const webp = path.join(outDir, `${name}.webp`);
      await page.screenshot({ path: png, fullPage: false });
      if (toWebp(png, webp)) {
        report.files.push(`${name}.webp`);
      } else {
        // Keep existing webp if conversion fails; still update via png rename skip
        report.ok = false;
        report.error = (report.error || "") + ` webp_convert_failed:${name}`;
        report.files.push(`${name}.png`);
      }
    } catch (e) {
      report.ok = false;
      report.error = String(e);
    }
    await context.close();
  }

  // Cover from desktop webp if present
  const desktopWebp = path.join(outDir, "desktop.webp");
  const coverWebp = path.join(outDir, "cover.webp");
  const flatWebp = path.resolve("public/work", `${target.slug}.webp`);
  try {
    await copyFile(desktopWebp, coverWebp);
    await copyFile(desktopWebp, flatWebp);
    report.files.push("cover.webp", `${target.slug}.webp`);
  } catch {
    // ignore if desktop missing
  }

  return report;
}

async function main() {
  const browser = await chromium.launch();
  const reports = [];
  for (const target of targets) {
    reports.push(await captureSite(browser, target));
  }
  await browser.close();
  await writeFile(
    "tmp-capture-report.json",
    JSON.stringify(reports, null, 2),
  );
  console.log(JSON.stringify(reports, null, 2));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
