import { useEffect } from 'react';
import { motion, useScroll, useSpring, useMotionValue, useTransform } from 'motion/react';

/** Thin orange progress bar pinned to the top of the viewport. */
export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[70] bg-gradient-to-r from-[#ff4d00] via-[#ff6b1a] to-[#ffb020] shadow-[0_0_12px_rgba(255,107,26,.8)]"
    />
  );
};

/** Soft orange glow that trails the cursor (desktop only). Also feeds --mx/--my to .spotlight cards. */
export const CursorGlow = () => {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 120, damping: 22 });
  const sy = useSpring(y, { stiffness: 120, damping: 22 });
  const tx = useTransform(sx, (v) => v - 200);
  const ty = useTransform(sy, (v) => v - 200);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const card = (e.target as HTMLElement | null)?.closest?.('.spotlight') as HTMLElement | null;
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
    };
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      style={{ x: tx, y: ty }}
      className="hidden md:block fixed top-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none z-0 bg-[radial-gradient(circle,rgba(255,107,26,.14),transparent_65%)]"
    />
  );
};

/** Infinite scrolling ribbon of keywords. */
export const Marquee = ({ items }: { items: string[] }) => (
  <div className="relative overflow-hidden border-y border-white/5 py-4 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
    <div className="flex animate-marquee gap-10">
      {[...items, ...items].map((t, i) => (
        <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-lg md:text-2xl font-semibold text-white/30 hover:text-[#ff6b1a] transition-colors">
          {t}
          <span className="text-[#ff6b1a]">✦</span>
        </span>
      ))}
    </div>
  </div>
);
