import { ReactNode, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { FadeIn } from '../animations/FadeIn';
import antigravityLogo from '../../assets/google-antigravity.svg';

/* ------------------------------------------------------------------ */
/* Artwork: official Claude Code and Google Antigravity marks.        */
/* ------------------------------------------------------------------ */

// Claude Code mascot (also saved as src/assets/claude-code.svg). Even-odd fill leaves the eyes as
// real cut-outs, so they stay see-through on every extruded layer.
const CLAUDE_CODE_PATH = 'M20.998 10.949H24v3.102h-3v3.028h-1.487V20H18v-2.921h-1.487V20H15v-2.921H9V20H7.488v-2.921H6V20H4.487v-2.921H3V14.05H0V10.95h3V5h17.998v5.949zM6 10.949h1.488V8.102H6v2.847zm10.51 0H18V8.102h-1.49v2.847z';

const ClaudeCodeArt = () => (
  <svg viewBox="0 3 24 18" className="w-full h-full" aria-hidden>
    <path d={CLAUDE_CODE_PATH} fill="#D97757" fillRule="evenodd" clipRule="evenodd" />
  </svg>
);

// Official Google Antigravity icon (src/assets/google-antigravity.svg) is the front face.
// Its viewBox is 180x180 with the glyph occupying roughly x:22-158, y:28-153.
const AG_PATH = 'M144.248 149.062C151.748 154.688 162.998 150.938 152.685 140.625C121.748 110.625 128.31 28.125 89.8727 28.125C51.4352 28.125 57.9977 110.625 27.0602 140.625C15.8102 151.875 27.9977 154.688 35.4977 149.062C64.5602 129.375 62.6852 94.6875 89.8727 94.6875C117.06 94.6875 115.185 129.375 144.248 149.062Z';

/** Flat silhouette used for the extruded depth layers behind the full-colour face. */
const AntigravitySide = () => (
  <svg viewBox="0 0 180 180" className="w-full h-full" aria-hidden>
    <path d={AG_PATH} fill="#3186FF" />
  </svg>
);
const AntigravityFace = () => <img src={antigravityLogo} alt="Google Antigravity" className="w-full h-full" draggable={false} />;

/* ------------------------------------------------------------------ */
/* Layered 3D extrusion: the same art stacked along Z.                */
/* ------------------------------------------------------------------ */

const LAYERS = 16;
const GAP = 3; // px between layers => 45px of depth

const Extruded = ({ children, front: frontFace }: { children: ReactNode; front?: ReactNode }) => (
  <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
    {Array.from({ length: LAYERS }).map((_, i) => {
      const front = i === LAYERS - 1;
      return (
        <div
          key={i}
          className="absolute inset-0"
          style={{
            transform: `translateZ(${(i - LAYERS / 2) * GAP}px)`,
            filter: front ? 'drop-shadow(0 0 18px rgba(255,107,26,.35))' : `brightness(${0.3 + (i / LAYERS) * 0.35})`,
          }}
        >
          {front && frontFace ? frontFace : children}
        </div>
      );
    })}
  </div>
);

interface Tool {
  name: string;
  by: string;
  blurb: string;
  art: ReactNode;
  face?: ReactNode; // optional full-colour front layer
  tilt: { x: number; y: number }; // resting tilt in degrees
  glow: string;
}

const TOOLS: Tool[] = [
  {
    name: 'Claude Code',
    by: 'Anthropic',
    blurb: 'Agentic coding in the terminal — planning, refactoring, testing and shipping features alongside me.',
    art: <ClaudeCodeArt />,
    tilt: { x: 10, y: -22 },
    glow: 'rgba(217,119,87,.45)',
  },
  {
    name: 'Google Antigravity',
    by: 'Google',
    blurb: 'Agent-first IDE where autonomous agents plan, write and verify code across editor, terminal and browser.',
    art: <AntigravitySide />,
    face: <AntigravityFace />,
    tilt: { x: 10, y: 22 },
    glow: 'rgba(139,92,246,.4)',
  },
];

const ToolCard = ({ tool, index }: { tool: Tool; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0); // -0.5 .. 0.5
  const py = useMotionValue(0);
  const spring = { stiffness: 110, damping: 14 };
  const rotY = useSpring(useTransform(px, (v) => tool.tilt.y + v * 22), spring);
  const rotX = useSpring(useTransform(py, (v) => tool.tilt.x - v * 22), spring);

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { px.set(0); py.set(0); };

  return (
    <FadeIn direction="up" delay={0.1 + index * 0.15}>
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="pcard spotlight group p-6 sm:p-8 flex flex-col items-center text-center h-full overflow-hidden"
      >
        {/* glow behind the icon */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-[100px] pointer-events-none opacity-70 group-hover:opacity-100 transition-opacity"
          style={{ background: tool.glow }} />

        {/* 3D stage */}
        <div className="relative w-full flex items-center justify-center h-72 sm:h-96" style={{ perspective: 900 }}>
          <motion.div
            className="relative w-52 h-52 sm:w-72 sm:h-72"
            style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }}
          >
            <motion.div
              className="absolute inset-0"
              style={{ transformStyle: 'preserve-3d' }}
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Extruded front={tool.face}>{tool.art}</Extruded>
            </motion.div>
          </motion.div>
          {/* floor shadow */}
          <motion.div
            className="absolute bottom-4 w-56 h-6 rounded-[50%] bg-black/60 blur-md"
            animate={{ scale: [1, 0.82, 1], opacity: [0.7, 0.4, 0.7] }}
            transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        <div className="relative space-y-2 mt-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#ff6b1a]">{tool.by}</span>
          <h3 className="text-2xl font-display font-bold text-white">{tool.name}</h3>
          <p className="text-sm text-text-muted leading-relaxed max-w-sm">{tool.blurb}</p>
        </div>
      </div>
    </FadeIn>
  );
};

export const AIShowcase = () => (
  <section id="ai-section" className="space-y-6">
    <FadeIn direction="up">
      <div className="flex items-center gap-3">
        <span className="w-9 h-9 rounded-xl bg-[#ff6b1a]/10 border border-[#ff6b1a]/25 flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-[#ff6b1a]" />
        </span>
        <div>
          <span className="text-xs font-mono font-bold tracking-widest text-[#ff6b1a] uppercase">AI-ASSISTED DEVELOPMENT</span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">AI <span className="text-gradient">Toolkit</span></h2>
        </div>
      </div>
    </FadeIn>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {TOOLS.map((t, i) => <ToolCard key={t.name} tool={t} index={i} />)}
    </div>
  </section>
);
export default AIShowcase;
