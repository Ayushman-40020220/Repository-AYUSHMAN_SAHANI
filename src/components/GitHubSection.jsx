import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FolderGit2, Radio, Search } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { PROFILE, VERIFIED_GITHUB_FALLBACK } from '../data/portfolioData';
import distriCacheImg from '../assets/spotlight-districache.jpg';
import hardwareImg from '../assets/spotlight-hardware.jpg';
import researchImg from '../assets/pillar-frontend.jpg';

const SPOTLIGHT_REPOS = [
  {
    name: 'DistriCache',
    tag: 'Distributed Systems',
    description: 'High-throughput API gateway, distributed rate limiter & semantic LLM cache engine.',
    image: distriCacheImg,
    url: 'https://github.com/Ayushman-40020220/DistriCache',
    liveUrl: null,
  },
  {
    name: 'VisionTrace',
    tag: 'Computer Vision',
    description: 'Smart surveillance & video search platform built with Python.',
    image: hardwareImg,
    url: 'https://github.com/Ayushman-40020220/VisionTrace',
    liveUrl: null,
  },
  {
    name: 'Researchmate',
    tag: 'Live Web App',
    description: 'Public Python & web repository with a verified live deployment on Vercel.',
    image: researchImg,
    url: 'https://github.com/Ayushman-40020220/Researchmate',
    liveUrl: 'https://researchmate-six.vercel.app',
  },
];

const FEATURED_REPO_NAMES = new Set([
  'TicketIQ',
  'LEARNSCREEN',
  'fill-it',
  'OBJECT-DETECTION',
  'ayushman-portfolio',
  'MON-S',
]);

const langColor = {
  Python: '#38BDF8',
  JavaScript: '#FACC15',
  TypeScript: '#60A5FA',
  HTML: '#F97316',
  CSS: '#A78BFA',
  Java: '#FB7185',
  'C++': '#22D3EE',
  C: '#94A3B8',
};

function formatDate(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export default function GitHubSection() {
  const [profile, setProfile] = useState(VERIFIED_GITHUB_FALLBACK.profile);
  const [repos, setRepos] = useState(VERIFIED_GITHUB_FALLBACK.repos);
  const [status, setStatus] = useState('loading'); // 'loading' | 'live' | 'snapshot'
  const [selectedLang, setSelectedLang] = useState('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadGitHub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.githubUsername}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=100&sort=updated`,
            { signal: controller.signal }
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('GitHub API rate limited or unavailable');
        }

        const userData = await userRes.json();
        const reposData = await reposRes.json();

        const filteredRepos = Array.isArray(reposData)
          ? reposData.filter((r) => !r.fork && !r.archived && !FEATURED_REPO_NAMES.has(r.name))
          : [];

        if (userData?.login) {
          setProfile({
            login: userData.login,
            html_url: userData.html_url,
            public_repos: userData.public_repos,
            created_at: userData.created_at,
            avatar_url: userData.avatar_url,
          });
        }
        if (filteredRepos.length > 0) {
          setRepos(filteredRepos.slice(0, 9));
        }
        setStatus('live');
      } catch (err) {
        if (err.name === 'AbortError') return;
        setStatus('snapshot');
      }
    }

    loadGitHub();
    return () => controller.abort();
  }, []);

  const languages = useMemo(() => {
    const set = new Set(['All']);
    repos.forEach((r) => {
      if (r.language) set.add(r.language);
    });
    return Array.from(set);
  }, [repos]);

  const visibleRepos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return repos.filter((r) => {
      const langMatch = selectedLang === 'All' || r.language === selectedLang;
      const textMatch =
        !q ||
        r.name.toLowerCase().includes(q) ||
        (r.description && r.description.toLowerCase().includes(q));
      return langMatch && textMatch;
    });
  }, [repos, selectedLang, query]);

  return (
    <section aria-label="More public GitHub repositories" className="relative py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="rounded-3xl glass-panel p-6 sm:p-8 lg:p-10 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#38BDF8]/[0.08] blur-[90px] pointer-events-none" aria-hidden="true" />

          {/* Header row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-7 border-b border-white/[0.08]">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#22D3EE] mb-2">
                <Radio className={`h-3.5 w-3.5 ${status === 'live' ? 'animate-pulse text-emerald-400' : 'text-[#22D3EE]'}`} />
                <span>
                  {status === 'live'
                    ? 'Live from GitHub API'
                    : status === 'loading'
                    ? 'Syncing GitHub API...'
                    : 'Verified GitHub Snapshot'}
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                More on <span className="text-gradient">GitHub</span>
              </h3>
              <p className="text-sm text-slate-400 mt-1.5 max-w-xl">
                Additional public repositories fetched directly from{' '}
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-200 underline decoration-white/25 hover:text-[#38BDF8] transition-colors"
                >
                  @{profile.login}
                </a>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-xl border border-white/[0.08] bg-[#08090D]/80 px-4 py-2.5 flex items-center gap-2.5">
                <FolderGit2 className="h-4 w-4 text-[#8B5CF6]" />
                <div>
                  <p className="font-display text-base font-semibold text-white leading-none">
                    {profile.public_repos}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mt-0.5">
                    Public Repos
                  </p>
                </div>
              </div>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-xs font-semibold text-white hover:border-[#38BDF8]/55 hover:bg-[#38BDF8]/10 transition-all"
              >
                <GithubIcon className="h-4 w-4" />
                <span>View Full Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Visual Spotlights for Additional Public Repos */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 pb-2">
            {SPOTLIGHT_REPOS.map((item, idx) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group relative rounded-2xl overflow-hidden border border-white/[0.08] bg-[#08090D] flex flex-col"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={item.image}
                    alt={`${item.name} conceptual visual`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-[#08090D]/40 to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-[#08090D]/75 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan-200 backdrop-blur-sm">
                    {item.tag}
                  </span>
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2">
                    <h4 className="font-display text-base font-semibold text-white">
                      {item.name}
                    </h4>
                    <div className="flex items-center gap-1.5">
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-lg border border-[#22D3EE]/35 bg-[#22D3EE]/15 px-2 py-1 font-mono text-[10px] text-cyan-100 hover:bg-[#22D3EE]/25 transition-colors inline-flex items-center gap-1"
                        >
                          <ExternalLink className="h-3 w-3" />
                          Live
                        </a>
                      )}
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${item.name} repository`}
                        className="h-7 w-7 rounded-lg border border-white/15 bg-[#08090D]/80 flex items-center justify-center text-slate-200 hover:border-[#38BDF8]/60 hover:text-white transition-colors"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
                <p className="px-3.5 py-3 text-xs text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Filter bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-6">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter repositories by language">
              {languages.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setSelectedLang(lang)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all border ${
                    selectedLang === lang
                      ? 'border-[#38BDF8]/50 bg-[#38BDF8]/15 text-white'
                      : 'border-white/[0.08] bg-[#08090D]/60 text-slate-400 hover:text-slate-200 hover:border-white/20'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter repositories..."
                aria-label="Filter repositories"
                className="w-full rounded-xl border border-white/10 bg-[#08090D]/80 pl-9 pr-3 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:border-[#38BDF8]/55 focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Repository grid */}
          {visibleRepos.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-400">
              No repositories match your current filter.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {visibleRepos.map((repo, idx) => (
                <motion.div
                  key={repo.name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.03 }}
                  className="group rounded-xl border border-white/[0.07] bg-[#08090D]/70 hover:border-[#8B5CF6]/40 p-4.5 flex flex-col gap-3 transition-all"
                  style={{ padding: '1.125rem' }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display text-[15px] font-semibold text-white group-hover:text-[#38BDF8] transition-colors break-all line-clamp-1"
                      title={repo.name}
                    >
                      {repo.name.replace(/^-/, '').replace(/-$/, '')}
                    </a>
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${repo.name} on GitHub`}
                      className="text-slate-500 hover:text-white shrink-0 transition-colors"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 min-h-[2.25rem]">
                    {repo.description || 'Public repository exploring software engineering and applied technology.'}
                  </p>

                  <div className="mt-auto pt-2 flex items-center justify-between gap-2 border-t border-white/[0.05]">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
                      {repo.language && (
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: langColor[repo.language] || '#94A3B8' }}
                          />
                          {repo.language}
                        </span>
                      )}
                      {repo.updated_at && (
                        <span className="text-slate-500">· {formatDate(repo.updated_at)}</span>
                      )}
                    </div>
                    {repo.homepage && (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-[#22D3EE] hover:underline"
                      >
                        <ExternalLink className="h-3 w-3" />
                        <span>Live</span>
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
