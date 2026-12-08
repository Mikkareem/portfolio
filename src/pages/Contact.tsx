import { FormEvent, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Send, Copy, Check, BookOpen, ArrowUpRight, Building2, Clock, MapPin } from 'lucide-react';
import { portfolioRepository } from '../data/repositories/portfolioRepository';
import { FadeIn } from '../components/animations/FadeIn';
import { GithubIcon, LinkedinIcon } from '../components/common/BrandIcons';

const inputCls =
  'w-full bg-black/30 border border-white/10 focus:border-[#ff6b1a]/60 focus:ring-2 focus:ring-[#ff6b1a]/20 outline-none rounded-xl px-4 py-3 text-sm text-white placeholder:text-text-muted transition';

const TOPICS = ['Project', 'Job opportunity', 'Collaboration', 'Just saying hi'];

export const Contact = () => {
  const profile = portfolioRepository.getProfile();
  const email = profile.socials.email;

  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      /* clipboard unavailable — the address is still visible */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // No backend: build a prefilled mailto link and hand off to the visitor's mail app.
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = `[${topic}] ${name ? `from ${name}` : 'Hello'}`;
    const body = `${message}\n\n— ${name}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const socials = [
    { id: 'social-github-contact', label: 'GitHub', handle: 'Mikkareem', href: profile.socials.github, icon: GithubIcon },
    { id: 'social-github-org-contact', label: 'GitHub Org', handle: 'Techullurgy', href: 'https://github.com/Techullurgy', icon: Building2 },
    { id: 'social-linkedin-contact', label: 'LinkedIn', handle: 'mikkareem', href: profile.socials.linkedin, icon: LinkedinIcon },
    { id: 'social-medium-contact', label: 'Medium', handle: profile.socials.medium.split('medium.com/')[1] || '@irsathkareem', href: profile.socials.medium, icon: BookOpen },
  ];

  return (
    <div id="contact-page" className="relative min-h-screen pt-28 pb-20 font-sans overflow-hidden">
      <div className="absolute top-20 right-[5%] w-[420px] h-[420px] bg-brand-primary/15 rounded-full blur-[120px] pointer-events-none animate-drift" />
      <div className="absolute bottom-10 left-[5%] w-[360px] h-[360px] bg-[#ff4d00]/10 rounded-full blur-[120px] pointer-events-none animate-drift [animation-delay:-6s]" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">

        {/* Header */}
        <div className="max-w-3xl space-y-5">
          <FadeIn direction="up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#ff6b1a] text-xs font-medium mb-5">
              <span className="w-2 h-2 rounded-full bg-[#ff6b1a] pulse-ring" /> Available for new projects
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-display font-extrabold tracking-tight text-white leading-[1.05]">
              Let's build <br /><span className="text-gradient">something great.</span>
            </h1>
          </FadeIn>
          <FadeIn direction="up" delay={0.15}>
            <p className="text-lg text-text-muted leading-relaxed max-w-2xl">
              Have a project in mind, a role to discuss, or just want to talk architecture? Drop a message — I read everything and reply personally.
            </p>
          </FadeIn>
          <FadeIn direction="up" delay={0.25}>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono text-text-muted">
              <span className="flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-[#ff6b1a]" /> Usually replies within a day</span>
              <span className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-[#ff6b1a]" /> Remote friendly</span>
            </div>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Compose form */}
          <div className="lg:col-span-7">
            <FadeIn direction="up" delay={0.1}>
              <form onSubmit={onSubmit} className="pcard spotlight p-6 sm:p-9 space-y-6">
                <div>
                  <h2 className="text-2xl font-display font-bold text-white">Send a message</h2>
                  <p className="text-sm text-text-muted mt-1">Opens your email app with everything pre-filled.</p>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-mono font-bold uppercase tracking-widest text-text-muted">What's this about?</label>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map(t => (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setTopic(t)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                          topic === t
                            ? 'bg-gradient-to-r from-[#d63f00] to-[#ee5a0a] text-white border-transparent shadow-[0_0_16px_rgba(255,107,26,.45)]'
                            : 'text-text-muted border-white/10 hover:border-[#ff6b1a]/50 hover:text-white'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-name" className="text-[11px] font-mono font-bold uppercase tracking-widest text-text-muted">Your name</label>
                  <input id="contact-name" required value={name} onChange={e => setName(e.target.value)} placeholder="Jane Doe" className={inputCls} />
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-message" className="text-[11px] font-mono font-bold uppercase tracking-widest text-text-muted">Message</label>
                  <textarea id="contact-message" required rows={6} value={message} onChange={e => setMessage(e.target.value)}
                    placeholder="Tell me about your idea, timeline, or question…" className={`${inputCls} resize-none`} />
                </div>

                <button id="contact-submit" type="submit" className="btn-primary px-8 py-4 text-sm w-full sm:w-auto justify-center">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span key={sent ? 'sent' : 'idle'} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="flex items-center gap-2.5">
                      {sent ? <><Check className="w-4 h-4" /> Opening your mail app…</> : <><Send className="w-4 h-4" /> Send message</>}
                    </motion.span>
                  </AnimatePresence>
                </button>
              </form>
            </FadeIn>
          </div>

          {/* Direct channels */}
          <div className="lg:col-span-5 space-y-6">

            {/* Email card with copy */}
            <FadeIn direction="up" delay={0.2}>
              <div className="pcard spotlight p-6 sm:p-7 overflow-hidden">
                <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#ff6b1a]/20 blur-[60px] pointer-events-none" />
                <div className="relative flex items-center gap-4">
                  <span className="relative w-14 h-14 rounded-2xl bg-[#ff6b1a]/10 border border-[#ff6b1a]/25 flex items-center justify-center shrink-0">
                    <span className="absolute inset-0 rounded-2xl border border-[#ff6b1a]/40 animate-ping opacity-30" />
                    <Mail className="w-6 h-6 text-[#ff6b1a]" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-text-muted">Direct email</p>
                    <a id="direct-email-card" href={`mailto:${email}`} className="block text-sm sm:text-base font-semibold text-white hover:text-[#ff6b1a] transition-colors truncate">
                      {email}
                    </a>
                  </div>
                </div>
                <button
                  id="copy-email"
                  onClick={copyEmail}
                  className="relative mt-5 w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-white/10 hover:border-[#ff6b1a]/60 hover:bg-[#ff6b1a]/10 text-sm font-semibold text-white transition-all"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span key={copied ? 'c' : 'i'} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="flex items-center gap-2">
                      {copied ? <><Check className="w-4 h-4 text-[#ff6b1a]" /> Copied!</> : <><Copy className="w-4 h-4" /> Copy address</>}
                    </motion.span>
                  </AnimatePresence>
                </button>
              </div>
            </FadeIn>

            {/* Social tiles */}
            <div className="grid grid-cols-2 gap-4">
              {socials.map((s, i) => (
                <FadeIn key={s.id} direction="up" delay={0.3 + i * 0.08}>
                  <a
                    id={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pcard spotlight group block p-5 h-full"
                  >
                    <div className="flex items-start justify-between">
                      <span className="w-11 h-11 rounded-xl bg-[#ff6b1a]/10 border border-[#ff6b1a]/25 flex items-center justify-center group-hover:bg-[#d94700] transition-colors duration-300">
                        <s.icon className="w-5 h-5 text-[#ff6b1a] group-hover:text-white transition-colors duration-300" />
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-[#ff6b1a] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                    <p className="mt-4 text-[11px] font-mono font-bold uppercase tracking-widest text-text-muted">{s.label}</p>
                    <p className="text-sm font-semibold text-white truncate group-hover:text-[#ff6b1a] transition-colors">{s.handle}</p>
                  </a>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Contact;
