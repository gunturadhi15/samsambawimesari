"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Clock, MapPin, ShoppingBag, UtensilsCrossed } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { getSiteCopy } from "@/data/i18n";
import { useCart } from "@/hooks/useCart";

const copy = getSiteCopy("id");

export function HeroSection() {
  const router = useRouter();
  const { openDrawer, totals, isHydrated } = useCart();

  const handleOrderClick = () => {
    if (isHydrated && totals.totalItemsCount > 0) {
      openDrawer();
      return;
    }
    router.push("/menu");
  };

  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-[#30231E] text-white"
    >
      {/* Gambar Hero — Prioritas tinggi tanpa layout shift */}
      <div className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[660px]">
        <Image
          src="/assets/hero/hero-samsam-guling.webp"
          alt="Ilustrasi sajian Samsam Guling Bawi Mesari dengan kulit renyah, daging samsam, nasi putih, sate, urutan, sayur, dan sambal mbe"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[72%_center] sm:object-right"
        />

        {/* Scrim hangat untuk kontras teks di kiri & bawah pada mobile */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#30231E]/95 via-[#30231E]/75 to-[#30231E]/35 lg:bg-gradient-to-r lg:from-[#30231E]/95 lg:via-[#30231E]/78 lg:to-[#30231E]/15"
        />

        {/* Garis aksen halus emas Bali di tepi bawah */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#A94432] via-[#C6A15B] to-[#A94432]"
        />

        <div className="relative z-10 mx-auto flex min-h-[540px] max-w-6xl items-end px-4 pb-12 pt-16 sm:min-h-[600px] sm:px-6 sm:pb-16 lg:min-h-[660px] lg:items-center lg:px-8 lg:py-20">
          <div className="max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/45 bg-[#30231E]/75 px-3.5 py-1.5 text-xs font-medium text-[#F8F3E9] backdrop-blur-xs">
              <MapPin className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
              <span>
                {BUSINESS_INFO.address.street},{" "}
                {BUSINESS_INFO.address.shortLocation}
              </span>
            </div>

            <h1 className="font-serif text-3xl font-semibold leading-[1.14] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              {copy.hero.headline}
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#F8F3E9]/90 sm:text-lg">
              {copy.hero.description}
            </p>

            {/* Tombol CTA utama */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/menu"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#A94432] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#8C3526] focus-visible:outline-[#C6A15B]"
              >
                <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
                <span>{copy.hero.ctaMenu}</span>
              </Link>

              <button
                type="button"
                onClick={handleOrderClick}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[#C6A15B]/65 bg-[#30231E]/65 px-6 text-sm font-semibold text-[#F8F3E9] backdrop-blur-xs transition-colors hover:border-[#C6A15B] hover:bg-[#30231E]/90 focus-visible:outline-[#C6A15B]"
              >
                <ShoppingBag className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                <span>{copy.hero.ctaOrder}</span>
              </button>
            </div>

            {/* Info jam operasional terverifikasi */}
            <div className="mt-7 inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-white/15 bg-[#30231E]/75 px-4 py-3 text-xs text-[#F8F3E9]/90 backdrop-blur-xs sm:text-sm">
              <span className="inline-flex items-center gap-2 font-medium text-white">
                <Clock className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                {copy.hero.openHoursLabel}:
              </span>
              <span>
                {BUSINESS_INFO.hours.openDays} {BUSINESS_INFO.hours.openTime}
              </span>
              <span className="text-[#C6A15B]" aria-hidden="true">
                |
              </span>
              <span className="text-[#F8F3E9]/80">
                {BUSINESS_INFO.hours.closedDay}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
