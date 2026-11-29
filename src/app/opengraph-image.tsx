import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const logoBuf = await readFile(path.join(process.cwd(), "public/images/logo.png"));
  const logoDataUrl = `data:image/png;base64,${logoBuf.toString("base64")}`;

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
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoDataUrl} alt="blisxscript" width={360} height={67} />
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
