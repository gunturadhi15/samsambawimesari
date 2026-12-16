import React from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { getSiteCopy } from "@/data/i18n";
import { supportingImages } from "@/data/gallery";
import { BalineseDivider } from "@/components/ui/BalineseOrnament";

const copy = getSiteCopy("id");

export function AboutSection() {
  return (
    <section
      id="tentang-kami"
      aria-labelledby="about-heading"
      className="py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Visual Foto Pendukung */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 overflow-hidden rounded-2xl border border-[#30231E]/10 bg-white shadow-xs">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={supportingImages.samsamCloseup.src}
                    alt={supportingImages.samsamCloseup.alt}
                    width={1152}
                    height={864}
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#30231E]/10 bg-white shadow-xs">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={supportingImages.kulitRenyah.src}
                    alt={supportingImages.kulitRenyah.alt}
                    width={1152}
                    height={864}
                    loading="lazy"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#30231E]/10 bg-white shadow-xs">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={supportingImages.sambalPelengkap.src}
                    alt={supportingImages.sambalPelengkap.alt}
                    width={1152}
                    height={864}
                    loading="lazy"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Kolom Narasi */}
          <div className="lg:col-span-6">
            <h1
              id="about-heading"
              className="font-serif text-3xl font-semibold tracking-tight text-[#30231E] sm:text-4xl"
            >
              {copy.about.heading}
            </h1>

            <BalineseDivider className="my-5 !justify-start" />

            <p className="text-base leading-relaxed text-[#30231E] sm:text-lg">
              {copy.about.lead}
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#5C4940]">
              {copy.about.body}
            </p>

            <ul className="mt-7 space-y-4">
              {copy.about.highlights.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3 rounded-xl border border-[#30231E]/10 bg-white p-4 shadow-2xs"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#A94432]"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="text-sm font-semibold text-[#30231E]">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-sm text-[#5C4940]">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
