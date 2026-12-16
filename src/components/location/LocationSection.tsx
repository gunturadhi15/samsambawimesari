import React from "react";
import { Clock, MapPin, MessageCircle, Navigation } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { getSiteCopy } from "@/data/i18n";
import { buildWhatsAppDirectUrl } from "@/lib/whatsapp";
import { BalineseDivider } from "@/components/ui/BalineseOrnament";
import { InstagramIcon } from "@/components/ui/SocialIcons";

const copy = getSiteCopy("id");

export function LocationSection() {
  const directWaUrl = buildWhatsAppDirectUrl();

  return (
    <section
      id="lokasi"
      aria-labelledby="location-heading"
      className="py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="location-heading"
            className="font-serif text-3xl font-semibold tracking-tight text-[#30231E] sm:text-4xl"
          >
            {copy.location.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5C4940]">
            {copy.location.subheading}
          </p>
          <BalineseDivider className="mt-5" />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Kartu Informasi Lokasi & Jam Buka */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#30231E]/12 bg-white p-6 shadow-xs sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#30231E]">
                  {BUSINESS_INFO.name}
                </h3>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#A94432]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#30231E]">Alamat</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#5C4940]">
                    {BUSINESS_INFO.address.full}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#A94432]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#30231E]">
                    Jam Operasional
                  </p>
                  <p className="mt-1 text-sm text-[#5C4940]">
                    {BUSINESS_INFO.hours.openDays}:{" "}
                    {BUSINESS_INFO.hours.openTime}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#A94432]">
                    {BUSINESS_INFO.hours.closedDay}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#A94432]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#30231E]">
                    WhatsApp Pemesanan
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#5C4940]">
                    {BUSINESS_INFO.contact.whatsappLocal}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <InstagramIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#A94432]" />
                <div>
                  <p className="text-sm font-semibold text-[#30231E]">
                    Instagram
                  </p>
                  <a
                    href={BUSINESS_INFO.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm font-medium text-[#5C4940] underline decoration-[#A94432]/40 underline-offset-4 transition-colors hover:text-[#A94432]"
                  >
                    {BUSINESS_INFO.contact.instagramHandle}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href={BUSINESS_INFO.location.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#A94432] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#8C3526]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>{copy.location.directionsButton}</span>
              </a>

              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-[#30231E]/20 bg-[#F8F3E9] px-4 text-sm font-semibold text-[#30231E] transition-colors hover:border-[#A94432] hover:bg-[#EFE7D8]"
              >
                <MessageCircle
                  className="h-4 w-4 text-[#A94432]"
                  aria-hidden="true"
                />
                <span>{copy.location.whatsappButton}</span>
              </a>
            </div>
          </div>

          {/* Peta Area Jl. Tukad Badung, Renon */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-[#30231E]/12 bg-white shadow-xs lg:col-span-7">
            <div className="relative min-h-[320px] flex-1 bg-[#EFE7D8]">
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-sm text-[#5C4940]">
                <MapPin className="mb-2 h-6 w-6 text-[#A94432]" aria-hidden="true" />
                <p className="font-medium text-[#30231E]">
                  Area {BUSINESS_INFO.address.street}
                </p>
                <p className="mt-1 text-xs">
                  {BUSINESS_INFO.address.area}, {BUSINESS_INFO.address.city}
                </p>
              </div>
              <iframe
                title={`Peta area ${BUSINESS_INFO.name} di ${BUSINESS_INFO.address.full}`}
                src={BUSINESS_INFO.location.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="relative z-10 h-full min-h-[320px] w-full border-0"
              />
            </div>
            <p className="border-t border-[#30231E]/10 bg-[#F8F3E9]/80 px-4 py-3 text-xs leading-relaxed text-[#5C4940]">
              {copy.location.mapNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
