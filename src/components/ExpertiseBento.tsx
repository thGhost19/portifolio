import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Bot,
  Cloud,
  Layers,
  Play,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react';
import { EXPERTISE_PILLARS, type ExpertisePillar } from '../data/portfolio';
import { useMediaQuery } from '../hooks/useMediaQuery';
import {
  EASE_OUT_EXPO,
  SPRING_LAYOUT,
  SPRING_SNAPPY,
  VIEWPORT_CONFIG,
} from '../lib/motion';
import { SpotlightCard } from './SpotlightCard';

const UI_MODES = ['Tokens', 'Motion', 'A11y'] as const;
type UiMode = (typeof UI_MODES)[number];

const UI_MODE_DETAILS: Record<UiMode, { spec: string; metric: string }> = {
  Tokens: { spec: 'border: 1px solid rgba(255,255,255,0.1)', metric: 'Grid 8pt' },
  Motion: { spec: 'spring(stiffness: 460, damping: 32)', metric: '60fps GPU' },
  A11y: { spec: 'prefers-reduced-motion + WCAG AA', metric: '100% Keyboard' },
};

function FullStackMicroDemo() {
  const [mode, setMode] = useState<UiMode>('Motion');

  return (
    <div className="mt-6 rounded-xl border border-zinc-200 bg-zinc-50/90 p-3.5 dark:border-white/10 dark:bg-zinc-950/80">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
          UI Spec Preview
        </span>
        <div className="flex items-center gap-0.5 rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-white/10 dark:bg-zinc-900">
          {UI_MODES.map((item) => {
            const active = mode === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setMode(item)}
                className={`relative rounded-md px-2 py-1 font-mono text-[10px] font-medium transition-colors active:scale-[0.96] ${
                  active
                    ? 'text-zinc-950 dark:text-white'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="bento-ui-mode"
                    transition={SPRING_LAYOUT}
                    className="absolute inset-0 -z-0 rounded-md bg-zinc-100 dark:bg-white/10"
                  />
                )}
                <span className="relative z-10">{item}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        key={mode}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={SPRING_SNAPPY}
        className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-zinc-200/80 bg-white px-3 py-2 font-mono text-[11px] dark:border-white/10 dark:bg-zinc-900/70"
      >
        <span className="truncate text-zinc-700 dark:text-zinc-300">
          {UI_MODE_DETAILS[mode].spec}
        </span>
        <span className="shrink-0 rounded bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
          {UI_MODE_DETAILS[mode].metric}
        </span>
      </motion.div>
    </div>
  );
}

function CloudTopologyMicroDemo() {
  const nodes = [
    { name: 'CloudFront', status: 'Edge · 12ms' },
    { name: 'ECS Fargate', status: 'Auto-Scale' },
    { name: 'RDS + SQS', status: 'Multi-AZ' },
  ];

  return (
    <div className="mt-6 rounded-xl border border-zinc-200 bg-zinc-50/90 p-3.5 dark:border-white/10 dark:bg-zinc-950/80">
      <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
        <span>AWS · us-east-1</span>
        <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
          Healthy
        </span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {nodes.map((node, index) => (
          <motion.div
            key={node.name}
            initial={{ opacity: 0.85 }}
            whileInView={{ opacity: 1 }}
            whileHover={{ y: -2 }}
            transition={{ ...SPRING_SNAPPY, delay: index * 0.04 }}
            className="rounded-lg border border-zinc-200/80 bg-white p-2 text-center transition-colors hover:border-emerald-500/40 dark:border-white/10 dark:bg-zinc-900/70"
          >
            <p className="truncate font-mono text-[10px] font-semibold text-zinc-900 dark:text-zinc-100">
              {node.name}
            </p>
            <p className="mt-0.5 font-mono text-[9px] text-zinc-500 dark:text-zinc-400">
              {node.status}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function AiPipelineMicroDemo() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const steps = [
    { label: 'Webhook', icon: Terminal, time: '14ms' },
    { label: 'LLM Agent', icon: Sparkles, time: '310ms' },
    { label: 'Action API', icon: Workflow, time: '96ms' },
  ];

  const runSimulation = () => {
    setActiveStep(0);
    window.setTimeout(() => setActiveStep(1), 320);
    window.setTimeout(() => setActiveStep(2), 720);
  };

  return (
    <div className="mt-6 rounded-xl border border-zinc-200 bg-zinc-50/90 p-3.5 dark:border-white/10 dark:bg-zinc-950/80">
      <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
        <span>Autonomous Pipeline</span>
        <button
          type="button"
          onClick={runSimulation}
          className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-2 py-0.5 text-[10px] font-medium text-zinc-800 transition-all hover:border-zinc-300 active:scale-[0.95] dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200"
        >
          <Play className="h-2.5 w-2.5 fill-current" />
          Simular
        </button>
      </div>
      <div className="mt-3 flex items-center justify-between gap-1.5">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isCurrent = activeStep === idx;
          return (
            <div key={step.label} className="flex flex-1 items-center gap-1.5">
              <motion.div
                animate={{
                  scale: isCurrent ? 1.03 : 1,
                  borderColor: isCurrent
                    ? 'rgba(16, 185, 129, 0.55)'
                    : 'rgba(161, 161, 170, 0.2)',
                }}
                transition={SPRING_SNAPPY}
                className="flex flex-1 flex-col items-center rounded-lg border bg-white px-2 py-2 dark:bg-zinc-900/70"
              >
                <Icon
                  className={`h-3.5 w-3.5 ${
                    isCurrent
                      ? 'text-emerald-500'
                      : 'text-zinc-700 dark:text-zinc-300'
                  }`}
                />
                <span className="mt-1 font-mono text-[9px] font-medium text-zinc-700 dark:text-zinc-300">
                  {step.label}
                </span>
                <span className="font-mono text-[8px] text-zinc-400">
                  {step.time}
                </span>
              </motion.div>
              {idx < steps.length - 1 && (
                <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-600">
                  →
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const PILLAR_ICONS = {
  fullstack: Layers,
  cloud: Cloud,
  ai: Bot,
} as const;

function PillarCardContent({
  pillar,
  isWide = false,
}: {
  pillar: ExpertisePillar;
  isWide?: boolean;
}) {
  const Icon = PILLAR_ICONS[pillar.id];

  return (
    <div
      className={`flex h-full flex-col justify-between p-5 sm:p-7 ${
        isWide ? 'grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center' : ''
      }`}
    >
      <div className={isWide ? 'lg:col-span-7' : ''}>
        <div className="flex items-center justify-between gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-100">
            <Icon className="h-5 w-5" strokeWidth={1.75} />
          </div>
          <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
            {pillar.index} · {pillar.subtitle}
          </span>
        </div>

        <h3 className="mt-5 text-lg font-semibold tracking-tight text-zinc-950 sm:text-xl dark:text-zinc-50">
          {pillar.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {pillar.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {pillar.capabilities.map((cap) => (
            <li
              key={cap}
              className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300"
            >
              {cap}
            </li>
          ))}
        </ul>
      </div>

      <div className={isWide ? 'lg:col-span-5' : ''}>
        {pillar.id === 'fullstack' && <FullStackMicroDemo />}
        {pillar.id === 'cloud' && <CloudTopologyMicroDemo />}
        {pillar.id === 'ai' && <AiPipelineMicroDemo />}

        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-zinc-100 pt-4 dark:border-white/[0.07]">
          {pillar.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="font-mono text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                {metric.value}
              </p>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ExpertiseBento() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mobilePillar, setMobilePillar] = useState<ExpertisePillar['id']>('fullstack');
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useMediaQuery('(max-width: 1023px)');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
  });

  const yLeftCol = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion || isMobile ? [0, 0] : [18, -18],
  );
  const yRightCol = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion || isMobile ? [0, 0] : [-18, 18],
  );

  const activeMobilePillar =
    EXPERTISE_PILLARS.find((p) => p.id === mobilePillar) ?? EXPERTISE_PILLARS[0];

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="border-b border-zinc-200 py-18 sm:py-26 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
            01 / Pilares de Expertise
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
            Da arquitetura de interface à escala em produção.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            Três disciplinas integradas para entregar software rápido, resiliente e
            mensurável — sem handoffs quebrados entre design, backend e infraestrutura.
          </p>
        </motion.div>

        {/* Mobile Native Segmented Pillar Explorer (< lg) */}
        <div className="mt-8 lg:hidden">
          <div
            role="tablist"
            aria-label="Pilares de expertise"
            className="grid grid-cols-3 gap-1 rounded-xl border border-zinc-200 bg-zinc-100/80 p-1 dark:border-white/10 dark:bg-white/[0.03]"
          >
            {EXPERTISE_PILLARS.map((pillar) => {
              const active = pillar.id === mobilePillar;
              const shortLabel =
                pillar.id === 'fullstack'
                  ? 'Full-Stack'
                  : pillar.id === 'cloud'
                    ? 'Cloud AWS'
                    : 'IA & Auto';
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMobilePillar(pillar.id)}
                  className={`relative rounded-lg px-2 py-2.5 font-mono text-[11px] font-medium transition-colors active:scale-[0.97] ${
                    active
                      ? 'text-zinc-950 dark:text-white'
                      : 'text-zinc-500 dark:text-zinc-400'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="mobile-expertise-tab"
                      transition={SPRING_LAYOUT}
                      className="absolute inset-0 rounded-lg border border-zinc-200 bg-white shadow-2xs dark:border-white/15 dark:bg-zinc-800"
                    />
                  )}
                  <span className="relative z-10">{shortLabel}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMobilePillar.id}
                initial={{ opacity: 0, y: 10, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.99 }}
                transition={SPRING_SNAPPY}
              >
                <SpotlightCard>
                  <PillarCardContent pillar={activeMobilePillar} />
                </SpotlightCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Desktop Parallax Bento Grid (lg+) */}
        <div className="mt-12 hidden grid-cols-12 gap-5 lg:grid">
          <motion.div style={{ y: yLeftCol }} className="col-span-6 will-change-transform">
            <SpotlightCard className="h-full">
              <PillarCardContent pillar={EXPERTISE_PILLARS[0]} />
            </SpotlightCard>
          </motion.div>

          <motion.div style={{ y: yRightCol }} className="col-span-6 will-change-transform">
            <SpotlightCard className="h-full">
              <PillarCardContent pillar={EXPERTISE_PILLARS[1]} />
            </SpotlightCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            className="col-span-12"
          >
            <SpotlightCard>
              <PillarCardContent pillar={EXPERTISE_PILLARS[2]} isWide />
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
