import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, ExternalLink, Activity, Layers, ChevronLeft, ChevronRight, Loader2, Play, Image as ImageIcon, Youtube } from 'lucide-react';
import { Project } from '../../types';
import { FadeIn } from '../animations/FadeIn';
import { MarkdownRenderer } from './MarkdownRenderer';
import { SPRING_TECHNOLOGIES, INFRASTRUCTURE_TECHNOLOGIES, FRONTEND_TECHNOLOGIES, TESTING_TECHNOLOGIES } from '../../data/technologies';

const getYoutubeEmbedUrl = (url: string) => {
  const m = url.match(/^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/);
  return m && m[2].length === 11 ? `https://www.youtube.com/embed/${m[2]}` : url;
};
const resolve = (src: string) =>
  src.startsWith('http') ? src : `${import.meta.env.BASE_URL}${src.startsWith('/') ? src.slice(1) : src}`;

interface Props {
  project: Project;
  slides: string[];
  backTo: string;
  backLabel: string;
  basePath: string; // e.g. /project or /mini-project, used for prev/next links
  siblings: Project[];
}

type MediaTab = 'images' | 'videos' | 'youtube';

export const ProjectDetailLayout = ({ project, slides, backTo, backLabel, basePath, siblings }: Props) => {
  const videos = project.videos ?? [];
  const youtubeVideos = project.youtubeVideos ?? [];

  const tabs = ([
    slides.length > 0 && { id: 'images' as const, label: 'Screenshots', count: slides.length, icon: ImageIcon },
    videos.length > 0 && { id: 'videos' as const, label: 'Demos', count: videos.length, icon: Play },
    youtubeVideos.length > 0 && { id: 'youtube' as const, label: 'YouTube', count: youtubeVideos.length, icon: Youtube },
  ].filter(Boolean)) as { id: MediaTab; label: string; count: number; icon: any }[];

  const [tab, setTab] = useState<MediaTab>(tabs[0]?.id ?? 'images');
  const [slide, setSlide] = useState(0);
  const [video, setVideo] = useState(0);
  const [yt, setYt] = useState(0);
  const [videoLoading, setVideoLoading] = useState(true);

  useEffect(() => setVideoLoading(true), [video, tab]);
  useEffect(() => {
    if (tab !== 'images' || slides.length <= 1) return;
    const t = setInterval(() => setSlide(p => (p + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [slides.length, tab]);

  const techCategories = [
    { name: 'Spring Technologies', list: SPRING_TECHNOLOGIES },
    { name: 'Infrastructure Technologies', list: INFRASTRUCTURE_TECHNOLOGIES },
    { name: 'Frontend Technologies', list: FRONTEND_TECHNOLOGIES },
    { name: 'Testing Technologies', list: TESTING_TECHNOLOGIES },
  ]
    .map(c => ({ name: c.name, techs: project.technologies.filter(t => (c.list as readonly string[]).includes(t)) }))
    .filter(c => c.techs.length > 0);

  const idx = siblings.findIndex(p => p.slug === project.slug);
  const prev = idx > 0 ? siblings[idx - 1] : undefined;
  const next = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : undefined;

  const pager = (count: number, i: number, set: (n: number) => void, label: string) => (
    <div className="flex justify-center items-center gap-4 pt-4">
      <button onClick={() => set((i - 1 + count) % count)} className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white border border-white/10 hover:border-[#ff6b1a]/60 hover:bg-[#ff6b1a]/10 rounded-full transition-all flex items-center gap-2">
        <ChevronLeft className="w-4 h-4" /> Prev {label}
      </button>
      <span className="text-xs font-mono text-text-muted">{i + 1} / {count}</span>
      <button onClick={() => set((i + 1) % count)} className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white border border-white/10 hover:border-[#ff6b1a]/60 hover:bg-[#ff6b1a]/10 rounded-full transition-all flex items-center gap-2">
        Next {label} <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );

  const frame = 'relative w-full h-[300px] sm:h-[440px] md:h-[520px] overflow-hidden rounded-2xl bg-black/40 flex items-center justify-center';

  return (
    <div id="project-detail-page" className="relative min-h-screen pt-28 pb-20 font-sans overflow-hidden">
      <div className="absolute top-10 right-[-5%] w-[460px] h-[460px] bg-brand-primary/15 rounded-full blur-[130px] pointer-events-none animate-drift" />
      <div className="absolute top-[45%] left-[-8%] w-[380px] h-[380px] bg-[#ff4d00]/10 rounded-full blur-[130px] pointer-events-none animate-drift [animation-delay:-7s]" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">

        {/* Hero */}
        <div className="space-y-7">
          <FadeIn direction="up">
            <Link id="back-to-projects-btn" to={backTo}
              className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-text-muted hover:text-white transition-colors py-2 px-4 rounded-full border border-white/10 hover:border-[#ff6b1a]/50 bg-white/[0.03]">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> {backLabel}
            </Link>
          </FadeIn>

          <FadeIn direction="up" delay={0.05}>
            <div className="flex flex-wrap items-center gap-2">
              {project.tags.map((tag, i) => (
                <span key={i} className="px-3 py-1 rounded-md text-[11px] font-bold text-white uppercase tracking-wider"
                  style={{ background: tag.color.length > 1 ? `linear-gradient(135deg, ${tag.color.join(', ')})` : tag.color[0] }}>
                  {tag.label}
                </span>
              ))}
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.1}>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-display font-extrabold tracking-tight leading-[1.05] text-gradient pb-1">
              {project.name}
            </h1>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <p className="text-lg sm:text-xl text-text-muted leading-relaxed max-w-3xl">{project.description}</p>
          </FadeIn>

          <FadeIn direction="up" delay={0.3}>
            <div className="flex flex-wrap items-center gap-3">
              {project.source && (
                <a id="spec-source-link" href={project.source} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" className="btn-primary px-6 py-3 text-sm">
                  <ExternalLink className="w-4 h-4" /> Source Code
                </a>
              )}
              {project.platforms.map(p => (
                <span key={p} className="chip capitalize !text-xs !px-3 !py-1.5">{p}</span>
              ))}
              <span className="chip !text-xs !px-3 !py-1.5">{project.technologies.length} {project.technologies.length === 1 ? "technology" : "technologies"}</span>
            </div>
          </FadeIn>
        </div>

        {/* Media gallery */}
        {tabs.length > 0 && (
          <FadeIn direction="up" delay={0.1}>
            <div className="pcard p-3 sm:p-4">
              {tabs.length > 1 && (
                <div className="flex gap-2 mb-3 overflow-x-auto no-scrollbar">
                  {tabs.map(t => (
                    <button key={t.id} onClick={() => setTab(t.id)}
                      className={`relative shrink-0 flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${tab === t.id ? 'text-[#0a0604]' : 'text-text-muted hover:text-white'}`}>
                      {tab === t.id && <motion.span layoutId="media-tab" className="absolute inset-0 rounded-full bg-gradient-to-r from-[#ff4d00] to-[#ffb020]" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                      <t.icon className="relative w-3.5 h-3.5" /><span className="relative">{t.label}</span>
                      <span className={`relative text-[10px] px-1.5 py-0.5 rounded-full ${tab === t.id ? 'bg-black/20' : 'bg-white/10'}`}>{t.count}</span>
                    </button>
                  ))}
                </div>
              )}

              {tab === 'images' && slides.length > 0 && (
                <>
                  <div className={`group ${frame}`}>
                    <AnimatePresence mode="wait">
                      <motion.img key={slide} src={resolve(slides[slide])} alt={`${project.name} screenshot ${slide + 1}`} referrerPolicy="no-referrer"
                        initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }} transition={{ duration: 0.45 }}
                        className="w-full h-full object-contain" />
                    </AnimatePresence>
                    {slides.length > 1 && (
                      <>
                        <button onClick={() => setSlide(p => (p - 1 + slides.length) % slides.length)} aria-label="Previous slide"
                          className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/50 hover:bg-[#ff6b1a] hover:text-[#0a0604] border border-white/10 text-white opacity-0 group-hover:opacity-100 transition-all backdrop-blur-md">
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button onClick={() => setSlide(p => (p + 1) % slides.length)} aria-label="Next slide"
                          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/50 hover:bg-[#ff6b1a] hover:text-[#0a0604] border border-white/10 text-white opacity-0 group-hover:opacity-100 transition-all backdrop-blur-md">
                          <ChevronRight className="w-5 h-5" />
                        </button>
                        <span className="absolute top-4 right-4 font-mono text-[11px] text-white bg-black/60 backdrop-blur px-2.5 py-1 rounded-full border border-white/10">{slide + 1} / {slides.length}</span>
                      </>
                    )}
                  </div>
                  {slides.length > 1 && (
                    <div className="flex gap-2 mt-3 overflow-x-auto no-scrollbar pb-1">
                      {slides.map((s, i) => (
                        <button key={s + i} onClick={() => setSlide(i)} aria-label={`Go to slide ${i + 1}`}
                          className={`shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition-all ${slide === i ? 'border-[#ff6b1a] opacity-100 shadow-[0_0_14px_rgba(255,107,26,.5)]' : 'border-white/10 opacity-50 hover:opacity-90'}`}>
                          <img src={resolve(s)} alt="" loading="lazy" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}

              {tab === 'videos' && videos.length > 0 && (
                <>
                  <div className={frame}>
                    {videoLoading && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-10">
                        <Loader2 className="w-10 h-10 text-[#ff6b1a] animate-spin" />
                      </div>
                    )}
                    {videos[video].toLowerCase().endsWith('.gif') ? (
                      <img src={videos[video]} alt={`${project.name} demo ${video + 1}`} referrerPolicy="no-referrer" className="w-full h-full object-contain" onLoad={() => setVideoLoading(false)} />
                    ) : (
                      <video key={videos[video]} src={videos[video]} autoPlay loop muted playsInline className="w-full h-full object-contain"
                        onCanPlay={() => setVideoLoading(false)} onWaiting={() => setVideoLoading(true)} onPlaying={() => setVideoLoading(false)} />
                    )}
                  </div>
                  {videos.length > 1 && pager(videos.length, video, setVideo, 'Video')}
                </>
              )}

              {tab === 'youtube' && youtubeVideos.length > 0 && (
                <>
                  <div className={frame}>
                    <iframe key={youtubeVideos[yt]} src={getYoutubeEmbedUrl(youtubeVideos[yt])} title={`${project.name} YouTube video ${yt + 1}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen
                      className="w-full h-full border-0 absolute inset-0" />
                  </div>
                  {youtubeVideos.length > 1 && pager(youtubeVideos.length, yt, setYt, 'Video')}
                </>
              )}
            </div>
          </FadeIn>
        )}

        {/* Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-8 space-y-5">
            <FadeIn direction="up">
              <h2 className="text-2xl font-display font-bold text-white flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#ff6b1a]/10 border border-[#ff6b1a]/25 flex items-center justify-center"><Activity className="w-5 h-5 text-[#ff6b1a]" /></span>
                Architectural <span className="text-gradient">Overview</span>
              </h2>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <div className="pcard p-6 sm:p-9">
                <MarkdownRenderer content={project.overview} />
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-4 space-y-5">
            <FadeIn direction="up">
              <h2 className="text-2xl font-display font-bold text-white flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#ff6b1a]/10 border border-[#ff6b1a]/25 flex items-center justify-center"><Layers className="w-5 h-5 text-[#ff6b1a]" /></span>
                System <span className="text-gradient">Stack</span>
              </h2>
            </FadeIn>

            <FadeIn direction="up" delay={0.1}>
              <div className="pcard spotlight p-5 flex items-center justify-between text-sm">
                <span className="text-text-muted">Platform Scope</span>
                <span className="text-white font-semibold capitalize text-right">{project.platforms.join(', ')}</span>
              </div>
            </FadeIn>

            {techCategories.map((cat, i) => (
              <FadeIn key={cat.name} direction="up" delay={0.15 + i * 0.05}>
                <div className="pcard spotlight p-5 space-y-3">
                  <h3 className="text-[11px] font-mono font-bold tracking-widest text-[#ff6b1a] uppercase flex items-center justify-between">
                    {cat.name}<span className="text-text-muted">{cat.techs.length}</span>
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.techs.map(t => <span key={t} className="chip">{t}</span>)}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Prev / next */}
        {(prev || next) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-white/5">
            {[{ p: prev, dir: 'Previous' }, { p: next, dir: 'Next' }].map(({ p, dir }, i) =>
              p ? (
                <Link key={dir} to={`${basePath}/${p.slug}`} className={`pcard spotlight group p-6 flex items-center gap-4 ${i === 1 ? 'sm:flex-row-reverse sm:text-right' : ''}`}>
                  <span className="arrow-btn no-rotate w-11 h-11 shrink-0 rounded-full border border-white/15 flex items-center justify-center text-white">
                    {dir === 'Previous' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-mono uppercase tracking-widest text-text-muted">{dir} project</span>
                    <span className="block text-lg font-display font-bold text-white group-hover:text-[#ff6b1a] transition-colors truncate">{p.name}</span>
                  </span>
                </Link>
              ) : <div key={dir} />
            )}
          </div>
        )}
      </div>
    </div>
  );
};
export default ProjectDetailLayout;
