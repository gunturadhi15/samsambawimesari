/**
 * Kamus teks terstruktur untuk mendukung Bahasa Indonesia sebagai bahasa utama
 * serta kesiapan penambahan Bahasa Inggris (`en`) di kemudian hari.
 */

import { BUSINESS_INFO } from "@/data/business";

export type SupportedLocale = "id" | "en";

export const DEFAULT_LOCALE: SupportedLocale = "id";

export const siteCopy = {
  id: {
    nav: {
      beranda: "Beranda",
      menu: "Menu",
      tentang: "Tentang Kami",
      lokasi: "Lokasi",
      pesanSekarang: "Pesan Sekarang",
      keranjang: "Keranjang",
    },
    hero: {
      headline: "Nikmati Kelezatan Samsam Guling Khas Bali",
      description:
        "Rasakan cita rasa kuliner tradisional Bali dengan sajian samsam guling dan aneka pelengkap yang menggugah selera.",
      ctaMenu: "Lihat Menu",
      ctaOrder: "Pesan Sekarang",
      openHoursLabel: "Jam Buka",
    },
    about: {
      heading: "Tentang Kami",
      lead: `${BUSINESS_INFO.name} berdiri pada tanggal ${BUSINESS_INFO.foundedDateLabel}. Kami menghadirkan makanan khas Bali, yaitu Samsam Guling yang dipadukan dengan bumbu rajang Bali yang medok dan khas Bali.`,
      body: "Aroma bumbu yang khas dan samsam yang krispi merupakan perpaduan yang sangat pas dan lezat, sehingga hidangan dibuat untuk memberikan pengalaman kuliner yang sederhana tapi berkesan. Hidangan kami cocok untuk dimakan bersama keluarga, nongkrong santai bareng teman, atau hanya sekadar memanjakan lidah dengan kuliner khas Bali.",
      highlights: [
        {
          title: "Bumbu Rajang Bali yang Medok",
          detail:
            "Aroma bumbu rajang khas Bali yang medok dipadukan dengan sajian Samsam Guling yang krispi.",
        },
        {
          title: "Sederhana tapi Berkesan",
          detail:
            "Perpaduan rasa yang pas dan lezat untuk pengalaman kuliner khas Bali yang berkesan.",
        },
        {
          title: "Cocok untuk Semua Suasana",
          detail:
            "Pas dinikmati bersama keluarga, nongkrong santai bareng teman, maupun sekadar memanjakan lidah.",
        },
      ],
    },
    menuSection: {
      heading: "Daftar Menu Lengkap",
      subheading:
        "Pilih hidangan dan minuman favorit Anda. Perubahan jumlah pesanan langsung tersimpan di keranjang.",
      tabs: {
        semua: "Semua Menu",
        makanan: "Menu Makanan",
        minuman: "Menu Minuman",
      },
      addToCart: "Tambah ke Pesanan",
      unavailable: "Sedang Tidak Tersedia",
      unconfirmedPriceLabel: "Harga konfirmasi via WhatsApp",
      unconfirmedPriceNote:
        "Harga menu minuman belum dicantumkan karena menunggu konfirmasi final dari pemilik. Anda tetap dapat memasukkannya ke keranjang untuk ditanyakan saat mengirim pesanan via WhatsApp.",
      ingredientsVerificationNote:
        "Rincian komposisi sajian bersifat informasional dan dikonfirmasi kembali oleh restoran saat pemesanan.",
    },
    gallery: {
      heading: "Ragam Sajian & Detail Kuliner",
      subheading:
        "Tampilan dekat tekstur kulit renyah, irisan daging samsam, sambal mbe, hingga kuah balung hangat.",
      illustrativeDisclaimer:
        "Catatan visual: Gambar sajian di halaman ini merupakan ilustrasi menu. Foto dokumentasi asli restoran akan diprioritaskan saat tersedia.",
    },
    howToOrder: {
      heading: "Cara Pemesanan",
      subheading:
        "Pemesanan dirancang cepat dan ringkas tanpa proses akun yang rumit.",
      steps: [
        "Pilih menu yang diinginkan.",
        "Tambahkan menu ke keranjang.",
        "Periksa jumlah dan total pesanan.",
        "Klik Pesan melalui WhatsApp.",
        "WhatsApp terbuka dengan ringkasan pesanan otomatis.",
        "Kirimkan pesanan dan tunggu konfirmasi dari pihak restoran.",
      ],
      disclaimer:
        "Pengiriman pesan WhatsApp merupakan permintaan pesanan. Pesanan baru diproses setelah mendapat konfirmasi resmi dari pihak Samsam Guling Bawi Mesari.",
    },
    location: {
      heading: "Lokasi & Jam Operasional",
      subheading:
        "Kunjungi langsung di kawasan Renon, Denpasar Selatan, atau hubungi WhatsApp sebelum berkunjung.",
      directionsButton: "Petunjuk Arah",
      whatsappButton: "Hubungi WhatsApp",
      mapNote:
        "Titik peta menampilkan lokasi resmi Samsam Guling Bawi Mesari di Jl. Tukad Badung, Renon. Klik Petunjuk Arah untuk membuka navigasi langsung di Google Maps.",
    },
    cart: {
      title: "Keranjang Pesanan",
      emptyTitle: "Keranjang Masih Kosong",
      emptyDescription:
        "Pilih sajian Samsam Guling atau minuman dari daftar menu untuk mulai menyusun pesanan Anda.",
      backToMenu: "Lihat Menu",
      clearCart: "Kosongkan Keranjang",
      notesLabel: "Catatan Pesanan (Opsional)",
      notesPlaceholder:
        "Contoh: Sambal dipisah, tidak pakai sayur, rencana ambil jam 12.30 WITA",
      totalLabel: "Total Pesanan",
      unconfirmedIncludedNote:
        "Terdapat item minuman yang harganya menunggu konfirmasi dari restoran via WhatsApp.",
      checkoutButton: "PESAN MELALUI WHATSAPP",
      confirmationNote:
        "WhatsApp hanya mengirimkan permintaan pesanan Anda. Konfirmasi ketersediaan & total akhir tetap dilakukan oleh pihak restoran.",
      addedToast: "ditambahkan ke pesanan",
    },
  },
} as const;

export function getSiteCopy(locale: SupportedLocale = DEFAULT_LOCALE) {
  // Saat ini Bahasa Indonesia adalah bahasa utama; parameter `locale` disiapkan untuk ekspansi ke "en".
  void locale;
  return siteCopy.id;
}
