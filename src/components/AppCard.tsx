import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, type MotionStyle } from 'framer-motion';
import { ArrowUpRight, Download, Info } from 'lucide-react';
import type { CosmicApp } from '../types/app';
import { getPlatformMeta, hexToRgba } from '../utils/appHelpers';
import { AppIcon } from './AppIcon';

interface AppCardProps {
  app: CosmicApp;
  index: number;
  onSelectDetails: (app: CosmicApp) => void;
}

export function AppCard({ app, index, onSelectDetails }: AppCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [spotlightActive, setSpotlightActive] = useState(false);

  // Subtle 3D hover tilt with smooth spring return
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24, mass: 0.6 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24, mass: 0.6 });

  const updateSpotlight = (clientX: number, clientY: number, enableTilt: boolean) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    el.style.setProperty('--x', `${x}px`);
    el.style.setProperty('--y', `${y}px`);
    setSpotlightActive(true);

    if (
      enableTilt &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;
      rawRotateX.set(-py * 5.5);
      rawRotateY.set(px * 5.5);
    }
  };

  const resetInteraction = () => {
    setSpotlightActive(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const platform = getPlatformMeta(app.platform);
  const accentGlow = hexToRgba(app.accentColor, 0.22);
  const spotlightSurface = hexToRgba(app.accentColor, 0.14);
  const spotlightBorder = hexToRgba(app.accentColor, 0.6);

  const cardStyle = {
    '--card-accent': app.accentColor,
    '--spotlight-color': spotlightSurface,
    '--spotlight-border': spotlightBorder,
    rotateX,
    rotateY,
    transformPerspective: 1000,
  } as MotionStyle;

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.06, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      onPointerMove={(e) => updateSpotlight(e.clientX, e.clientY, e.pointerType === 'mouse')}
      onPointerLeave={resetInteraction}
      onPointerCancel={resetInteraction}
      onTouchStart={(e) => {
        if (e.touches[0]) {
          updateSpotlight(e.touches[0].clientX, e.touches[0].clientY, false);
        }
      }}
      onTouchMove={(e) => {
        if (e.touches[0]) {
          updateSpotlight(e.touches[0].clientX, e.touches[0].clientY, false);
        }
      }}
      onTouchEnd={() => setSpotlightActive(false)}
      data-spotlight={spotlightActive ? 'true' : 'false'}
      style={cardStyle}
      className={`spotlight-card liquid-glass group flex h-full flex-col justify-between rounded-[26px] p-5 will-change-transform sm:p-6 ${
        app.featured ? 'cosmic-conic-card' : ''
      }`}
    >
      {/* Dynamic pointer/touch spotlight layers */}
      <span className="spotlight-surface" aria-hidden="true" />
      <span className="spotlight-border" aria-hidden="true" />

      {/* Top Content */}
      <div className="relative z-10">
        <div className="flex items-start justify-between gap-3">
          <AppIcon
            iconType={app.iconType}
            accentColor={app.accentColor}
            iconUrl={app.iconUrl}
            appName={app.name}
          />

          <div className="flex flex-wrap items-center justify-end gap-1.5">
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-slate-200">
              {platform.label}
            </span>
            <span
              className="inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-tight"
              style={{
                borderColor: hexToRgba(app.accentColor, 0.35),
                backgroundColor: hexToRgba(app.accentColor, 0.12),
                color: '#ffffff',
              }}
            >
              {app.version}
            </span>
          </div>
        </div>

        <div className="mt-5">
          <h3 className="font-display text-xl font-semibold tracking-tight text-white">
            {app.name}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-300/80">
            {app.tagline}
          </p>
        </div>
      </div>

      {/* Bottom Metadata + Actions */}
      <div className="relative z-10 mt-6 pt-4">
        <div className="mb-4 flex items-center justify-between border-t border-white/[0.07] pt-3.5 text-xs text-slate-400">
          <span>Release {app.updatedAt}</span>
          {app.fileSize && (
            <span className="rounded-md bg-white/[0.04] px-2 py-0.5 font-medium text-slate-300">
              {app.fileSize}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <motion.a
            href={app.githubReleaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileTap={{ scale: 0.97 }}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.1] px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-white/[0.16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/75 sm:text-sm"
            style={{
              boxShadow: `0 10px 26px -12px ${accentGlow}, inset 0 1px 0 rgba(255,255,255,0.22)`,
            }}
          >
            <Download className="h-3.5 w-3.5 shrink-0" />
            <span>Download</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-70" />
          </motion.a>

          <motion.button
            type="button"
            onClick={() => onSelectDetails(app)}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs font-medium text-slate-200 transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/75 sm:text-sm"
          >
            <Info className="h-3.5 w-3.5 shrink-0 opacity-75" />
            <span>Details</span>
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
