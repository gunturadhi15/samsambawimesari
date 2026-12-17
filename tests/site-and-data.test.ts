import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { BUSINESS_INFO } from "@/data/business";
import { galleryItems, supportingImages } from "@/data/gallery";
import { getSiteCopy } from "@/data/i18n";
import {
  getConfirmedUnitPrice,
  menuItems,
  menuLookup,
  type MenuItem,
} from "@/data/menu";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { DEFAULT_SITE_URL, getSiteUrl } from "@/lib/site";

const publicDir = path.resolve(import.meta.dirname, "..", "public");

test("getSiteUrl menormalisasi URL valid dan menolak input kosong/berbahaya", () => {
  assert.equal(DEFAULT_SITE_URL, "https://www.samsamgulingbawimesari.web.id");
  assert.equal(getSiteUrl(undefined), DEFAULT_SITE_URL);
  assert.equal(getSiteUrl(""), DEFAULT_SITE_URL);
  assert.equal(getSiteUrl("   "), DEFAULT_SITE_URL);
  assert.equal(getSiteUrl("not-a-url"), DEFAULT_SITE_URL);
  assert.equal(getSiteUrl("javascript:alert(1)"), DEFAULT_SITE_URL);
  assert.equal(getSiteUrl("ftp://example.com"), DEFAULT_SITE_URL);
  assert.equal(
    getSiteUrl("https://bawimesari.id///"),
    "https://bawimesari.id"
  );
  assert.equal(
    getSiteUrl("  http://localhost:3000/  "),
    "http://localhost:3000"
  );
});

test("integritas data menu: ID unik, aset gambar ada di disk, dan harga konsisten", () => {
  assert.ok(menuItems.length > 0);
  assert.equal(menuLookup.size, menuItems.length);

  for (const item of menuItems) {
    assert.ok(item.id.trim().length > 0);
    assert.ok(item.name.trim().length > 0);
    assert.ok(item.image.startsWith("/assets/"));

    const assetPath = path.join(publicDir, item.image.replace(/^\//, ""));
    assert.equal(
      existsSync(assetPath),
      true,
      `Aset gambar menu tidak ditemukan: ${item.image}`
    );

    const confirmed = getConfirmedUnitPrice(item);
    if (item.priceConfirmed === false || item.price === null) {
      assert.equal(confirmed, null);
    } else {
      assert.ok(typeof confirmed === "number" && confirmed > 0);
    }
  }
});

test("getConfirmedUnitPrice menolak harga jika priceConfirmed=false atau angka tidak valid", () => {
  const base: MenuItem = {
    id: "test-item",
    name: "Test",
    category: "minuman",
    price: 5000,
    priceConfirmed: false,
    description: "Test",
    image: "/assets/menu/menu-es-teh.webp",
    imageAlt: "Test",
    available: true,
  };

  assert.equal(getConfirmedUnitPrice(base), null);
  assert.equal(
    getConfirmedUnitPrice({ ...base, priceConfirmed: true, price: -100 }),
    null
  );
  assert.equal(
    getConfirmedUnitPrice({ ...base, priceConfirmed: true, price: Number.NaN }),
    null
  );
  assert.equal(
    getConfirmedUnitPrice({ ...base, priceConfirmed: true, price: 5000 }),
    5000
  );
});

test("integritas aset galeri, gambar pendukung, info bisnis, dan kamus i18n", () => {
  const galleryIds = new Set<string>();
  for (const item of galleryItems) {
    assert.equal(galleryIds.has(item.id), false);
    galleryIds.add(item.id);
    const assetPath = path.join(publicDir, item.image.replace(/^\//, ""));
    assert.equal(existsSync(assetPath), true, `Aset galeri hilang: ${item.image}`);
  }

  for (const img of Object.values(supportingImages)) {
    const assetPath = path.join(publicDir, img.src.replace(/^\//, ""));
    assert.equal(existsSync(assetPath), true, `Aset pendukung hilang: ${img.src}`);
  }

  assert.match(BUSINESS_INFO.contact.whatsappInternational, /^62\d{8,13}$/);
  assert.equal(
    "62" + BUSINESS_INFO.contact.whatsappLocal.replace(/^0/, ""),
    BUSINESS_INFO.contact.whatsappInternational
  );
  assert.equal(
    BUSINESS_INFO.contact.instagramUrl,
    "https://www.instagram.com/samsamgulingbawimesari?bqrl=MWJxazN5enJucXhtdQ=="
  );
  assert.equal(
    BUSINESS_INFO.contact.instagramHandle,
    "@samsamgulingbawimesari"
  );

  const copyId = getSiteCopy("id");
  const copyFallback = getSiteCopy("en");
  assert.equal(copyId.nav.menu, "Menu");
  assert.equal(copyFallback.nav.menu, "Menu");
  assert.equal(BUSINESS_INFO.foundedDate, "2026-05-04");
  assert.equal(BUSINESS_INFO.address.postalCode, "80226");
  assert.equal(BUSINESS_INFO.location.pinVerifiedWithOwner, true);
  assert.equal(
    BUSINESS_INFO.location.mapsSearchUrl,
    "https://maps.app.goo.gl/bsNPLwHUWLfdwbS48?g_st=iw"
  );
  assert.match(
    BUSINESS_INFO.location.mapsEmbedUrl,
    /ftid=0x2dd241006618a983:0xd617346b746e471e/
  );
  assert.match(copyId.about.lead, /4 Mei 2026/);
  assert.match(copyId.about.lead, /bumbu rajang Bali/);
  assert.match(copyId.about.body, /nongkrong santai bareng teman/);
});

test("setiap menu navigasi utama memiliki halaman rute Next.js App Router masing-masing", () => {
  const appDir = path.resolve(import.meta.dirname, "..", "src", "app");
  for (const routeFile of [
    "page.tsx",
    path.join("menu", "page.tsx"),
    path.join("tentang-kami", "page.tsx"),
    path.join("lokasi", "page.tsx"),
  ]) {
    assert.equal(
      existsSync(path.join(appDir, routeFile)),
      true,
      `Halaman rute tidak ditemukan: ${routeFile}`
    );
  }
});

test("robots dan sitemap menggunakan domain resmi www.samsamgulingbawimesari.web.id", () => {
  const prevEnv = process.env.NEXT_PUBLIC_SITE_URL;
  delete process.env.NEXT_PUBLIC_SITE_URL;

  try {
    const robotsConfig = robots();
    assert.equal(
      robotsConfig.sitemap,
      "https://www.samsamgulingbawimesari.web.id/sitemap.xml"
    );

    const sitemapEntries = sitemap();
    assert.deepEqual(
      sitemapEntries.map((entry) => entry.url),
      [
        "https://www.samsamgulingbawimesari.web.id",
        "https://www.samsamgulingbawimesari.web.id/menu",
        "https://www.samsamgulingbawimesari.web.id/tentang-kami",
        "https://www.samsamgulingbawimesari.web.id/lokasi",
      ]
    );
  } finally {
    if (prevEnv !== undefined) {
      process.env.NEXT_PUBLIC_SITE_URL = prevEnv;
    }
  }
});
