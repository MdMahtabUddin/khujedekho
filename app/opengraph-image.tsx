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
                width: "54px",
                height: "54px",
                borderRadius: "15px",
                background: "linear-gradient(135deg, #10b981 0%, #059669 55%, #064e3b 100%)",
                border: "1px solid rgba(255,255,255,0.22)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="34" height="34" viewBox="0 0 40 40" fill="none">
                <circle cx="18" cy="18" r="8.5" stroke="#FFFFFF" strokeWidth="3.2" />
                <path
                  d="M24.4 24.4L30.5 30.5"
                  stroke="#FFFFFF"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                />
                <path
                  d="M21.8 14.2L19.1 21.8L17.5 18.5L14.2 16.9L21.8 14.2Z"
                  fill="#A7F3D0"
                />
              </svg>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "30px", fontWeight: 800, letterSpacing: "-0.5px" }}>
                KhujeDekho
              </span>
              <span style={{ fontSize: "15px", color: "#a7f3d0", fontWeight: 600 }}>
                khujedekho.xyz • Bangladesh Civic Platform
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
              "12+ Govt Services",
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
    {
      ...size,
      headers: {
        "Cache-Control": "public, max-age=86400, s-maxage=31536000, immutable",
      },
    }
  );
}
