import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProgramsSection } from './components/ProgramsSection';
import { SavingsCalculator } from './components/SavingsCalculator';
import { HeritageSection } from './components/HeritageSection';
import { BranchesAndContact } from './components/BranchesAndContact';
import { Footer } from './components/Footer';
import { Language, SACCO_PROGRAMS, SaccoProgram } from './data/emnetData';

export type ThemeMode = 'light' | 'dark';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('emnet_theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'light';
  });
  const [selectedProgram, setSelectedProgram] = useState<SaccoProgram>(SACCO_PROGRAMS[0]);
  const [targetLoanEtb, setTargetLoanEtb] = useState<number>(100000);
  const [monthlySavingEtb, setMonthlySavingEtb] = useState<number>(2500);
  const [termMonths, setTermMonths] = useState<number>(12);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('emnet_theme', theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  const handleSelectProgram = (program: SaccoProgram) => {
    setSelectedProgram(program);
    if (monthlySavingEtb < program.minMonthlyEtb) {
      setMonthlySavingEtb(program.minMonthlyEtb);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#0B1120] dark:text-slate-100 transition-colors duration-200">
        <Header lang={lang} />
        <main className="flex-1">
          <Hero
            lang={lang}
            onToggleLang={setLang}
            theme={theme}
            onToggleTheme={setTheme}
          />
          <ProgramsSection
            lang={lang}
            selectedProgramId={selectedProgram.id}
            onSelectProgram={handleSelectProgram}
          />
          <SavingsCalculator
            lang={lang}
            selectedProgram={selectedProgram}
            onSelectProgram={handleSelectProgram}
            targetLoanEtb={targetLoanEtb}
            onChangeTargetLoan={setTargetLoanEtb}
            monthlySavingEtb={monthlySavingEtb}
            onChangeMonthlySaving={setMonthlySavingEtb}
            termMonths={termMonths}
            onChangeTermMonths={setTermMonths}
          />
          <HeritageSection lang={lang} />
          <BranchesAndContact
            lang={lang}
            selectedProgram={selectedProgram}
            monthlySavingEtb={monthlySavingEtb}
          />
        </main>
        <Footer lang={lang} />
      </div>
    </MotionConfig>
  );
}
