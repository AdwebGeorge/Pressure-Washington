import type { Metadata, Viewport } from "next";
import { Bevan, Libre_Franklin } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MobileActionBar from "@/components/MobileActionBar";
import PriceSheet from "@/components/PriceSheet";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";
import { areaServed } from "@/lib/towns";

// Bevan is a heavy slab cut for signs and posters, in keeping with the lettering in the logo lockups.
const bevan = Bevan({
  variable: "--font-bevan",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const libre = Libre_Franklin({
  variable: "--font-libre",
  subsets: ["latin"],
  display: "swap",
});

// Link previews need images from an address that is live now. Vercel sets this to the real domain once it is connected.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : site.url),
  title: {
    default: "Southeast Houston Pressure Washing | Pressure Washington",
    template: "%s",
  },
  description:
    "House, roof and driveway washing in Pearland, Friendswood, League City and Clear Lake. One fixed price the same day, and a free redo within 7 days.",
  openGraph: { siteName: site.name, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${bevan.variable} ${libre.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col pb-[var(--bar)]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              name: site.name,
              url: site.url,
              slogan: site.slogan,
              telephone: site.phone.tel,
              email: site.email,
              areaServed,
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: site.name,
              url: site.url,
            },
          ]}
        />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <MobileActionBar />
        <PriceSheet />
      </body>
    </html>
  );
}
