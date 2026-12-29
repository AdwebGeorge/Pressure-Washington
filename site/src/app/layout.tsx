import type { Metadata, Viewport } from "next";
import { Bevan, Libre_Franklin } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MobileActionBar from "@/components/MobileActionBar";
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

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Pressure Washing Services: Fixed Price, Guaranteed | Pressure Washington",
    template: "%s",
  },
  description:
    "Your local pressure washing company. House washing, roof cleaning, driveways, decks, patios and gutters at a fixed price, with insured crews and a 7-day redo guarantee.",
  openGraph: { siteName: site.name, type: "website", locale: "en_US" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bevan.variable} ${libre.variable} antialiased`}>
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
      </body>
    </html>
  );
}
