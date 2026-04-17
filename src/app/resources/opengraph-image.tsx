import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Writing by Ricardo Ramirez";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#FAFAFA",
          color: "#09090B",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "18px",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#71717A",
            fontFamily: "sans-serif",
          }}
        >
          <span
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "40px",
              height: "40px",
              background: "#09090B",
              color: "#FAFAFA",
              borderRadius: "6px",
              fontSize: "15px",
              fontWeight: 600,
              letterSpacing: 0,
            }}
          >
            RR
          </span>
          <span>Ricardo Ramirez · Writing</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div style={{ fontSize: "108px", lineHeight: 0.95, letterSpacing: "-0.02em" }}>
            Built to
            <br />
            <span style={{ fontStyle: "italic", color: "#71717A" }}>share.</span>
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#71717A",
              fontFamily: "sans-serif",
              maxWidth: "820px",
              lineHeight: 1.4,
            }}
          >
            Guides, frameworks, and playbooks on AI, product operations, and
            the emerging Product Builder role.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "18px",
            color: "#71717A",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            fontFamily: "sans-serif",
            borderTop: "1px solid #E4E4E7",
            paddingTop: "24px",
          }}
        >
          <span>ricardobuilds.com/resources</span>
          <span>Product Builder · Founder, Sprintt</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
