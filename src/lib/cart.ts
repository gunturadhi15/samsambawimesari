import {
  getConfirmedUnitPrice,
  menuItems,
  menuLookup,
  type MenuItem,
} from "@/data/menu";
import type {
  CartState,
  CartTotals,
  HydratedCartItem,
  StoredCartEntry,
} from "@/types/cart";

export const CART_STORAGE_KEY = "bawi-mesari-cart-v1";
export const MAX_ITEM_QUANTITY = 99;
export const MAX_NOTES_LENGTH = 300;

export const EMPTY_CART_STATE: CartState = {
  version: 1,
  items: [],
  notes: "",
};

const CONTROL_AND_BIDI_CHAR_REGEX =
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g;

/**
 * Membersihkan karakter kontrol berbahaya & BiDi override serta membatasi panjang catatan pesanan.
 */
export function sanitizeOrderNotes(rawNotes: string): string {
  return rawNotes
    .replace(/\r\n?/g, "\n")
    .replace(CONTROL_AND_BIDI_CHAR_REGEX, "")
    .slice(0, MAX_NOTES_LENGTH);
}

/**
 * Menormalisasi entri keranjang: memvalidasi ID terhadap katalog aktif,
 * membuang item tidak tersedia/jumlah tidak valid, dan menggabungkan duplikasi `menuId`.
 */
export function normalizeCartEntries(
  rawEntries: unknown[],
  catalogLookup: ReadonlyMap<string, MenuItem> = menuLookup
): StoredCartEntry[] {
  const merged = new Map<string, number>();

  for (const raw of rawEntries) {
    if (!raw || typeof raw !== "object") continue;
    const candidate = raw as { menuId?: unknown; quantity?: unknown };
    if (
      typeof candidate.menuId !== "string" ||
      typeof candidate.quantity !== "number" ||
      !Number.isInteger(candidate.quantity) ||
      candidate.quantity <= 0
    ) {
      continue;
    }

    const product = catalogLookup.get(candidate.menuId);
    if (!product || !product.available) continue;

    const currentQty = merged.get(candidate.menuId) ?? 0;
    merged.set(
      candidate.menuId,
      Math.min(currentQty + candidate.quantity, MAX_ITEM_QUANTITY)
    );
  }

  return Array.from(merged, ([menuId, quantity]) => ({ menuId, quantity }));
}

/**
 * Mengambil state keranjang dari localStorage secara aman dengan validasi skema.
 */
export function loadCartFromStorage(): CartState {
  if (typeof window === "undefined") return EMPTY_CART_STATE;
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return EMPTY_CART_STATE;
    const parsed = JSON.parse(raw) as Partial<CartState> | null;
    if (
      !parsed ||
      typeof parsed !== "object" ||
      parsed.version !== 1 ||
      !Array.isArray(parsed.items)
    ) {
      return EMPTY_CART_STATE;
    }

    return {
      version: 1,
      items: normalizeCartEntries(parsed.items, menuLookup),
      notes:
        typeof parsed.notes === "string"
          ? sanitizeOrderNotes(parsed.notes)
          : "",
    };
  } catch {
    return EMPTY_CART_STATE;
  }
}

export function saveCartToStorage(state: CartState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Abaikan kegagalan penyimpanan jika storage dibatasi (private mode / kuota penuh)
  }
}

/**
 * Menggabungkan entri keranjang (hanya id & jumlah) dengan data terbaru dari `src/data/menu.ts`,
 * sehingga perubahan harga, nama, atau status `available` di `menu.ts` langsung tercermin.
 */
export function hydrateCartItems(
  entries: StoredCartEntry[],
  catalog: MenuItem[] = menuItems
): HydratedCartItem[] {
  const catalogMap =
    catalog === menuItems
      ? menuLookup
      : new Map(catalog.map((item) => [item.id, item]));

  const normalized = normalizeCartEntries(entries, catalogMap);
  const result: HydratedCartItem[] = [];

  for (const entry of normalized) {
    const item = catalogMap.get(entry.menuId);
    if (!item) continue;

    const unitPrice = getConfirmedUnitPrice(item);
    result.push({
      item,
      quantity: entry.quantity,
      subtotal: unitPrice !== null ? unitPrice * entry.quantity : null,
    });
  }

  return result;
}

export function calculateCartTotals(items: HydratedCartItem[]): CartTotals {
  let totalItemsCount = 0;
  let confirmedSubtotal = 0;
  let hasUnconfirmedPrices = false;
  let confirmedItemsCount = 0;

  for (const entry of items) {
    totalItemsCount += entry.quantity;
    if (entry.subtotal !== null) {
      confirmedSubtotal += entry.subtotal;
      confirmedItemsCount += 1;
    } else {
      hasUnconfirmedPrices = true;
    }
  }

  return {
    totalItemsCount,
    confirmedSubtotal,
    hasUnconfirmedPrices,
    allPricesUnconfirmed: items.length > 0 && confirmedItemsCount === 0,
  };
}
