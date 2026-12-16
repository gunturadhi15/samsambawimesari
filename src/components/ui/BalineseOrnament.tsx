import React from "react";

/**
 * Emblem geometris terinspirasi ornamen patra Bali untuk identitas Samsam Guling Bawi Mesari.
 */
export function BrandEmblem({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="2" width="44" height="44" rx="11" fill="#30231E" />
      <rect
        x="5.5"
        y="5.5"
        width="37"
        height="37"
        rx="8"
        stroke="#C6A15B"
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      <path
        d="M24 10.5L33.5 24L24 37.5L14.5 24L24 10.5Z"
        fill="#A94432"
        stroke="#C6A15B"
        strokeWidth="1.4"
      />
      <circle cx="24" cy="24" r="3.6" fill="#F8F3E9" />
      <path
        d="M10.5 24H14.5M33.5 24H37.5"
        stroke="#C6A15B"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Garis pembatas halus berornamen Bali agar pemisah antarbagian terasa khas tanpa visual berlebihan.
 */
export function BalineseDivider({
  dark = false,
  className = "",
}: {
  dark?: boolean;
  className?: string;
}) {
  const lineColor = dark ? "bg-[#C6A15B]/30" : "bg-[#C6A15B]/45";
  const accentColor = "text-[#C6A15B]";

  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px w-12 sm:w-20 ${lineColor}`} />
      <svg
        viewBox="0 0 28 16"
        fill="none"
        className={`h-4 w-7 shrink-0 ${accentColor}`}
      >
        <path
          d="M14 1.5L19.5 8L14 14.5L8.5 8L14 1.5Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle cx="14" cy="8" r="1.8" fill="currentColor" />
        <path
          d="M2 8H6.5M21.5 8H26"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
      <span className={`h-px w-12 sm:w-20 ${lineColor}`} />
    </div>
  );
}
