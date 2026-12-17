import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/data/business";
import { getSiteUrl } from "@/lib/site";

export const siteUrl = getSiteUrl();

export const sharedOpenGraphBase: NonNullable<Metadata["openGraph"]> = {
  type: "website",
  locale: "id_ID",
  siteName: BUSINESS_INFO.name,
  images: [
    {
      url: "/assets/hero/hero-samsam-guling.webp",
      width: 1344,
      height: 756,
      alt: `Ilustrasi sajian ${BUSINESS_INFO.name} khas Bali`,
    },
  ],
};

export function createPageMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  const fullTitle = `${title} | ${BUSINESS_INFO.name}`;
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      ...sharedOpenGraphBase,
      url: path,
      title: fullTitle,
      description,
    },
  };
}
