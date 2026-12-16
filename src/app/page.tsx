import React from "react";
import { HeroSection } from "@/components/hero/HeroSection";
import { QuickInfoStrip } from "@/components/layout/QuickInfoStrip";
import { HowToOrderSection } from "@/components/order/HowToOrderSection";
import { GallerySection } from "@/components/gallery/GallerySection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <QuickInfoStrip />
      <HowToOrderSection variant="dark" />
      <GallerySection />
    </>
  );
}
