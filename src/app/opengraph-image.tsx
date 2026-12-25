import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// The preview image shown when your site is shared on LinkedIn, X, WhatsApp, etc.
export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #0F172A 55%, #2563EB 140%)",
          color: "#F8FAFC",
        }}
      >
        <div style={{ fontSize: 80, fontWeight: 700 }}>{site.name}</div>
        <div style={{ fontSize: 40, marginTop: 20, color: "#F97316" }}>{site.tagline}</div>
      </div>
    ),
    size
  );
}
