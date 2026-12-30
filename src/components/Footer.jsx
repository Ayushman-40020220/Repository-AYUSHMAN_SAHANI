import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#08090D]/90">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <a href="#home" className="font-display text-sm font-semibold tracking-[0.14em] uppercase text-white">
              Ayushman <span className="text-slate-400 font-normal">Sahani</span>
            </a>
            <p className="text-xs text-slate-500 mt-2 max-w-sm">
              Computer Science & Engineering · {PROFILE.institution} · Building full-stack & AI-powered software.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-xs text-slate-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="h-9 w-9 rounded-full border border-white/10 bg-[#101522] flex items-center justify-center text-slate-300 hover:border-[#38BDF8]/50 hover:text-white transition-colors"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            {PROFILE.linkedinUrl && (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="h-9 w-9 rounded-full border border-white/10 bg-[#101522] flex items-center justify-center text-slate-300 hover:border-[#22D3EE]/50 hover:text-white transition-colors"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
            )}
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send email"
              className="h-9 w-9 rounded-full border border-white/10 bg-[#101522] flex items-center justify-center text-slate-300 hover:border-[#8B5CF6]/50 hover:text-white transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="h-9 w-9 rounded-full border border-white/10 bg-[#101522] flex items-center justify-center text-slate-300 hover:border-[#22D3EE]/50 hover:text-white transition-colors"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} Ayushman Sahani. All rights reserved.</p>
          <p className="font-mono">Built with React · Vite · Tailwind CSS · Framer Motion · Three.js</p>
        </div>
      </div>
    </footer>
  );
}
