import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#09090b",
          color: "#818cf8",
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: "0.04em",
          border: "1px solid #27272a",
        }}
      >
        MH
      </div>
    ),
    size,
  );
}
