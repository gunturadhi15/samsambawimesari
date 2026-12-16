import React from "react";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { Navbar } from "@/components/navigation/Navbar";
import { HeroSection } from "@/components/hero/HeroSection";
import { QuickInfoStrip } from "@/components/layout/QuickInfoStrip";
import { FeaturedMenuSection } from "@/components/menu/FeaturedMenuSection";
import { AboutSection } from "@/components/about/AboutSection";
import { FullMenuSection } from "@/components/menu/FullMenuSection";
import { GallerySection } from "@/components/gallery/GallerySection";
import { HowToOrderSection } from "@/components/order/HowToOrderSection";
import { LocationSection } from "@/components/location/LocationSection";
import { Footer } from "@/components/footer/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { FloatingOrderControls } from "@/components/cart/FloatingOrderControls";

export default function HomePage() {
  return (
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
          <HeroSection />
          <QuickInfoStrip />
          <FeaturedMenuSection />
          <AboutSection />
          <FullMenuSection />
          <GallerySection />
          <HowToOrderSection />
          <LocationSection />
        </main>

        <Footer />
        <CartDrawer />
        <FloatingOrderControls />
      </div>
    </MotionProvider>
  );
}
