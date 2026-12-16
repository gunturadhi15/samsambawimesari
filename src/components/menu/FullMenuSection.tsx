"use client";

import React, { useMemo, useState } from "react";
import { Info } from "lucide-react";
import { menuItems, type MenuCategory } from "@/data/menu";
import { getSiteCopy } from "@/data/i18n";
import { MenuCard } from "@/components/menu/MenuCard";
import { BalineseDivider } from "@/components/ui/BalineseOrnament";

const copy = getSiteCopy("id");

type FilterValue = "semua" | MenuCategory;

const FILTER_TABS: { value: FilterValue; label: string }[] = [
  { value: "semua", label: copy.menuSection.tabs.semua },
  { value: "makanan", label: copy.menuSection.tabs.makanan },
  { value: "minuman", label: copy.menuSection.tabs.minuman },
];

export function FullMenuSection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("semua");

  const { makanan, minuman, hasUnconfirmedDrinkPrice } = useMemo(() => {
    const food = menuItems.filter((item) => item.category === "makanan");
    const drinks = menuItems.filter((item) => item.category === "minuman");
    const unconfirmed = drinks.some((item) => item.price === null);
    return {
      makanan: food,
      minuman: drinks,
      hasUnconfirmedDrinkPrice: unconfirmed,
    };
  }, []);

  const showMakanan = activeFilter === "semua" || activeFilter === "makanan";
  const showMinuman = activeFilter === "semua" || activeFilter === "minuman";

  return (
    <section
      id="menu"
      aria-labelledby="full-menu-heading"
      className="border-y border-[#30231E]/10 bg-[#EFE7D8]/55 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <h2
              id="full-menu-heading"
              className="font-serif text-3xl font-semibold tracking-tight text-[#30231E] sm:text-4xl"
            >
              {copy.menuSection.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5C4940]">
              {copy.menuSection.subheading}
            </p>
          </div>

          {/* Filter Kategori */}
          <div
            role="group"
            aria-label="Filter kategori menu"
            className="inline-flex w-fit shrink-0 flex-wrap gap-1.5 rounded-xl border border-[#30231E]/12 bg-white p-1.5 shadow-2xs"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveFilter(tab.value)}
                  className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    selected
                      ? "bg-[#A94432] text-white shadow-2xs"
                      : "text-[#30231E]/80 hover:bg-[#F8F3E9] hover:text-[#30231E]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <BalineseDivider className="my-8" />

        {/* Daftar Menu Makanan */}
        {showMakanan ? (
          <div className="space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif text-2xl font-semibold text-[#30231E]">
                {copy.menuSection.tabs.makanan}
              </h3>
              <span className="text-sm text-[#5C4940]">
                {makanan.length} pilihan menu
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {makanan.map((item) => (
                <MenuCard
                  key={item.id}
                  item={item}
                  showIngredients
                  variant="compact"
                />
              ))}
            </div>
          </div>
        ) : null}

        {/* Daftar Menu Minuman */}
        {showMinuman ? (
          <div className={showMakanan ? "mt-14 space-y-6" : "space-y-6"}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif text-2xl font-semibold text-[#30231E]">
                {copy.menuSection.tabs.minuman}
              </h3>
              <span className="text-sm text-[#5C4940]">
                {minuman.length} pilihan minuman
              </span>
            </div>

            {hasUnconfirmedDrinkPrice ? (
              <div className="flex items-start gap-3 rounded-xl border border-[#C6A15B]/55 bg-white p-4 text-sm text-[#5C4940]">
                <Info
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#8A6525]"
                  aria-hidden="true"
                />
                <p>{copy.menuSection.unconfirmedPriceNote}</p>
              </div>
            ) : null}

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {minuman.map((item) => (
                <MenuCard
                  key={item.id}
                  item={item}
                  showIngredients={false}
                  variant="compact"
                />
              ))}
            </div>
          </div>
        ) : null}

        <p className="mt-10 text-center text-xs text-[#5C4940]">
          {copy.menuSection.ingredientsVerificationNote}
        </p>
      </div>
    </section>
  );
}
