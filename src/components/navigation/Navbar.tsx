"use client";

import React, { useEffect, useRef, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { getSiteCopy } from "@/data/i18n";
import { useCart } from "@/hooks/useCart";
import { BrandEmblem } from "@/components/ui/BalineseOrnament";

const copy = getSiteCopy("id");

const NAV_LINKS = [
  { href: "#beranda", label: copy.nav.beranda },
  { href: "#menu", label: copy.nav.menu },
  { href: "#tentang-kami", label: copy.nav.tentang },
  { href: "#lokasi", label: copy.nav.lokasi },
] as const;

export function Navbar() {
  const { isHydrated, totals, openDrawer } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const itemCount = isHydrated ? totals.totalItemsCount : 0;

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? "border-b border-[#30231E]/10 bg-[#F8F3E9]/95 shadow-xs backdrop-blur-md"
          : "border-b border-[#30231E]/10 bg-[#F8F3E9]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#beranda"
          className="flex min-w-0 items-center gap-2.5 rounded-lg py-1 focus-visible:outline-[#A94432]"
        >
          <BrandEmblem className="h-9 w-9 shrink-0" />
          <div className="min-w-0">
            <span className="block truncate font-serif text-[14px] font-semibold tracking-tight text-[#30231E] sm:text-lg">
              {BUSINESS_INFO.name}
            </span>
            <span className="hidden text-xs text-[#5C4940] sm:block">
              {BUSINESS_INFO.address.shortLocation} ·{" "}
              {BUSINESS_INFO.hours.openDays}
            </span>
          </div>
        </a>

        {/* Navigasi Desktop */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-medium text-[#30231E]/85 transition-colors hover:text-[#A94432]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Aksi Kanan: Keranjang + CTA + Hamburger */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            data-cart-trigger="true"
            onClick={openDrawer}
            aria-label={`Buka keranjang pesanan (${itemCount} item)`}
            className="relative inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#30231E]/15 bg-white px-3 text-sm font-medium text-[#30231E] shadow-2xs transition-colors hover:border-[#A94432]/40 hover:bg-[#EFE7D8]/60"
          >
            <ShoppingBag className="h-4 w-4 text-[#A94432]" aria-hidden="true" />
            <span className="hidden sm:inline">{copy.nav.keranjang}</span>
            {itemCount > 0 ? (
              <span className="tabular-nums inline-flex min-w-5 items-center justify-center rounded-full bg-[#A94432] px-1.5 py-0.5 text-xs font-semibold text-white">
                {itemCount}
              </span>
            ) : null}
          </button>

          <a
            href="#menu"
            className="hidden h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#A94432] px-4 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#8C3526] sm:inline-flex"
          >
            {copy.nav.pesanSekarang}
          </a>

          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={
              mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
            }
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#30231E]/15 bg-white text-[#30231E] transition-colors hover:bg-[#EFE7D8] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Navigasi Mobile & Tablet */}
      {mobileMenuOpen ? (
        <div
          id="mobile-navigation"
          className="border-t border-[#30231E]/10 bg-[#F8F3E9] px-4 py-4 lg:hidden"
        >
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#30231E] transition-colors hover:bg-[#EFE7D8]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 border-t border-[#30231E]/10 pt-3">
              <a
                href="#menu"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-11 w-full items-center justify-center rounded-lg bg-[#A94432] text-sm font-semibold text-white transition-colors hover:bg-[#8C3526]"
              >
                {copy.nav.pesanSekarang}
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
