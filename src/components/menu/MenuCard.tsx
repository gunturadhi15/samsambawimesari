"use client";

import React from "react";
import Image from "next/image";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { getConfirmedUnitPrice, type MenuItem } from "@/data/menu";
import { getSiteCopy } from "@/data/i18n";
import { MAX_ITEM_QUANTITY } from "@/lib/cart";
import { formatRupiah } from "@/lib/format";
import { useCart } from "@/hooks/useCart";

const copy = getSiteCopy("id");

type MenuCardProps = {
  item: MenuItem;
  showIngredients?: boolean;
  variant?: "vertical" | "compact";
};

export function MenuCard({
  item,
  showIngredients = true,
  variant = "vertical",
}: MenuCardProps) {
  const { isHydrated, addItem, incrementItem, decrementItem, getItemQuantity } =
    useCart();

  const quantity = isHydrated ? getItemQuantity(item.id) : 0;
  const isAvailable = item.available;
  const isCompact = variant === "compact";
  const unitPrice = getConfirmedUnitPrice(item);
  const isAtMaxQuantity = quantity >= MAX_ITEM_QUANTITY;

  return (
    <article
      className={`group flex overflow-hidden rounded-2xl border bg-white transition-shadow duration-200 ${
        isCompact ? "flex-col sm:flex-row" : "flex-col"
      } ${
        isAvailable
          ? "border-[#30231E]/10 shadow-xs hover:shadow-md"
          : "border-[#30231E]/10 bg-white/80 opacity-85"
      }`}
    >
      {/* Foto Produk dengan Rasio Tetap (Mencegah Layout Shift) */}
      <div
        className={`relative shrink-0 overflow-hidden bg-[#EFE7D8] ${
          isCompact
            ? "aspect-[4/3] w-full sm:aspect-auto sm:w-44 md:w-48"
            : "aspect-[4/3] w-full"
        }`}
      >
        <Image
          src={item.image}
          alt={item.imageAlt}
          width={1152}
          height={864}
          loading="lazy"
          sizes={
            isCompact
              ? "(max-width: 640px) 100vw, 192px"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          }
          className={`h-full w-full object-cover transition-transform duration-300 ${
            isAvailable ? "group-hover:scale-[1.03]" : "grayscale-[35%]"
          }`}
        />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {!isAvailable ? (
            <span className="rounded-full bg-[#30231E] px-3 py-1 text-xs font-semibold text-white shadow-xs">
              {copy.menuSection.unavailable}
            </span>
          ) : item.featured && !isCompact ? (
            <span className="rounded-full bg-[#30231E]/85 px-3 py-1 text-xs font-medium text-[#F8F3E9] backdrop-blur-xs">
              Pilihan Favorit
            </span>
          ) : null}
        </div>
      </div>

      {/* Detail Produk */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-xl font-semibold text-[#30231E]">
            {item.name}
          </h3>
          {unitPrice !== null ? (
            <span className="tabular-nums shrink-0 rounded-md bg-[#F8F3E9] px-2.5 py-1 text-base font-bold text-[#A94432]">
              {formatRupiah(unitPrice)}
            </span>
          ) : (
            <span className="shrink-0 rounded-md border border-[#C6A15B]/55 bg-[#F8F3E9] px-2.5 py-1 text-xs font-semibold text-[#8A6525]">
              Konfirmasi Harga
            </span>
          )}
        </div>

        <p className="mt-2 text-sm leading-relaxed text-[#5C4940]">
          {item.description}
        </p>

        {unitPrice === null ? (
          <p className="mt-1.5 text-xs font-medium text-[#8A6525]">
            {copy.menuSection.unconfirmedPriceLabel}
          </p>
        ) : null}

        {/* Rincian komposisi jika ada */}
        {showIngredients && item.ingredients && item.ingredients.length > 0 ? (
          <div className="mt-3.5 border-t border-[#30231E]/8 pt-3">
            <p className="mb-1.5 text-xs font-semibold text-[#30231E]/80">
              Komposisi sajian:
            </p>
            <ul className="flex flex-wrap gap-1.5">
              {item.ingredients.map((ing) => (
                <li
                  key={ing}
                  className="rounded-md bg-[#F8F3E9] px-2 py-0.5 text-xs text-[#5C4940]"
                >
                  {ing}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {/* Aksi Tambah / Stepper Jumlah */}
        <div className="mt-auto pt-4">
          {!isAvailable ? (
            <button
              type="button"
              disabled
              className="flex h-11 w-full cursor-not-allowed items-center justify-center rounded-lg border border-[#30231E]/15 bg-[#EFE7D8] text-sm font-semibold text-[#5C4940]"
            >
              {copy.menuSection.unavailable}
            </button>
          ) : quantity > 0 ? (
            <div className="flex h-11 items-center justify-between rounded-lg border border-[#A94432]/30 bg-[#F8F3E9] px-2">
              <button
                type="button"
                onClick={() => decrementItem(item.id)}
                aria-label={`Kurangi jumlah ${item.name}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-white text-[#30231E] shadow-2xs transition-colors hover:bg-[#A94432] hover:text-white"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>

              <span className="tabular-nums text-sm font-semibold text-[#30231E]">
                {quantity} di keranjang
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
                className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#A94432] text-white shadow-2xs transition-colors hover:bg-[#8C3526] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => addItem(item.id)}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#A94432] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#8C3526]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>{copy.menuSection.addToCart}</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
