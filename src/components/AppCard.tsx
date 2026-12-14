import { useRef, useState, type PointerEvent } from 'react';
import { motion, useMotionValue, useSpring, type MotionStyle } from 'framer-motion';
import { ArrowUpRight, Download, Info } from 'lucide-react';
import type { CosmicApp } from '../types/app';
import { getPlatformMeta, hexToRgba } from '../utils/appHelpers';
import { AppIcon } from './AppIcon';
import { FrozenButton, FrozenCrystals } from './ui/frozen';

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

  const handleActionPointerMove = (e: PointerEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const handleActionPointerLeave = (e: PointerEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.setProperty('--mouse-x', '50%');
    e.currentTarget.style.setProperty('--mouse-y', '50%');
  };

  const platform = getPlatformMeta(app.platform);
  const accentGlow = hexToRgba(app.accentColor, 0.28);
  const spotlightSurface = hexToRgba(app.accentColor, 0.16);
  const spotlightBorder = hexToRgba(app.accentColor, 0.72);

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
      className="spotlight-card frozen-surface frozen-frost-light group flex h-full flex-col justify-between overflow-hidden rounded-[26px] p-5 will-change-transform sm:p-6"
    >
      {/* Frozen Glass edge ice crystals & featured conic halo */}
      <FrozenCrystals subtle />
      {app.featured && <span className="cosmic-conic-ring" aria-hidden="true" />}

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
            <span className="inline-flex items-center rounded-full border border-white/30 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white">
              {platform.label}
            </span>
            <span
              className="inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-tight text-white"
              style={{
                borderColor: hexToRgba(app.accentColor, 0.55),
                backgroundColor: hexToRgba(app.accentColor, 0.22),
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
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-sky-50/85">
            {app.tagline}
          </p>
        </div>
      </div>

      {/* Bottom Metadata + Frozen Glass Actions */}
      <div className="relative z-10 mt-6 pt-4">
        <div className="mb-4 flex items-center justify-between border-t border-white/20 pt-3.5 text-xs text-sky-100/80">
          <span>Release {app.updatedAt}</span>
          {app.fileSize && (
            <span className="rounded-md border border-white/20 bg-white/10 px-2 py-0.5 font-medium text-white">
              {app.fileSize}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <motion.a
            href={app.githubReleaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileTap={{ scale: 0.96 }}
            onPointerMove={handleActionPointerMove}
            onPointerLeave={handleActionPointerLeave}
            className="frozen-surface frozen-btn frozen-crystals frozen-frost-medium relative inline-flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-full px-4 py-2.5 text-xs font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-200/90 sm:text-sm"
            style={{
              boxShadow: `0 12px 26px -12px ${accentGlow}, inset 0 1.5px 2px rgba(255,255,255,0.82), inset 0 -3px 10px rgba(118,202,255,0.36)`,
            }}
          >
            <Download className="relative z-10 h-3.5 w-3.5 shrink-0" />
            <span className="relative z-10">Download</span>
            <ArrowUpRight className="relative z-10 h-3.5 w-3.5 shrink-0 opacity-85" />
          </motion.a>

          <FrozenButton
            frost="light"
            crystals={true}
            variant="pill"
            onClick={() => onSelectDetails(app)}
            icon={<Info className="h-3.5 w-3.5 shrink-0 opacity-90" />}
            className="px-3.5 py-2.5 text-xs sm:text-sm"
          >
            Details
          </FrozenButton>
        </div>
      </div>
    </motion.article>
  );
}
