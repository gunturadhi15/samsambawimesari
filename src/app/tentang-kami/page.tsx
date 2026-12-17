import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, UtensilsCrossed } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { AboutSection } from "@/components/about/AboutSection";
import { createPageMetadata } from "@/app/shared-metadata";

export const metadata: Metadata = createPageMetadata({
  path: "/tentang-kami",
  title: "Tentang Kami",
  description: `Mengenal ${BUSINESS_INFO.name} yang berdiri pada ${BUSINESS_INFO.foundedDateLabel} di ${BUSINESS_INFO.address.area} — sajian Samsam Guling krispi dengan bumbu rajang Bali yang medok.`,
});

export default function AboutPage() {
  return (
    <>
      <AboutSection />

      <section
        aria-label="Aksi lanjut halaman tentang kami"
        className="border-t border-[#30231E]/10 bg-[#EFE7D8]/55 py-12"
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#30231E]">
              Siap Menikmati Sajian Kami?
            </h2>
            <p className="mt-1 text-sm text-[#5C4940]">
              Pilih porsi favorit Anda atau cek lokasi dan jam operasional di{" "}
              {BUSINESS_INFO.address.shortLocation}.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/menu"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#A94432] px-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#8C3526]"
            >
              <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
              <span>Lihat Daftar Menu</span>
            </Link>
            <Link
              href="/lokasi"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#30231E]/20 bg-white px-5 text-sm font-semibold text-[#30231E] shadow-2xs transition-colors hover:border-[#A94432] hover:text-[#A94432]"
            >
              <MapPin className="h-4 w-4 text-[#A94432]" aria-hidden="true" />
              <span>Lihat Lokasi</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
