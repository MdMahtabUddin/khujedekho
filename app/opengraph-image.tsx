// app/opengraph-image.tsx - Dynamic 1200x630 HD OpenGraph & Google Discover Banner
import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "KhujeDekho.xyz - Bangladesh #1 Live Transit, Gold, Forex, Emergency & Civic Super-App";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "linear-gradient(135deg, #09090b 0%, #06281e 55%, #09090b 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Brand Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "14px",
                background: "#10b981",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                fontWeight: 800,
                color: "#052e16",
              }}
            >
              KD
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "30px", fontWeight: 800, letterSpacing: "-0.5px" }}>
                KhujeDekho.xyz
              </span>
              <span style={{ fontSize: "15px", color: "#a7f3d0", fontWeight: 600 }}>
                Bangladesh Civic & Live Utility Platform
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 18px",
              borderRadius: "999px",
              background: "rgba(16, 185, 129, 0.16)",
              border: "1px solid rgba(52, 211, 153, 0.35)",
              color: "#6ee7b7",
              fontSize: "15px",
              fontWeight: 700,
            }}
          >
            24/7 Live Data • Verified Directory
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "980px" }}>
          <div
            style={{
              fontSize: "56px",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-1.5px",
              color: "#ffffff",
            }}
          >
            Bangladesh Transit, Gold, Forex, Emergency & Govt Services Hub
          </div>
          <div
            style={{
              fontSize: "23px",
              lineHeight: 1.45,
              color: "#d4d4d8",
              fontWeight: 500,
            }}
          >
            Metro MRT-6 • Bus & Train Schedules • Live BAJUS Gold & Remittance Rates • 24/7
            Hospitals & Blood Banks • Electricity, Passport, NID & Land Tools
          </div>
        </div>

        {/* Bottom Feature Pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            {[
              "Transit & Routes",
              "BAJUS Gold & Forex",
              "Emergency 999 & ICU",
              "17+ Govt Services",
              "64 Districts",
            ].map((item) => (
              <div
                key={item}
                style={{
                  padding: "8px 16px",
                  borderRadius: "10px",
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#e4e4e7",
                }}
              >
                {item}
              </div>
            ))}
          </div>

          <span style={{ fontSize: "18px", fontWeight: 700, color: "#34d399" }}>
            https://khujedekho.xyz
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
