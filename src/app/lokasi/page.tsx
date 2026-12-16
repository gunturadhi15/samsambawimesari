import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/data/business";
import { LocationSection } from "@/components/location/LocationSection";

export const metadata: Metadata = {
  title: "Lokasi & Jam Operasional",
  description: `Temukan lokasi ${BUSINESS_INFO.name} di ${BUSINESS_INFO.address.full}. Buka ${BUSINESS_INFO.hours.summary}.`,
  alternates: {
    canonical: "/lokasi",
  },
};

export default function LocationPage() {
  return <LocationSection />;
}
