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
    full: "Jl. Tukad Badung, Renon, Denpasar Selatan, Kota Denpasar, Bali",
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
     * Tautan pencarian alamat terverifikasi (Jl. Tukad Badung, Renon).
     * TODO: Konfirmasi tautan Google Maps pin tepat / koordinat resmi dengan pemilik jika sudah tersedia.
     */
    mapsSearchUrl:
      "https://www.google.com/maps/search/?api=1&query=Samsam+Guling+Bawi+Mesari+Jl.+Tukad+Badung,+Renon,+Denpasar+Selatan,+Kota+Denpasar,+Bali",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Jl.%20Tukad%20Badung%2C%20Renon%2C%20Denpasar%20Selatan%2C%20Kota%20Denpasar%2C%20Bali&t=&z=15&ie=UTF8&iwloc=&output=embed",
    pinVerifiedWithOwner: false,
  },
} as const;
