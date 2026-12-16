import type { CartTotals } from "@/types/cart";

/**
 * Format angka menjadi mata uang Rupiah Indonesia sesuai gaya ringkas (contoh: Rp15.000).
 */
export function formatRupiah(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.round(amount) : 0;
  const formatted = new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 0,
  }).format(safeAmount);
  return `Rp${formatted}`;
}

/**
 * Memformat ringkasan total pesanan secara konsisten di drawer, mobile bar, dan pesan WhatsApp.
 */
export function formatCartTotalSummary(
  totals: CartTotals,
  options?: {
    unconfirmedOnlyText?: string;
    mixedSuffix?: string;
  }
): string {
  if (totals.allPricesUnconfirmed) {
    return options?.unconfirmedOnlyText ?? "Konfirmasi harga via WA";
  }
  const formattedSubtotal = formatRupiah(totals.confirmedSubtotal);
  if (totals.hasUnconfirmedPrices) {
    return `${formattedSubtotal}${options?.mixedSuffix ?? " + minuman"}`;
  }
  return formattedSubtotal;
}
