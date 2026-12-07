import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring, useInView, animate } from 'motion/react';
import { Briefcase, Calendar, ArrowRight, ShieldCheck, Globe, Smartphone, Cloud, GitBranch, Building2 } from 'lucide-react';
import { portfolioRepository } from '../data/repositories/portfolioRepository';
import { FadeIn } from '../components/animations/FadeIn';

/** Number that counts up the first time it scrolls into view. */
const CountUp = ({ to, suffix = '' }: { to: number; suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: v => { if (ref.current) ref.current.textContent = Math.round(v) + suffix; },
    });
    return () => controls.stop();
  }, [inView, to, suffix]);
  return <span ref={ref}>0{suffix}</span>;
};

export const About = () => {
  const profile = portfolioRepository.getProfile();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 70%', 'end 60%'] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  const stats = [
    { v: profile.yearsExperience, l: 'Years Experience' },
    { v: profile.projectsBuiltCount, l: 'Projects Built' },
    { v: profile.articlesCount, l: 'Articles Written' },
    { v: profile.technologiesCount, l: 'Tech & Systems' },
  ];

  const focusAreas = [
    {
      title: 'Full Stack Development',
      badge: 'Web Applications',
      icon: Globe,
      description: 'Designing and building scalable web applications from backend APIs to responsive user interfaces. Experienced in developing microservices, REST APIs, and modern frontend architectures that deliver reliable, high-performance user experiences.',
      tech: 'Spring Boot, React, Next.js, TypeScript'
    },
    {
      title: 'Mobile Development',
      badge: 'Android & Multiplatform',
      icon: Smartphone,
      description: 'Creating modern Android and cross-platform applications with a focus on clean architecture, intuitive UI, and offline-first experiences. Passionate about building maintainable apps using the latest Kotlin ecosystem.',
      tech: 'Kotlin, Jetpack Compose, Compose Multiplatform, Kotlin Multiplatform, Room'
    },
    {
      title: 'Cloud Native Engineering',
      badge: 'Scalable Infrastructure',
      icon: Cloud,
      description: 'Building and deploying cloud-native applications using containers and Kubernetes. Experienced in designing scalable deployments, optimizing cloud infrastructure, and improving application reliability and operational efficiency.',
      tech: 'Kubernetes, Docker, AWS, GCP, Terraform'
    },
    {
      title: 'DevOps & CI/CD',
      badge: 'Automation',
      icon: GitBranch,
      description: 'Automating build, test, and deployment workflows to accelerate software delivery. Implementing CI/CD pipelines, GitOps practices, and infrastructure automation for reliable and repeatable releases.',
      tech: 'GitHub Actions, ArgoCD, Helm, Jenkins'
    }
  ];

  const milestones = [
    {
      year: '2023 - Present',
      role: 'Senior Software Engineer',
      company: 'Dotcod Innovation Pvt. Ltd.',
      details: 'Leading the development of scalable backend services with Spring Boot and Spring Cloud while building Android and Compose Multiplatform applications. Designed cloud-native solutions on Kubernetes and AWS, implemented high-performance APIs, and optimized infrastructure for reliability, scalability, and cost efficiency.'
    },
    {
      year: '2021 - 2023',
      role: 'Senior Software Engineer',
      company: 'Softeon',
      details: 'Delivered enterprise warehouse management solutions across the backend, web, and Android platforms. Developed Spring Boot microservices, built React-based web applications, and created modern Android experiences using Jetpack Compose with offline-first architecture powered by Room, Coroutines, and StateFlow.'
    },
    {
      year: '2019 - 2021',
      role: 'Software Engineer',
      company: 'Roboteon',
      details: 'Developed and maintained Java backend applications and RESTful APIs, implemented business logic, integrated databases, and improved software quality through unit testing, code reviews, and CI/CD automation with Jenkins.'
    },
    {
      year: '2020 - Present',
      role: 'Senior Software Engineer',
      company: 'Freelancer',
      details: 'Collaborate with startups and businesses to build end-to-end web and mobile applications. Deliver scalable backend systems with Spring Boot, modern React frontends, and Android applications while deploying and maintaining cloud infrastructure on AWS.'
    }
  ];

  return (
    <div id="about-page" className="relative min-h-screen pt-28 pb-20 font-sans overflow-hidden">

      <div className="absolute top-20 left-[-5%] w-[420px] h-[420px] bg-brand-primary/15 rounded-full blur-[120px] pointer-events-none animate-drift" />
      <div className="absolute top-[55%] right-[-5%] w-[380px] h-[380px] bg-[#ff4d00]/10 rounded-full blur-[120px] pointer-events-none animate-drift [animation-delay:-6s]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-24">

        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-5">
            <FadeIn direction="up">
              <span className="text-xs font-mono font-bold tracking-widest text-[#ff6b1a] uppercase">GET TO KNOW ME</span>
              <h1 className="mt-3 text-5xl sm:text-6xl md:text-7xl font-display font-extrabold tracking-tight text-white leading-[1.05]">
                Hi, I'm <br /><span className="text-gradient">{profile.name}</span>
              </h1>
            </FadeIn>
            <FadeIn direction="up" delay={0.15}>
              <p className="text-lg text-text-muted leading-relaxed max-w-2xl">
                I am focused on designing high-fidelity, polished, and functionally impeccable products. I specialize in building reactive user interfaces, native mobile architectures, and cloud deployments that operate flawlessly at scale.
              </p>
            </FadeIn>
          </div>
          <div className="lg:col-span-4">
          <FadeIn direction="up" delay={0.25}>
            <div className="pcard spotlight p-6 space-y-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-text-muted">Currently</span>
              <p className="text-white font-display font-bold text-lg">{profile.title}</p>
              <p className="text-sm text-text-muted flex items-center gap-2"><Building2 className="w-4 h-4 text-[#ff6b1a]" /> {milestones[0].company}</p>
            </div>
          </FadeIn>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((s, i) => (
            <FadeIn key={s.l} direction="up" delay={i * 0.08}>
              <div className="glass-panel spotlight rounded-2xl p-6 text-center hover:-translate-y-1 transition-transform">
                <div className="text-4xl sm:text-5xl font-display font-extrabold text-gradient"><CountUp to={s.v} suffix="+" /></div>
                <div className="mt-2 text-[11px] font-mono uppercase tracking-widest text-text-muted">{s.l}</div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Focus areas */}
        <div className="space-y-8">
          <FadeIn direction="up">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-[#ff6b1a]" /> Focus <span className="text-gradient">Verticals</span>
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {focusAreas.map((area, idx) => (
              <FadeIn key={area.title} direction="up" delay={idx * 0.1}>
                <div className="pcard spotlight group p-6 sm:p-8 h-full flex flex-col gap-5">
                  <div className="flex items-start justify-between">
                    <span className="w-12 h-12 rounded-xl bg-[#ff6b1a]/10 border border-[#ff6b1a]/25 flex items-center justify-center group-hover:bg-[#ff6b1a] transition-colors duration-300">
                      <area.icon className="w-6 h-6 text-[#ff6b1a] group-hover:text-[#0a0604] transition-colors duration-300" />
                    </span>
                    <span className="font-mono text-4xl font-black text-white/[0.06] group-hover:text-[#ff6b1a]/25 transition-colors">{String(idx + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="space-y-2">
                    <span className="text-[11px] font-mono font-bold tracking-widest text-[#ff6b1a] uppercase">{area.badge}</span>
                    <h3 className="text-xl font-bold font-display text-white">{area.title}</h3>
                    <p className="text-sm text-text-muted leading-relaxed">{area.description}</p>
                  </div>
                  <div className="mt-auto pt-4 border-t border-white/5 flex flex-wrap gap-1.5">
                    {area.tech.split(',').map(t => <span key={t} className="chip">{t.trim()}</span>)}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Experience timeline */}
        <div className="space-y-12">
          <FadeIn direction="up">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white flex items-center gap-3">
              <Briefcase className="w-6 h-6 text-[#ff6b1a]" /> Professional <span className="text-gradient">Track Record</span>
            </h2>
          </FadeIn>

          <div ref={timelineRef} className="relative ml-3 md:ml-6 pl-8 md:pl-12 space-y-10">
            {/* track + scroll-drawn glowing line */}
            <div className="absolute left-0 top-2 bottom-2 w-px bg-white/10" />
            <motion.div
              style={{ scaleY: lineScale }}
              className="absolute left-0 top-2 bottom-2 w-[2px] -translate-x-[0.5px] origin-top bg-gradient-to-b from-[#ff4d00] to-[#ffb020] shadow-[0_0_12px_rgba(255,107,26,.8)]"
            />

            {milestones.map((m, idx) => (
              <FadeIn key={m.role + m.company} direction="up" delay={idx * 0.05}>
                <div className="relative">
                  <span className="absolute -left-[41px] md:-left-[57px] top-6 flex h-5 w-5 items-center justify-center rounded-full bg-bg-base border-2 border-[#ff6b1a] shadow-[0_0_14px_rgba(255,107,26,.7)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ff6b1a]" />
                  </span>

                  <div className="pcard spotlight p-6 sm:p-7 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="text-xs font-mono font-semibold text-[#ff6b1a] flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" /> {m.year}
                      </span>
                      <span className="chip w-fit">{m.company}</span>
                    </div>
                    <h3 className="text-xl font-bold font-display text-white">{m.role}</h3>
                    <p className="text-sm text-text-muted leading-relaxed">{m.details}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* CTA */}
        <FadeIn direction="up">
          <div className="relative overflow-hidden rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 border border-[#ff6b1a]/25 bg-gradient-to-br from-[#ff6b1a]/20 via-[#1a110b] to-[#1a110b]">
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#ff6b1a]/30 blur-[90px] pointer-events-none animate-drift" />
            <div className="relative space-y-3 text-center md:text-left max-w-xl">
              <h3 className="text-2xl sm:text-3xl font-bold font-display text-white">Let&apos;s build the next production system together.</h3>
              <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                Whether you need a high-performance cross-platform mobile app, a Kubernetes migration checklist, or a highly polished frontend interface.
              </p>
            </div>
            <Link id="about-cta-get-in-touch" to="/contact" className="btn-primary relative px-8 py-4 text-sm shrink-0 group">
              Start Conversation <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </FadeIn>

      </div>
    </div>
  );
};
export default About;
