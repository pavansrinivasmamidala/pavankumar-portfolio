import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

const fontDir = join(process.cwd(), "src/assets/og");

async function loadFonts() {
  const [sans, mono, monoBold] = await Promise.all([
    readFile(join(fontDir, "Geist-SemiBold.ttf")),
    readFile(join(fontDir, "GeistMono-Regular.ttf")),
    readFile(join(fontDir, "GeistMono-Bold.ttf")),
  ]);
  return [
    { name: "Geist", data: sans, weight: 600 as const, style: "normal" as const },
    { name: "Geist Mono", data: mono, weight: 400 as const, style: "normal" as const },
    { name: "Geist Mono", data: monoBold, weight: 700 as const, style: "normal" as const },
  ];
}

// Read once at module load (build time), so the images prerender statically.
const fonts = await loadFonts();

const PAPER = "#F5F3EE";
const INK = "#141414";
const MUTED = "#5F5B54";
const ACCENT = "#FF4F00";

/** A spec-sheet styled social card: caption, big title, footer rule. */
export async function renderOgCard({
  caption,
  title,
  subtitle,
  footer,
}: {
  caption: string;
  title: string;
  subtitle: string;
  footer: string;
}) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: PAPER,
        color: INK,
        padding: "56px 64px",
        fontFamily: "Geist",
        position: "relative",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              background: INK,
              color: PAPER,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "Geist Mono",
              fontWeight: 700,
              fontSize: 24,
            }}
          >
            PK
          </div>
          <div style={{ fontFamily: "Geist Mono", fontSize: 20, letterSpacing: 2, color: MUTED }}>
            {caption.toUpperCase()}
          </div>
        </div>
        <div style={{ width: 22, height: 22, background: ACCENT }} />
      </div>

      <div style={{ display: "flex", flexDirection: "column", marginTop: "auto" }}>
        <div
          style={{
            fontSize: title.length > 14 ? 112 : 148,
            lineHeight: 0.9,
            letterSpacing: -6,
            display: "flex",
          }}
        >
          {title}
          <span style={{ color: ACCENT }}>.</span>
        </div>
        <div style={{ fontSize: 34, lineHeight: 1.25, color: INK, marginTop: 28, maxWidth: 980 }}>
          {subtitle}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: `2px solid ${INK}`,
          marginTop: 40,
          paddingTop: 18,
          fontFamily: "Geist Mono",
          fontSize: 20,
          letterSpacing: 2,
          color: MUTED,
        }}
      >
        <span>{footer.toUpperCase()}</span>
        <span>BUILT TO SPEC</span>
      </div>
    </div>,
    { ...ogSize, fonts },
  );
}
