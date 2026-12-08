import { ImageResponse } from "next/og";

export const alt =
  "Muhammad Imran Kazmi — Agentic AI Engineer & AI/ML Researcher";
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
          padding: "64px 72px",
          background:
            "radial-gradient(circle at 85% 20%, rgba(124, 92, 255, 0.28), transparent 45%), radial-gradient(circle at 15% 85%, rgba(34, 211, 238, 0.2), transparent 40%), #060913",
          color: "#E8ECF8",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(255,255,255,0.14)",
              background: "rgba(13, 19, 36, 0.85)",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.18em",
            }}
          >
            <span>MIK</span>
            <span style={{ color: "#22D3EE" }}>/</span>
            <span style={{ color: "#8B95B5", fontSize: 16 }}>
              ISLAMABAD, PAKISTAN
            </span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 18,
              color: "#22D3EE",
              letterSpacing: "0.14em",
            }}
          >
            AI LAB · RESEARCH · AUTOMATION
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              background: "linear-gradient(135deg, #E8ECF8 35%, #22D3EE 100%)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Muhammad Imran Kazmi
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              color: "#8B95B5",
              lineHeight: 1.35,
            }}
          >
            Agentic AI Engineer | PhD Scholar (Generative AI) | AI/ML Researcher
            & Educator
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
          }}
        >
          {["Agentic AI", "n8n Automation", "RAG Pipelines", "Healthcare AI"].map(
            (tag) => (
              <div
                key={tag}
                style={{
                  display: "flex",
                  padding: "10px 20px",
                  borderRadius: "999px",
                  border: "1px solid rgba(124, 92, 255, 0.45)",
                  background: "rgba(20, 27, 51, 0.7)",
                  fontSize: 18,
                  color: "#E8ECF8",
                }}
              >
                {tag}
              </div>
            )
          )}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
