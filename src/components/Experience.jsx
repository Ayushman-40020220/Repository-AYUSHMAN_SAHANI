import { motion } from 'framer-motion';
import { Award, Briefcase, BadgeCheck } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';
import experienceArchImg from '../assets/experience-architecture.jpg';
import SectionHeader from './SectionHeader';

const cardAccent = {
  violet: {
    iconBg: 'bg-[#8B5CF6]/12 border-[#8B5CF6]/30 text-[#A78BFA]',
    bar: 'from-[#8B5CF6] to-transparent',
    dot: 'bg-[#8B5CF6]',
  },
  cyan: {
    iconBg: 'bg-[#22D3EE]/12 border-[#22D3EE]/30 text-[#22D3EE]',
    bar: 'from-[#22D3EE] to-transparent',
    dot: 'bg-[#22D3EE]',
  },
};

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 lg:py-32">
      <div className="hairline-divider max-w-7xl mx-auto mb-24" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="04 / Experience & Certifications"
          title="Leadership &"
          accent="Credentials."
          description="Verified leadership roles and technology simulation programs completed to date."
        />

        {/* Atmospheric Architectural Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="relative h-40 sm:h-48 rounded-2xl overflow-hidden border border-white/[0.08] mb-6"
        >
          <img
            src={experienceArchImg}
            alt="Modern glass architecture representing technology consulting and leadership"
            loading="lazy"
            className="w-full h-full object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#08090D] via-[#08090D]/70 to-[#101522]/45" />
          <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-9">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#22D3EE]">
              Verified Milestones
            </span>
            <p className="font-display text-xl sm:text-2xl font-semibold text-white mt-1 max-w-lg">
              Growing through leadership, structured problem-solving, and hands-on simulations.
            </p>
          </div>
        </motion.div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXPERIENCE_ITEMS.map((item, idx) => {
            const style = cardAccent[item.accent] || cardAccent.violet;
            const Icon = item.id === 'deloitte-forage' ? Award : Briefcase;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-2xl glass-panel glass-panel-hover p-6 sm:p-8 overflow-hidden flex flex-col"
              >
                <span
                  className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${style.bar}`}
                  aria-hidden="true"
                />

                <div className="flex items-start justify-between gap-4">
                  <div className={`h-12 w-12 rounded-xl border flex items-center justify-center shrink-0 ${style.iconBg}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#08090D]/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-300">
                    <BadgeCheck className="h-3 w-3 text-[#22D3EE]" />
                    {item.type}
                  </span>
                </div>

                <div className="mt-6">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white leading-snug">
                    {item.role}
                  </h3>
                  <p className="font-mono text-xs sm:text-[13px] text-[#38BDF8] mt-1.5">
                    {item.organization}
                  </p>
                  <p className="text-sm text-slate-400 leading-relaxed mt-4">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-[#08090D]/70 px-2.5 py-1 text-xs text-slate-300"
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
