"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle, ShoppingBag } from "lucide-react";
import { getSiteCopy } from "@/data/i18n";
import { useCart } from "@/hooks/useCart";
import { BalineseDivider } from "@/components/ui/BalineseOrnament";

const copy = getSiteCopy("id");

export function HowToOrderSection({
  variant = "dark",
}: {
  variant?: "dark" | "light";
}) {
  const { isHydrated, totals, openDrawer } = useCart();
  const hasItems = isHydrated && totals.totalItemsCount > 0;
  const isDark = variant === "dark";

  return (
    <section
      id="cara-pesan"
      aria-labelledby="how-to-order-heading"
      className={`py-16 sm:py-20 ${
        isDark ? "bg-[#30231E] text-white" : "bg-[#F8F3E9] text-[#30231E]"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="how-to-order-heading"
            className={`font-serif text-3xl font-semibold tracking-tight sm:text-4xl ${
              isDark ? "text-white" : "text-[#30231E]"
            }`}
          >
            {copy.howToOrder.heading}
          </h2>
          <p
            className={`mt-3 text-base leading-relaxed ${
              isDark ? "text-[#F8F3E9]/85" : "text-[#5C4940]"
            }`}
          >
            {copy.howToOrder.subheading}
          </p>
          <BalineseDivider dark={isDark} className="mt-5" />
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {copy.howToOrder.steps.map((stepText, index) => (
            <li
              key={stepText}
              className={`flex items-start gap-4 rounded-2xl border p-5 ${
                isDark
                  ? "border-[#C6A15B]/25 bg-white/[0.04]"
                  : "border-[#30231E]/10 bg-white shadow-2xs"
              }`}
            >
              <span className="tabular-nums inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#C6A15B]/50 bg-[#A94432] text-sm font-bold text-white">
                {index + 1}
              </span>
              <p
                className={`pt-1 text-sm leading-relaxed sm:text-base ${
                  isDark ? "text-[#F8F3E9]" : "text-[#30231E]"
                }`}
              >
                {stepText}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col items-center gap-4 text-center">
          <p
            className={`max-w-2xl text-xs leading-relaxed sm:text-sm ${
              isDark ? "text-[#F8F3E9]/80" : "text-[#5C4940]"
            }`}
          >
            {copy.howToOrder.disclaimer}
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {hasItems ? (
              <button
                type="button"
                onClick={openDrawer}
                className={`inline-flex h-11 items-center gap-2 rounded-lg bg-[#A94432] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#8C3526] ${
                  isDark ? "focus-visible:outline-[#C6A15B]" : ""
                }`}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Buka Keranjang & Pesan via WhatsApp</span>
              </button>
            ) : (
              <Link
                href="/menu"
                className={`inline-flex h-11 items-center gap-2 rounded-lg bg-[#A94432] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#8C3526] ${
                  isDark ? "focus-visible:outline-[#C6A15B]" : ""
                }`}
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>Pilih Menu Sekarang</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
