/**
 * Informasi bisnis terpusat untuk Samsam Guling Bawi Mesari.
 * Hanya memuat data yang telah terverifikasi dari spesifikasi bisnis.
 * Jangan menambahkan klaim sejarah, penghargaan, sertifikasi, atau metode pembayaran tanpa konfirmasi pemilik.
 */

export const BUSINESS_INFO = {
  name: "Samsam Guling Bawi Mesari",
  shortName: "Bawi Mesari",
  tagline: "Kuliner Tradisional Bali",
  foundedDate: "2026-05-04",
  foundedDateLabel: "4 Mei 2026",
  address: {
    street: "Jl. Tukad Badung",
    shortLocation: "Renon, Denpasar",
    locality: "Denpasar Selatan",
    area: "Renon, Denpasar Selatan",
    city: "Kota Denpasar",
    province: "Bali",
    postalCode: "80226",
    full: "Jl. Tukad Badung, Renon, Denpasar Selatan, Kota Denpasar, Bali 80226",
  },
  contact: {
    whatsappLocal: "087761614272",
    /** Format internasional tanpa tanda '+' atau spasi untuk tautan wa.me */
    whatsappInternational: "6287761614272",
    instagramHandle: "@samsamgulingbawimesari",
    instagramUrl:
      "https://www.instagram.com/samsamgulingbawimesari?bqrl=MWJxazN5enJucXhtdQ==",
  },
  hours: {
    openDays: "Senin–Sabtu",
    openTime: "09.00–18.00 WITA",
    closedDay: "Minggu: Tutup",
    summary: "Senin–Sabtu: 09.00–18.00 WITA (Minggu Tutup)",
  },
  location: {
    /**
     * Tautan dan pin Google Maps resmi Samsam Guling Bawi Mesari (terverifikasi pemilik).
     */
    mapsSearchUrl: "https://maps.app.goo.gl/bsNPLwHUWLfdwbS48?g_st=iw",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=SamSam+Guling+Bawi+Mesari,+Jl.+Tukad+Badung,+Renon,+Denpasar+Selatan,+Kota+Denpasar,+Bali+80226&ftid=0x2dd241006618a983:0xd617346b746e471e&t=&z=16&ie=UTF8&iwloc=&output=embed",
    coordinates: {
      latitude: -8.6896762,
      longitude: 115.2381964,
    },
    pinVerifiedWithOwner: true,
  },
} as const;
