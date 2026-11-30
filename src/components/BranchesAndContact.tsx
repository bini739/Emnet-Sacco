import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import {
  BRANCHES,
  Language,
  OFFICIAL_PHONES,
  SACCO_PROGRAMS,
  SaccoProgram,
  SOCIAL_LINKS,
  UI_COPY,
} from '../data/emnetData';

interface BranchesAndContactProps {
  lang: Language;
  selectedProgram: SaccoProgram;
  monthlySavingEtb: number;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const BranchesAndContact: React.FC<BranchesAndContactProps> = ({
  lang,
  selectedProgram,
  monthlySavingEtb,
}) => {
  const t = UI_COPY[lang].contact;

  const [activeBranchId, setActiveBranchId] = useState(BRANCHES[0].id);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [branchId, setBranchId] = useState(BRANCHES[0].id);
  const [programId, setProgramId] = useState(selectedProgram.id);
  const [plannedMonthly, setPlannedMonthly] = useState(String(monthlySavingEtb));
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  React.useEffect(() => {
    setProgramId(selectedProgram.id);
  }, [selectedProgram.id]);

  React.useEffect(() => {
    setPlannedMonthly(String(monthlySavingEtb));
  }, [monthlySavingEtb]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string } = {};

    if (fullName.trim().length < 2) {
      nextErrors.name = t.nameError;
    }

    const cleanedPhone = phone.replace(/[\s-]/g, '');
    if (!/^(\+?251|0)?[1-9]\d{8}$/.test(cleanedPhone)) {
      nextErrors.phone = t.phoneError;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const code = `EM-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(code);
  };

  const activeBranch = BRANCHES.find((b) => b.id === activeBranchId) || BRANCHES[0];

  return (
    <section
      id="branches"
      className="py-16 lg:py-24 bg-slate-50 dark:bg-[#0E162B] transition-colors duration-200"
    >
      <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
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

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Branch Directory & Direct Phone Lines */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Branch Selector Tabs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BRANCHES.map((branch) => {
                const isActive = branch.id === activeBranchId;
                return (
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    key={branch.id}
                    type="button"
                    onClick={() => {
                      setActiveBranchId(branch.id);
                      setBranchId(branch.id);
                    }}
                    className={`text-left p-5 rounded-2xl border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#1E328A] text-white border-[#1E328A] dark:border-[#7DD3FC]'
                        : 'bg-white dark:bg-[#111930] text-[#132263] dark:text-white border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <span
                      className={`text-xs font-medium block ${
                        isActive ? 'text-[#7DD3FC]' : 'text-[#D14317] dark:text-[#FF7A50]'
                      }`}
                    >
                      Dilla City
                    </span>
                    <span className="mt-1 font-display text-base font-bold block">
                      {branch.name[lang]}
                    </span>
                    <span
                      className={`mt-1 text-xs block ${
                        isActive ? 'text-slate-200' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {branch.address[lang]}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Active Branch Detail Panel */}
            <div className="bg-white dark:bg-[#111930] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-7 space-y-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeBranch.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                  className="flex items-start gap-3.5"
                >
                  <MapPin
                    className="w-5 h-5 text-[#D14317] dark:text-[#FF7A50] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#132263] dark:text-white">
                      {activeBranch.address[lang]}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {activeBranch.landmark[lang]}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-start gap-3.5 pt-4 border-t border-slate-100 dark:border-slate-800">
                <Clock
                  className="w-5 h-5 text-[#1E328A] dark:text-[#7DD3FC] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {t.hoursLabel}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#132263] dark:text-white">
                    {activeBranch.hours[lang]}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-slate-100 dark:border-slate-800">
                <Phone
                  className="w-5 h-5 text-[#1E328A] dark:text-[#7DD3FC] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="w-full">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {t.directPhonesTitle}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-3">
                    {OFFICIAL_PHONES.map((num) => (
                      <a
                        key={num}
                        href={`tel:${num.replace(/\s+/g, '')}`}
                        className="inline-flex items-center px-3.5 py-2 text-sm font-semibold text-[#132263] dark:text-white bg-slate-100 dark:bg-slate-800 hover:bg-[#1E328A] hover:text-white dark:hover:bg-[#1E328A] rounded-lg transition-colors tabular-nums whitespace-nowrap min-h-[40px]"
                      >
                        {num}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.socialTitle}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-3">
                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                    href={SOCIAL_LINKS.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#132263] dark:bg-[#1E328A] hover:bg-[#1E328A] dark:hover:bg-[#2740A8] rounded-lg transition-colors whitespace-nowrap min-h-[40px]"
                  >
                    <span>{t.tiktokCta}</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </motion.a>
                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                    href={SOCIAL_LINKS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#1E328A] dark:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap min-h-[40px]"
                  >
                    <span>{t.facebookCta}</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Validated Membership & Account Opening Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6 bg-white dark:bg-[#111930] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8"
          >
            <AnimatePresence mode="wait">
              {submittedRef ? (
                <motion.div
                  key="submitted"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                  className="py-8 text-center space-y-4"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#132263] dark:text-white">
                    {t.successTitle}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                    {t.successBody}
                  </p>
                  <div className="inline-block px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm font-semibold text-[#1E328A] dark:text-[#7DD3FC] tabular-nums">
                    {fullName} · {phone} · Ref {submittedRef}
                  </div>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setFullName('');
                        setPhone('');
                      }}
                      className="px-5 py-2.5 text-sm font-semibold text-[#1E328A] dark:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors min-h-[40px] cursor-pointer"
                    >
                      {t.resetBtn}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <h3 className="font-display text-xl font-bold text-[#132263] dark:text-white">
                    {t.formTitle}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="member-name"
                        className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                      >
                        {t.fullName}
                      </label>
                      <input
                        id="member-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder={t.fullNamePlaceholder}
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg placeholder:text-slate-400 focus:outline-none focus:border-[#1E328A] dark:focus:border-[#7DD3FC] focus:ring-2 focus:ring-[#1E328A]/20 min-h-[44px]"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="member-phone"
                        className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                      >
                        {t.phone}
                      </label>
                      <input
                        id="member-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder={t.phonePlaceholder}
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg placeholder:text-slate-400 focus:outline-none focus:border-[#1E328A] dark:focus:border-[#7DD3FC] focus:ring-2 focus:ring-[#1E328A]/20 min-h-[44px] tabular-nums"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="member-branch"
                        className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                      >
                        {t.branch}
                      </label>
                      <select
                        id="member-branch"
                        value={branchId}
                        onChange={(e) => {
                          setBranchId(e.target.value);
                          setActiveBranchId(e.target.value);
                        }}
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:border-[#1E328A] dark:focus:border-[#7DD3FC] focus:ring-2 focus:ring-[#1E328A]/20 min-h-[44px]"
                      >
                        {BRANCHES.map((b) => (
                          <option key={b.id} value={b.id}>
                            {b.name[lang]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="member-monthly"
                        className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                      >
                        {t.monthlyTarget}
                      </label>
                      <input
                        id="member-monthly"
                        type="number"
                        min={200}
                        step={100}
                        value={plannedMonthly}
                        onChange={(e) => setPlannedMonthly(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:border-[#1E328A] dark:focus:border-[#7DD3FC] focus:ring-2 focus:ring-[#1E328A]/20 min-h-[44px] tabular-nums"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="member-program"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                    >
                      {t.program}
                    </label>
                    <select
                      id="member-program"
                      value={programId}
                      onChange={(e) => setProgramId(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:border-[#1E328A] dark:focus:border-[#7DD3FC] focus:ring-2 focus:ring-[#1E328A]/20 min-h-[44px]"
                    >
                      {SACCO_PROGRAMS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.index}. {p.name[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                    type="submit"
                    className="w-full py-3.5 px-6 text-sm sm:text-base font-semibold text-white bg-[#D14317] hover:bg-[#B83710] rounded-xl transition-colors whitespace-nowrap min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E328A] dark:focus-visible:outline-[#7DD3FC]"
                  >
                    {t.submitBtn}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
