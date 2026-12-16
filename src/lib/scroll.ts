/**
 * Melakukan scroll ke elemen section berdasarkan ID dengan menghormati preferensi `prefers-reduced-motion`.
 */
export function scrollToSection(sectionId: string): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const target = document.getElementById(sectionId);
  if (!target) return;

  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  target.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
}
