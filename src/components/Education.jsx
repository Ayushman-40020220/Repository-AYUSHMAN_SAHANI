import { motion } from 'framer-motion';
import { BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolioData';
import educationMathImg from '../assets/education-math.jpg';
import SectionHeader from './SectionHeader';

export default function Education() {
  return (
    <section id="education" className="relative py-24 lg:py-32">
      <div className="hairline-divider max-w-7xl mx-auto mb-24" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="05 / Education"
          title="Academic"
          accent="Journey."
          description="Building strong Computer Science fundamentals while applying them to real software systems."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Glowing vertical timeline rail */}
          <div
            className="absolute left-[9px] sm:left-[15px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#8B5CF6] via-[#38BDF8] to-[#22D3EE]/20"
            aria-hidden="true"
          />

          {EDUCATION_TIMELINE.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Timeline node */}
              <div
                className="absolute -left-[23px] sm:-left-[33px] top-7 h-5 w-5 rounded-full bg-[#08090D] border-2 border-[#38BDF8] flex items-center justify-center shadow-glow-blue"
                aria-hidden="true"
              >
                <span className="h-2 w-2 rounded-full bg-[#22D3EE]" />
              </div>

              <div className="rounded-2xl glass-panel glass-panel-hover p-6 sm:p-8 lg:p-10 relative overflow-hidden">
                <img
                  src={educationMathImg}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-[0.09] mix-blend-screen"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0E17]/95 via-[#0B0E17]/80 to-[#101522]/70"
                  aria-hidden="true"
                />
                <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-[#8B5CF6]/[0.12] blur-[80px] pointer-events-none" aria-hidden="true" />

                <div className="relative z-10 flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#8B5CF6]/20 to-[#38BDF8]/15 border border-[#8B5CF6]/30 flex items-center justify-center shrink-0">
                      <GraduationCap className="h-6 w-6 text-[#38BDF8]" />
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
                        <BookOpen className="h-3.5 w-3.5" />
                        {edu.status}
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
                        {edu.institution}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-200 font-medium mt-1">
                        {edu.degree} — {edu.branch}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap lg:flex-col items-start lg:items-end gap-2 shrink-0">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3.5 py-1.5 font-mono text-xs font-medium text-cyan-200">
                      <Calendar className="h-3.5 w-3.5" />
                      {edu.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 px-1">
                      <MapPin className="h-3.5 w-3.5 text-[#8B5CF6]" />
                      Bhubaneswar, Odisha
                    </span>
                  </div>
                </div>

                <ul className="relative z-10 mt-7 pt-6 border-t border-white/[0.07] grid grid-cols-1 md:grid-cols-3 gap-4">
                  {edu.highlights.map((point) => (
                    <li
                      key={point}
                      className="rounded-xl border border-white/[0.06] bg-[#08090D]/65 p-4 text-xs sm:text-[13px] text-slate-300 leading-relaxed"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
