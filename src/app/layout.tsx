import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { InnerHeader } from "@/components/InnerHeader";
import { buildSiteMenu } from "@/content/menu";
import "./landing-header.css";
import "./landing.css";
import { SiteFooter } from "@/components/landing/Landing";
import { SiteChrome } from "@/components/SiteChrome";
import { site } from "@/content/site";
import TypingHeadings from "@/components/TypingHeadings";
import { ScrollToTop } from "@/components/ScrollToTop";
import { ScrollToggle } from "@/components/ScrollToggle";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "LEAD27 | Navigate Through Tensions", template: "%s | LEAD27" },
  description: "LEAD27 is an international leadership conference built around one message: Navigate Through Tensions.",
  openGraph: { siteName: "LEAD27", type: "website", locale: "en" },
  twitter: { card: "summary_large_image" },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  slogan: site.tagline,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${jakarta.variable} ${inter.variable} antialiased`}>
      <head>
        {/* Pre-paint theme stamp (same key as lead27.com): dark by default, honours the saved toggle. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t="dark";try{var s=localStorage.getItem("leadgen-theme");if(s==="light"||s==="dark")t=s}catch(e){}document.documentElement.setAttribute("data-theme",t)})();`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-ink focus:text-paper focus:px-4 focus:py-2">
          Skip To Content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <SiteChrome><InnerHeader menu={buildSiteMenu()} /></SiteChrome>
        <main id="main" className="flex-1">{children}</main>
        <SiteChrome><SiteFooter menu={buildSiteMenu()} /></SiteChrome>
        <TypingHeadings />
        <ScrollToTop />
        <ScrollToggle />
      </body>
    </html>
  );
}
