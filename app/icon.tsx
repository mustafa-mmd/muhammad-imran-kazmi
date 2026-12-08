import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #060913 0%, #141B33 100%)",
          borderRadius: "16px",
          border: "2px solid #7C5CFF",
          color: "#E8ECF8",
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: "0.06em",
        }}
      >
        <span style={{ color: "#E8ECF8" }}>MI</span>
        <span style={{ color: "#22D3EE" }}>K</span>
      </div>
    ),
    {
      ...size,
    }
  );
}
