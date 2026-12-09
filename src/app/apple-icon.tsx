import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const mono = await readFile(join(process.cwd(), "src/assets/og/GeistMono-Bold.ttf"));

export default async function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#141414",
        color: "#F5F3EE",
        fontFamily: "Geist Mono",
        fontSize: 84,
        fontWeight: 700,
        letterSpacing: -4,
      }}
    >
      PK
      <div style={{ width: 40, height: 8, background: "#FF4F00", marginTop: 6 }} />
    </div>,
    { ...size, fonts: [{ name: "Geist Mono", data: mono, weight: 700, style: "normal" }] },
  );
}
