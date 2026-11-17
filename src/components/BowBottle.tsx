/**
 * Maison Fayla's signature: a polka-dot silk bow on a perfume bottle.
 * Parts carry data-bow attributes so Hero can animate them with GSAP.
 */
export function BowBottle({ label = "MF" }: { label?: string }) {
  return (
    <svg
      viewBox="0 0 400 420"
      role="img"
      aria-label="Un flacon de parfum noué d’un ruban de soie à pois"
      className="h-full w-full"
    >
      <defs>
        <pattern id="pois" width="14" height="14" patternUnits="userSpaceOnUse">
          <rect width="14" height="14" fill="#f6f0e6" />
          <circle cx="7" cy="7" r="2.6" fill="#130a0f" />
        </pattern>
        <linearGradient id="verre" x1="0" x2="1">
          <stop offset="0" stopColor="#f6f0e6" stopOpacity="0.28" />
          <stop offset="0.5" stopColor="#f6f0e6" stopOpacity="0.06" />
          <stop offset="1" stopColor="#f6f0e6" stopOpacity="0.22" />
        </linearGradient>
        <linearGradient id="parfum" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#e1c27f" />
          <stop offset="1" stopColor="#b38b4d" />
        </linearGradient>
      </defs>

      <g data-bow="bottle">
        <rect x="178" y="92" width="44" height="42" rx="4" fill="#b38b4d" />
        <rect
          x="186"
          y="132"
          width="28"
          height="36"
          fill="url(#verre)"
          stroke="#d2b27a"
          strokeOpacity="0.6"
        />
        <rect
          x="124"
          y="166"
          width="152"
          height="212"
          rx="16"
          fill="url(#parfum)"
        />
        <rect
          x="124"
          y="166"
          width="152"
          height="212"
          rx="16"
          fill="url(#verre)"
          stroke="#f6f0e6"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        <rect x="156" y="270" width="88" height="82" rx="3" fill="#f6f0e6" />
        <text
          x="200"
          y="318"
          textAnchor="middle"
          fontFamily="var(--font-bodoni), serif"
          fontSize="34"
          fill="#3a0820"
        >
          {label}
        </text>
        <line
          x1="170"
          y1="334"
          x2="230"
          y2="334"
          stroke="#b38b4d"
          strokeWidth="1"
        />
      </g>

      <g
        stroke="#130a0f"
        strokeWidth="1.2"
        strokeLinejoin="round"
        fill="url(#pois)"
      >
        <path
          data-bow="tail-l"
          d="M198 170 L172 180 L128 262 L152 254 L160 276 L208 186 Z"
        />
        <path
          data-bow="tail-r"
          d="M202 170 L228 180 L272 262 L248 254 L240 276 L192 186 Z"
        />
        <path
          data-bow="loop-l"
          d="M200 166 C118 92 78 176 148 192 C176 197 196 178 200 166 Z"
        />
        <path
          data-bow="loop-r"
          d="M200 166 C282 92 322 176 252 192 C224 197 204 178 200 166 Z"
        />
        <ellipse data-bow="knot" cx="200" cy="170" rx="15" ry="13" />
      </g>
    </svg>
  );
}
