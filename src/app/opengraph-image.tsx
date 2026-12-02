import { ImageResponse } from "next/og";
export const alt =
  "GMI Agro Solutions Ltd — Connecting agriculture to global markets.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        background: "#173d2b",
        color: "#f5f2e9",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "70px 85px",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 28,
          letterSpacing: 3,
          color: "#d4c399",
        }}
      >
        GMI AGRO SOLUTIONS LTD
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 84,
          lineHeight: 1.1,
          fontFamily: "serif",
          maxWidth: 950,
        }}
      >
        Connecting agriculture to global markets.
      </div>
      <div
        style={{
          display: "flex",
          borderTop: "1px solid #71836a",
          paddingTop: 24,
          fontSize: 21,
          color: "#d4c399",
        }}
      >
        ROOTED IN NIGERIA. REACHING THE WORLD. · RC 9146679
      </div>
    </div>,
    size,
  );
}
