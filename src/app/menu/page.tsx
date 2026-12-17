import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/data/business";
import { FullMenuSection } from "@/components/menu/FullMenuSection";
import { HowToOrderSection } from "@/components/order/HowToOrderSection";
import { createPageMetadata } from "@/app/shared-metadata";

export const metadata: Metadata = createPageMetadata({
  path: "/menu",
  title: "Menu Lengkap",
  description: `Lihat daftar menu makanan dan minuman ${BUSINESS_INFO.name} di ${BUSINESS_INFO.address.shortLocation}: Porsi Biasa, Porsi Komplit, Porsi Pisah, dan minuman segar. Pesan langsung via WhatsApp.`,
});

export default function MenuPage() {
  return (
    <>
      <FullMenuSection />
      <HowToOrderSection variant="light" />
    </>
  );
}
