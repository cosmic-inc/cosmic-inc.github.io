import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles } from 'lucide-react';
import { CATALOG_URL } from '../config';
import type { AppPlatform, CosmicApp } from '../types/app';
import { AppCard } from './AppCard';

gsap.registerPlugin(ScrollTrigger);

export type CategoryFilter = 'all' | 'mobile' | 'tv' | 'web';

const FILTER_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'tv', label: 'Android TV' },
  { id: 'web', label: 'Web' },
];

interface AppsSectionProps {
  onSelectApp: (app: CosmicApp) => void;
}

function matchesFilter(platform: AppPlatform, filter: CategoryFilter): boolean {
  if (filter === 'all') return true;
  if (platform === 'universal') return true;
  return platform === filter;
}

export function AppsSection({ onSelectApp }: AppsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  const [apps, setApps] = useState<CosmicApp[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');

  useEffect(() => {
    const controller = new AbortController();

    async function loadCatalog() {
      try {
        setLoading(true);
        const response = await fetch(CATALOG_URL, {
          signal: controller.signal,
          cache: 'no-cache',
        });

        if (!response.ok) {
          throw new Error(`Catalog fetch failed with status ${response.status}`);
        }

        const payload: unknown = await response.json();
        if (Array.isArray(payload)) {
          setApps(payload as CosmicApp[]);
        } else {
          setApps([]);
        }
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setApps([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadCatalog();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const filteredApps = useMemo(
    () => apps.filter((app) => matchesFilter(app.platform, activeFilter)),
    [apps, activeFilter]
  );

  return (
    <section
      id="apps"
      ref={sectionRef}
      className="relative mx-auto w-full max-w-6xl px-5 pb-28 pt-20 sm:px-8 sm:pb-32 sm:pt-28"
    >
      {/* Section Header + Category Filter Pills */}
      <div className="mb-10 flex flex-col items-start justify-between gap-6 sm:mb-12 md:flex-row md:items-end">
        <div className="overflow-hidden py-1">
          <h2
            ref={headingRef}
            className="font-display text-3xl font-bold tracking-tightest text-white will-change-transform sm:text-5xl"
          >
            Apps
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter apps by platform"
          className="liquid-glass-pill flex max-w-full flex-wrap items-center gap-1 rounded-full p-1.5"
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(tab.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/75 sm:px-4 sm:text-sm ${
                  isSelected ? 'text-white' : 'text-slate-300/75 hover:text-white'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="apps-category-pill"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 32,
                      mass: 0.8,
                    }}
                    className="absolute inset-0 rounded-full border border-white/15 bg-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Loading Shimmer State */}
      {loading && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((skeleton) => (
            <div
              key={skeleton}
              className="liquid-glass cosmic-shimmer relative h-72 overflow-hidden rounded-[26px] p-6"
            >
              <div className="flex items-start justify-between">
                <div className="h-12 w-12 rounded-2xl bg-white/[0.06]" />
                <div className="h-6 w-24 rounded-full bg-white/[0.06]" />
              </div>
              <div className="mt-6 h-6 w-2/3 rounded-lg bg-white/[0.06]" />
              <div className="mt-3 h-4 w-full rounded-lg bg-white/[0.04]" />
              <div className="mt-2 h-4 w-4/5 rounded-lg bg-white/[0.04]" />
              <div className="mt-12 flex gap-2.5">
                <div className="h-10 flex-1 rounded-full bg-white/[0.06]" />
                <div className="h-10 w-24 rounded-full bg-white/[0.04]" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Apps Grid */}
      {!loading && filteredApps.length > 0 && (
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredApps.map((app, index) => (
              <AppCard
                key={app.id}
                app={app}
                index={index}
                onSelectDetails={onSelectApp}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Graceful Empty State */}
      {!loading && filteredApps.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="liquid-glass flex flex-col items-center justify-center rounded-[26px] px-6 py-16 text-center"
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-sky-300">
            <Sparkles className="h-5 w-5" />
          </div>
          <p className="font-display text-lg font-medium text-white">
            New apps dropping soon.
          </p>
        </motion.div>
      )}
    </section>
  );
}
