import { useRef, MouseEvent } from 'react';

/** Subtle 3D tilt toward the cursor + feeds --mx/--my for the spotlight. */
export const useTilt = (max = 5) => {
  const ref = useRef<HTMLDivElement>(null);
  const onMouseMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg) translateY(-6px)`;
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  const onMouseLeave = () => { if (ref.current) ref.current.style.transform = ''; };
  return { ref, onMouseMove, onMouseLeave };
};
