import { useEffect, type PointerEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Calendar, Download, HardDrive, Sparkles, X } from 'lucide-react';
import type { CosmicApp } from '../types/app';
import { getPlatformMeta, hexToRgba } from '../utils/appHelpers';
import { AppIcon } from './AppIcon';
import { FrozenButton, FrozenCrystals } from './ui/frozen';

interface AppDetailModalProps {
  app: CosmicApp | null;
  onClose: () => void;
}

export function AppDetailModal({ app, onClose }: AppDetailModalProps) {
  useEffect(() => {
    if (!app) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [app, onClose]);

  const handleLinkPointerMove = (e: PointerEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const handleLinkPointerLeave = (e: PointerEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.setProperty('--mouse-x', '50%');
    e.currentTarget.style.setProperty('--mouse-y', '50%');
  };

  return (
    <AnimatePresence>
      {app && (
        <motion.div
          key="app-detail-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-app-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#082c50]/45 p-3 backdrop-blur-md sm:items-center sm:p-6"
        >
          <motion.div
            key={app.id}
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30, mass: 0.85 }}
            onClick={(e) => e.stopPropagation()}
            className="frozen-surface frozen-frost-light relative w-full max-w-lg overflow-hidden rounded-[28px]"
            style={{
              boxShadow: `inset 0 1.5px 2px rgba(255,255,255,0.72), inset 0 -3px 12px rgba(118,202,255,0.32), 0 30px 70px -15px rgba(0,0,0,0.88), 0 0 60px -24px ${hexToRgba(
                app.accentColor,
                0.48
              )}`,
            }}
          >
            {/* Edge ice crystals */}
            <FrozenCrystals subtle />

            {/* Subtle top accent glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-32 rounded-t-[28px] opacity-60"
              style={{
                background: `radial-gradient(ellipse at 50% 0%, ${hexToRgba(
                  app.accentColor,
                  0.25
                )}, transparent 72%)`,
              }}
            />

            <div className="relative z-10 max-h-[88svh] overflow-y-auto p-5 sm:p-7">
            {/* Header */}
            <div className="relative z-10 flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <AppIcon
                  iconType={app.iconType}
                  accentColor={app.accentColor}
                  iconUrl={app.iconUrl}
                  appName={app.name}
                  size="lg"
                />
                <div>
                  <h3
                    id="modal-app-title"
                    className="font-display text-2xl font-bold tracking-tight text-white"
                  >
                    {app.name}
                  </h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-white/30 bg-white/10 px-2.5 py-0.5 text-xs font-medium text-white">
                      {getPlatformMeta(app.platform).label}
                    </span>
                    <span
                      className="rounded-full border px-2.5 py-0.5 text-xs font-semibold text-white"
                      style={{
                        borderColor: hexToRgba(app.accentColor, 0.55),
                        backgroundColor: hexToRgba(app.accentColor, 0.22),
                      }}
                    >
                      {app.version}
                    </span>
                  </div>
                </div>
              </div>

              <FrozenButton
                frost="light"
                crystals={false}
                variant="pill"
                onClick={onClose}
                aria-label="Close details"
                className="h-9 w-9 shrink-0 !p-0"
              >
                <X className="h-4 w-4" />
              </FrozenButton>
            </div>

            {/* Metadata chips */}
            <div className="relative z-10 mt-5 flex flex-wrap items-center gap-3 text-xs text-sky-50/90">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1">
                <Calendar className="h-3.5 w-3.5 text-sky-100" />
                <span>Updated {app.updatedAt}</span>
              </span>
              {app.fileSize && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1">
                  <HardDrive className="h-3.5 w-3.5 text-sky-100" />
                  <span>{app.fileSize}</span>
                </span>
              )}
            </div>

            {/* Full Description */}
            <p className="relative z-10 mt-5 text-sm leading-relaxed text-white/95 sm:text-[15px]">
              {app.description}
            </p>

            {/* Release / README Details */}
            {app.releaseNotes.length > 0 && (
              <div className="relative z-10 mt-6 rounded-2xl border border-white/25 bg-white/[0.08] p-4">
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-sky-50">
                  <Sparkles className="h-3.5 w-3.5" style={{ color: app.accentColor }} />
                  <span>Overview &amp; Highlights</span>
                </div>
                <ul className="space-y-2">
                  {app.releaseNotes.map((note, idx) => (
                    <li
                      key={`${app.id}-note-${idx}`}
                      className="flex items-start gap-2.5 text-sm text-sky-50/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: app.accentColor }}
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Primary Download / Repository Action + Optional Live Web IDE */}
            <div className="relative z-10 mt-6 flex flex-col gap-2.5 sm:flex-row">
              <motion.a
                href={app.githubReleaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.97 }}
                onPointerMove={handleLinkPointerMove}
                onPointerLeave={handleLinkPointerLeave}
                className="frozen-surface frozen-btn frozen-crystals frozen-frost-heavy relative inline-flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-full px-5 py-3 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-200/90"
                style={{
                  boxShadow: `0 14px 32px -10px ${hexToRgba(
                    app.accentColor,
                    0.5
                  )}, inset 0 1.5px 2px rgba(255,255,255,0.9), inset 0 -3px 12px rgba(125,212,255,0.45)`,
                }}
              >
                <Download className="relative z-10 h-4 w-4" />
                <span className="relative z-10">
                  {app.platform === 'web' ? 'GitHub Repository' : 'Download Latest Release'}
                </span>
                <ArrowUpRight className="relative z-10 h-4 w-4 opacity-85" />
              </motion.a>

              {app.liveUrl && (
                <motion.a
                  href={app.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={{ scale: 0.97 }}
                  onPointerMove={handleLinkPointerMove}
                  onPointerLeave={handleLinkPointerLeave}
                  className="frozen-surface frozen-btn frozen-crystals frozen-frost-medium relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-5 py-3 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-200/90"
                >
                  <span className="relative z-10">Launch Web IDE</span>
                  <ArrowUpRight className="relative z-10 h-4 w-4 opacity-85" />
                </motion.a>
              )}
            </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
