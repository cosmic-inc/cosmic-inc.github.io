import type { AppPlatform } from '../types/app';

export interface PlatformMeta {
  label: string;
  shortLabel: string;
}

const PLATFORM_MAP: Record<AppPlatform, PlatformMeta> = {
  mobile: { label: 'Mobile', shortLabel: 'Mobile' },
  tv: { label: 'Android TV', shortLabel: 'Android TV' },
  web: { label: 'Web', shortLabel: 'Web' },
  universal: { label: 'Universal', shortLabel: 'Universal' },
};

export function getPlatformMeta(platform: AppPlatform): PlatformMeta {
  return PLATFORM_MAP[platform] ?? { label: platform, shortLabel: platform };
}

/**
 * Converts a 3- or 6-digit hex color into an `rgba(r, g, b, alpha)` string
 * with a safe cyan fallback if an invalid color is supplied from external JSON.
 */
export function hexToRgba(hex: string, alpha: number): string {
  const cleaned = hex.replace('#', '').trim();
  const normalized =
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((c) => c + c)
          .join('')
      : cleaned;

  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) {
    return `rgba(56, 189, 248, ${alpha})`;
  }

  const intVal = parseInt(normalized, 16);
  const r = (intVal >> 16) & 255;
  const g = (intVal >> 8) & 255;
  const b = intVal & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
