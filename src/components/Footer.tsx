import React from 'react';
import { EmnetLogoMark } from './EmnetLogo';
import { Language, SOCIAL_LINKS, UI_COPY } from '../data/emnetData';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const nav = UI_COPY[lang].nav;
  const f = UI_COPY[lang].footer;

  return (
    <footer className="bg-[#132263] dark:bg-[#070C1B] text-slate-200 border-t border-[#1E328A] dark:border-slate-800 transition-colors duration-200">
      <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/15">
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-lg p-1.5 shrink-0">
              <EmnetLogoMark className="w-7 h-7" />
            </div>
            <div>
              <p className="font-display text-base font-bold text-white">
                Emnet Sacco Ltd · እምነት ቁጠባ እና ብድር ህብረት ስራ ማህበር
              </p>
              <p className="text-xs text-slate-300 mt-0.5">{f.tagline}</p>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm">
            <a href="#programs" className="hover:text-white transition-colors whitespace-nowrap">
              {nav.savings}
            </a>
            <a href="#calculator" className="hover:text-white transition-colors whitespace-nowrap">
              {nav.calculator}
            </a>
            <a href="#heritage" className="hover:text-white transition-colors whitespace-nowrap">
              {nav.about}
            </a>
            <a href="#branches" className="hover:text-white transition-colors whitespace-nowrap">
              {nav.branches}
            </a>
            <a
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7DD3FC] hover:text-white transition-colors whitespace-nowrap"
            >
              TikTok
            </a>
            <a
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7DD3FC] hover:text-white transition-colors whitespace-nowrap"
            >
              Facebook
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-300">
          <p>{f.copyright}</p>
          <p className="tabular-nums">
            Dilla Main: Jamal Temam Bldg, 1st Fl · Taiwan Shema Tera, 1st Fl · 0900 464 747 / 046 131 5800 / 046 131 5700
          </p>
        </div>
      </div>
    </footer>
  );
};
