import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — Courses, Faculty & Admissions`;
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
          background: "#101f58",
          color: "white",
        }}
      >
        <div style={{ fontSize: 28, color: "#f36b16", fontWeight: 700 }}>DP</div>
        <div style={{ fontSize: 84, fontWeight: 800, marginTop: 16 }}>{site.name}</div>
        <div style={{ fontSize: 36, marginTop: 20, color: "#cbd5e1" }}>{site.tagline}</div>
      </div>
    ),
    size,
  );
}
