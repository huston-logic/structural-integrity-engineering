import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/content/site";
import { fontVariables } from "@/lib/fonts";
import { OG_IMAGE_PATH, ogImages, siteName } from "@/lib/metadata";
import { EDIT_MARKERS } from "@/edit-mode/marker-flag";
import { TRY_IT } from "@/edit-mode/try-it-build";
import { EDIT_LOADER, TRY_IT_LOADER } from "@/edit-mode/loader";
import { getPage } from "@/lib/pages";
import { TagsSlot } from "@/tracking/tags-slot";
import { siteConfig as base } from "../../site.config";
import "./palette.css";
import "./globals.css";

// The site-wide default title and description are the home page's (src/content/pages/home.json).
const home = getPage("/");

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: home?.title ?? siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: home?.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.founder }],
  openGraph: {
    type: "website",
    siteName: siteName(),
    locale: "en_US",
    images: ogImages(),
  },
  twitter: { card: "summary_large_image", images: [OG_IMAGE_PATH] },
};

export const viewport: Viewport = {
  themeColor: base.theme.colors.dusk,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-scroll-behavior: hl.css sets `scroll-behavior: smooth` on html (§9.1). Since Next 16 the router no longer
    // switches it off for a page change, so a new page glided to whichever section its scrollIntoView calls ended on.
    // This attribute asks Next to switch it off during the page change only (tests/a11y/navigation.spec.ts).
    <html lang="en" suppressHydrationWarning className={fontVariables} data-scroll-behavior="smooth">
      {/* Two literal heads, not a `null` child: a build without Edit mode must serialize exactly as before. The template's
          lead-source capture script (src/tracking/capture-script.ts) is left out on this site: it sets a first-party
          cookie, and the privacy page wording for it is Grant's decision (docs/SITE-DIFFERENCES.md, D15). */}
      {EDIT_MARKERS ? (
        <head>
          <script>{"document.documentElement.classList.add('js')"}</script>
          <script>{TRY_IT ? TRY_IT_LOADER : EDIT_LOADER}</script>
        </head>
      ) : (
        <head>
          <script>{"document.documentElement.classList.add('js')"}</script>
        </head>
      )}
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-pill bg-amber px-5 py-3 font-bold text-night focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to main content
        </a>
        {/* The header, main and footer come from app/(site)/layout.tsx (SiteChrome). */}
        {/* Before the page: its effects then run before any block's, so a block may report from a mount effect. */}
        <TagsSlot />
        {children}
      </body>
    </html>
  );
}
