import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OgImage() {
  return new ImageResponse(
    (<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#090909", color: "#F3F1EB", fontFamily: "Georgia, serif" }}>
      <div style={{ fontSize: 24, letterSpacing: 6, color: "#A3A3A3", fontFamily: "monospace" }}>BLISXSCRIPT</div>
      <div style={{ fontSize: 72, marginTop: 24, lineHeight: 1.05 }}>I build digital products with purpose.</div>
    </div>),
    { ...size }
  );
}
