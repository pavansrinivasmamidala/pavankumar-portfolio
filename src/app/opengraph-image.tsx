import { person } from "@/content/profile";
import { renderOgCard, ogSize } from "@/lib/og";

export const alt = `${person.name} — ${person.titleLine}`;
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return renderOgCard({
    caption: "Portfolio",
    title: person.name,
    subtitle: person.titleLine,
    footer: "Accessibility · Performance · Testing",
  });
}
