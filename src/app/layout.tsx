import type { Metadata } from "next";
import { Instrument_Sans, Familjen_Grotesk } from "next/font/google";
import { Parallax } from "@/components/v5/Parallax";
import { Dock } from "@/components/v5/Dock";
import "./globals.css";
import "./v5.css";
import "./v5-inner.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { CursorRing } from "@/components/motion/CursorRing";
import { BackToTop } from "@/components/BackToTop";
import { MobileTabBar } from "@/components/MobileTabBar";
import { organizationSchema } from "@/lib/seo";
import { site } from "@/content/site";

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const familjen = Familjen_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const viewport = { themeColor: "#03194B", viewportFit: "cover" as const };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "OctanSoft | Websites, Web Apps & SaaS That Actually Ship",
    template: "%s",
  },
  description: site.description,
  openGraph: {
    siteName: site.name,
    locale: site.locale,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

// Root layout: fonts, theme, motion providers, header/footer chrome.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrument.variable} ${familjen.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd data={{ "@context": "https://schema.org", "@graph": [organizationSchema] }} />
        <MotionProvider>
          <SmoothScroll />
          <CursorRing />
          <BackToTop />
          <MobileTabBar />
          <Header />
          <Dock />
        <Parallax />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
