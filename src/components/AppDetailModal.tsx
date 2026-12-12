import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Calendar, Download, HardDrive, Sparkles, X } from 'lucide-react';
import type { CosmicApp } from '../types/app';
import { getPlatformMeta, hexToRgba } from '../utils/appHelpers';
import { AppIcon } from './AppIcon';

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
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#02040a]/75 p-3 backdrop-blur-md sm:items-center sm:p-6"
        >
          <motion.div
            key={app.id}
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30, mass: 0.85 }}
            onClick={(e) => e.stopPropagation()}
            className="liquid-glass relative max-h-[88svh] w-full max-w-lg overflow-y-auto rounded-[28px] p-5 sm:p-7"
            style={{
              boxShadow: `inset 0 1px 0 rgba(255,255,255,0.2), 0 30px 70px -15px rgba(0,0,0,0.88), 0 0 60px -28px ${hexToRgba(
                app.accentColor,
                0.42
              )}`,
            }}
          >
            {/* Subtle top accent glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-32 rounded-t-[28px] opacity-60"
              style={{
                background: `radial-gradient(ellipse at 50% 0%, ${hexToRgba(
                  app.accentColor,
                  0.2
                )}, transparent 72%)`,
              }}
            />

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
                    <span className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-0.5 text-xs font-medium text-slate-200">
                      {getPlatformMeta(app.platform).label}
                    </span>
                    <span
                      className="rounded-full border px-2.5 py-0.5 text-xs font-semibold text-white"
                      style={{
                        borderColor: hexToRgba(app.accentColor, 0.35),
                        backgroundColor: hexToRgba(app.accentColor, 0.14),
                      }}
                    >
                      {app.version}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-300 transition-colors hover:bg-white/[0.12] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/75"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Metadata chips */}
            <div className="relative z-10 mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-300/80">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1">
                <Calendar className="h-3.5 w-3.5 text-slate-400" />
                <span>Updated {app.updatedAt}</span>
              </span>
              {app.fileSize && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1">
                  <HardDrive className="h-3.5 w-3.5 text-slate-400" />
                  <span>{app.fileSize}</span>
                </span>
              )}
            </div>

            {/* Full Description */}
            <p className="relative z-10 mt-5 text-sm leading-relaxed text-slate-200/90 sm:text-[15px]">
              {app.description}
            </p>

            {/* Release Notes */}
            {app.releaseNotes.length > 0 && (
              <div className="relative z-10 mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">
                  <Sparkles className="h-3.5 w-3.5" style={{ color: app.accentColor }} />
                  <span>Release Notes</span>
                </div>
                <ul className="space-y-2">
                  {app.releaseNotes.map((note, idx) => (
                    <li
                      key={`${app.id}-note-${idx}`}
                      className="flex items-start gap-2.5 text-sm text-slate-300/90"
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

            {/* Primary Download Action */}
            <div className="relative z-10 mt-6 flex flex-col gap-2.5 sm:flex-row">
              <motion.a
                href={app.githubReleaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.98 }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.12] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/[0.2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/80"
                style={{
                  boxShadow: `0 12px 30px -10px ${hexToRgba(
                    app.accentColor,
                    0.45
                  )}, inset 0 1px 0 rgba(255,255,255,0.24)`,
                }}
              >
                <Download className="h-4 w-4" />
                <span>Download on GitHub</span>
                <ArrowUpRight className="h-4 w-4 opacity-75" />
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
