import { useId } from "react";

/* Glossy cherry pair — gradient-shaded SVG, used floating around the can */
export function Cherry({ size = 56 }: { size?: number }) {
  const id = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden
    >
      <defs>
        <radialGradient id={`${id}-c`} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#ff6b6b" />
          <stop offset="45%" stopColor="#e11d2e" />
          <stop offset="100%" stopColor="#7f0a14" />
        </radialGradient>
        <linearGradient id={`${id}-l`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#69c948" />
          <stop offset="100%" stopColor="#2c7a1c" />
        </linearGradient>
      </defs>
      {/* stems */}
      <path
        d="M30 8 C28 18 24 24 21 32"
        stroke="#5a8a2e"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M31 8 C36 18 41 25 44 34"
        stroke="#4c7626"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* leaf */}
      <path
        d="M31 7 C38 1 50 2 54 8 C46 13 36 13 31 7 Z"
        fill={`url(#${id}-l)`}
      />
      {/* cherries */}
      <circle cx="19" cy="44" r="13" fill={`url(#${id}-c)`} />
      <circle cx="44" cy="46" r="14" fill={`url(#${id}-c)`} />
      {/* speculars */}
      <ellipse cx="14.5" cy="39" rx="4" ry="2.6" fill="#fff" opacity="0.55" />
      <ellipse cx="39" cy="40.5" rx="4.4" ry="2.8" fill="#fff" opacity="0.5" />
    </svg>
  );
}

/* Frosted blueberry with star calyx */
export function Blueberry({ size = 44 }: { size?: number }) {
  const id = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden
    >
      <defs>
        <radialGradient id={`${id}-b`} cx="35%" cy="32%" r="78%">
          <stop offset="0%" stopColor="#8da6f5" />
          <stop offset="40%" stopColor="#3a55c0" />
          <stop offset="100%" stopColor="#101c4e" />
        </radialGradient>
      </defs>
      <circle cx="24" cy="25" r="19" fill={`url(#${id}-b)`} />
      {/* calyx */}
      <path
        d="M24 9 l2.2 3.4 4 -0.8 -1.4 3.8 3.2 2.4 -3.9 1.3 0.3 4 -3.4 -2.1 -3.4 2.1 0.3 -4 -3.9 -1.3 3.2 -2.4 -1.4 -3.8 4 0.8 Z"
        fill="#0c1538"
        opacity="0.85"
      />
      <ellipse cx="17" cy="19" rx="5" ry="3.4" fill="#dbe6ff" opacity="0.5" />
    </svg>
  );
}

/* Soft carbonation bubble */
export function Bubble({ size = 12 }: { size?: number }) {
  return (
    <span
      aria-hidden
      className="block rounded-full border border-white/30 bg-white/10"
      style={{ width: size, height: size }}
    />
  );
}
