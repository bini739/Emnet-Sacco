import React from 'react';
import { EmnetLogoMark } from './EmnetLogo';
import { Language, UI_COPY } from '../data/emnetData';

interface HeaderProps {
  lang: Language;
}

export const Header: React.FC<HeaderProps> = ({ lang }) => {
  const t = UI_COPY[lang].nav;

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#0B1120]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-200">
      <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E328A] dark:focus-visible:outline-[#7DD3FC] rounded-md"
        >
          <span className="inline-flex items-center justify-center rounded-lg dark:bg-white dark:p-0.5 shrink-0">
            <EmnetLogoMark className="w-8 h-8 shrink-0" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-[#132263] dark:text-white">
            Emnet Sacco
          </span>
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          <a
            href="#programs"
            className="hover:text-[#1E328A] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
          >
            {t.savings}
          </a>
          <a
            href="#calculator"
            className="hover:text-[#1E328A] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
          >
            {t.calculator}
          </a>
          <a
            href="#heritage"
            className="hover:text-[#1E328A] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
          >
            {t.about}
          </a>
          <a
            href="#branches"
            className="hover:text-[#1E328A] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
          >
            {t.branches}
          </a>
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="shrink-0">
          <a
            href="#branches"
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#D14317] hover:bg-[#B83710] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E328A] dark:focus-visible:outline-[#7DD3FC]"
          >
            {t.cta}
          </a>
        </div>
      </div>
    </header>
  );
};
