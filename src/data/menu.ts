/**
 * DATA MENU TERPUSAT — SAMSAM GULING BAWI MESARI
 * ---------------------------------------------------------------------------
 * Seluruh menu makanan dan minuman dikelola dari satu file ini.
 * Untuk mengubah harga, nama, deskripsi, gambar, atau status ketersediaan:
 * cukup edit array `menuItems` di bawah ini tanpa menyentuh komponen lain.
 *
 * CATATAN KONFIRMASI PEMILIK:
 * 1. Harga minuman saat ini diset `null` (`priceConfirmed: false`) karena belum
 *    ada harga final dari pemilik. Ganti `null` menjadi angka (contoh: `5000`)
 *    dan `priceConfirmed: true` setelah dikonfirmasi.
 * 2. Daftar `ingredients` pada Porsi Biasa, Porsi Komplit, dan Porsi Pisah
 *    ditandai `ingredientsVerified: false` untuk diverifikasi ulang dengan pemilik.
 * 3. Gambar aset menu bersifat visual ilustratif. Prioritaskan foto asli
 *    produk restoran jika sudah tersedia.
 */

export type MenuCategory = "makanan" | "minuman";

export type MenuItem = {
  id: string;
  name: string;
  category: MenuCategory;
  /** Harga dalam Rupiah. Gunakan `null` jika harga belum dikonfirmasi pemilik. */
  price: number | null;
  priceConfirmed?: boolean;
  description: string;
  ingredients?: string[];
  ingredientsVerified?: boolean;
  image: string;
  imageAlt: string;
  featured?: boolean;
  available: boolean;
};

export const menuItems: MenuItem[] = [
  // =========================================================================
  // MENU MAKANAN
  // =========================================================================
  {
    id: "porsi-biasa",
    name: "Porsi Biasa",
    category: "makanan",
    price: 15000,
    priceConfirmed: true,
    description:
      "Sajian samsam guling dengan nasi putih hangat, daging samsam, babi balah, sayur, kulit renyah, dan sambal mbe.",
    // TODO: Konfirmasi ulang rincian komposisi final dengan pemilik
    ingredients: [
      "Nasi Putih",
      "Daging Samsam",
      "Babi Balah",
      "Sayur",
      "Kulit",
      "Sambal Mbe",
    ],
    ingredientsVerified: false,
    image: "/assets/menu/menu-porsi-biasa.webp",
    imageAlt:
      "Ilustrasi sajian Porsi Biasa Samsam Guling dengan nasi putih, daging samsam, babi balah, sayur, kulit renyah, dan sambal mbe",
    featured: true,
    available: true,
  },
  {
    id: "porsi-komplit",
    name: "Porsi Komplit",
    category: "makanan",
    price: 25000,
    priceConfirmed: true,
    description:
      "Sajian samsam guling lengkap dengan aneka pelengkap khas Bali: sate, urutan, kuah hangat, kulit renyah, dan sambal mbe.",
    // TODO: Konfirmasi ulang rincian komposisi final dengan pemilik
    ingredients: [
      "Nasi Putih",
      "Daging Samsam",
      "Babi Balah",
      "Sate",
      "Urutan",
      "Kuah",
      "Sayur",
      "Kulit",
      "Sambal Mbe",
    ],
    ingredientsVerified: false,
    image: "/assets/menu/menu-porsi-komplit.webp",
    imageAlt:
      "Ilustrasi sajian Porsi Komplit Samsam Guling lengkap dengan sate, urutan, kulit renyah, sambal mbe, dan mangkuk kuah",
    featured: true,
    available: true,
  },
  {
    id: "porsi-pisah",
    name: "Porsi Pisah",
    category: "makanan",
    price: 35000,
    priceConfirmed: true,
    description:
      "Nasi putih dan lauk disajikan terpisah dengan porsi lebih leluasa, dilengkapi kuah balung, sate, urutan, kerupuk, dan kulit.",
    // TODO: Konfirmasi ulang rincian komposisi final dengan pemilik
    ingredients: [
      "Nasi Putih",
      "Daging Samsam",
      "Babi Balah",
      "Sate",
      "Urutan",
      "Kuah Balung",
      "Sayur",
      "Kulit",
      "Kerupuk",
      "Sambal Mbe",
    ],
    ingredientsVerified: false,
    image: "/assets/menu/menu-porsi-pisah.webp",
    imageAlt:
      "Ilustrasi sajian Porsi Pisah Samsam Guling dengan nasi putih terpisah, kuah balung, kerupuk kulit, sate, dan urutan",
    featured: true,
    available: true,
  },
  {
    id: "nasi-putih",
    name: "Nasi Putih",
    category: "makanan",
    price: 5000,
    priceConfirmed: true,
    description:
      "Tambahan nasi putih pulen hangat sebagai pelengkap sajian samsam guling.",
    ingredients: ["Nasi Putih Hangat"],
    ingredientsVerified: true,
    image: "/assets/menu/menu-nasi-putih.webp",
    imageAlt: "Ilustrasi semangkuk nasi putih hangat beralas daun pisang",
    featured: false,
    available: true,
  },

  // =========================================================================
  // MENU MINUMAN
  // PENTING: Harga minuman belum dikonfirmasi pemilik (`price: null`).
  // Jangan isi harga perkiraan—perbarui setelah mendapat harga resmi pemilik.
  // =========================================================================
  {
    id: "es-temulawak",
    name: "Es Temulawak",
    category: "minuman",
    price: null, // TODO: Konfirmasi harga final dengan pemilik
    priceConfirmed: false,
    description:
      "Minuman temulawak dingin yang menyegarkan untuk menemani hidangan gurih khas Bali.",
    image: "/assets/menu/menu-es-temulawak.webp",
    imageAlt: "Ilustrasi segelas Es Temulawak dingin dengan es batu",
    featured: false,
    available: true,
  },
  {
    id: "es-teh-botol",
    name: "Es Teh Botol",
    category: "minuman",
    price: null, // TODO: Konfirmasi harga final dengan pemilik
    priceConfirmed: false,
    description:
      "Teh melati kemasan botol dingin disajikan dengan gelas berisi es batu.",
    image: "/assets/menu/menu-es-teh-botol.webp",
    imageAlt: "Ilustrasi Es Teh Botol dingin dengan gelas berisi es batu",
    featured: false,
    available: true,
  },
  {
    id: "es-teh",
    name: "Es Teh",
    category: "minuman",
    price: null, // TODO: Konfirmasi harga final dengan pemilik
    priceConfirmed: false,
    description:
      "Teh seduh dingin manis yang ringan dan pas dinikmati bersama samsam guling.",
    image: "/assets/menu/menu-es-teh.webp",
    imageAlt: "Ilustrasi segelas Es Teh manis dingin",
    featured: false,
    available: true,
  },
  {
    id: "es-jeruk",
    name: "Es Jeruk",
    category: "minuman",
    price: null, // TODO: Konfirmasi harga final dengan pemilik
    priceConfirmed: false,
    description:
      "Perasan jeruk segar dingin yang asam-manis dan membantu menyeimbangkan rasa gurih.",
    image: "/assets/menu/menu-es-jeruk.webp",
    imageAlt: "Ilustrasi segelas Es Jeruk peras segar dengan es batu",
    featured: false,
    available: true,
  },
  {
    id: "coca-cola",
    name: "Coca-Cola",
    category: "minuman",
    price: null, // TODO: Konfirmasi harga final dengan pemilik
    priceConfirmed: false,
    description: "Minuman bersoda dingin yang menyegarkan.",
    image: "/assets/menu/menu-coca-cola.webp",
    imageAlt: "Ilustrasi Coca-Cola dingin dengan gelas berisi es batu",
    featured: false,
    available: true,
  },
];

export const menuLookup: ReadonlyMap<string, MenuItem> = new Map(
  menuItems.map((item) => [item.id, item])
);

/**
 * Mengembalikan harga satuan terkonfirmasi, atau `null` jika belum dikonfirmasi.
 */
export function getConfirmedUnitPrice(item: MenuItem): number | null {
  if (item.priceConfirmed === false || item.price === null) {
    return null;
  }
  if (!Number.isFinite(item.price) || item.price < 0) {
    return null;
  }
  return item.price;
}
