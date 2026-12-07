import { useMemo, useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'motion/react';
import * as Icons from 'lucide-react';
import { Search, X } from 'lucide-react';
import { portfolioRepository } from '../data/repositories/portfolioRepository';
import { FadeIn } from '../components/animations/FadeIn';
import { AIShowcase } from '../components/skills/AIShowcase';
import { EmptyState } from '../components/common/EmptyState';

/**
 * Fully data-driven: add skills or whole new categories in data/skills.ts and
 * the tabs, counts, search and sections below update automatically.
 * Optional: give a category an icon here; unknown categories fall back to a default.
 */
const CATEGORY_ICONS: Record<string, string> = {
  Frontend: 'Layout',
  Backend: 'Server',
  Mobile: 'Smartphone',
  DevOps: 'Container',
  Cloud: 'Cloud',
  Testing: 'FlaskConical',
  Spring: 'Leaf',
};
const DEFAULT_SKILL_ICON = 'Brain'; // placeholder used by most skills today — rendered as a dot instead

const getIcon = (name: string, className: string) => {
  const Icon = (Icons as any)[name];
  return Icon ? <Icon className={className} /> : <Icons.Code2 className={className} />;
};

export const Skills = () => {
  const groups = portfolioRepository.getSkills();
  const [active, setActive] = useState<string>('All');
  const [query, setQuery] = useState('');

  const total = useMemo(() => groups.reduce((n, g) => n + g.skills.length, 0), [groups]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return groups
      .filter(g => active === 'All' || g.category === active)
      .map(g => ({ ...g, skills: q ? g.skills.filter(s => s.name.toLowerCase().includes(q)) : g.skills }))
      .filter(g => g.skills.length > 0);
  }, [groups, active, query]);

  const matchCount = visible.reduce((n, g) => n + g.skills.length, 0);

  return (
    <div id="skills-page" className="relative min-h-screen pt-28 pb-20 font-sans">
      <div className="absolute top-1/4 right-5 w-80 h-80 bg-brand-primary/10 rounded-full blur-[110px] pointer-events-none animate-drift" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl space-y-4">
            <FadeIn direction="up">
              <span className="text-xs font-mono font-bold tracking-widest text-[#ff6b1a] uppercase">TECHNOLOGY INDEX</span>
              <h1 className="text-4xl font-display font-extrabold tracking-tight text-white sm:text-5xl">
                Skills & <span className="text-gradient">Capabilities</span>
              </h1>
            </FadeIn>
            <FadeIn direction="up" delay={0.15}>
              <p className="text-lg text-text-muted leading-relaxed">
                Languages, frameworks, infrastructure and tooling I work with — grouped by domain, searchable, and always growing.
              </p>
            </FadeIn>
          </div>

          <FadeIn direction="up" delay={0.2}>
            <div className="flex gap-3">
              {[{ v: total, l: 'Technologies' }, { v: groups.length, l: 'Categories' }].map(s => (
                <div key={s.l} className="spotlight glass-panel rounded-2xl px-6 py-4 text-center min-w-[120px]">
                  <div className="text-3xl font-display font-extrabold text-gradient">{s.v}</div>
                  <div className="text-[11px] font-mono uppercase tracking-widest text-text-muted mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* AI tools — 3D showcase */}
        <AIShowcase />

        {/* Controls: search + category tabs (generated from data) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4 rounded-2xl glass-panel p-4 !bg-[#120c08]/90"
        >
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                id="skills-search"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder={`Search ${total} technologies…`}
                className="w-full bg-black/30 border border-white/10 focus:border-[#ff6b1a]/60 focus:ring-2 focus:ring-[#ff6b1a]/20 outline-none rounded-xl pl-11 pr-10 py-3 text-sm text-white placeholder:text-text-muted transition"
              />
              {query && (
                <button onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <LayoutGroup id="skill-tabs">
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                {['All', ...groups.map(g => g.category)].map(cat => {
                  const count = cat === 'All' ? total : groups.find(g => g.category === cat)!.skills.length;
                  const isActive = active === cat;
                  return (
                    <button
                      key={cat}
                      id={`skill-tab-${cat.toLowerCase()}`}
                      onClick={() => setActive(cat)}
                      className={`relative shrink-0 flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${isActive ? 'text-[#0a0604]' : 'text-text-muted hover:text-white'}`}
                    >
                      {isActive && (
                        <motion.span layoutId="skill-tab-pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-[#ff4d00] to-[#ffb020] shadow-[0_0_18px_rgba(255,107,26,.5)]" />
                      )}
                      <span className="relative">{cat}</span>
                      <span className={`relative text-[10px] px-1.5 py-0.5 rounded-full ${isActive ? 'bg-black/20' : 'bg-white/10'}`}>{count}</span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          </div>
        </motion.div>

        {/* Sections */}
        {visible.length === 0 ? (
          <EmptyState
            title="No matches"
            description={`Nothing found for "${query}".`}
            onReset={() => { setQuery(''); setActive('All'); }}
            resetLabel="Clear filters"
          />
        ) : (
          <div className="space-y-6">
            {query && <p className="text-sm text-text-muted font-mono">{matchCount} result{matchCount === 1 ? '' : 's'}</p>}
            <AnimatePresence mode="popLayout">
              {visible.map((group, gi) => (
                <motion.section
                  key={group.category}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="pcard spotlight group/section p-6 sm:p-8 grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6 md:gap-10"
                >
                  {/* Category header */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="w-11 h-11 rounded-xl bg-[#ff6b1a]/10 border border-[#ff6b1a]/25 flex items-center justify-center group-hover/section:bg-[#ff6b1a] transition-colors duration-300">
                        {getIcon(CATEGORY_ICONS[group.category] ?? 'Sparkles', 'w-5 h-5 text-[#ff6b1a] group-hover/section:text-[#0a0604] transition-colors duration-300')}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#ff6b1a]">{String(gi + 1).padStart(2, '0')}</span>
                    </div>
                    <h2 className="text-2xl font-display font-bold text-white">{group.category}</h2>
                    <p className="text-xs font-mono uppercase tracking-widest text-text-muted">{group.skills.length} technologies</p>
                  </div>

                  {/* Skill chips — flows naturally no matter how many are added */}
                  <motion.div layout className="flex flex-wrap gap-2.5 content-start">
                    <AnimatePresence>
                      {group.skills.map((skill, i) => {
                        const hasIcon = skill.iconName && skill.iconName !== DEFAULT_SKILL_ICON;
                        return (
                          <motion.span
                            key={skill.name}
                            layout
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{ delay: Math.min(i * 0.02, 0.4), type: 'spring', stiffness: 320, damping: 24 }}
                            whileHover={{ y: -3 }}
                            className="skill-chip inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium text-white/90 bg-white/[0.03] border border-white/10 hover:border-[#ff6b1a]/60 hover:bg-[#ff6b1a]/10 hover:text-white hover:shadow-[0_8px_24px_-8px_rgba(255,107,26,.55)] transition-colors cursor-default"
                          >
                            {hasIcon
                              ? getIcon(skill.iconName, 'w-4 h-4 text-[#ff6b1a]')
                              : <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b1a] shadow-[0_0_8px_#ff6b1a]" />}
                            {skill.name}
                          </motion.span>
                        );
                      })}
                    </AnimatePresence>
                  </motion.div>
                </motion.section>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};
export default Skills;
