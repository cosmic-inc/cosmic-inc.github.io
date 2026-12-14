import { useId, useState } from 'react';
import type { AppIconType } from '../types/app';
import { hexToRgba } from '../utils/appHelpers';

interface AppIconProps {
  iconType: AppIconType;
  accentColor: string;
  iconUrl?: string;
  appName: string;
  size?: 'md' | 'lg';
}

function ProceduralGlyph({
  iconType,
  gradId,
}: {
  iconType: AppIconType;
  gradId: string;
}) {
  const stroke = `url(#${gradId})`;

  switch (iconType) {
    case 'gamepad':
      return (
        <>
          <path
            d="M8.5 13.5H15.5C18.5 13.5 20.5 15.8 20.5 18.8C20.5 20.6 19.3 21.8 17.8 21.8C16.7 21.8 15.8 21.1 15.2 20.1L14.4 18.8H9.6L8.8 20.1C8.2 21.1 7.3 21.8 6.2 21.8C4.7 21.8 3.5 20.6 3.5 18.8C3.5 15.8 5.5 13.5 8.5 13.5Z"
            stroke={stroke}
            strokeWidth="1.7"
            strokeLinejoin="round"
            transform="translate(0 -5.5)"
          />
          <path
            d="M7.5 11.5V14.5M6 13H9"
            stroke={stroke}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="15.3" cy="12.2" r="0.9" fill="#ffffff" />
          <circle cx="17.5" cy="13.7" r="0.9" fill={stroke} />
        </>
      );
    case 'layers':
      return (
        <>
          <path
            d="M12 4.5L20.5 9L12 13.5L3.5 9L12 4.5Z"
            stroke={stroke}
            strokeWidth="1.7"
            strokeLinejoin="round"
            fill="rgba(255,255,255,0.06)"
          />
          <path
            d="M4.5 13L12 17L19.5 13"
            stroke={stroke}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4.5 16.8L12 20.8L19.5 16.8"
            stroke="#ffffff"
            strokeOpacity="0.65"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );
    case 'terminal':
      return (
        <>
          <rect
            x="3.5"
            y="5"
            width="17"
            height="14"
            rx="3.5"
            stroke={stroke}
            strokeWidth="1.7"
            fill="rgba(255,255,255,0.04)"
          />
          <path
            d="M7.5 9.5L10.5 12L7.5 14.5"
            stroke="#ffffff"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 14.5H16.5"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </>
      );
    case 'rocket':
      return (
        <>
          <path
            d="M12 3.8C15.5 6.4 17 10.2 16.6 14.2L12 17.2L7.4 14.2C7 10.2 8.5 6.4 12 3.8Z"
            stroke={stroke}
            strokeWidth="1.7"
            strokeLinejoin="round"
            fill="rgba(255,255,255,0.05)"
          />
          <circle cx="12" cy="10.2" r="1.7" fill="#ffffff" />
          <path
            d="M7.4 13.5L4.8 15.8L7.8 16.4M16.6 13.5L19.2 15.8L16.2 16.4M10.2 18.8L12 21L13.8 18.8"
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );
    case 'globe':
      return (
        <>
          <circle
            cx="12"
            cy="12"
            r="8.2"
            stroke={stroke}
            strokeWidth="1.7"
            fill="rgba(255,255,255,0.04)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="3.8"
            ry="8.2"
            stroke={stroke}
            strokeWidth="1.4"
          />
          <path
            d="M4.2 12H19.8M5.8 8.2H18.2M5.8 15.8H18.2"
            stroke="#ffffff"
            strokeOpacity="0.65"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </>
      );
    case 'sparkles':
    default:
      return (
        <>
          <path
            d="M12 3.6L13.8 9.2L19.4 11L13.8 12.8L12 18.4L10.2 12.8L4.6 11L10.2 9.2L12 3.6Z"
            stroke={stroke}
            strokeWidth="1.7"
            strokeLinejoin="round"
            fill="rgba(255,255,255,0.06)"
          />
          <path
            d="M18.2 15.4L18.9 17.5L21 18.2L18.9 18.9L18.2 21L17.5 18.9L15.4 18.2L17.5 17.5L18.2 15.4Z"
            fill="#ffffff"
          />
          <circle cx="6.2" cy="17.8" r="1" fill={stroke} />
        </>
      );
  }
}

export function AppIcon({
  iconType,
  accentColor,
  iconUrl,
  appName,
  size = 'md',
}: AppIconProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const gradId = useId().replace(/:/g, '');
  const showCustomImage = Boolean(iconUrl && !imgFailed);

  const boxSize = size === 'lg' ? 'h-14 w-14 rounded-2xl' : 'h-12 w-12 rounded-2xl';
  const svgSize = size === 'lg' ? 'h-7 w-7' : 'h-6 w-6';

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden border border-white/15 bg-[#0b1020]/90 ${boxSize}`}
      style={{
        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.18), 0 8px 24px -8px ${hexToRgba(
          accentColor,
          0.55
        )}`,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-75"
        style={{
          background: `radial-gradient(circle at 25% 20%, ${hexToRgba(
            accentColor,
            0.28
          )}, transparent 70%)`,
        }}
      />

      {showCustomImage ? (
        <img
          src={iconUrl}
          alt={`${appName} logo`}
          onError={() => setImgFailed(true)}
          className="relative z-10 h-full w-full object-cover"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={`relative z-10 ${svgSize}`}
          style={{
            filter: `drop-shadow(0 0 8px ${hexToRgba(accentColor, 0.45)})`,
          }}
        >
          <defs>
            <linearGradient id={gradId} x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop stopColor="#ffffff" />
              <stop offset="0.45" stopColor={accentColor} />
              <stop offset="1" stopColor="#a855f7" />
            </linearGradient>
          </defs>
          <ProceduralGlyph iconType={iconType} gradId={gradId} />
        </svg>
      )}
    </div>
  );
}
