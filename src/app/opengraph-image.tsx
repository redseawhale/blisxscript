import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const [logoBuf, profileBuf] = await Promise.all([
    readFile(path.join(process.cwd(), "public/images/logo.png")),
    readFile(path.join(process.cwd(), "public/images/profile.jpg")),
  ]);
  const logoDataUrl = `data:image/png;base64,${logoBuf.toString("base64")}`;
  const profileDataUrl = `data:image/jpeg;base64,${profileBuf.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "stretch",
          background: "#090909",
          color: "#F3F1EB",
        }}
      >
        <div
          style={{
            width: "62%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "72px 48px 72px 76px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoDataUrl} alt="blisxscript" width={310} height={58} />
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                fontSize: 64,
                lineHeight: 1.04,
                fontFamily: "Georgia, serif",
                color: "#F3F1EB",
              }}
            >
              I build digital products with purpose.
            </div>
            <div
              style={{
                marginTop: 28,
                fontSize: 18,
                letterSpacing: 4,
                textTransform: "uppercase",
                color: "#A3A3A3",
                fontFamily: "monospace",
              }}
            >
              Bliss — Full-Stack Developer &amp; Digital Builder
            </div>
          </div>
        </div>

        <div
          style={{
            width: "38%",
            height: "100%",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            overflow: "hidden",
            borderLeft: "1px solid #242424",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profileDataUrl}
            alt="Bliss"
            width={456}
            height={580}
            style={{ objectFit: "cover" }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
