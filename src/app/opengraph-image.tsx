import { ImageResponse } from "next/og";
import { site } from "@/content";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#170d56", color: "#eeeef3" }}>
        <div style={{ fontSize: 34 }}>{site.name}</div>
        <div style={{ fontSize: 84, lineHeight: 1.05 }}>{site.headline}</div>
      </div>
    ),
    size,
  );
}
