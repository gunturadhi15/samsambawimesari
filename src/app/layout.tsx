import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BUSINESS_INFO } from "@/data/business";
import { CartProvider } from "@/hooks/useCart";
import { LocalBusinessJsonLd } from "@/components/seo/LocalBusinessJsonLd";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { FloatingOrderControls } from "@/components/cart/FloatingOrderControls";
import { getSiteUrl } from "@/lib/site";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["500", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${BUSINESS_INFO.name} — ${BUSINESS_INFO.tagline} di ${BUSINESS_INFO.address.shortLocation}`,
    template: `%s | ${BUSINESS_INFO.name}`,
  },
  description: `Nikmati kelezatan ${BUSINESS_INFO.name} di ${BUSINESS_INFO.address.street}, ${BUSINESS_INFO.address.area}. Tersedia Porsi Biasa, Porsi Komplit, dan Porsi Pisah. Pesan praktis via WhatsApp.`,
  keywords: [
    BUSINESS_INFO.name,
    "Samsam Guling Bali",
    "Kuliner Bali Denpasar",
    "Samsam Guling Renon",
    BUSINESS_INFO.address.street,
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: BUSINESS_INFO.name,
    title: `${BUSINESS_INFO.name} — ${BUSINESS_INFO.tagline}`,
    description: `Sajian samsam guling khas Bali dengan kulit renyah, daging berbumbu, dan aneka pelengkap di ${BUSINESS_INFO.address.area}.`,
    images: [
      {
        url: "/assets/hero/hero-samsam-guling.webp",
        width: 1344,
        height: 756,
        alt: `Ilustrasi sajian ${BUSINESS_INFO.name} khas Bali`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BUSINESS_INFO.name} — ${BUSINESS_INFO.tagline}`,
    description: `Nikmati kelezatan ${BUSINESS_INFO.name} di ${BUSINESS_INFO.address.shortLocation}. Pesan langsung melalui WhatsApp.`,
    images: ["/assets/hero/hero-samsam-guling.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#30231E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen bg-[#F8F3E9] text-[#30231E] antialiased selection:bg-[#A94432] selection:text-white">
        <LocalBusinessJsonLd />
        <CartProvider>
          <MotionProvider>
            <div className="flex min-h-screen flex-col">
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#A94432] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
              >
                Langsung ke konten utama
              </a>

              <Navbar />

              <main id="main-content" className="flex-1">
                {children}
              </main>

              <Footer />
              <CartDrawer />
              <FloatingOrderControls />
            </div>
          </MotionProvider>
        </CartProvider>
      </body>
    </html>
  );
}
