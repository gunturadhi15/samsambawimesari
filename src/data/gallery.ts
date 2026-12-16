export type GalleryItem = {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
};

/**
 * Kurasi aset gambar kuliner untuk bagian Tentang Kami dan Galeri Sajian.
 * Seluruh gambar adalah visual ilustratif produk kuliner Bali.
 */
export const supportingImages = {
  kulitRenyah: {
    src: "/assets/supporting/kulit-renyah-closeup.webp",
    alt: "Ilustrasi detail tekstur kulit babi guling panggang yang keemasan dan renyah",
  },
  samsamCloseup: {
    src: "/assets/supporting/samsam-closeup.webp",
    alt: "Ilustrasi irisan daging samsam guling berbumbu khas Bali di atas daun pisang",
  },
  sambalPelengkap: {
    src: "/assets/supporting/sambal-pelengkap.webp",
    alt: "Ilustrasi sambal mbe, urutan, dan sayur pelengkap khas Bali",
  },
} as const;

export const galleryItems: GalleryItem[] = [
  {
    id: "gallery-samsam-closeup",
    title: "Daging Samsam Berbumbu Bali",
    caption: "Potongan daging samsam panggang berlapis dengan bumbu meresap dan pinggiran renyah.",
    image: "/assets/supporting/samsam-closeup.webp",
    alt: "Ilustrasi sajian daging samsam guling khas Bali dari jarak dekat",
  },
  {
    id: "gallery-kulit-renyah",
    title: "Tekstur Kulit Renyah",
    caption: "Kulit guling berwarna keemasan dengan tekstur renyah yang menjadi pelengkap utama.",
    image: "/assets/supporting/kulit-renyah-closeup.webp",
    alt: "Ilustrasi detail kulit renyah samsam guling di atas daun pisang",
  },
  {
    id: "gallery-sambal-pelengkap",
    title: "Sambal Mbe, Urutan & Sayur",
    caption: "Perpaduan sambal mbe bawang goreng, irisan urutan berbumbu, dan sayur khas Bali.",
    image: "/assets/supporting/sambal-pelengkap.webp",
    alt: "Ilustrasi sambal mbe, urutan, dan sayur pelengkap dalam mangkuk gerabah",
  },
  {
    id: "gallery-kuah-balung",
    title: "Kuah Balung Hangat",
    caption: "Kuah kaldu balung hangat bertabur bawang goreng dan daun bawang untuk melengkapi Porsi Pisah.",
    image: "/assets/gallery/kuah-balung.webp",
    alt: "Ilustrasi semangkuk kuah balung hangat dengan sambal dan kerupuk kulit",
  },
  {
    id: "gallery-porsi-komplit",
    title: "Sajian Porsi Komplit",
    caption: "Kombinasi nasi hangat, daging samsam, babi balah, sate, urutan, sayur, kulit, dan kuah.",
    image: "/assets/menu/menu-porsi-komplit.webp",
    alt: "Ilustrasi sajian lengkap Porsi Komplit Samsam Guling",
  },
  {
    id: "gallery-porsi-pisah",
    title: "Sajian Porsi Pisah",
    caption: "Penyajian nasi putih dan kuah balung terpisah untuk kenikmatan santap yang lebih leluasa.",
    image: "/assets/menu/menu-porsi-pisah.webp",
    alt: "Ilustrasi sajian Porsi Pisah Samsam Guling dengan nasi dan kuah terpisah",
  },
];
