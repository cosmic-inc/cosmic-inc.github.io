import { type PointerEvent } from 'react';
import { motion } from 'framer-motion';
import { Github } from 'lucide-react';
import { BRAND_NAME, GITHUB_ORG_URL } from '../config';
import { FrozenButton, FrozenNavBar, type FrozenNavItem } from './ui/frozen';

export type NavSection = 'home' | 'apps';

interface NavbarProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
}

const NAV_ITEMS: FrozenNavItem<NavSection>[] = [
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
    <header className="pointer-events-none fixed inset-x-0 top-3.5 z-50 flex justify-center px-3 sm:top-5">
      <motion.div
        initial={{ opacity: 0, y: -16, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto"
      >
        <FrozenNavBar
          items={NAV_ITEMS}
          activeId={activeSection}
          onSelect={onNavigate}
          layoutId="nav-active-capsule"
          ariaLabel="Primary Navigation"
          frost="medium"
          crystals={true}
          className="px-2 py-1.5 sm:gap-2 sm:px-2.5"
          leading={
            <FrozenButton
              frost="light"
              crystals={false}
              variant="pill"
              onClick={() => onNavigate('home')}
              aria-label="COSMIC Home"
              className="group !border-white/30 px-2.5 py-1.5 text-left"
              icon={
                <CosmicLogoMark className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:rotate-45 sm:h-[18px] sm:w-[18px]" />
              }
            >
              <span className="font-display text-xs font-semibold tracking-[0.2em] text-white sm:text-[13px]">
                {BRAND_NAME}
              </span>
            </FrozenButton>
          }
          trailing={
            <a
              href={GITHUB_ORG_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="COSMIC on GitHub"
              title="COSMIC on GitHub"
              onPointerMove={handleLinkPointerMove}
              onPointerLeave={handleLinkPointerLeave}
              className="frozen-surface frozen-btn frozen-frost-light relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full !border-white/35 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-200/90"
            >
              <Github className="relative z-10 h-4 w-4" />
            </a>
          }
        />
      </motion.div>
    </header>
  );
}
