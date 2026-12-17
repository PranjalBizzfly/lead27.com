import type { Metadata } from "next";
import { Suspense } from "react";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { InnerHeader } from "@/components/InnerHeader";
import { buildSiteMenu } from "@/content/menu";
import "./landing-header.css";
import "./landing.css";
import "./footer-recognition.css";
import "./footer-standard.css";
import { SiteFooter } from "@/components/landing/Landing";
import { SiteChrome } from "@/components/SiteChrome";
import { site } from "@/content/site";
import { ScrollToTop } from "@/components/ScrollToTop";
import { AskMe } from "@/components/AskMe";
import { BookDemo } from "@/components/BookDemo";
import { SiteOffer } from "@/components/landing/lead27/SiteOffer";
import { TRACKING_SCRIPT } from "@/lib/salesforge/tracking-script";
import { MASTER_DASHBOARD } from "@/content/master-dashboard";
import { MdThemeSync } from "@/components/md/MdThemeSync";
import { PublicPathProvider } from "@/lib/public-path";
import { publicPathMap } from "@/content/urls";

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
    <html lang="en" data-theme="light" suppressHydrationWarning className={`${jakarta.variable} ${inter.variable} antialiased`}>
      <head>
        {/* Pre-paint theme stamp (same key as lead27.com): dark by default, honours the saved toggle. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t="light";try{var s=localStorage.getItem("leadgen-theme");if(s==="light"||s==="dark")t=s}catch(e){}document.documentElement.setAttribute("data-theme",t)})();`,
          }}
        />
        {/* Master Dashboard: starting light/dark mode, then the one connector tag (Help + Our Other Products + site content). */}
        <script dangerouslySetInnerHTML={{ __html: `window.__mdMode=document.documentElement.getAttribute("data-theme")==="light"?"light":"dark";` }} />
        <script src={`${MASTER_DASHBOARD.url}/md.js`} data-key={MASTER_DASHBOARD.key} defer />
        {/* Salesforge: remembers the first landing page's utm_* and exposes window.salesforgeTracking(). */}
        <script dangerouslySetInnerHTML={{ __html: TRACKING_SCRIPT }} />
        {/* Pre-paint brand-intro flag: homepage only, first visit per session, never with reduced motion.
            Safety net clears it if the client intro never takes over. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement;if(location.pathname!=="/")return;if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;if(sessionStorage.getItem("l27-intro-seen"))return;d.setAttribute("data-intro","on");setTimeout(function(){if(d.getAttribute("data-intro")==="on")d.removeAttribute("data-intro")},9000)}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-ink focus:text-paper focus:px-4 focus:py-2">
          Skip To Content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <PublicPathProvider map={publicPathMap}>
        <SiteChrome><InnerHeader menu={buildSiteMenu()} /></SiteChrome>
        <main id="main" className="flex-1">{children}</main>
        <SiteChrome><SiteFooter menu={buildSiteMenu()} /></SiteChrome>
        <ScrollToTop />
        <MdThemeSync />
        <Suspense fallback={null}><SiteOffer /></Suspense>
        <AskMe />
        <BookDemo />
        </PublicPathProvider>
      </body>
    </html>
  );
}
