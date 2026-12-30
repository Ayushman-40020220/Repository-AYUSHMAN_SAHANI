import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, GraduationCap, MapPin, Sparkles, Terminal } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { PROFILE } from '../data/portfolioData';

const HeroSphere = lazy(() => import('./HeroSphere'));

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Editorial Intro */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="lg:col-span-7 flex flex-col items-start z-10"
        >
          {/* Availability badge */}
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#22D3EE]/30 bg-[#101522]/80 px-3.5 py-1.5 backdrop-blur-md mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22D3EE] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22D3EE]" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan-200">
              {PROFILE.availability}
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={item}
            className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-[4.25rem] font-bold tracking-[-0.03em] leading-[1.05] text-white"
          >
            {PROFILE.hero.headlineTop}
            <br />
            <span className="text-gradient">{PROFILE.hero.headlineAccent}</span>
          </motion.h1>

          {/* Intro & Supporting */}
          <motion.p
            variants={item}
            className="mt-6 text-base sm:text-lg text-slate-200/95 leading-relaxed max-w-2xl"
          >
            {PROFILE.hero.intro}
          </motion.p>
          <motion.p
            variants={item}
            className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl"
          >
            {PROFILE.hero.supporting}
          </motion.p>

          {/* Verified Credential Chips */}
          <motion.div variants={item} className="mt-7 flex flex-wrap gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#101522]/75 px-3 py-1.5 text-xs text-slate-300">
              <Terminal className="h-3.5 w-3.5 text-[#8B5CF6]" />
              {PROFILE.role}
            </span>
            <span className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#101522]/75 px-3 py-1.5 text-xs text-slate-300">
              <GraduationCap className="h-3.5 w-3.5 text-[#38BDF8]" />
              {PROFILE.institution}
            </span>
            <span className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#101522]/75 px-3 py-1.5 text-xs text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-[#22D3EE]" />
              Bhubaneswar, India
            </span>
          </motion.div>

          {/* CTAs */}
          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#6366F1] to-[#38BDF8] px-5 sm:px-6 py-3 text-sm font-semibold text-white shadow-glow-violet hover:brightness-110 transition-all"
            >
              <span>Explore My Projects</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href={PROFILE.resumeUrl}
              download="Ayushman_Sahani_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#101522]/80 px-5 py-3 text-sm font-medium text-slate-100 hover:border-[#38BDF8]/55 hover:bg-[#101522] transition-all"
            >
              <Download className="h-4 w-4 text-[#38BDF8]" />
              <span>Download Resume</span>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium text-slate-300 hover:border-white/25 hover:text-white transition-all"
            >
              <GithubIcon className="h-4 w-4" />
              <span>Visit GitHub</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column: Interactive 3D Neural Sphere Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="lg:col-span-5 relative flex items-center justify-center"
        >
          <div className="relative w-full max-w-[460px] aspect-square flex items-center justify-center">
            {/* Soft radial core halo */}
            <div
              className="absolute inset-[14%] rounded-full bg-gradient-to-tr from-[#8B5CF6]/25 via-[#38BDF8]/12 to-[#22D3EE]/18 blur-[65px] pointer-events-none"
              aria-hidden="true"
            />

            {/* Subtle circular crosshair reticle */}
            <div
              className="absolute inset-3 rounded-full border border-white/[0.05] pointer-events-none"
              aria-hidden="true"
            />

            {/* Three.js WebGL interactive sphere */}
            <div className="relative w-full h-full z-10">
              <Suspense
                fallback={
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-56 h-56 rounded-full border border-[#38BDF8]/30 bg-[#101522]/40 animate-pulse" />
                  </div>
                }
              >
                <HeroSphere />
              </Suspense>
            </div>

            {/* Subtle floating editorial telemetry cards */}
            <div className="hidden sm:flex absolute top-6 -left-3 z-20 glass-panel rounded-xl px-3.5 py-2.5 items-center gap-2.5 animate-float-slow shadow-xl">
              <Sparkles className="h-4 w-4 text-[#22D3EE]" />
              <div className="leading-tight">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">Focus</p>
                <p className="text-xs font-medium text-white">AI & Full-Stack</p>
              </div>
            </div>

            <div className="hidden sm:block absolute bottom-10 -right-2 z-20 glass-panel rounded-xl px-3.5 py-2.5 animate-float-delayed shadow-xl">
              <p className="font-mono text-[10px] text-[#8B5CF6]">// build.pipeline</p>
              <p className="font-mono text-[11px] text-slate-200 mt-0.5">
                React · FastAPI · YOLO
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Subtle scroll cue */}
      <div className="hidden md:flex absolute bottom-7 left-1/2 -translate-x-1/2 flex-col items-center gap-2 pointer-events-none">
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500">Scroll</span>
        <span className="w-[1px] h-8 bg-gradient-to-b from-[#38BDF8]/60 to-transparent" />
      </div>
    </section>
  );
}
