import React from "react";
import { Clock, MapPin, MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";

export function QuickInfoStrip() {
  return (
    <section
      aria-label="Informasi singkat restoran"
      className="border-b border-[#30231E]/10 bg-white"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[#30231E]/10 px-4 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">
        <div className="flex items-center gap-3.5 py-4 md:pr-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8F3E9] text-[#A94432]">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#5C4940]">Lokasi</p>
            <p className="text-sm font-semibold leading-snug text-[#30231E]">
              {BUSINESS_INFO.address.street},{" "}
              {BUSINESS_INFO.address.shortLocation}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 py-4 md:px-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8F3E9] text-[#A94432]">
            <Clock className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#5C4940]">Jam Buka</p>
            <p className="text-sm font-semibold leading-snug text-[#30231E]">
              {BUSINESS_INFO.hours.openDays} · {BUSINESS_INFO.hours.openTime}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 py-4 md:pl-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8F3E9] text-[#A94432]">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#5C4940]">
              Pemesanan WhatsApp
            </p>
            <p className="text-sm font-semibold leading-snug text-[#30231E]">
              {BUSINESS_INFO.contact.whatsappLocal} ({BUSINESS_INFO.hours.closedDay})
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
