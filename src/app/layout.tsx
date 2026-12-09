import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ThemeScript } from "@/components/ThemeScript";
import { person } from "@/content/profile";
import { siteUrls } from "@/content/site";
import "./globals.css";

const description = `${person.name} — ${person.titleLine}. ${person.positioning}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrls.portfolio),
  title: {
    default: `${person.name} — ${person.jobTitle}`,
    template: `%s — ${person.name}`,
  },
  description,
  applicationName: person.name,
  authors: [{ name: person.name }],
  creator: person.name,
  openGraph: {
    type: "website",
    siteName: person.name,
    title: `${person.name} — ${person.jobTitle}`,
    description,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${person.name} — ${person.jobTitle}`,
    description,
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f3ee" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0e0d" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh flex-col">
        <ThemeScript />
        <a
          href="#main"
          className="sr-only z-50 bg-ink px-4 py-3 font-mono text-xs uppercase tracking-[0.08em] text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
