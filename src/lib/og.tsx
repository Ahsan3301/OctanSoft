import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const logoTile = `data:image/png;base64,${readFileSync(join(process.cwd(), "public/icon-192.png")).toString("base64")}`;

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/**
 * Shared social card: lavender brand field, navy type, gold octagon
 * marker, big claim, proof line. Rendered at build time by the
 * opengraph-image routes, so sharing a link never waits on a runtime
 * image service.
 */
export function ogCard({
  kicker,
  title,
  proof,
}: {
  kicker: string;
  title: string;
  proof: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F4F3FE",
          color: "#141A33",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoTile} width={52} height={52} style={{ borderRadius: "12px" }} alt="" />
          <div style={{ fontSize: "34px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            OctanSoft
          </div>
          <div
            style={{
              marginLeft: "auto",
              fontSize: "22px",
              color: "#4A3FD1",
              letterSpacing: "0.04em",
            }}
          >
            {kicker}
          </div>
        </div>
        <div
          style={{
            fontSize: title.length > 60 ? "64px" : "76px",
            fontWeight: 700,
            lineHeight: 1.04,
            letterSpacing: "-0.02em",
            maxWidth: "1000px",
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "24px",
            color: "#5D5C68",
            borderTop: "2px solid #D7D6EF",
            paddingTop: "28px",
          }}
        >
          <div style={{ color: "#6ee7ff", fontSize: "26px" }}>4.6 on Google</div>
          <div>{proof}</div>
          <div style={{ marginLeft: "auto", color: "#5D5C68" }}>
            octansoft.com
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
