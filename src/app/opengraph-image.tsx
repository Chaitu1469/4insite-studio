import { ImageResponse } from "next/og";

export const alt = "4Insite Studio — Interior Design Vijayawada by SV Architects";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F6F4EF",
          color: "#1C1B19",
          padding: "76px 84px",
          border: "18px solid #EDE9E1",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 18,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: "#686259",
          }}
        >
          <span>4Insite Studio — by SV Architects</span>
          <span>Vijayawada · Andhra Pradesh</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <h1
            style={{
              fontSize: 82,
              fontWeight: 400,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
              margin: 0,
              fontFamily: "Georgia, serif",
            }}
          >
            Quiet interiors shaped for living.
          </h1>
          <p
            style={{
              fontSize: 28,
              color: "#45413B",
              margin: 0,
              maxWidth: 820,
              lineHeight: 1.4,
            }}
          >
            3BHK Homes · Modular Kitchens · Retail Showrooms · Hospitality
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(28,27,25,0.2)",
            paddingTop: 28,
            fontSize: 20,
            color: "#45413B",
          }}
        >
          <span>50+ Homes Transformed</span>
          <span>+91 72880 91209 · @4insite_studio</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
