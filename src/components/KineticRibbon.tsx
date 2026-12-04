import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { KINETIC_TOKENS } from '../data/portfolio';

export function KineticRibbon() {
  const ribbonRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ribbonRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.25,
  });

  const xRowOne = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['4%', '-14%'],
  );
  const xRowTwo = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['-14%', '4%'],
  );

  const repeated = [...KINETIC_TOKENS, ...KINETIC_TOKENS];

  return (
    <div
      ref={ribbonRef}
      aria-hidden="true"
      className="relative overflow-hidden border-b border-zinc-200 bg-zinc-50/80 py-4 select-none dark:border-white/10 dark:bg-zinc-950"
    >
      {/* Left & Right edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-zinc-50 to-transparent sm:w-24 dark:from-zinc-950" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-zinc-50 to-transparent sm:w-24 dark:from-zinc-950" />

      <div className="flex flex-col gap-2.5">
        <motion.div
          style={{ x: xRowOne }}
          className="flex w-max items-center gap-3 will-change-transform"
        >
          {repeated.map((token, index) => (
            <span
              key={`r1-${token}-${index}`}
              className="inline-flex items-center gap-3 font-mono text-[11px] font-medium tracking-[0.14em] text-zinc-600 dark:text-zinc-400"
            >
              <span>{token}</span>
              <span className="h-1 w-1 rounded-full bg-emerald-500/70" />
            </span>
          ))}
        </motion.div>

        <motion.div
          style={{ x: xRowTwo }}
          className="flex w-max items-center gap-3 will-change-transform"
        >
          {[...repeated].reverse().map((token, index) => (
            <span
              key={`r2-${token}-${index}`}
              className="inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.14em] text-zinc-400 dark:text-zinc-600"
            >
              <span>{token}</span>
              <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
