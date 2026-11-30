import { ImageResponse } from "next/og";
import { getCopy } from "@/content";
import type { Locale } from "@/content/shared";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const copy = getCopy(locale as Locale);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#09090b",
          color: "#fafafa",
          padding: 72,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            color: "#818cf8",
            fontSize: 28,
            letterSpacing: "0.08em",
          }}
        >
          MH
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 64, fontWeight: 500 }}>
            {copy.hero.name.replace(/\.$/, "")}
          </div>
          <div style={{ fontSize: 28, color: "#a1a1aa", maxWidth: 900 }}>
            {copy.hero.headline}
          </div>
        </div>
        <div style={{ fontSize: 22, color: "#818cf8" }}>{copy.hero.eyebrow}</div>
      </div>
    ),
    size,
  );
}
