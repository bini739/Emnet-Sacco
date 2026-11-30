import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Language, SACCO_PROGRAMS, SaccoProgram, UI_COPY } from '../data/emnetData';

interface SavingsCalculatorProps {
  lang: Language;
  selectedProgram: SaccoProgram;
  onSelectProgram: (program: SaccoProgram) => void;
  targetLoanEtb: number;
  onChangeTargetLoan: (val: number) => void;
  monthlySavingEtb: number;
  onChangeMonthlySaving: (val: number) => void;
  termMonths: number;
  onChangeTermMonths: (val: number) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const SavingsCalculator: React.FC<SavingsCalculatorProps> = ({
  lang,
  selectedProgram,
  onSelectProgram,
  targetLoanEtb,
  onChangeTargetLoan,
  monthlySavingEtb,
  onChangeMonthlySaving,
  termMonths,
  onChangeTermMonths,
}) => {
  const t = UI_COPY[lang].calculator;
  const isInterestFree = selectedProgram.id === 'interest-free';

  const requiredSavingsEtb = Math.round(targetLoanEtb * 0.25);
  const monthsToQualify = Math.max(1, Math.ceil(requiredSavingsEtb / monthlySavingEtb));

  const monthlyRate = isInterestFree ? 0 : 0.14 / 12;
  const monthlyRepayment =
    monthlyRate === 0
      ? Math.round(targetLoanEtb / termMonths)
      : Math.round(
          (targetLoanEtb * monthlyRate * Math.pow(1 + monthlyRate, termMonths)) /
            (Math.pow(1 + monthlyRate, termMonths) - 1)
        );

  const terms = [6, 12, 18, 24];

  return (
    <section
      id="calculator"
      className="py-16 lg:py-24 bg-[#132263] dark:bg-[#0B1330] text-white border-b border-[#1E328A] dark:border-slate-800 transition-colors duration-200"
    >
      <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="max-w-3xl"
        >
          <p className="text-sm font-semibold text-[#7DD3FC] tracking-tight">
            {t.kicker}
          </p>
          <h2
            className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            {t.title}
          </h2>
          <p className="mt-4 text-base text-slate-200 leading-relaxed">
            {t.subtitle}
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Controls Surface */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7 bg-white dark:bg-[#111930] text-slate-900 dark:text-slate-100 border border-transparent dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-7"
          >
            {/* Program Selector */}
            <div>
              <label
                htmlFor="calc-program"
                className="block text-sm font-semibold text-[#132263] dark:text-white mb-2"
              >
                {t.programLabel}
              </label>
              <select
                id="calc-program"
                value={selectedProgram.id}
                onChange={(e) => {
                  const found = SACCO_PROGRAMS.find((p) => p.id === e.target.value);
                  if (found) onSelectProgram(found);
                }}
                className="w-full px-4 py-3 text-sm sm:text-base font-medium text-[#132263] dark:text-white bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl focus:outline-none focus:border-[#1E328A] dark:focus:border-[#7DD3FC] focus:ring-2 focus:ring-[#1E328A]/20"
              >
                {SACCO_PROGRAMS.map((prog) => (
                  <option key={prog.id} value={prog.id}>
                    {prog.index}. {prog.name[lang]}
                  </option>
                ))}
              </select>
            </div>

            {/* Target Financing Slider */}
            <div>
              <div className="flex items-baseline justify-between gap-4 mb-2.5">
                <label
                  htmlFor="calc-loan-amount"
                  className="text-sm font-semibold text-[#132263] dark:text-white"
                >
                  {t.targetLoanLabel}
                </label>
                <span className="font-display text-xl sm:text-2xl font-bold text-[#1E328A] dark:text-[#7DD3FC] tabular-nums">
                  {targetLoanEtb.toLocaleString()} ETB
                </span>
              </div>
              <input
                id="calc-loan-amount"
                type="range"
                min={20000}
                max={600000}
                step={10000}
                value={targetLoanEtb}
                onChange={(e) => onChangeTargetLoan(Number(e.target.value))}
                className="w-full emnet-slider"
              />
              <div className="mt-2 flex justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                <span>20,000 ETB</span>
                <span>300,000 ETB</span>
                <span>600,000 ETB</span>
              </div>
            </div>

            {/* Monthly Saving Contribution Slider */}
            <div>
              <div className="flex items-baseline justify-between gap-4 mb-2.5">
                <label
                  htmlFor="calc-monthly-saving"
                  className="text-sm font-semibold text-[#132263] dark:text-white"
                >
                  {t.monthlySavingLabel}
                </label>
                <span className="font-display text-xl sm:text-2xl font-bold text-[#D14317] dark:text-[#FF7A50] tabular-nums">
                  {monthlySavingEtb.toLocaleString()} ETB
                </span>
              </div>
              <input
                id="calc-monthly-saving"
                type="range"
                min={500}
                max={25000}
                step={500}
                value={monthlySavingEtb}
                onChange={(e) => onChangeMonthlySaving(Number(e.target.value))}
                className="w-full emnet-slider"
              />
              <div className="mt-2 flex justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                <span>500 ETB</span>
                <span>12,500 ETB</span>
                <span>25,000 ETB</span>
              </div>
            </div>

            {/* Repayment Term Segmented Buttons */}
            <div>
              <span className="block text-sm font-semibold text-[#132263] dark:text-white mb-2.5">
                {t.termLabel}
              </span>
              <div className="grid grid-cols-4 gap-2">
                {terms.map((m) => (
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    key={m}
                    type="button"
                    onClick={() => onChangeTermMonths(m)}
                    className={`py-2.5 px-3 text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap min-h-[40px] tabular-nums cursor-pointer ${
                      termMonths === m
                        ? 'bg-[#1E328A] text-white border-[#1E328A]'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                    }`}
                  >
                    {m} {t.monthsSuffix}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Live Output Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.14, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 bg-[#1B2D7A] dark:bg-[#131F49] border border-white/15 dark:border-slate-700 rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="pb-5 border-b border-white/15">
                <p className="text-xs font-medium text-[#7DD3FC]">
                  {isInterestFree ? t.interestFreeBadge : t.standardRateBadge}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-white">
                  {selectedProgram.name[lang]}
                </h3>
              </div>

              {/* 4 Key Figures in Tabular Alignment */}
              <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <dt className="text-xs text-slate-300">{t.requiredSavingsLabel}</dt>
                  <dd className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                    {requiredSavingsEtb.toLocaleString()}{' '}
                    <span className="text-sm font-medium text-slate-300">ETB</span>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs text-slate-300">{t.monthsToQualifyLabel}</dt>
                  <dd className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#7DD3FC] tabular-nums">
                    {monthsToQualify}{' '}
                    <span className="text-sm font-medium text-slate-300">{t.monthsSuffix}</span>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs text-slate-300">{t.eligibleLoanLabel}</dt>
                  <dd className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                    {targetLoanEtb.toLocaleString()}{' '}
                    <span className="text-sm font-medium text-slate-300">ETB</span>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs text-slate-300">{t.monthlyInstallmentLabel}</dt>
                  <dd className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                    {monthlyRepayment.toLocaleString()}{' '}
                    <span className="text-sm font-medium text-slate-300">ETB</span>
                  </dd>
                </div>
              </dl>

              {/* Proportional 25% / 75% Animated Bar (compositor scaleX) */}
              <div className="mt-8 pt-6 border-t border-white/15">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
                  className="origin-left h-3 w-full rounded-full overflow-hidden flex bg-white/10"
                >
                  <div
                    className="h-full bg-[#00AEEF]"
                    style={{ width: '25%' }}
                    aria-label="25 percent member savings"
                  />
                  <div
                    className="h-full bg-[#E85424]"
                    style={{ width: '75%' }}
                    aria-label="75 percent Emnet Sacco financing"
                  />
                </motion.div>
                <div className="mt-2.5 flex items-center justify-between text-xs text-slate-200">
                  <span>{t.barSavings}</span>
                  <span>{t.barFinancing}</span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                href="#branches"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#D14317] hover:bg-[#B83710] rounded-xl transition-colors whitespace-nowrap min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{t.applyCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
