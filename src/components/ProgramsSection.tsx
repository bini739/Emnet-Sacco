import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  Language,
  ProgramCategory,
  SACCO_PROGRAMS,
  SaccoProgram,
  UI_COPY,
} from '../data/emnetData';

interface ProgramsSectionProps {
  lang: Language;
  selectedProgramId: string;
  onSelectProgram: (program: SaccoProgram) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const ProgramsSection: React.FC<ProgramsSectionProps> = ({
  lang,
  selectedProgramId,
  onSelectProgram,
}) => {
  const t = UI_COPY[lang].programs;
  const [activeFilter, setActiveFilter] = useState<ProgramCategory>('all');

  const filteredPrograms =
    activeFilter === 'all'
      ? SACCO_PROGRAMS
      : SACCO_PROGRAMS.filter((p) => p.category === activeFilter);

  const handleChoose = (program: SaccoProgram) => {
    onSelectProgram(program);
    const calcEl = document.getElementById('calculator');
    if (calcEl) {
      calcEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="programs"
      className="py-16 lg:py-24 bg-slate-50 dark:bg-[#0E162B] border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-200"
    >
      <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="max-w-3xl"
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

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter savings programs"
          className="mt-8 inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-200/70 dark:bg-slate-800/80 rounded-xl border border-transparent dark:border-slate-700"
        >
          {t.filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
                  isActive
                    ? 'text-[#132263] dark:text-white font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-program-tab"
                    transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                    className="absolute inset-0 bg-white dark:bg-[#1E328A] rounded-lg shadow-sm"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric Bento Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredPrograms.map((program, idx) => {
              const isSelected = program.id === selectedProgramId;
              const spanClass =
                activeFilter === 'all' && program.featured
                  ? 'lg:col-span-2'
                  : 'lg:col-span-1';

              return (
                <motion.article
                  layout
                  key={program.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  whileHover={{ y: -3 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(idx * 0.04, 0.2),
                    ease: EASE_OUT_EXPO,
                  }}
                  className={`${spanClass} flex flex-col justify-between p-6 sm:p-7 rounded-2xl border transition-colors ${
                    isSelected
                      ? 'bg-white dark:bg-[#141E3A] border-[#1E328A] dark:border-[#7DD3FC] ring-1 ring-[#1E328A] dark:ring-[#7DD3FC]'
                      : 'bg-white dark:bg-[#111930] border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div>
                    {/* Quiet Unboxed Metadata Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-[#1E328A] dark:text-[#7DD3FC] tabular-nums">
                        {program.index}.
                      </span>
                      <span className="font-medium text-slate-600 dark:text-slate-300">
                        {program.interestNote[lang]}
                      </span>
                    </div>

                    {/* Title (primary language + secondary script reference) */}
                    <h3 className="mt-3 font-display text-xl font-bold text-[#132263] dark:text-white tracking-tight">
                      {program.name[lang]}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#D14317] dark:text-[#FF7A50]">
                      {lang === 'en' ? program.name.am : program.name.en}
                    </p>

                    <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                      {program.summary[lang]}
                    </p>
                  </div>

                  {/* Footer Specs & Action */}
                  <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-6 text-sm">
                      <div>
                        <span className="block text-xs text-slate-500 dark:text-slate-400">
                          {t.minDepositLabel}
                        </span>
                        <span className="font-semibold text-[#132263] dark:text-white tabular-nums">
                          {program.minMonthlyEtb.toLocaleString()} ETB
                        </span>
                      </div>
                      <div>
                        <span className="block text-xs text-slate-500 dark:text-slate-400">
                          {t.thresholdLabel}
                        </span>
                        <span className="font-semibold text-[#132263] dark:text-white tabular-nums">
                          {program.minSavingPct}% → {program.loanMultiplier}x
                        </span>
                      </div>
                    </div>

                    <motion.button
                      whileTap={{ scale: 0.96 }}
                      type="button"
                      onClick={() => handleChoose(program)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
                        isSelected
                          ? 'bg-[#1E328A] text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-[#132263] dark:text-white hover:bg-[#1E328A] hover:text-white dark:hover:bg-[#1E328A]'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>{t.selectedPlan}</span>
                        </>
                      ) : (
                        <>
                          <span>{t.selectPlan}</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </>
                      )}
                    </motion.button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
