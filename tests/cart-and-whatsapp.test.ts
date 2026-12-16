import assert from "node:assert/strict";
import { test } from "node:test";
import { BUSINESS_INFO } from "@/data/business";
import { menuItems, type MenuItem } from "@/data/menu";
import {
  calculateCartTotals,
  CART_STORAGE_KEY,
  EMPTY_CART_STATE,
  hydrateCartItems,
  loadCartFromStorage,
  MAX_ITEM_QUANTITY,
  MAX_NOTES_LENGTH,
  normalizeCartEntries,
  sanitizeOrderNotes,
} from "@/lib/cart";
import { formatCartTotalSummary, formatRupiah } from "@/lib/format";
import {
  buildWhatsAppDirectUrl,
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
} from "@/lib/whatsapp";

test("sanitizeOrderNotes menghapus karakter kontrol/BiDi berbahaya dan membatasi panjang", () => {
  const dirty = "Sambal\u0000 dipisah\r\n\u202Eekstra\tpedas\u007F";
  assert.equal(sanitizeOrderNotes(dirty), "Sambal dipisah\nekstra\tpedas");

  const longText = "a".repeat(MAX_NOTES_LENGTH + 50);
  assert.equal(sanitizeOrderNotes(longText).length, MAX_NOTES_LENGTH);
});

test("normalizeCartEntries menggabungkan duplikasi menuId, memfilter ID palsu, dan membatasi maksimal 99", () => {
  const normalized = normalizeCartEntries([
    { menuId: "porsi-biasa", quantity: 50 },
    { menuId: "porsi-biasa", quantity: 60 },
    { menuId: "__proto__", quantity: 1 },
    { menuId: "tidak-ada", quantity: 2 },
    { menuId: "es-teh", quantity: 0 },
    { menuId: "es-teh", quantity: 1.5 },
    { menuId: "es-teh", quantity: -3 },
    { menuId: "es-teh", quantity: 2 },
    null,
    "invalid",
  ]);

  assert.deepEqual(normalized, [
    { menuId: "porsi-biasa", quantity: MAX_ITEM_QUANTITY },
    { menuId: "es-teh", quantity: 2 },
  ]);
});

test("hydrateCartItems menyaring item tidak tersedia dan menghitung subtotal dengan aman", () => {
  const customCatalog: MenuItem[] = [
    ...menuItems,
    {
      id: "habis",
      name: "Menu Habis",
      category: "makanan",
      price: 20000,
      priceConfirmed: true,
      description: "Habis",
      image: "/assets/menu/menu-porsi-biasa.webp",
      imageAlt: "Habis",
      available: false,
    },
    {
      id: "unconfirmed-numeric",
      name: "Minuman Draft",
      category: "minuman",
      price: 5000,
      priceConfirmed: false,
      description: "Belum final",
      image: "/assets/menu/menu-es-teh.webp",
      imageAlt: "Draft",
      available: true,
    },
  ];

  const hydrated = hydrateCartItems(
    [
      { menuId: "porsi-biasa", quantity: 2 },
      { menuId: "porsi-biasa", quantity: 1 },
      { menuId: "habis", quantity: 3 },
      { menuId: "unconfirmed-numeric", quantity: 2 },
    ],
    customCatalog
  );

  assert.equal(hydrated.length, 2);
  assert.equal(hydrated[0]?.quantity, 3);
  assert.equal(hydrated[0]?.subtotal, 45000);
  assert.equal(hydrated[1]?.quantity, 2);
  assert.equal(hydrated[1]?.subtotal, null);
});

test("loadCartFromStorage tahan terhadap payload korup, duplikat, dan error storage", () => {
  const originalWindow = globalThis.window;

  try {
    // Kasus storage korup
    (globalThis as { window: unknown }).window = {
      localStorage: {
        getItem: () => "{not-json",
      },
    };
    assert.deepEqual(loadCartFromStorage(), EMPTY_CART_STATE);

    // Kasus versi salah / bukan array
    (globalThis as { window: unknown }).window = {
      localStorage: {
        getItem: () => JSON.stringify({ version: 2, items: [] }),
      },
    };
    assert.deepEqual(loadCartFromStorage(), EMPTY_CART_STATE);

    // Kasus payload valid dengan duplikat & catatan berbahaya
    (globalThis as { window: unknown }).window = {
      localStorage: {
        getItem: (key: string) => {
          assert.equal(key, CART_STORAGE_KEY);
          return JSON.stringify({
            version: 1,
            items: [
              { menuId: "porsi-komplit", quantity: 2 },
              { menuId: "porsi-komplit", quantity: 3 },
              { menuId: "invalid-id", quantity: 5 },
            ],
            notes: "Sambal\u0000 pisah\u202E",
          });
        },
      },
    };
    assert.deepEqual(loadCartFromStorage(), {
      version: 1,
      items: [{ menuId: "porsi-komplit", quantity: 5 }],
      notes: "Sambal pisah",
    });

    // Kasus SecurityError saat membaca localStorage
    (globalThis as { window: unknown }).window = {
      localStorage: {
        getItem: () => {
          throw new Error("SecurityError");
        },
      },
    };
    assert.deepEqual(loadCartFromStorage(), EMPTY_CART_STATE);
  } finally {
    (globalThis as { window: unknown }).window = originalWindow;
  }
});

test("calculateCartTotals, formatRupiah, dan formatCartTotalSummary menangani semua skenario harga", () => {
  assert.equal(formatRupiah(15000), "Rp15.000");
  assert.equal(formatRupiah(Number.NaN), "Rp0");

  const emptyTotals = calculateCartTotals([]);
  assert.deepEqual(emptyTotals, {
    totalItemsCount: 0,
    confirmedSubtotal: 0,
    hasUnconfirmedPrices: false,
    allPricesUnconfirmed: false,
  });

  const confirmedOnly = hydrateCartItems([
    { menuId: "porsi-biasa", quantity: 2 },
    { menuId: "nasi-putih", quantity: 1 },
  ]);
  const confirmedTotals = calculateCartTotals(confirmedOnly);
  assert.equal(confirmedTotals.totalItemsCount, 3);
  assert.equal(confirmedTotals.confirmedSubtotal, 35000);
  assert.equal(confirmedTotals.hasUnconfirmedPrices, false);
  assert.equal(confirmedTotals.allPricesUnconfirmed, false);
  assert.equal(formatCartTotalSummary(confirmedTotals), "Rp35.000");

  const drinksOnly = hydrateCartItems([{ menuId: "es-teh", quantity: 2 }]);
  const drinkTotals = calculateCartTotals(drinksOnly);
  assert.equal(drinkTotals.allPricesUnconfirmed, true);
  assert.equal(formatCartTotalSummary(drinkTotals), "Konfirmasi harga via WA");

  const mixed = hydrateCartItems([
    { menuId: "porsi-pisah", quantity: 1 },
    { menuId: "es-jeruk", quantity: 1 },
  ]);
  const mixedTotals = calculateCartTotals(mixed);
  assert.equal(mixedTotals.hasUnconfirmedPrices, true);
  assert.equal(mixedTotals.allPricesUnconfirmed, false);
  assert.equal(formatCartTotalSummary(mixedTotals), "Rp35.000 + minuman");
});

test("buildWhatsAppOrderMessage dan URL membentuk pesan terstruktur yang aman", () => {
  const emptyMessage = buildWhatsAppOrderMessage([], "");
  assert.match(emptyMessage, /menanyakan ketersediaan menu/);

  const mixedItems = hydrateCartItems([
    { menuId: "porsi-biasa", quantity: 2 },
    { menuId: "es-teh", quantity: 1 },
  ]);

  const msgNoNotes = buildWhatsAppOrderMessage(mixedItems, "   ");
  assert.equal(msgNoNotes.includes("Catatan Pelanggan:"), false);
  assert.equal(msgNoNotes.includes("\n\n\n"), false);
  assert.match(msgNoNotes, /1\. Porsi Biasa/);
  assert.match(msgNoNotes, /2\. Es Teh/);
  assert.match(
    msgNoNotes,
    /Total Pesanan: Rp30\.000 \(\+ minuman menunggu konfirmasi harga\)/
  );

  const msgWithNotes = buildWhatsAppOrderMessage(
    mixedItems,
    "Sambal\u0000 dipisah"
  );
  assert.match(msgWithNotes, /Catatan Pelanggan:\nSambal dipisah/);

  const orderUrl = buildWhatsAppOrderUrl(mixedItems, "Ambil jam 12");
  assert.ok(
    orderUrl.startsWith(
      `https://wa.me/${BUSINESS_INFO.contact.whatsappInternational}?text=`
    )
  );
  const parsed = new URL(orderUrl);
  assert.match(parsed.searchParams.get("text") ?? "", /Ambil jam 12/);

  const directUrl = buildWhatsAppDirectUrl("Halo");
  assert.equal(
    directUrl,
    `https://wa.me/${BUSINESS_INFO.contact.whatsappInternational}?text=Halo`
  );
});
