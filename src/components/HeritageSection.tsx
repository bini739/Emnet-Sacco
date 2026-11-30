import React from 'react';
import { motion } from 'motion/react';
import { Language, UI_COPY } from '../data/emnetData';

interface HeritageSectionProps {
  lang: Language;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const HeritageSection: React.FC<HeritageSectionProps> = ({ lang }) => {
  const t = UI_COPY[lang].heritage;

  return (
    <section
      id="heritage"
      className="py-16 lg:py-24 bg-white dark:bg-[#0B1120] border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-200"
    >
      <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-center">
          {/* Left: Real Office Consultation Photo & Official Identity Card */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="sm:col-span-8"
            >
              <figure className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 group">
                <img
                  src="./assets/aistudio/photo_2026-11-30_14-13-51_e031a83b.jpg"
                  alt="Emnet Sacco branch manager consulting with women members in Dilla"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center scale-[1.04] transition-transform duration-500 ease-out group-hover:scale-[1.07]"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
                  aria-hidden="true"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 text-xs sm:text-sm font-medium text-white">
                  {t.photoCaption}
                </figcaption>
              </figure>
            </motion.div>

            {/* Official Logo & Brand Values Tile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="sm:col-span-4 flex flex-col gap-5"
            >
              <figure className="rounded-2xl overflow-hidden bg-slate-50 dark:bg-[#111930] border border-slate-200 dark:border-slate-800 p-4">
                <div className="bg-white rounded-lg p-1.5">
                  <img
                    src="./assets/aistudio/photo_2026-11-30_14-13-42_3c90704f.jpg"
                    alt="Emnet Sacco Ltd official cooperative logo"
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[4/3] object-contain rounded-md"
                  />
                </div>
                <figcaption className="mt-3 text-xs text-slate-600 dark:text-slate-300 leading-snug">
                  {t.logoCaption}
                </figcaption>
              </figure>

              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                className="rounded-2xl bg-[#1E328A] text-white p-5 border border-transparent dark:border-slate-700"
              >
                <p className="font-display text-2xl font-bold tabular-nums">4x</p>
                <p className="mt-1 text-xs text-slate-200 leading-snug">
                  {lang === 'en'
                    ? 'Maximum loan financing relative to your accumulated member savings.'
                    : 'ከጠቅላላ ቁጠባዎ እስከ አራት እጥፍ የሚደርስ የብድር አገልግሎት።'}
                </p>
              </motion.div>
            </motion.div>
          </div>

          {/* Right: Editorial Pillars */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            >
              <p className="text-sm font-semibold text-[#D14317] dark:text-[#FF7A50] tracking-tight">
                {t.kicker}
              </p>
              <h2
                className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#132263] dark:text-white tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                {t.title}
              </h2>
              <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {t.subtitle}
              </p>
            </motion.div>

            <div className="mt-8 divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
              {t.pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.index}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                  className="py-5 flex gap-5"
                >
                  <span className="font-display text-sm font-bold text-[#1E328A] dark:text-[#7DD3FC] tabular-nums pt-0.5 shrink-0">
                    {pillar.index}.
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#132263] dark:text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
