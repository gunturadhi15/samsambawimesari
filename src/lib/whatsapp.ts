import { BUSINESS_INFO } from "@/data/business";
import { getConfirmedUnitPrice } from "@/data/menu";
import { calculateCartTotals, sanitizeOrderNotes } from "@/lib/cart";
import { formatCartTotalSummary, formatRupiah } from "@/lib/format";
import type { HydratedCartItem } from "@/types/cart";

/**
 * Menyusun teks pesanan WhatsApp otomatis dari isi keranjang & catatan pelanggan.
 * Pesan bersifat permintaan pesanan—konfirmasi akhir tetap dilakukan oleh pihak restoran.
 */
export function buildWhatsAppOrderMessage(
  items: HydratedCartItem[],
  notes: string
): string {
  if (items.length === 0) {
    return `Halo ${BUSINESS_INFO.name}, saya ingin menanyakan ketersediaan menu dan melakukan pemesanan.`;
  }

  const totals = calculateCartTotals(items);

  const itemLines = items.map((entry, idx) => {
    const unitPrice = getConfirmedUnitPrice(entry.item);
    const priceLine =
      unitPrice !== null ? formatRupiah(unitPrice) : "Menunggu konfirmasi harga";
    const subtotalLine =
      entry.subtotal !== null
        ? formatRupiah(entry.subtotal)
        : "Menunggu konfirmasi harga";

    return [
      `${idx + 1}. ${entry.item.name}`,
      `   Jumlah: ${entry.quantity}`,
      `   Harga: ${priceLine}`,
      `   Subtotal: ${subtotalLine}`,
    ].join("\n");
  });

  const totalLine = formatCartTotalSummary(totals, {
    unconfirmedOnlyText: "Menunggu konfirmasi harga dari restoran",
    mixedSuffix: " (+ minuman menunggu konfirmasi harga)",
  });

  const trimmedNotes = sanitizeOrderNotes(notes).trim();

  const lines: string[] = [
    `Halo ${BUSINESS_INFO.name}, saya ingin memesan:`,
    "",
    itemLines.join("\n\n"),
    "",
    "-------------------------",
    `Total Pesanan: ${totalLine}`,
    "-------------------------",
  ];

  if (trimmedNotes) {
    lines.push("", "Catatan Pelanggan:", trimmedNotes);
  }

  lines.push(
    "",
    "Mohon informasi lebih lanjut mengenai ketersediaan dan konfirmasi pesanan saya.",
    "",
    "Terima kasih."
  );

  return lines.join("\n");
}

export function buildWhatsAppOrderUrl(
  items: HydratedCartItem[],
  notes: string
): string {
  const message = buildWhatsAppOrderMessage(items, notes);
  return `https://wa.me/${BUSINESS_INFO.contact.whatsappInternational}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppDirectUrl(customMessage?: string): string {
  const text =
    customMessage ??
    `Halo ${BUSINESS_INFO.name}, saya ingin bertanya mengenai menu dan pemesanan hari ini.`;
  return `https://wa.me/${BUSINESS_INFO.contact.whatsappInternational}?text=${encodeURIComponent(text)}`;
}
