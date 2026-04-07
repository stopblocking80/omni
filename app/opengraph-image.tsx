import { ImageResponse } from "next/og";
import { siteConfig } from "./lib/site";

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
          position: "relative",
          background:
            "linear-gradient(135deg, #060d18 0%, #0b1730 44%, #09172a 100%)",
          color: "#eff5ff",
          overflow: "hidden",
          fontFamily: "Arial",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at top, rgba(103,232,249,0.18), transparent 28%), radial-gradient(circle at bottom right, rgba(245,158,11,0.16), transparent 24%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 90,
            top: 84,
            width: 360,
            height: 360,
            borderRadius: "50%",
            background:
              "radial-gradient(circle at 35% 30%, rgba(255,255,255,0.92), transparent 16%), linear-gradient(135deg, rgba(53,217,255,0.95), rgba(84,83,255,0.78) 58%, rgba(255,79,196,0.64))",
            boxShadow:
              "0 0 40px rgba(53,217,255,0.35), 0 0 90px rgba(255,79,196,0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: 470,
              height: 210,
              borderRadius: "50%",
              border: "3px solid rgba(103,232,249,0.5)",
              transform: "rotate(-24deg)",
            }}
          />
          <div
            style={{
              position: "absolute",
              width: 270,
              height: 470,
              borderRadius: "50%",
              border: "3px solid rgba(239,92,255,0.4)",
              transform: "rotate(26deg)",
            }}
          />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "72px 70px",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              marginBottom: 20,
              fontSize: 22,
              letterSpacing: "0.38em",
              textTransform: "uppercase",
              color: "#a7c3e9",
            }}
          >
            Omnisphere Enterprises
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: 700,
              fontSize: 72,
              lineHeight: 1,
              fontWeight: 700,
              textTransform: "uppercase",
            }}
          >
            Engineered across critical sectors.
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: 620,
              marginTop: 26,
              fontSize: 30,
              lineHeight: 1.35,
              color: "#d3e3fa",
            }}
          >
            {siteConfig.description}
          </div>
        </div>
      </div>
    ),
    size
  );
}
