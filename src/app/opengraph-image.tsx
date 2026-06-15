import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const runtime = "edge";
export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background:
            "radial-gradient(60% 60% at 50% 0%, #11213f 0%, #05070d 70%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            color: "#8ec1ff",
            fontSize: 34,
            fontWeight: 600,
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "rgba(59,130,246,0.18)",
              border: "1px solid rgba(59,130,246,0.35)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 3l7 2.5v5C19 15 16 19 12 21 8 19 5 15 5 10.5v-5L12 3z"
                fill="rgba(59,130,246,0.25)"
                stroke="#8ec1ff"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M9 12l2 2 4-4.5"
                stroke="#34d399"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          {siteConfig.name}
        </div>

        <div
          style={{
            marginTop: 48,
            fontSize: 76,
            lineHeight: 1.05,
            fontWeight: 700,
            color: "white",
            maxWidth: 900,
            letterSpacing: -1.5,
          }}
        >
          The Trust Layer for the Internet.
        </div>

        <div
          style={{
            marginTop: 28,
            fontSize: 32,
            color: "#94a3b8",
            maxWidth: 820,
          }}
        >
          Know what&rsquo;s safe to trust before you click, reply, pay, invest,
          or share.
        </div>
      </div>
    ),
    { ...size },
  );
}
