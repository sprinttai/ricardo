import { ImageResponse } from "next/og";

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
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "18px",
            letterSpacing: "4px",
            textTransform: "uppercase",
            color: "#71717A",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "44px",
              height: "44px",
              background: "#09090B",
              color: "#FAFAFA",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: 700,
              letterSpacing: 0,
            }}
          >
            RR
          </div>
          <div style={{ display: "flex" }}>Ricardo Ramirez · Writing</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "116px",
              lineHeight: 1,
              letterSpacing: "-3px",
              fontWeight: 600,
            }}
          >
            <div style={{ display: "flex" }}>Built to</div>
            <div style={{ display: "flex", color: "#71717A" }}>share.</div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "26px",
              color: "#71717A",
              maxWidth: "820px",
              lineHeight: 1.4,
            }}
          >
            Guides, frameworks, and playbooks on AI, product operations, and
            the Product Builder role.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "18px",
            color: "#71717A",
            letterSpacing: "3px",
            textTransform: "uppercase",
            borderTop: "1px solid #E4E4E7",
            paddingTop: "24px",
          }}
        >
          <div style={{ display: "flex" }}>ricardobuilds.com/resources</div>
          <div style={{ display: "flex" }}>Product Builder · Founder, Sprintt</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
