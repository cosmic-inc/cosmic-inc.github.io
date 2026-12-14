import { Github } from 'lucide-react';
import { BRAND_NAME, GITHUB_ORG_URL } from '../config';
import { CosmicLogoMark } from './Navbar';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/40 px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-[#082c4f] sm:flex-row">
        <div className="flex items-center gap-2">
          <CosmicLogoMark className="h-4 w-4 drop-shadow-[0_1px_3px_rgba(6,34,61,0.45)]" />
          <span className="font-display font-semibold tracking-[0.22em] text-[#06223d]">
            {BRAND_NAME}
          </span>
        </div>

        <a
          href={GITHUB_ORG_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-medium text-[#082c4f]/90 transition-colors hover:text-[#04182b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
        >
          <Github className="h-3.5 w-3.5" />
          <span>github.com/cosmic-inc</span>
        </a>

        <p className="font-medium text-[#082c4f]/80">&copy; {year} {BRAND_NAME}</p>
      </div>
    </footer>
  );
}
