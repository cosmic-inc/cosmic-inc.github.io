import { Github } from 'lucide-react';
import { BRAND_NAME, GITHUB_ORG_URL } from '../config';
import { CosmicLogoMark } from './Navbar';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.07] px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-slate-400 sm:flex-row">
        <div className="flex items-center gap-2">
          <CosmicLogoMark className="h-4 w-4" />
          <span className="font-display font-semibold tracking-[0.22em] text-white/90">
            {BRAND_NAME}
          </span>
        </div>

        <a
          href={GITHUB_ORG_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-slate-300/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/75"
        >
          <Github className="h-3.5 w-3.5" />
          <span>github.com/cosmic-inc</span>
        </a>

        <p className="text-slate-400/80">&copy; {year} {BRAND_NAME}</p>
      </div>
    </footer>
  );
}
