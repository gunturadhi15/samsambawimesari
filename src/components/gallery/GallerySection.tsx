"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import { galleryItems, type GalleryItem } from "@/data/gallery";
import { getSiteCopy } from "@/data/i18n";
import { useDialogA11y } from "@/hooks/useDialogA11y";
import { BalineseDivider } from "@/components/ui/BalineseOrnament";

const copy = getSiteCopy("id");

export function GallerySection() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useDialogA11y({
    isOpen: selectedItem !== null,
    onClose: () => setSelectedItem(null),
    containerRef: dialogRef,
    initialFocusRef: closeButtonRef,
  });

  return (
    <section
      id="galeri"
      aria-labelledby="gallery-heading"
      className="py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="gallery-heading"
            className="font-serif text-3xl font-semibold tracking-tight text-[#30231E] sm:text-4xl"
          >
            {copy.gallery.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5C4940]">
            {copy.gallery.subheading}
          </p>
          <BalineseDivider className="mt-5" />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item) => (
            <figure
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-[#30231E]/10 bg-white shadow-xs"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(item)}
                aria-label={`Perbesar gambar ${item.title}`}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-[#EFE7D8] text-left"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={1152}
                  height={864}
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#30231E]/75 px-3 py-1.5 text-xs font-medium text-white opacity-90 backdrop-blur-xs transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
                  <span>Lihat detail</span>
                </span>
              </button>
              <figcaption className="p-4">
                <h3 className="font-serif text-lg font-semibold text-[#30231E]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#5C4940]">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-[#5C4940]">
          {copy.gallery.illustrativeDisclaimer}
        </p>
      </div>

      {/* Lightbox aksesibel dengan lock scroll, Escape, dan trap fokus */}
      {selectedItem ? (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          tabIndex={-1}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#30231E]/85 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Tutup tampilan detail gambar"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#30231E]/80 text-white transition-colors hover:bg-[#A94432] focus-visible:outline-[#C6A15B]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="relative aspect-[4/3] w-full bg-[#EFE7D8]">
              <Image
                src={selectedItem.image}
                alt={selectedItem.alt}
                width={1152}
                height={864}
                sizes="(max-width: 768px) 100vw, 768px"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-5">
              <h3
                id="gallery-lightbox-title"
                className="font-serif text-xl font-semibold text-[#30231E]"
              >
                {selectedItem.title}
              </h3>
              <p className="mt-1 text-sm text-[#5C4940]">
                {selectedItem.caption}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
