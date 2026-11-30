import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ExternalLink,
  Moon,
  Pause,
  Play,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Language, SOCIAL_LINKS, UI_COPY } from '../data/emnetData';
import type { ThemeMode } from '../App';

interface HeroProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: (theme: ThemeMode) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const HERO_VIDEOS = [
  {
    id: 'welcome',
    src: './assets/aistudio/7693200658224237876_001_c1e01d21.mp4',
    label: { en: 'Welcome', am: 'መግቢያ' },
    aria: 'Emnet Sacco official welcome and Dilla branch expansion message',
  },
  {
    id: 'tour',
    src: './assets/aistudio/video_2026-11-30_14-13-58_43266dca.mp4',
    label: { en: 'Office Tour', am: 'የቢሮ ጉብኝት' },
    aria: 'Emnet Sacco Dilla office tour and customer service overview',
  },
] as const;

export const Hero: React.FC<HeroProps> = ({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
}) => {
  const t = UI_COPY[lang].hero;
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [activeClipIndex, setActiveClipIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const activeClip = HERO_VIDEOS[activeClipIndex];

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = isMuted;
    if (isPlaying) {
      void vid.play().catch(() => {
        setIsPlaying(false);
      });
    }
  }, [activeClipIndex, isMuted, isPlaying]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  return (
    <section
      id="top"
      className="relative bg-white dark:bg-[#0B1120] border-b border-slate-200/80 dark:border-slate-800 overflow-hidden transition-colors duration-200"
    >
      {/* Full-bleed architectural side geometry inspired by Emnet's Dilla office walls */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        className="pointer-events-none absolute top-0 left-0 w-[18%] h-full bg-[#1E328A]/[0.03] dark:bg-[#00AEEF]/[0.04] hidden xl:block"
        style={{ clipPath: 'polygon(0 0, 100% 0, 40% 100%, 0% 100%)' }}
        aria-hidden="true"
      />
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        className="pointer-events-none absolute top-0 right-0 w-[46%] h-full bg-[#00AEEF]/[0.07] dark:bg-[#1E328A]/25 hidden lg:block"
        style={{ clipPath: 'polygon(22% 0, 100% 0, 100% 100%, 0% 100%)' }}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-[1920px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 pt-8 pb-12 lg:pt-12 lg:pb-16">
        {/* Top Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Left Column: Core Proposition */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col justify-between py-2">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                className="flex flex-wrap items-center justify-between gap-4 mb-6"
              >
                <p className="text-sm font-medium text-[#1E328A] dark:text-[#7DD3FC] tracking-tight">
                  {t.kicker}
                </p>

                {/* Workspace Controls: Light/Dark & Language Switcher */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <div
                    role="group"
                    aria-label="Theme selection"
                    className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800/90 rounded-lg border border-slate-200/80 dark:border-slate-700"
                  >
                    <button
                      type="button"
                      onClick={() => onToggleTheme('light')}
                      aria-pressed={theme === 'light'}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        theme === 'light'
                          ? 'bg-white text-[#132263] shadow-sm'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.lightMode}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleTheme('dark')}
                      aria-pressed={theme === 'dark'}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        theme === 'dark'
                          ? 'bg-[#1E328A] text-white shadow-sm'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.darkMode}</span>
                    </button>
                  </div>

                  <div
                    role="group"
                    aria-label="Language selection"
                    className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800/90 rounded-lg border border-slate-200/80 dark:border-slate-700"
                  >
                    <button
                      type="button"
                      onClick={() => onToggleLang('en')}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        lang === 'en'
                          ? 'bg-[#1E328A] text-white'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleLang('am')}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        lang === 'am'
                          ? 'bg-[#1E328A] text-white'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      አማርኛ
                    </button>
                  </div>
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: EASE_OUT_EXPO }}
                className="font-display font-bold text-[#132263] dark:text-white tracking-tight leading-[1.1] max-w-3xl"
                style={{ fontSize: 'clamp(2.35rem, 4.2vw, 4rem)', textWrap: 'balance' }}
              >
                {t.headline}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease: EASE_OUT_EXPO }}
                className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-[68ch]"
              >
                {t.subhead}
              </motion.p>

              {/* Primary + Secondary Actions */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18, ease: EASE_OUT_EXPO }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                  href="#branches"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#D14317] hover:bg-[#B83710] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E328A] dark:focus-visible:outline-[#7DD3FC]"
                >
                  <span>{t.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </motion.a>

                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                  href="#calculator"
                  className="inline-flex items-center px-5 py-3.5 text-sm sm:text-base font-semibold text-[#1E328A] dark:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E328A] dark:focus-visible:outline-[#7DD3FC]"
                >
                  {t.secondaryCta}
                </motion.a>
              </motion.div>
            </div>

            {/* Official Logo & Motto Strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_OUT_EXPO }}
              className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center gap-4"
            >
              <img
                src="./assets/aistudio/photo_2026-11-30_14-13-42_3c90704f.jpg"
                alt="Emnet Sacco Ltd official Amharic and English logo"
                referrerPolicy="no-referrer"
                className="h-12 w-auto rounded-md object-contain bg-white border border-slate-200/70 dark:border-slate-700 p-1 shrink-0"
              />
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-snug">
                <span className="font-semibold text-[#132263] dark:text-white block">
                  በእምነት እንሰራለን በጋራ እናድጋለን
                </span>
                <span>
                  We work in trust, we grow together · Save time, save cost
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Full Uncropped 9:16 Portrait Video Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 xl:col-span-4 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-[340px] sm:max-w-[360px] rounded-2xl overflow-hidden bg-[#132263] border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col">
              {/* True 9:16 Portrait Video Frame — Zero cropping, native crisp aspect ratio */}
              <div className="relative aspect-[9/16] w-full bg-[#0D1742] overflow-hidden">
                <video
                  key={activeClip.id}
                  ref={videoRef}
                  src={activeClip.src}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  className="w-full h-full object-cover object-center"
                  aria-label={activeClip.aria}
                />
              </div>

              {/* Clean Docked Control Bar Below Video (never obstructs logo or speaker) */}
              <div className="p-4 bg-[#132263] border-t border-white/10 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <a
                      href={SOCIAL_LINKS.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#7DD3FC] hover:text-white transition-colors"
                    >
                      <span>@emnet_sacco</span>
                      <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                    </a>
                    <p className="text-xs font-medium text-slate-200 truncate">
                      {t.videoCaption}
                    </p>
                  </div>

                  {/* Clip Switcher */}
                  <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#0D1742] border border-white/10 shrink-0">
                    {HERO_VIDEOS.map((clip, idx) => (
                      <button
                        key={clip.id}
                        type="button"
                        onClick={() => {
                          setActiveClipIndex(idx);
                          setIsPlaying(true);
                        }}
                        className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                          activeClipIndex === idx
                            ? 'bg-white text-[#132263]'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {clip.label[lang]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Audio & Playback Controls */}
                <div className="flex items-center gap-2">
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors whitespace-nowrap min-h-[40px] cursor-pointer"
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{isMuted ? t.soundOff : t.soundOn}</span>
                  </motion.button>

                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause video' : 'Play video'}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer shrink-0"
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Play className="w-4 h-4" aria-hidden="true" />
                    )}
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Key Metrics Strip below the Hero Split */}
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {t.stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT_EXPO }}
              className="flex flex-col"
            >
              <span className="font-display text-3xl sm:text-4xl font-bold text-[#1E328A] dark:text-[#7DD3FC] tabular-nums tracking-tight">
                {stat.value}
              </span>
              <span className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-snug">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
