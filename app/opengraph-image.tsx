import { ImageResponse } from "next/og";

export const alt = "Kaushik Ranjan — Launching January 2027";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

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
          alignItems: "center",
          backgroundColor: "#02060f",
          backgroundImage:
            "radial-gradient(circle at 100% 15%, rgba(63, 169, 245, 0.35) 0%, rgba(23, 60, 107, 0.25) 40%, transparent 70%), radial-gradient(circle at 0% 75%, rgba(63, 169, 245, 0.3) 0%, rgba(23, 60, 107, 0.2) 40%, transparent 70%)",
          padding: "60px 80px",
          position: "relative",
          fontFamily: "sans-serif",
          color: "#eef5ff",
        }}
      >
        {/* Top Header Row */}
        <div
          style={{
            display: "flex",
            width: "100%",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Logo Monogram */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 36,
              fontWeight: 800,
              letterSpacing: "0.15em",
              color: "#ffffff",
              textShadow: "0 0 20px rgba(63, 169, 245, 0.8)",
            }}
          >
            KR
          </div>

          {/* January 2027 Badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 24px",
              borderRadius: 9999,
              backgroundColor: "rgba(4, 12, 28, 0.7)",
              border: "1px solid rgba(160, 200, 255, 0.25)",
              boxShadow: "0 0 30px rgba(63, 169, 245, 0.3)",
              fontSize: 16,
              fontWeight: 600,
              letterSpacing: "0.2em",
              color: "#dbe8fb",
              textTransform: "uppercase",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: "#3fa9f5",
                boxShadow: "0 0 10px #3fa9f5",
              }}
            />
            JANUARY 2027
          </div>
        </div>

        {/* Center Title */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: 88,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1.1,
              color: "#eef5ff",
              textShadow: "0 10px 50px rgba(63, 169, 245, 0.3)",
            }}
          >
            Kaushik Ranjan
          </div>
          <div
            style={{
              marginTop: 20,
              fontSize: 22,
              fontWeight: 400,
              letterSpacing: "0.25em",
              color: "#bed2eb",
              textTransform: "uppercase",
              opacity: 0.85,
            }}
          >
            Creative Technologist &amp; Developer
          </div>
        </div>

        {/* Bottom Banner */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
            width: "100%",
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: "0.2em",
            color: "rgba(190, 210, 235, 0.5)",
            textTransform: "uppercase",
          }}
        >
          <span>Launching Soon</span>
          <span style={{ color: "#3fa9f5" }}>//</span>
          <span>January 2027</span>
          <span style={{ color: "#3fa9f5" }}>//</span>
          <span>Stay Tuned</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
