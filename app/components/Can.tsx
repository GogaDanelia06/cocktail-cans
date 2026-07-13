import { useId } from "react";

export type CanColors = {
  /** cylinder shading: [dark edge, light band, base, dark edge] */
  edge: string;
  light: string;
  base: string;
  deep: string;
  /** label fruit artwork */
  fruit: "cherry" | "blueberry";
  /** script word printed on the can */
  scriptWord: string;
};

/* Photoreal-ish vector can: metal lid, cylindrical shading, tilted white
   label panel with fruit art, script wordmark and volume printout. */
export function Can({ colors, className }: { colors: CanColors; className?: string }) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 240 420"
      fill="none"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={colors.deep} />
          <stop offset="14%" stopColor={colors.edge} />
          <stop offset="30%" stopColor={colors.light} />
          <stop offset="52%" stopColor={colors.base} />
          <stop offset="82%" stopColor={colors.edge} />
          <stop offset="100%" stopColor={colors.deep} />
        </linearGradient>
        <linearGradient id={`${id}-lid`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6b7280" />
          <stop offset="25%" stopColor="#e5e7eb" />
          <stop offset="55%" stopColor="#9ca3af" />
          <stop offset="80%" stopColor="#d1d5db" />
          <stop offset="100%" stopColor="#4b5563" />
        </linearGradient>
        <linearGradient id={`${id}-shine`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05" />
        </linearGradient>
        <radialGradient id={`${id}-fr`} cx="35%" cy="30%" r="75%">
          {colors.fruit === "cherry" ? (
            <>
              <stop offset="0%" stopColor="#ff6b6b" />
              <stop offset="45%" stopColor="#e11d2e" />
              <stop offset="100%" stopColor="#7f0a14" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#8da6f5" />
              <stop offset="40%" stopColor="#3a55c0" />
              <stop offset="100%" stopColor="#101c4e" />
            </>
          )}
        </radialGradient>
      </defs>

      {/* body */}
      <rect x="26" y="30" width="188" height="362" rx="18" fill={`url(#${id}-body)`} />
      {/* bottom rim */}
      <ellipse cx="120" cy="390" rx="94" ry="17" fill={colors.deep} />
      <ellipse cx="120" cy="386" rx="94" ry="16" fill={`url(#${id}-body)`} />
      {/* lid */}
      <ellipse cx="120" cy="38" rx="94" ry="18" fill={`url(#${id}-lid)`} />
      <ellipse cx="120" cy="38" rx="80" ry="13.5" fill="#374151" />
      <ellipse cx="120" cy="37" rx="80" ry="12.5" fill="#9ca3af" />
      {/* pull tab */}
      <circle cx="120" cy="37" r="7.5" fill="#6b7280" stroke="#d1d5db" strokeWidth="1.4" />
      <rect x="116.6" y="30" width="6.8" height="16" rx="3.4" fill="#cbd5e1" />

      {/* vertical highlight streak */}
      <rect x="62" y="52" width="16" height="330" rx="8" fill={`url(#${id}-shine)`} />

      {/* tilted white label panel with fruit art */}
      <g transform="rotate(-8 120 158)">
        <rect x="54" y="104" width="132" height="104" rx="20" fill="#fafafa" />
        <rect x="54" y="104" width="132" height="104" rx="20" fill="#000" opacity="0.04" />
        {colors.fruit === "cherry" ? (
          <g transform="translate(86 118)">
            <path d="M32 6 C30 16 26 22 23 30" stroke="#5a8a2e" strokeWidth="3" strokeLinecap="round" />
            <path d="M33 6 C38 16 43 23 46 32" stroke="#4c7626" strokeWidth="3" strokeLinecap="round" />
            <path d="M33 5 C40 -1 52 0 56 6 C48 11 38 11 33 5 Z" fill="#3f8f2a" />
            <circle cx="21" cy="46" r="15" fill={`url(#${id}-fr)`} />
            <circle cx="48" cy="48" r="16" fill={`url(#${id}-fr)`} />
            <ellipse cx="16" cy="40" rx="4.5" ry="3" fill="#fff" opacity="0.55" />
            <ellipse cx="42" cy="42" rx="5" ry="3.2" fill="#fff" opacity="0.5" />
          </g>
        ) : (
          <g transform="translate(88 120)">
            <circle cx="20" cy="38" r="17" fill={`url(#${id}-fr)`} />
            <circle cx="46" cy="32" r="13" fill={`url(#${id}-fr)`} />
            <path
              d="M20 24 l2 3 3.6 -0.7 -1.3 3.4 2.9 2.2 -3.5 1.2 0.3 3.6 -3 -1.9 -3 1.9 0.3 -3.6 -3.5 -1.2 2.9 -2.2 -1.3 -3.4 3.6 0.7 Z"
              fill="#0c1538"
              opacity="0.85"
            />
            <ellipse cx="14" cy="32" rx="4.5" ry="3" fill="#dbe6ff" opacity="0.5" />
          </g>
        )}
      </g>

      {/* script wordmark across the can */}
      <text
        x="120"
        y="268"
        textAnchor="middle"
        transform="rotate(-8 120 262)"
        fill="#ffffff"
        fontSize="40"
        style={{ fontFamily: "var(--font-script), cursive" }}
      >
        {colors.scriptWord}
      </text>

      {/* volume + tagline */}
      <text
        x="120"
        y="318"
        textAnchor="middle"
        transform="rotate(-8 120 314)"
        fill="#ffffff"
        opacity="0.85"
        fontSize="17"
        fontWeight="700"
        style={{ fontFamily: "var(--font-geist-sans), sans-serif" }}
      >
        330ml
      </text>
      <text
        x="120"
        y="340"
        textAnchor="middle"
        transform="rotate(-8 120 336)"
        fill="#ffffff"
        opacity="0.55"
        fontSize="9.5"
        letterSpacing="2.5"
        fontWeight="600"
        style={{ fontFamily: "var(--font-geist-sans), sans-serif" }}
      >
        ZERO PROOF · SPARKLING
      </text>
    </svg>
  );
}
