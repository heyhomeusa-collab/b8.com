import type { Metadata } from "next";
import { JetBrains_Mono, Outfit } from "next/font/google";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: "%s | Brain8" },
  description: SITE_DESCRIPTION,
  applicationName: "Brain8",
  publisher: "HeyHome LLC",
  icons: {
    icon: [{ url: "/images/brain8-icon.png", type: "image/png", sizes: "96x96" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Brain8",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    images: [{ url: "/images/brain8-hero-lockup.webp", width: 1198, height: 389, alt: "Brain8 Cognitive Arcade" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${outfit.variable} ${mono.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
