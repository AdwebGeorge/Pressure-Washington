import type { Metadata, Viewport } from "next";
import { Roboto_Slab, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MobileActionBar from "@/components/MobileActionBar";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";

// Roboto Slab matches the lettering in the logo lockups.
const slab = Roboto_Slab({
  variable: "--font-slab",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const source = Source_Sans_3({
  variable: "--font-source",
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
  themeColor: "#0b1220",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${slab.variable} ${source.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col pb-[4.25rem] md:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-base focus:px-4 focus:py-2 focus:text-snow"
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
              areaServed: { "@type": "State", name: "Texas" },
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
