import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

interface GuideOgParams {
  title: string;
  tag: string;
  readingTime: number;
  featured?: boolean;
}

export function renderGuideOg({
  title,
  tag,
  readingTime,
  featured,
}: GuideOgParams) {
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
            justifyContent: "space-between",
            fontSize: "18px",
            color: "#71717A",
            letterSpacing: "4px",
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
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
            <div style={{ display: "flex", letterSpacing: "4px" }}>Ricardo Ramirez</div>
          </div>
          <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                padding: "8px 16px",
                border: "1px solid #D4D4D8",
                borderRadius: "8px",
                fontSize: "16px",
                letterSpacing: "3px",
              }}
            >
              {tag}
            </div>
            {featured && (
              <div
                style={{
                  display: "flex",
                  padding: "8px 16px",
                  background: "#09090B",
                  color: "#FAFAFA",
                  borderRadius: "8px",
                  fontSize: "16px",
                  letterSpacing: "3px",
                }}
              >
                Featured
              </div>
            )}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: title.length > 32 ? "88px" : "116px",
              lineHeight: 1,
              letterSpacing: "-3px",
              fontWeight: 600,
              maxWidth: "1060px",
            }}
          >
            {title}.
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
          <div style={{ display: "flex" }}>ricardobuilds.com</div>
          <div style={{ display: "flex" }}>
            {readingTime} min read · Writing by RR
          </div>
        </div>
      </div>
    ),
    { ...ogSize },
  );
}
