import { ImageResponse } from "next/og";

// Icon used when the site is added to a mobile home screen (iOS/Android).
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 110,
          fontWeight: 700,
          color: "white",
          background: "linear-gradient(135deg, #7c3aed 0%, #d946ef 100%)",
        }}
      >
        A
      </div>
    ),
    { ...size }
  );
}
