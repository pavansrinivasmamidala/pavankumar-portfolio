import { renderOgCard, ogSize } from "@/lib/og";

export const alt = "Colophon — how pavankumar.work is built";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return renderOgCard({
    caption: "Colophon",
    title: "Built to spec",
    subtitle: "How this site is built, and how it measures up.",
    footer: "Next.js · React · TypeScript · Tailwind CSS",
  });
}
