import { BUSINESS_INFO } from "@/data/business";
import { getSiteUrl } from "@/lib/site";

/**
 * Structured data JSON-LD untuk bisnis lokal.
 * Hanya menyertakan fakta bisnis yang telah terverifikasi (tanpa rating palsu).
 */
export function LocalBusinessJsonLd() {
  const siteUrl = getSiteUrl();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: BUSINESS_INFO.name,
    foundingDate: BUSINESS_INFO.foundedDate,
    url: siteUrl,
    image: `${siteUrl}/assets/hero/hero-samsam-guling.webp`,
    telephone: `+${BUSINESS_INFO.contact.whatsappInternational}`,
    sameAs: [BUSINESS_INFO.contact.instagramUrl],
    hasMap: BUSINESS_INFO.location.mapsSearchUrl,
    servesCuisine: "Balinese",
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_INFO.address.street,
      addressLocality: BUSINESS_INFO.address.locality,
      addressRegion: BUSINESS_INFO.address.province,
      postalCode: BUSINESS_INFO.address.postalCode,
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS_INFO.location.coordinates.latitude,
      longitude: BUSINESS_INFO.location.coordinates.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "18:00",
      },
    ],
  };

  // Escape `<` sesuai panduan resmi Next.js JSON-LD untuk mencegah tag breakout XSS.
  const safeJsonLd = JSON.stringify(structuredData).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd }}
    />
  );
}
