import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/**
 * Shared social card: brand-navy stage, signal octagon marker, big claim,
 * proof line. Rendered at build time by the opengraph-image routes, so
 * sharing a link never waits on a runtime image service.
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
          backgroundColor: "#00174D",
          color: "#ffffff",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              backgroundColor: "#3D7BFF",
              transform: "rotate(45deg)",
              display: "flex",
            }}
          />
          <div style={{ fontSize: "34px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            OctanSoft
          </div>
          <div
            style={{
              marginLeft: "auto",
              fontSize: "22px",
              color: "#3D7BFF",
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
            color: "rgba(255,255,255,0.75)",
            borderTop: "2px solid #1B3570",
            paddingTop: "28px",
          }}
        >
          <div style={{ color: "#3D7BFF", fontSize: "26px" }}>★★★★★</div>
          <div>{proof}</div>
          <div style={{ marginLeft: "auto", color: "rgba(255,255,255,0.55)" }}>
            octansoft.com
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
