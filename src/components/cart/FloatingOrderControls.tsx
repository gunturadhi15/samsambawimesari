"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, MessageCircle, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { formatCartTotalSummary } from "@/lib/format";
import { buildWhatsAppDirectUrl } from "@/lib/whatsapp";

export function FloatingOrderControls() {
  const {
    isHydrated,
    totals,
    isDrawerOpen,
    openDrawer,
    toast,
    dismissToast,
  } = useCart();

  const hasCartItems = isHydrated && totals.totalItemsCount > 0;
  const directWaUrl = buildWhatsAppDirectUrl();
  const mobileBarTotal = formatCartTotalSummary(totals);

  return (
    <>
      {/* Live region persisten agar screen reader selalu menerima pengumuman status keranjang */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {toast ? toast.message : ""}
      </div>

      {/* Umpan balik visual saat menu ditambahkan ke pesanan (diposisikan di bawah navbar agar tidak bertabrakan dengan tombol WhatsApp) */}
      <AnimatePresence>
        {toast ? (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={`fixed left-1/2 top-20 z-40 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-between gap-3 rounded-xl border px-4 py-3 shadow-lg ${
              toast.isError
                ? "border-[#A94432] bg-[#30231E] text-white"
                : "border-[#C6A15B]/50 bg-[#30231E] text-white"
            }`}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#A94432] text-white">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="text-xs font-medium leading-snug sm:text-sm">
                {toast.message}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              {!toast.isError ? (
                <button
                  type="button"
                  onClick={() => {
                    dismissToast();
                    openDrawer();
                  }}
                  className="rounded-lg bg-[#A94432] px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#8C3526] focus-visible:outline-[#C6A15B]"
                >
                  Lihat
                </button>
              ) : null}
              <button
                type="button"
                onClick={dismissToast}
                aria-label="Tutup notifikasi"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-white/75 hover:text-white focus-visible:outline-[#C6A15B]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Sticky Bottom Cart Bar untuk Smartphone saat keranjang terisi */}
      <AnimatePresence>
        {hasCartItems && !isDrawerOpen ? (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 bottom-0 z-30 border-t border-[#30231E]/12 bg-white/95 px-4 py-3 shadow-[0_-6px_24px_rgba(48,35,30,0.1)] backdrop-blur-md md:hidden"
          >
            <button
              type="button"
              onClick={openDrawer}
              className="flex h-12 w-full items-center justify-between rounded-xl bg-[#A94432] px-4 text-white shadow-xs transition-colors hover:bg-[#8C3526]"
            >
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums text-sm font-semibold">
                  {totals.totalItemsCount} Item
                </span>
              </div>
              <span className="tabular-nums text-sm font-bold">
                {mobileBarTotal} · Lihat Pesanan
              </span>
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Floating WhatsApp Button — diposisikan aman di atas bottom cart bar saat mobile */}
      {!isDrawerOpen ? (
        <a
          href={directWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat WhatsApp Samsam Guling Bawi Mesari"
          className={`fixed right-4 z-30 inline-flex h-12 items-center gap-2 rounded-full border border-[#C6A15B]/60 bg-[#30231E] px-4 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#A94432] focus-visible:outline-[#C6A15B] sm:right-6 ${
            hasCartItems ? "bottom-20 md:bottom-6" : "bottom-5 md:bottom-6"
          }`}
        >
          <MessageCircle
            className="h-5 w-5 text-[#C6A15B]"
            aria-hidden="true"
          />
          <span className="hidden sm:inline">WhatsApp Kami</span>
        </a>
      ) : null}
    </>
  );
}
