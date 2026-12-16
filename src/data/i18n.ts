/**
 * Kamus teks terstruktur untuk mendukung Bahasa Indonesia sebagai bahasa utama
 * serta kesiapan penambahan Bahasa Inggris (`en`) di kemudian hari.
 */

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
    featured: {
      heading: "Menu Pilihan",
      subheading:
        "Tiga sajian utama Samsam Guling dengan rincian harga jelas dan siap dipesan langsung ke WhatsApp.",
      seeAll: "Lihat Semua Menu",
    },
    about: {
      heading: "Cita Rasa Kuliner Tradisional Bali",
      lead: "Samsam Guling Bawi Mesari menghadirkan sajian samsam guling khas Bali di kawasan Renon, Denpasar Selatan—disiapkan untuk Anda yang menginginkan kelezatan kulit renyah, daging berbumbu, dan pelengkap autentik dalam satu porsi.",
      body: "Mulai dari Porsi Biasa yang praktis hingga Porsi Komplit dan Porsi Pisah dengan sate, urutan, serta kuah hangat, setiap menu disusun agar Anda mudah memilih sesuai selera. Pemesanan terhubung langsung melalui WhatsApp agar Anda dapat berkoordinasi dan menunggu konfirmasi ketersediaan dari tim kami.",
      highlights: [
        {
          title: "Kulit Renyah & Daging Berbumbu",
          detail:
            "Kombinasi tekstur renyah kulit guling dengan irisan daging samsam dan babi balah.",
        },
        {
          title: "Pelengkap Autentik Bali",
          detail:
            "Disajikan bersama sayur, sambal mbe, sate, urutan, hingga kuah balung pada Porsi Pisah.",
        },
        {
          title: "Pesan Praktis via WhatsApp",
          detail:
            "Pilih menu di web, periksa total pesanan, lalu kirimkan permintaan langsung ke WhatsApp.",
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
        "Peta menampilkan kawasan Jl. Tukad Badung, Renon. Gunakan tombol Petunjuk Arah atau konfirmasi titik akurat via WhatsApp sebelum berangkat.",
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
