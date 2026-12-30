import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import pillarAiCircuit from '../assets/pillar-ai-circuit.jpg';
import pillarSystems from '../assets/pillar-systems.jpg';
import pillarFrontend from '../assets/pillar-frontend.jpg';
import SectionHeader from './SectionHeader';

const VISUAL_PILLARS = [
  {
    id: 'pillar-ai',
    label: 'Applied AI & Vision',
    caption: 'OpenCV · YOLO · NLP · FAISS · LLMs',
    image: pillarAiCircuit,
    accent: '#22D3EE',
  },
  {
    id: 'pillar-sys',
    label: 'Backend & Systems',
    caption: 'Node.js · FastAPI · Redis · Microservices',
    image: pillarSystems,
    accent: '#8B5CF6',
  },
  {
    id: 'pillar-web',
    label: 'Modern Web Interfaces',
    caption: 'React · JavaScript · HTML5 · CSS3',
    image: pillarFrontend,
    accent: '#38BDF8',
  },
];

const categoryIcons = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  aiml: BrainCircuit,
  tools: Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 lg:py-32">
      <div className="hairline-divider max-w-7xl mx-auto mb-24" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="02 / Technical Stack"
          title="Tools &"
          accent="Technologies."
          description="Languages, frameworks, databases, and applied AI libraries I actively build and learn with across coursework and real-world projects."
        />

        {/* Visual 3-Pillar Engineering Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {VISUAL_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0B0E17]"
            >
              <img
                src={pillar.image}
                alt={`${pillar.label} visual artwork`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-[#08090D]/45 to-[#08090D]/10" />
              <span
                className="absolute top-3.5 left-3.5 h-1.5 w-10 rounded-full opacity-90"
                style={{ backgroundColor: pillar.accent }}
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                  {pillar.label}
                </h3>
                <p className="font-mono text-[11px] text-slate-300 mt-0.5 truncate">
                  {pillar.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = categoryIcons[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group relative rounded-2xl glass-panel glass-panel-hover p-6 overflow-hidden flex flex-col"
              >
                {/* Top subtle gradient edge */}
                <span
                  className="absolute top-0 inset-x-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${category.accent}, transparent)`,
                  }}
                  aria-hidden="true"
                />

                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white group-hover:text-cyan-100 transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">{category.subtitle}</p>
                  </div>
                  <div
                    className="h-10 w-10 shrink-0 rounded-xl border border-white/10 bg-[#08090D]/80 flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
                    style={{ color: category.accent }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <ul className="flex flex-wrap gap-2 mt-auto" aria-label={`${category.title} skills`}>
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#08090D]/75 px-3 py-1.5 text-xs font-medium text-slate-200 transition-all duration-200 hover:border-[#38BDF8]/45 hover:bg-[#101522] hover:text-white"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full opacity-80"
                        style={{ backgroundColor: category.accent }}
                        aria-hidden="true"
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
