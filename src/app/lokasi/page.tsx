import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/data/business";
import { LocationSection } from "@/components/location/LocationSection";
import { createPageMetadata } from "@/app/shared-metadata";

export const metadata: Metadata = createPageMetadata({
  path: "/lokasi",
  title: "Lokasi & Jam Operasional",
  description: `Temukan lokasi ${BUSINESS_INFO.name} di ${BUSINESS_INFO.address.full}. Buka ${BUSINESS_INFO.hours.summary}.`,
});

export default function LocationPage() {
  return <LocationSection />;
}
