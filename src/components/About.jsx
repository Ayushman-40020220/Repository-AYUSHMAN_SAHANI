import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Layers,
  Sparkles,
} from 'lucide-react';
import aboutVisual from '../assets/about-visual.jpg';
import workspaceSetup from '../assets/workspace-setup.jpg';
import { ABOUT_HIGHLIGHTS, PROFILE } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const iconMap = {
  swe: Code2,
  dsa: Cpu,
  aiml: BrainCircuit,
  fullstack: Layers,
  db: Database,
  learning: Sparkles,
};

const accentStyles = {
  violet: 'text-[#A78BFA] bg-[#8B5CF6]/10 border-[#8B5CF6]/25',
  blue: 'text-[#38BDF8] bg-[#38BDF8]/10 border-[#38BDF8]/25',
  cyan: 'text-[#22D3EE] bg-[#22D3EE]/10 border-[#22D3EE]/25',
};

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="01 / About Me"
          title="Beyond the"
          accent="Code."
          description="A Computer Science Engineering student drawn to building reliable systems, learning fast, and bridging thoughtful engineering with clean user experiences."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Visual placeholder & technical profile card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative group rounded-2xl glass-panel p-3 overflow-hidden">
              {/* Decorative engineering corner ticks */}
              <span className="absolute top-3 left-3 w-4 h-4 border-t border-l border-[#38BDF8]/60 pointer-events-none z-20" aria-hidden="true" />
              <span className="absolute top-3 right-3 w-4 h-4 border-t border-r border-[#8B5CF6]/60 pointer-events-none z-20" aria-hidden="true" />
              <span className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-[#8B5CF6]/60 pointer-events-none z-20" aria-hidden="true" />
              <span className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#22D3EE]/60 pointer-events-none z-20" aria-hidden="true" />

              <div className="relative aspect-square rounded-xl overflow-hidden bg-[#0B0E17]">
                <img
                  src={aboutVisual}
                  alt="Abstract 3D prism and wireframe visual placeholder representing software engineering and AI"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-[#08090D]/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#22D3EE]">
                      Profile Visual
                    </p>
                    <p className="font-display text-lg font-semibold text-white">
                      {PROFILE.name}
                    </p>
                    <p className="text-xs text-slate-300">
                      B.Tech CSE · {PROFILE.institution}
                    </p>
                  </div>
                  <span className="rounded-md border border-white/15 bg-[#08090D]/75 px-2.5 py-1 font-mono text-[10px] text-slate-300 backdrop-blur-sm">
                    2023–2027
                  </span>
                </div>
              </div>

              {/* Technical info cards */}
              <div className="grid grid-cols-2 gap-2.5 mt-3">
                <div className="rounded-xl bg-[#08090D]/70 border border-white/[0.06] px-3.5 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Focus</p>
                  <p className="text-xs sm:text-sm font-medium text-slate-100 mt-0.5">
                    Full-Stack & AI
                  </p>
                </div>
                <div className="rounded-xl bg-[#08090D]/70 border border-white/[0.06] px-3.5 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Base</p>
                  <p className="text-xs sm:text-sm font-medium text-slate-100 mt-0.5">
                    Bhubaneswar, IN
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial narrative + 6 highlight cards */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl glass-panel p-6 sm:p-7 tech-grid-fine"
            >
              <p className="font-mono text-xs text-[#8B5CF6] mb-3">// engineering_mindset</p>
              <p className="text-slate-200 leading-relaxed text-[15px] sm:text-base">
                I am a Computer Science and Engineering undergraduate at{' '}
                <span className="text-white font-medium">IIIT Bhubaneswar</span> focused on
                turning practical problems into well-structured software. From designing RESTful
                backend microservices and caching layers to experimenting with NLP, retrieval-augmented
                generation, and real-time computer vision, I enjoy understanding how systems work end to end.
              </p>
              <p className="text-slate-400 leading-relaxed text-sm sm:text-[15px] mt-4">
                Rather than chasing buzzwords, I focus on fundamentals—clean code, strong data
                structures, thoughtful database design, and interfaces that feel effortless to use.
                I am continuously learning through hands-on builds and open to software engineering
                and AI/ML internship opportunities.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="group relative rounded-2xl glass-panel overflow-hidden border border-white/[0.08]"
            >
              <div className="relative aspect-[16/8] overflow-hidden bg-[#08090D]">
                <img
                  src={workspaceSetup}
                  alt="Minimalist dark developer workspace with ultrawide monitor displaying geometric wireframes"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-[#08090D]/25 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#38BDF8]">
                      Digital Workspace
                    </p>
                    <p className="font-display text-sm font-semibold text-white">
                      Design · Build · Iterate
                    </p>
                  </div>
                  <span className="rounded-full border border-white/15 bg-[#08090D]/75 px-2.5 py-1 font-mono text-[10px] text-slate-300 backdrop-blur-sm">
                    CSE Lab Aesthetic
                  </span>
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ABOUT_HIGHLIGHTS.map((highlight, idx) => {
                const Icon = iconMap[highlight.id] || Code2;
                return (
                  <motion.div
                    key={highlight.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    className="rounded-2xl glass-panel glass-panel-hover p-5 flex flex-col gap-3"
                  >
                    <div
                      className={`h-9 w-9 rounded-lg border flex items-center justify-center ${accentStyles[highlight.accent]}`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-display text-[15px] font-semibold text-white">
                        {highlight.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-slate-400 leading-relaxed mt-1.5">
                        {highlight.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
