export const DEFAULT_SITE_URL = "https://samsamgulingbawimesari.vercel.app";

/**
 * Mengambil dan menormalisasi base URL situs dari environment variable.
 * Mengabaikan nilai kosong/tidak valid dan menghapus trailing slash.
 */
export function getSiteUrl(
  rawUrl: string | undefined = process.env.NEXT_PUBLIC_SITE_URL
): string {
  const candidate = rawUrl?.trim();
  if (!candidate) return DEFAULT_SITE_URL;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return DEFAULT_SITE_URL;
    }
    return parsed.toString().replace(/\/+$/, "");
  } catch {
    return DEFAULT_SITE_URL;
  }
}
