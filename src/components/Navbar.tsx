import { motion } from 'framer-motion';
import { Github } from 'lucide-react';
import { BRAND_NAME, GITHUB_ORG_URL } from '../config';

export type NavSection = 'home' | 'apps';

interface NavbarProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'apps', label: 'Apps' },
];

export function CosmicLogoMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="16"
        cy="16"
        r="11.5"
        stroke="url(#cosmic-mark-ring)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeDasharray="50 22"
      />
      <path
        d="M16 7.5L17.9 14.1L24.5 16L17.9 17.9L16 24.5L14.1 17.9L7.5 16L14.1 14.1L16 7.5Z"
        fill="url(#cosmic-mark-star)"
      />
      <defs>
        <linearGradient
          id="cosmic-mark-ring"
          x1="4"
          y1="4"
          x2="28"
          y2="28"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#38bdf8" />
          <stop offset="0.55" stopColor="#ffffff" />
          <stop offset="1" stopColor="#a855f7" />
        </linearGradient>
        <linearGradient
          id="cosmic-mark-star"
          x1="8"
          y1="8"
          x2="24"
          y2="24"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-3.5 z-50 flex justify-center px-3 sm:top-5">
      <motion.nav
        aria-label="Primary Navigation"
        initial={{ opacity: 0, y: -16, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto liquid-glass-pill flex items-center gap-1 rounded-full px-2 py-1.5 sm:gap-2 sm:px-2.5"
      >
        <button
          type="button"
          onClick={() => onNavigate('home')}
          aria-label="COSMIC Home"
          className="group flex items-center gap-2 rounded-full px-2.5 py-1.5 text-left transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70"
        >
          <CosmicLogoMark className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:rotate-45 sm:h-[18px] sm:w-[18px]" />
          <span className="font-display text-xs font-semibold tracking-[0.2em] text-white sm:text-[13px]">
            {BRAND_NAME}
          </span>
        </button>

        <span className="h-4 w-px bg-white/10" aria-hidden="true" />

        <div className="flex items-center gap-0.5 sm:gap-1" role="list">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 sm:px-4 sm:text-[13px] ${
                  isActive ? 'text-white' : 'text-slate-300/75 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-capsule"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 32,
                      mass: 0.8,
                    }}
                    className="absolute inset-0 rounded-full border border-white/15 bg-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        <span className="h-4 w-px bg-white/10" aria-hidden="true" />

        <a
          href={GITHUB_ORG_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="COSMIC on GitHub"
          title="COSMIC on GitHub"
          className="flex h-8 w-8 items-center justify-center rounded-full text-slate-300/80 transition-colors duration-200 hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70"
        >
          <Github className="h-4 w-4" />
        </a>
      </motion.nav>
    </header>
  );
}
