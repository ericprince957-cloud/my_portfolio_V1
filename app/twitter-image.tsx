import { ImageResponse } from "next/og";

export const alt = "Vector Codes Nigeria — Software Engineering & Digital Business Solutions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", background: "#FAF9F6", color: "#191919", padding: "76px", border: "14px solid #8B6914" }}>
        <div style={{ display: "flex", color: "#8B6914", fontSize: 28, letterSpacing: 9, fontWeight: 700 }}>VECTOR CODES NIGERIA</div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 42, fontSize: 66, lineHeight: 1.12, fontWeight: 700 }}>
          <span>Software Engineering</span>
          <span>&amp; Digital Business Solutions</span>
        </div>
        <div style={{ display: "flex", marginTop: 30, color: "#68665F", fontSize: 28 }}>Building digital systems for businesses across Nigeria.</div>
        <div style={{ display: "flex", position: "absolute", bottom: 42, right: 76, color: "#8B6914", fontSize: 22 }}>www.vectorcodes.com.ng</div>
      </div>
    ),
    { ...size }
  );
}
