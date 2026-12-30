import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  X,
} from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const badgeColors = {
  violet: 'text-[#C4B5FD] bg-[#8B5CF6]/15 border-[#8B5CF6]/30',
  cyan: 'text-[#67E8F9] bg-[#22D3EE]/12 border-[#22D3EE]/30',
  blue: 'text-[#7DD3FC] bg-[#38BDF8]/12 border-[#38BDF8]/30',
};

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-[#05060A]/85 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`modal-title-${project.id}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 22, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl glass-panel border border-white/15 shadow-2xl"
      >
        {/* Header image */}
        <div className="relative h-52 sm:h-64 overflow-hidden bg-[#08090D]">
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E17] via-[#0B0E17]/40 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 h-9 w-9 rounded-full bg-[#08090D]/80 border border-white/15 flex items-center justify-center text-slate-200 hover:text-white hover:border-[#38BDF8]/60 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="absolute bottom-4 left-6 right-6">
            <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${badgeColors[project.accent]}`}>
              {project.category}
            </span>
            <h3 id={`modal-title-${project.id}`} className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
              {project.title}
            </h3>
            <p className="text-sm text-slate-300">{project.subtitle}</p>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-xl bg-[#08090D]/70 border border-white/[0.07] p-4">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#38BDF8] mb-2">
                Problem
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">{project.problem}</p>
            </div>
            <div className="rounded-xl bg-[#08090D]/70 border border-white/[0.07] p-4">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#A78BFA] mb-2">
                Overview
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">{project.overview}</p>
            </div>
          </div>

          <div className="rounded-xl bg-[#08090D]/70 border border-white/[0.07] p-4">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#22D3EE] mb-2">
              <Layers className="h-3.5 w-3.5" />
              <span>System Flow</span>
            </div>
            <p className="font-mono text-xs text-slate-200 leading-relaxed break-words">
              {project.architecture}
            </p>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400 mb-3">
              Verified Key Features
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-300 leading-snug">
                  <CheckCircle2 className="h-4 w-4 text-[#22D3EE] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400 mb-2.5">
              Technologies Used
            </p>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/10 bg-[#101522] px-2.5 py-1 font-mono text-xs text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/[0.08]">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110 transition-all"
            >
              <GithubIcon className="h-4 w-4" />
              <span>View Repository</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white hover:border-[#22D3EE]/50 transition-colors"
              >
                <ExternalLink className="h-4 w-4 text-[#22D3EE]" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="relative py-24 lg:py-32">
      <div className="hairline-divider max-w-7xl mx-auto mb-24" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="03 / Featured Projects"
          title="Things I've"
          accent="Built."
          description="Selected full-stack, AI/ML, and computer vision projects documented directly from my public GitHub repositories."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group rounded-2xl glass-panel glass-panel-hover overflow-hidden flex flex-col"
            >
              {/* Mockup preview */}
              <div className="relative aspect-[16/9] overflow-hidden bg-[#08090D]">
                <img
                  src={project.image}
                  alt={`${project.title} conceptual interface mockup`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E17] via-[#0B0E17]/20 to-transparent" />
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full border backdrop-blur-md px-3 py-1 font-mono text-[10px] uppercase tracking-wider ${badgeColors[project.accent]}`}
                  >
                    {project.category}
                  </span>
                  <span className="rounded-full bg-[#08090D]/75 border border-white/10 backdrop-blur-md px-2.5 py-1 font-mono text-[10px] text-slate-300">
                    {project.language}
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="p-6 sm:p-7 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white group-hover:text-cyan-100 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-slate-400 mt-1">{project.subtitle}</p>
                  </div>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} GitHub repository`}
                    className="h-9 w-9 shrink-0 rounded-full border border-white/10 bg-[#08090D]/80 flex items-center justify-center text-slate-300 hover:border-[#38BDF8]/55 hover:text-white transition-all"
                  >
                    <GithubIcon className="h-4 w-4" />
                  </a>
                </div>

                {/* Problem & Overview */}
                <div className="mt-5 space-y-3">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#38BDF8]">
                      Problem
                    </span>
                    <p className="text-sm text-slate-300 leading-relaxed mt-1">{project.problem}</p>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#A78BFA]">
                      Overview
                    </span>
                    <p className="text-sm text-slate-400 leading-relaxed mt-1">{project.overview}</p>
                  </div>
                </div>

                {/* Key features preview (first 3) */}
                <ul className="mt-5 space-y-1.5">
                  {project.features.slice(0, 3).map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-300 leading-snug">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#22D3EE] shrink-0" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-1.5 mt-5 pt-5 border-t border-white/[0.06]">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-[#08090D]/75 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white hover:border-[#38BDF8]/55 hover:bg-[#38BDF8]/10 transition-all"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    <span>GitHub Repo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-4 py-2 text-xs font-semibold text-[#C4B5FD] hover:bg-[#8B5CF6]/20 hover:text-white transition-all"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>Architecture & Details</span>
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#22D3EE] hover:underline"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
