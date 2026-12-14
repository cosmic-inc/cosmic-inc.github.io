interface FrozenCrystalsProps {
  subtle?: boolean;
}

/**
 * Lightweight inline SVG overlay rendering delicate dendritic frost crystals
 * and tiny ice fracture veins along outer edges and corners, keeping the
 * center completely clear for content.
 */
export function FrozenCrystals({ subtle = false }: FrozenCrystalsProps) {
  const opacityClass = subtle ? 'opacity-55' : 'opacity-80';

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] mix-blend-screen z-[2] ${opacityClass}`}
    >
      {/* Top-left dendritic frost crystal & hairline ice crack */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="absolute left-0 top-0 h-12 w-12"
      >
        <g stroke="#ffffff" strokeLinecap="round">
          <path
            d="M4 20 L21 11 M12 15.5 L9.5 7.5 M12 15.5 L19 18.5 M16.5 13 L15 7"
            strokeWidth="0.9"
            strokeOpacity="0.72"
          />
          <path
            d="M7 33 L20 26 M13 29.5 L17.5 34.5 M13 29.5 L9.5 35.5"
            strokeWidth="0.75"
            strokeOpacity="0.52"
          />
          <path
            d="M2 10 L11 3.5 L16 6.5 M20 2.5 L26 9.5 L22.5 15"
            strokeWidth="0.65"
            strokeOpacity="0.45"
          />
        </g>
      </svg>

      {/* Top-right dendritic frost crystal & fracture vein */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="absolute right-0 top-0 h-12 w-12"
      >
        <g stroke="#ffffff" strokeLinecap="round">
          <path
            d="M60 20 L43 11 M52 15.5 L54.5 7.5 M52 15.5 L45 18.5 M47.5 13 L49 7"
            strokeWidth="0.9"
            strokeOpacity="0.72"
          />
          <path
            d="M57 33 L44 26 M51 29.5 L46.5 34.5 M51 29.5 L54.5 35.5"
            strokeWidth="0.75"
            strokeOpacity="0.52"
          />
          <path
            d="M62 10 L53 3.5 L48 6.5 M44 2.5 L38 9.5 L41.5 15"
            strokeWidth="0.65"
            strokeOpacity="0.45"
          />
        </g>
      </svg>

      {/* Bottom-left frost cluster */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="absolute bottom-0 left-0 h-12 w-12"
      >
        <g stroke="#dff4ff" strokeLinecap="round">
          <path
            d="M5 42 L21 51 M13 46.5 L9.5 54 M13 46.5 L19.5 43.5 M17.5 49 L16.5 55.5"
            strokeWidth="0.85"
            strokeOpacity="0.62"
          />
          <path
            d="M2 53 L12 59.5 L17 55"
            strokeWidth="0.65"
            strokeOpacity="0.45"
          />
        </g>
      </svg>

      {/* Bottom-right frost cluster */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="absolute bottom-0 right-0 h-12 w-12"
      >
        <g stroke="#dff4ff" strokeLinecap="round">
          <path
            d="M59 42 L43 51 M51 46.5 L54.5 54 M51 46.5 L44.5 43.5 M46.5 49 L47.5 55.5"
            strokeWidth="0.85"
            strokeOpacity="0.62"
          />
          <path
            d="M62 53 L52 59.5 L47 55"
            strokeWidth="0.65"
            strokeOpacity="0.45"
          />
        </g>
      </svg>
    </span>
  );
}
