"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { getSiteCopy } from "@/data/i18n";
import { getConfirmedUnitPrice } from "@/data/menu";
import { useCart } from "@/hooks/useCart";
import { useDialogA11y } from "@/hooks/useDialogA11y";
import { MAX_ITEM_QUANTITY, MAX_NOTES_LENGTH } from "@/lib/cart";
import { formatCartTotalSummary, formatRupiah } from "@/lib/format";
import { buildWhatsAppOrderUrl } from "@/lib/whatsapp";

const copy = getSiteCopy("id");

export function CartDrawer() {
  const router = useRouter();
  const {
    isHydrated,
    items,
    notes,
    totals,
    isDrawerOpen,
    closeDrawer,
    incrementItem,
    decrementItem,
    removeItem,
    clearCart,
    setNotes,
  } = useCart();

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useDialogA11y({
    isOpen: isDrawerOpen,
    onClose: closeDrawer,
    containerRef: dialogRef,
    initialFocusRef: closeButtonRef,
    fallbackReturnFocusSelector: '[data-cart-trigger="true"]',
  });

  const handleBackToMenu = () => {
    closeDrawer();
    router.push("/menu");
  };

  const whatsappUrl = buildWhatsAppOrderUrl(items, notes);
  const totalDisplay = formatCartTotalSummary(totals, {
    unconfirmedOnlyText: "Konfirmasi restoran via WA",
    mixedSuffix: " + minuman",
  });

  return (
    <AnimatePresence>
      {isDrawerOpen ? (
        <div
          ref={dialogRef}
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
          tabIndex={-1}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-[#30231E]/60 backdrop-blur-xs"
          />

          {/* Panel Keranjang */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 320 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F8F3E9] shadow-2xl"
          >
            {/* Header Drawer */}
            <div className="flex items-center justify-between border-b border-[#30231E]/12 bg-white px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag
                  className="h-5 w-5 text-[#A94432]"
                  aria-hidden="true"
                />
                <h2
                  id="cart-drawer-title"
                  className="font-serif text-xl font-semibold text-[#30231E]"
                >
                  {copy.cart.title}
                </h2>
                {isHydrated && totals.totalItemsCount > 0 ? (
                  <span className="tabular-nums rounded-full bg-[#A94432] px-2 py-0.5 text-xs font-semibold text-white">
                    {totals.totalItemsCount}
                  </span>
                ) : null}
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeDrawer}
                aria-label="Tutup keranjang pesanan"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#30231E]/12 text-[#30231E] transition-colors hover:bg-[#EFE7D8]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Isi Drawer */}
            {!isHydrated || items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#A94432] shadow-xs">
                  <ShoppingBag className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-[#30231E]">
                  {copy.cart.emptyTitle}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#5C4940]">
                  {copy.cart.emptyDescription}
                </p>
                <button
                  type="button"
                  onClick={handleBackToMenu}
                  className="mt-6 inline-flex h-11 items-center justify-center rounded-lg bg-[#A94432] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#8C3526]"
                >
                  {copy.cart.backToMenu}
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5 py-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#5C4940]">
                      Ringkasan item ({totals.totalItemsCount} porsi/item)
                    </span>
                    <button
                      type="button"
                      onClick={clearCart}
                      className="text-xs font-semibold text-[#A94432] underline underline-offset-2 hover:text-[#8C3526]"
                    >
                      {copy.cart.clearCart}
                    </button>
                  </div>

                  <ul className="space-y-3">
                    {items.map(({ item, quantity, subtotal }) => {
                      const unitPrice = getConfirmedUnitPrice(item);
                      const isAtMaxQuantity = quantity >= MAX_ITEM_QUANTITY;

                      return (
                        <li
                          key={item.id}
                          className="rounded-xl border border-[#30231E]/10 bg-white p-3.5 shadow-2xs"
                        >
                          <div className="flex gap-3">
                            <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-[#EFE7D8]">
                              <Image
                                src={item.image}
                                alt={item.imageAlt}
                                width={160}
                                height={120}
                                className="h-full w-full object-cover"
                              />
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <h3 className="truncate font-serif text-base font-semibold text-[#30231E]">
                                  {item.name}
                                </h3>
                                <button
                                  type="button"
                                  onClick={() => removeItem(item.id)}
                                  aria-label={`Hapus ${item.name} dari keranjang`}
                                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#5C4940] transition-colors hover:bg-[#F8F3E9] hover:text-[#A94432]"
                                >
                                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                                </button>
                              </div>

                              <p className="tabular-nums text-xs text-[#5C4940]">
                                {unitPrice !== null
                                  ? `${formatRupiah(unitPrice)} / item`
                                  : "Harga konfirmasi restoran"}
                              </p>

                              <div className="mt-3 flex items-center justify-between gap-2">
                                <div className="inline-flex items-center gap-1 rounded-lg border border-[#30231E]/15 bg-[#F8F3E9] p-0.5">
                                  <button
                                    type="button"
                                    onClick={() => decrementItem(item.id)}
                                    aria-label={`Kurangi jumlah ${item.name}`}
                                    className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-white text-[#30231E] shadow-2xs transition-colors hover:bg-[#A94432] hover:text-white"
                                  >
                                    <Minus
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                  </button>
                                  <span
                                    data-testid={`cart-qty-${item.id}`}
                                    className="tabular-nums min-w-7 text-center text-sm font-semibold text-[#30231E]"
                                  >
                                    {quantity}
                                  </span>
                                  <button
                                    type="button"
                                    disabled={isAtMaxQuantity}
                                    onClick={() => incrementItem(item.id)}
                                    aria-label={
                                      isAtMaxQuantity
                                        ? `Batas maksimal ${MAX_ITEM_QUANTITY} untuk ${item.name}`
                                        : `Tambah jumlah ${item.name}`
                                    }
                                    className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-white text-[#30231E] shadow-2xs transition-colors hover:bg-[#A94432] hover:text-white disabled:cursor-not-allowed disabled:opacity-45"
                                  >
                                    <Plus
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                  </button>
                                </div>

                                <span className="tabular-nums text-sm font-bold text-[#30231E]">
                                  {subtotal !== null
                                    ? formatRupiah(subtotal)
                                    : "Konfirmasi WA"}
                                </span>
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Catatan Pelanggan */}
                  <div className="mt-5">
                    <label
                      htmlFor="customer-order-notes"
                      className="block text-sm font-semibold text-[#30231E]"
                    >
                      {copy.cart.notesLabel}
                    </label>
                    <textarea
                      id="customer-order-notes"
                      rows={3}
                      maxLength={MAX_NOTES_LENGTH}
                      value={notes}
                      onChange={(event) => setNotes(event.target.value)}
                      placeholder={copy.cart.notesPlaceholder}
                      className="mt-2 w-full rounded-xl border border-[#30231E]/20 bg-white px-3.5 py-2.5 text-sm text-[#30231E] placeholder:text-[#5C4940]/65 focus:border-[#A94432]"
                    />
                  </div>
                </div>

                {/* Footer Ringkasan & CTA WhatsApp */}
                <div className="border-t border-[#30231E]/12 bg-white p-5">
                  {totals.hasUnconfirmedPrices ? (
                    <p className="mb-3 rounded-lg border border-[#C6A15B]/50 bg-[#F8F3E9] px-3 py-2 text-xs leading-relaxed text-[#8A6525]">
                      {copy.cart.unconfirmedIncludedNote}
                    </p>
                  ) : null}

                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-sm font-semibold text-[#5C4940]">
                      {copy.cart.totalLabel}
                    </span>
                    <span
                      data-testid="cart-grand-total"
                      className={`tabular-nums font-serif font-bold text-[#30231E] ${
                        totals.allPricesUnconfirmed ||
                        totals.hasUnconfirmedPrices
                          ? "text-lg sm:text-xl"
                          : "text-2xl"
                      }`}
                    >
                      {totalDisplay}
                    </span>
                  </div>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="whatsapp-checkout-link"
                    className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#A94432] px-4 text-sm font-bold tracking-wide text-white shadow-sm transition-colors hover:bg-[#8C3526]"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    <span>{copy.cart.checkoutButton}</span>
                  </a>

                  <p className="mt-2.5 text-center text-[11px] leading-relaxed text-[#5C4940]">
                    {copy.cart.confirmationNote}
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
