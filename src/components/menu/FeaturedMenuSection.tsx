import React from "react";
import { ArrowDown } from "lucide-react";
import { menuItems } from "@/data/menu";
import { getSiteCopy } from "@/data/i18n";
import { MenuCard } from "@/components/menu/MenuCard";
import { BalineseDivider } from "@/components/ui/BalineseOrnament";

const copy = getSiteCopy("id");

export function FeaturedMenuSection() {
  const featuredItems = menuItems.filter((item) => item.featured);

  return (
    <section
      id="menu-pilihan"
      aria-labelledby="featured-menu-heading"
      className="py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="featured-menu-heading"
            className="font-serif text-3xl font-semibold tracking-tight text-[#30231E] sm:text-4xl"
          >
            {copy.featured.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5C4940]">
            {copy.featured.subheading}
          </p>
          <BalineseDivider className="mt-5" />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredItems.map((item) => (
            <MenuCard key={item.id} item={item} showIngredients />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="#menu"
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#30231E]/20 bg-white px-5 text-sm font-semibold text-[#30231E] shadow-2xs transition-colors hover:border-[#A94432] hover:text-[#A94432]"
          >
            <span>{copy.featured.seeAll}</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
