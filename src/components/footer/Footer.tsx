import React from "react";
import Link from "next/link";
import { Clock, MapPin, MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { getSiteCopy } from "@/data/i18n";
import { buildWhatsAppDirectUrl } from "@/lib/whatsapp";
import { BrandEmblem } from "@/components/ui/BalineseOrnament";
import { InstagramIcon } from "@/components/ui/SocialIcons";

const copy = getSiteCopy("id");

export function Footer() {
  const year = new Date().getFullYear();
  const directWaUrl = buildWhatsAppDirectUrl();

  return (
    <footer className="border-t border-[#C6A15B]/25 bg-[#30231E] pb-24 text-[#F8F3E9] md:pb-12">
      <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Identitas Bisnis */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandEmblem className="h-10 w-10 shrink-0" />
              <div>
                <p className="font-serif text-xl font-semibold text-white">
                  {BUSINESS_INFO.name}
                </p>
                <p className="text-xs text-[#C6A15B]">
                  {BUSINESS_INFO.tagline}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#F8F3E9]/80">
              Sajian samsam guling khas Bali dengan pilihan Porsi Biasa, Porsi
              Komplit, dan Porsi Pisah. Pemesanan dikirim langsung melalui
              WhatsApp untuk konfirmasi restoran.
            </p>
          </div>

          {/* Navigasi Penting */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-base font-semibold text-white">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8F3E9]/80">
              <li>
                <Link
                  href="/"
                  className="rounded-sm transition-colors hover:text-[#C6A15B] focus-visible:outline-[#C6A15B]"
                >
                  {copy.nav.beranda}
                </Link>
              </li>
              <li>
                <Link
                  href="/menu"
                  className="rounded-sm transition-colors hover:text-[#C6A15B] focus-visible:outline-[#C6A15B]"
                >
                  {copy.nav.menu}
                </Link>
              </li>
              <li>
                <Link
                  href="/tentang-kami"
                  className="rounded-sm transition-colors hover:text-[#C6A15B] focus-visible:outline-[#C6A15B]"
                >
                  {copy.nav.tentang}
                </Link>
              </li>
              <li>
                <Link
                  href="/#cara-pesan"
                  className="rounded-sm transition-colors hover:text-[#C6A15B] focus-visible:outline-[#C6A15B]"
                >
                  Cara Pemesanan
                </Link>
              </li>
              <li>
                <Link
                  href="/lokasi"
                  className="rounded-sm transition-colors hover:text-[#C6A15B] focus-visible:outline-[#C6A15B]"
                >
                  {copy.nav.lokasi}
                </Link>
              </li>
            </ul>
          </div>

          {/* Kontak, Alamat, Jam Operasional */}
          <div className="md:col-span-4">
            <h3 className="font-serif text-base font-semibold text-white">
              Kontak & Lokasi
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F8F3E9]/85">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]"
                  aria-hidden="true"
                />
                <span>{BUSINESS_INFO.address.full}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]"
                  aria-hidden="true"
                />
                <span>{BUSINESS_INFO.hours.summary}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]"
                  aria-hidden="true"
                />
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm underline decoration-[#C6A15B]/50 underline-offset-4 transition-colors hover:text-[#C6A15B] focus-visible:outline-[#C6A15B]"
                >
                  WhatsApp: {BUSINESS_INFO.contact.whatsappLocal}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <InstagramIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" />
                <a
                  href={BUSINESS_INFO.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm underline decoration-[#C6A15B]/50 underline-offset-4 transition-colors hover:text-[#C6A15B] focus-visible:outline-[#C6A15B]"
                >
                  Instagram: {BUSINESS_INFO.contact.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#F8F3E9]/65 sm:flex-row sm:items-center">
          <p>
            © {year} {BUSINESS_INFO.name}. Hak cipta dilindungi.
          </p>
          <p>Visual sajian pada situs ini bersifat ilustratif menu.</p>
        </div>
      </div>
    </footer>
  );
}
