import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#090909",
          color: "#F3F1EB",
        }}
      >
        <div
          style={{
            display: "flex",
            fontFamily: "Arial, Helvetica, sans-serif",
            fontSize: 56,
            fontWeight: 600,
            letterSpacing: -2.5,
          }}
        >
          <span style={{ color: "#ffffff" }}>blis</span>
          <span style={{ color: "#9299a3" }}>xscript</span>
        </div>
        <div
          style={{
            fontSize: 72,
            lineHeight: 1.05,
            fontFamily: "Georgia, serif",
          }}
        >
          I build digital products with purpose.
        </div>
      </div>
    ),
    { ...size }
  );
}
