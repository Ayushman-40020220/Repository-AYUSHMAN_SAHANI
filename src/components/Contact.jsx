import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Info,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PROFILE } from '../data/portfolioData';
import contactHorizonImg from '../assets/contact-horizon.jpg';
import SectionHeader from './SectionHeader';

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || '';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ state: 'idle', note: '' }); // idle | sending | sent | error | unconfigured
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry${form.name ? ` from ${form.name}` : ''}`
    );
    const body = encodeURIComponent(
      `${form.message || 'Hi Ayushman,'}\n\n${form.name ? `Best,\n${form.name}` : ''}${
        form.email ? ` (${form.email})` : ''
      }`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ state: 'error', note: 'Please fill in your name, email, and message.' });
      return;
    }

    if (!FORMSPREE_ENDPOINT) {
      setStatus({
        state: 'unconfigured',
        note: 'Backend form endpoint is not configured yet. Set VITE_FORMSPREE_ENDPOINT in your .env file to enable direct delivery, or use the pre-filled email button below.',
      });
      return;
    }

    try {
      setStatus({ state: 'sending', note: '' });
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error('Submission failed');
      }

      setForm({ name: '', email: '', message: '' });
      setStatus({
        state: 'sent',
        note: 'Message sent successfully. Thank you for reaching out!',
      });
    } catch {
      setStatus({
        state: 'error',
        note: 'Unable to send via the form endpoint right now. You can email me directly instead.',
      });
    }
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="hairline-divider max-w-7xl mx-auto mb-24" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="06 / Contact"
          title="Have an Idea?"
          accent="Let's Build Something Great."
          description="Interested in collaborating on software engineering, AI/ML projects, or internship opportunities? Feel free to reach out."
        />

        {/* Atmospheric Night Horizon Visual */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="relative h-44 sm:h-52 rounded-2xl overflow-hidden border border-white/[0.08] mb-8"
        >
          <img
            src={contactHorizonImg}
            alt="Earth horizon glowing at night from orbit representing global engineering collaboration"
            loading="lazy"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-[#08090D]/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#08090D]/80 via-transparent to-[#08090D]/60" />
          <div className="absolute bottom-5 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#22D3EE]">
                Open to Collaborate
              </p>
              <p className="font-display text-lg sm:text-xl font-semibold text-white">
                Available for remote & on-site internships
              </p>
            </div>
            <span className="font-mono text-[11px] text-slate-300">
              Bhubaneswar, IN · IST (UTC+5:30)
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct channels */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Email Card */}
            <div className="rounded-2xl glass-panel glass-panel-hover p-5 flex items-center justify-between gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-4 min-w-0 group"
              >
                <div className="h-11 w-11 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center shrink-0 text-[#A78BFA]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Email
                  </p>
                  <p className="text-sm font-medium text-white group-hover:text-[#38BDF8] transition-colors truncate">
                    {PROFILE.email}
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="h-9 px-3 rounded-lg border border-white/10 bg-[#08090D]/80 text-xs text-slate-300 hover:border-[#38BDF8]/50 hover:text-white inline-flex items-center gap-1.5 shrink-0 transition-all"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            {/* GitHub Card */}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl glass-panel glass-panel-hover p-5 flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="h-11 w-11 rounded-xl bg-[#38BDF8]/12 border border-[#38BDF8]/30 flex items-center justify-center shrink-0 text-[#38BDF8]">
                  <GithubIcon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    GitHub
                  </p>
                  <p className="text-sm font-medium text-white group-hover:text-[#38BDF8] transition-colors truncate">
                    github.com/{PROFILE.githubUsername}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-white shrink-0 transition-colors" />
            </a>

            {/* LinkedIn Placeholder Card */}
            {PROFILE.linkedinUrl ? (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl glass-panel glass-panel-hover p-5 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="h-11 w-11 rounded-xl bg-[#22D3EE]/12 border border-[#22D3EE]/30 flex items-center justify-center shrink-0 text-[#22D3EE]">
                    <LinkedinIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      LinkedIn
                    </p>
                    <p className="text-sm font-medium text-white group-hover:text-[#22D3EE] transition-colors truncate">
                      linkedin.com/in/ayushman-sahani-b4002736a
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-white shrink-0 transition-colors" />
              </a>
            ) : (
              <div className="rounded-2xl border border-dashed border-white/15 bg-[#101522]/40 p-5 flex items-center gap-4">
                <div className="h-11 w-11 rounded-xl bg-[#22D3EE]/10 border border-[#22D3EE]/25 flex items-center justify-center shrink-0 text-[#22D3EE]/80">
                  <LinkedinIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    LinkedIn
                  </p>
                  <p className="text-sm text-slate-300">
                    Placeholder — add URL in <code className="font-mono text-xs text-[#38BDF8]">portfolioData.js</code>
                  </p>
                </div>
              </div>
            )}

            {/* Location note */}
            <div className="rounded-2xl border border-white/[0.06] bg-[#08090D]/60 p-5 flex items-center gap-3.5 text-sm text-slate-400">
              <MapPin className="h-4 w-4 text-[#8B5CF6] shrink-0" />
              <span>Based in {PROFILE.location} · Open to remote & on-site internships</span>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            noValidate
            className="lg:col-span-7 rounded-2xl glass-panel p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/[0.07]">
              <span className="font-display text-lg font-semibold text-white">Send a Message</span>
              <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/10 bg-[#08090D]/70 text-slate-400">
                {FORMSPREE_ENDPOINT ? 'Formspree Connected' : 'Setup / Email Mode'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/10 bg-[#08090D]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]/60 focus:outline-none transition-colors"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-[#08090D]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]/60 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="Tell me about your idea, role, or project..."
                className="w-full rounded-xl border border-white/10 bg-[#08090D]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]/60 focus:outline-none transition-colors resize-none"
              />
            </div>

            {status.note && (
              <div
                role="status"
                className={`rounded-xl border px-4 py-3 text-xs leading-relaxed flex items-start gap-2.5 ${
                  status.state === 'sent'
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                    : status.state === 'error'
                    ? 'border-rose-500/30 bg-rose-500/10 text-rose-200'
                    : 'border-[#38BDF8]/30 bg-[#38BDF8]/10 text-cyan-100'
                }`}
              >
                <Info className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{status.note}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                disabled={status.state === 'sending'}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#6366F1] to-[#38BDF8] px-6 py-3 text-sm font-semibold text-white shadow-glow-violet hover:brightness-110 disabled:opacity-60 transition-all"
              >
                <Send className="h-4 w-4" />
                <span>{status.state === 'sending' ? 'Sending...' : 'Send Message'}</span>
              </button>

              <a
                href={buildMailtoHref()}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-200 hover:border-[#22D3EE]/50 hover:text-white transition-all"
              >
                <Mail className="h-4 w-4 text-[#22D3EE]" />
                <span>Open in Email App</span>
              </a>
            </div>

            {!FORMSPREE_ENDPOINT && (
              <p className="text-[11px] text-slate-500 pt-1">
                Direct form backend requires configuring <code className="font-mono text-slate-400">VITE_FORMSPREE_ENDPOINT</code> (documented in <code className="font-mono text-slate-400">README.md</code>). Until then, the email handoff button opens your mail client pre-filled.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
