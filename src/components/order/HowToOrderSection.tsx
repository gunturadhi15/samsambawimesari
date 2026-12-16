"use client";

import React from "react";
import { MessageCircle, ShoppingBag } from "lucide-react";
import { getSiteCopy } from "@/data/i18n";
import { useCart } from "@/hooks/useCart";
import { BalineseDivider } from "@/components/ui/BalineseOrnament";

const copy = getSiteCopy("id");

export function HowToOrderSection() {
  const { isHydrated, totals, openDrawer } = useCart();
  const hasItems = isHydrated && totals.totalItemsCount > 0;

  return (
    <section
      id="cara-pesan"
      aria-labelledby="how-to-order-heading"
      className="bg-[#30231E] py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="how-to-order-heading"
            className="font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            {copy.howToOrder.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#F8F3E9]/85">
            {copy.howToOrder.subheading}
          </p>
          <BalineseDivider dark className="mt-5" />
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {copy.howToOrder.steps.map((stepText, index) => (
            <li
              key={stepText}
              className="flex items-start gap-4 rounded-2xl border border-[#C6A15B]/25 bg-white/[0.04] p-5"
            >
              <span className="tabular-nums inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#C6A15B]/50 bg-[#A94432] text-sm font-bold text-white">
                {index + 1}
              </span>
              <p className="pt-1 text-sm leading-relaxed text-[#F8F3E9] sm:text-base">
                {stepText}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col items-center gap-4 text-center">
          <p className="max-w-2xl text-xs leading-relaxed text-[#F8F3E9]/80 sm:text-sm">
            {copy.howToOrder.disclaimer}
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {hasItems ? (
              <button
                type="button"
                onClick={openDrawer}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#A94432] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#8C3526] focus-visible:outline-[#C6A15B]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Buka Keranjang & Pesan via WhatsApp</span>
              </button>
            ) : (
              <a
                href="#menu"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#A94432] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#8C3526] focus-visible:outline-[#C6A15B]"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>Pilih Menu Sekarang</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
