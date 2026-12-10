import { ImageResponse } from "next/og";

export const alt = "EnterpriseSI - Accelerating Enterprise AI Journey";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Default social share image (inherited by every route without its own).
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#f9f7ef",
          color: "#171717",
        }}
      >
        <div style={{ fontSize: 40, color: "#1569a9", fontWeight: 700 }}>
          EnterpriseSI
        </div>
        <div style={{ fontSize: 76, fontWeight: 800, marginTop: 24, lineHeight: 1.1 }}>
          Accelerating Enterprise AI Journeys
        </div>
        <div style={{ fontSize: 34, marginTop: 28, color: "#525252" }}>
          Agentic AI training, platforms and talent transformation
        </div>
      </div>
    ),
    size,
  );
}
