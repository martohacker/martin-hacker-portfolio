import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

export type WorkMediaKind = "cover" | "desktop" | "mobile" | "diagram" | "other";

export type WorkMediaItem = {
  src: string;
  kind: WorkMediaKind;
  aspect: "16/9" | "9/16" | "4/3" | "1/1";
  /** Optional visitor-facing caption key; UI may omit technical kind labels. */
  labelKey?: "desktop" | "mobile" | "overview";
};

export type CaseMedia = {
  primary: WorkMediaItem | null;
  gallery: WorkMediaItem[];
};

export type WorkVideoSource = {
  src: string;
  type: "video/webm" | "video/mp4";
};

export type WorkVideoCaption = {
  src: string;
  srclang: "es" | "en";
  label: string;
};

export type WorkVideoItem = {
  sources: WorkVideoSource[];
  poster: string | null;
  captions: WorkVideoCaption[];
};

const EXT = /\.(webp|avif|png|jpe?g)$/i;

const KIND_ORDER: Record<WorkMediaKind, number> = {
  cover: 0,
  desktop: 1,
  other: 2,
  diagram: 3,
  mobile: 4,
};

function kindFromName(name: string): WorkMediaKind {
  const base = name.replace(EXT, "").toLowerCase();
  if (base === "cover" || base === "hero") return "cover";
  if (base.includes("desktop") || base.includes("wide")) return "desktop";
  if (base.includes("mobile") || base.includes("phone")) return "mobile";
  if (base.includes("diagram") || base.includes("arch")) return "diagram";
  return "other";
}

function aspectFor(kind: WorkMediaKind): WorkMediaItem["aspect"] {
  if (kind === "mobile") return "9/16";
  if (kind === "diagram") return "4/3";
  return "16/9";
}

function labelKeyFor(kind: WorkMediaKind): WorkMediaItem["labelKey"] {
  if (kind === "desktop") return "desktop";
  if (kind === "mobile") return "mobile";
  if (kind === "cover") return "overview";
  return undefined;
}

function fingerprint(absPath: string): string {
  const stat = statSync(absPath);
  const head = readFileSync(absPath).subarray(0, Math.min(stat.size, 64 * 1024));
  return createHash("sha1")
    .update(String(stat.size))
    .update(head)
    .digest("hex");
}

export function cvFileName(locale: "es" | "en" = "es") {
  return locale === "en" ? "Martin-Hacker-CV-EN.pdf" : "Martin-Hacker-CV-ES.pdf";
}

export function hasCv(locale?: "es" | "en") {
  if (locale === "en") {
    return (
      existsSync(path.join(process.cwd(), "public", "cv", "Martin-Hacker-CV-EN.pdf")) ||
      existsSync(path.join(process.cwd(), "public", "cv-en.pdf"))
    );
  }
  if (locale === "es") {
    return (
      existsSync(path.join(process.cwd(), "public", "cv", "Martin-Hacker-CV-ES.pdf")) ||
      existsSync(path.join(process.cwd(), "public", "cv.pdf"))
    );
  }
  return (
    existsSync(path.join(process.cwd(), "public", "cv", "Martin-Hacker-CV-ES.pdf")) ||
    existsSync(path.join(process.cwd(), "public", "cv.pdf")) ||
    existsSync(path.join(process.cwd(), "public", "cv", "Martin-Hacker-CV-EN.pdf")) ||
    existsSync(path.join(process.cwd(), "public", "cv-en.pdf"))
  );
}

export function cvHref(locale: "es" | "en" = "es") {
  if (locale === "en") {
    if (existsSync(path.join(process.cwd(), "public", "cv", "Martin-Hacker-CV-EN.pdf"))) {
      return "/cv/Martin-Hacker-CV-EN.pdf";
    }
    if (existsSync(path.join(process.cwd(), "public", "cv-en.pdf"))) return "/cv-en.pdf";
  }
  if (existsSync(path.join(process.cwd(), "public", "cv", "Martin-Hacker-CV-ES.pdf"))) {
    return "/cv/Martin-Hacker-CV-ES.pdf";
  }
  if (existsSync(path.join(process.cwd(), "public", "cv.pdf"))) return "/cv.pdf";
  if (existsSync(path.join(process.cwd(), "public", "cv", "Martin-Hacker-CV-EN.pdf"))) {
    return "/cv/Martin-Hacker-CV-EN.pdf";
  }
  return null;
}

export function hasPortrait() {
  return (
    existsSync(path.join(process.cwd(), "public", "about", "portrait.webp")) ||
    existsSync(path.join(process.cwd(), "public", "about", "portrait.jpg"))
  );
}

export function portraitSrc() {
  if (existsSync(path.join(process.cwd(), "public", "about", "portrait.webp"))) {
    return "/about/portrait.webp";
  }
  if (existsSync(path.join(process.cwd(), "public", "about", "portrait.jpg"))) {
    return "/about/portrait.jpg";
  }
  return null;
}

export function employerLogoSrc(slug: string) {
  const webp = path.join(process.cwd(), "public", "employers", `${slug}.webp`);
  const png = path.join(process.cwd(), "public", "employers", `${slug}.png`);
  if (existsSync(webp)) return `/employers/${slug}.webp`;
  if (existsSync(png)) return `/employers/${slug}.png`;
  return null;
}

export function workImagePath(slug: string) {
  return path.join(process.cwd(), "public", "work", `${slug}.webp`);
}

function publicAbs(src: string) {
  return path.join(process.cwd(), "public", src.replace(/^\//, "").replace(/\//g, path.sep));
}

/** Discover real media only. Dedupes by path and by content fingerprint. */
export function getWorkMedia(slug: string): WorkMediaItem[] {
  const items: WorkMediaItem[] = [];
  const seenSrc = new Set<string>();
  const seenHash = new Set<string>();

  const push = (src: string, kind: WorkMediaKind) => {
    if (seenSrc.has(src)) return;
    const abs = publicAbs(src);
    if (!existsSync(abs)) return;
    const hash = fingerprint(abs);
    if (seenHash.has(hash)) return;
    seenSrc.add(src);
    seenHash.add(hash);
    items.push({
      src,
      kind,
      aspect: aspectFor(kind),
      labelKey: labelKeyFor(kind),
    });
  };

  const dir = path.join(process.cwd(), "public", "work", slug);
  const hasDirCover =
    existsSync(dir) &&
    readdirSync(dir).some((name) => {
      const base = name.replace(EXT, "").toLowerCase();
      return EXT.test(name) && (base === "cover" || base === "hero");
    });

  // Prefer gallery folder; skip flat legacy twin when cover.webp already exists.
  const flat = workImagePath(slug);
  if (existsSync(flat) && !hasDirCover) {
    push(`/work/${slug}.webp`, "cover");
  }

  if (existsSync(dir)) {
    const files = readdirSync(dir)
      .filter((name) => EXT.test(name))
      .sort((a, b) => {
        const ka = KIND_ORDER[kindFromName(a)] ?? 9;
        const kb = KIND_ORDER[kindFromName(b)] ?? 9;
        if (ka !== kb) return ka - kb;
        return a.localeCompare(b);
      });
    for (const file of files) {
      push(`/work/${slug}/${file}`, kindFromName(file));
    }
  }

  // If flat was skipped only because cover existed, still allow flat when unique content
  if (existsSync(flat) && hasDirCover) {
    push(`/work/${slug}.webp`, "cover");
  }

  return items.sort((a, b) => KIND_ORDER[a.kind] - KIND_ORDER[b.kind]);
}

/** Primary image for cards/hero + gallery without duplicating the primary. */
export function getCaseMedia(slug: string): CaseMedia {
  const all = getWorkMedia(slug);
  if (!all.length) return { primary: null, gallery: [] };
  const primary = all[0] ?? null;
  const gallery = all.filter((item) => item.src !== primary?.src);
  return { primary, gallery };
}

/** Discover real optional demo video (MP4/WebM) with poster & optional VTT captions. */
export function getProjectVideo(slug: string): WorkVideoItem | null {
  const dir = path.join(process.cwd(), "public", "work", slug);
  if (!existsSync(dir)) return null;

  const sources: WorkVideoSource[] = [];
  if (existsSync(path.join(dir, "demo.webm"))) {
    sources.push({ src: `/work/${slug}/demo.webm`, type: "video/webm" });
  }
  if (existsSync(path.join(dir, "demo.mp4"))) {
    sources.push({ src: `/work/${slug}/demo.mp4`, type: "video/mp4" });
  }
  if (!sources.length) return null;

  let poster: string | null = null;
  for (const name of ["poster.webp", "poster.jpg", "cover.webp", "desktop.webp"]) {
    if (existsSync(path.join(dir, name))) {
      poster = `/work/${slug}/${name}`;
      break;
    }
  }

  const captions: WorkVideoCaption[] = [];
  if (existsSync(path.join(dir, "captions.es.vtt"))) {
    captions.push({
      src: `/work/${slug}/captions.es.vtt`,
      srclang: "es",
      label: "Español",
    });
  }
  if (existsSync(path.join(dir, "captions.en.vtt"))) {
    captions.push({
      src: `/work/${slug}/captions.en.vtt`,
      srclang: "en",
      label: "English",
    });
  }

  return { sources, poster, captions };
}

export function hasWorkImage(slug: string) {
  return getWorkMedia(slug).length > 0;
}
