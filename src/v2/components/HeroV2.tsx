import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowDownRight,
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { PROFILE_V2 } from '../data/portfolioV2';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { EASE_OUT_EXPO } from '../../lib/motion';

interface HeroV2Props {
  isContactCopied: boolean;
  onCopyContact: () => void;
}

export function HeroV2({ isContactCopied, onCopyContact }: HeroV2Props) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');
  const amplitude = prefersReducedMotion ? 0 : isMobile ? 0.35 : 1;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.25,
  });

  const yPortrait = useTransform(smoothScroll, [0, 1], [0, 44 * amplitude]);
  const scaleImage = useTransform(smoothScroll, [0, 1], [1, 1 + 0.08 * amplitude]);
  const yBadgeTop = useTransform(smoothScroll, [0, 1], [0, -34 * amplitude]);
  const yBadgeBottom = useTransform(smoothScroll, [0, 1], [0, 28 * amplitude]);
  const yGrid = useTransform(smoothScroll, [0, 1], [0, 60 * amplitude]);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative overflow-hidden border-b border-zinc-200 dark:border-white/10"
    >
      {/* Parallax architectural background grid + ambient glow */}
      <motion.div
        style={{ y: yGrid }}
        aria-hidden="true"
        className="bg-hairline-grid pointer-events-none absolute -inset-y-12 inset-x-0 opacity-75 will-change-transform [mask-image:radial-gradient(ellipse_at_top,black_42%,transparent_85%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-400/[0.07]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 sm:pt-16 sm:pb-22 lg:px-8 lg:pt-22 lg:pb-26">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: B2B Value Proposition & CTAs */}
          <div className="lg:col-span-8">
            {/* Mobile Compact Identity Card */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
              className="mb-6 flex items-center justify-between gap-3 rounded-2xl border border-zinc-200/90 bg-white/85 p-2.5 backdrop-blur-md lg:hidden dark:border-white/10 dark:bg-zinc-900/75"
            >
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-zinc-200 dark:border-white/15">
                  <img
                    src={PROFILE_V2.avatarUrl}
                    alt={PROFILE_V2.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                    {PROFILE_V2.name}
                  </p>
                  <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    {PROFILE_V2.location}
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                DISPONÍVEL
              </span>
            </motion.div>

            {/* Desktop Status Row */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="mb-6 hidden flex-wrap items-center gap-3 lg:flex"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/90 px-3 py-1 text-xs font-medium text-zinc-700 shadow-2xs backdrop-blur-xs dark:border-white/10 dark:bg-zinc-900/80 dark:text-zinc-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {PROFILE_V2.status}
              </span>

              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                <MapPin className="h-3.5 w-3.5" />
                {PROFILE_V2.location}
              </span>
            </motion.div>

            {/* Eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: EASE_OUT_EXPO }}
              className="font-mono text-[11px] font-medium tracking-[0.14em] text-zinc-500 uppercase sm:text-xs dark:text-zinc-400"
            >
              {PROFILE_V2.eyebrow}
            </motion.p>

            {/* Kinetic Line-Masked Headline */}
            <h1 className="mt-3 max-w-3xl text-[2rem] leading-[1.08] font-semibold tracking-[-0.035em] text-zinc-950 sm:text-5xl lg:text-[3.5rem] dark:text-zinc-50">
              {PROFILE_V2.headlineLines.map((line, index) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    initial={{ y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.58,
                      delay: 0.08 + index * 0.08,
                      ease: EASE_OUT_EXPO,
                    }}
                    className={`block ${
                      index === 2
                        ? 'bg-gradient-to-r from-zinc-950 via-zinc-700 to-emerald-600 bg-clip-text text-transparent dark:from-white dark:via-zinc-200 dark:to-emerald-400'
                        : ''
                    }`}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Supporting Copy */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: EASE_OUT_EXPO }}
              className="mt-5 max-w-2xl text-[15px] leading-relaxed text-zinc-600 sm:mt-6 sm:text-lg dark:text-zinc-400"
            >
              {PROFILE_V2.summary}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36, ease: EASE_OUT_EXPO }}
              className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <a
                href={PROFILE_V2.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-xl bg-zinc-950 px-5 text-sm font-medium text-white shadow-sm transition-all hover:bg-zinc-800 active:scale-[0.97] sm:h-11 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400 dark:text-emerald-600" />
                <span>Chamar no WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={scrollToProjects}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-900 transition-all hover:border-zinc-300 hover:bg-zinc-50 active:scale-[0.97] sm:h-11 dark:border-white/10 dark:bg-zinc-900/70 dark:text-zinc-100 dark:hover:border-white/20 dark:hover:bg-zinc-900"
              >
                <span>Ver Projetos Reais</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={onCopyContact}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-dashed border-zinc-300 px-3.5 font-mono text-xs text-zinc-600 transition-all hover:border-zinc-400 hover:text-zinc-950 active:scale-[0.97] dark:border-white/15 dark:text-zinc-400 dark:hover:border-white/30 dark:hover:text-zinc-100"
              >
                {isContactCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Número copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{PROFILE_V2.phoneDisplay}</span>
                  </>
                )}
              </button>
            </motion.div>
          </div>

          {/* Right Column: Scroll-Parallax Portrait Stage (Desktop) */}
          <motion.div
            style={{ y: yPortrait }}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.18, ease: EASE_OUT_EXPO }}
            className="relative mx-auto hidden w-full max-w-sm will-change-transform lg:col-span-4 lg:block lg:max-w-none"
          >
            {/* Floating Badge Top-Left */}
            <motion.div
              style={{ y: yBadgeTop }}
              className="pointer-events-none absolute -top-4 -left-5 z-20 flex items-center gap-2 rounded-xl border border-zinc-200 bg-white/95 px-3 py-2 shadow-lg shadow-black/5 backdrop-blur-md will-change-transform dark:border-white/15 dark:bg-zinc-900/90 dark:shadow-black/40"
            >
              <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
              <span className="font-mono text-[11px] font-medium text-zinc-900 dark:text-zinc-100">
                Sites &amp; Automação IA
              </span>
            </motion.div>

            <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 p-2 shadow-xl shadow-black/5 dark:border-white/10 dark:bg-zinc-900/60 dark:shadow-black/50">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-zinc-900">
                <motion.img
                  style={{ scale: scaleImage }}
                  src={PROFILE_V2.avatarUrl}
                  alt={`Retrato de ${PROFILE_V2.name}`}
                  loading="eager"
                  className="h-full w-full object-cover object-top will-change-transform"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-zinc-950/90 via-zinc-950/40 to-transparent"
                />
                <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2 rounded-lg border border-white/15 bg-zinc-950/75 px-3 py-2 backdrop-blur-md">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white">
                      {PROFILE_V2.name}
                    </p>
                    <p className="truncate font-mono text-[10px] text-zinc-300">
                      {PROFILE_V2.photoSubtitle}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-md border border-emerald-400/25 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
                    ONLINE
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Badge Bottom-Right */}
            <motion.div
              style={{ y: yBadgeBottom }}
              className="pointer-events-none absolute -right-4 -bottom-4 z-20 rounded-xl border border-zinc-200 bg-white/95 px-3 py-2 font-mono text-[11px] shadow-lg shadow-black/5 backdrop-blur-md will-change-transform dark:border-white/15 dark:bg-zinc-900/90 dark:shadow-black/40"
            >
              <span className="text-zinc-500 dark:text-zinc-400">FOCO </span>
              <span className="font-semibold text-zinc-950 dark:text-white">
                Alta Conversão
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* 4 Business-Benefit Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.42, ease: EASE_OUT_EXPO }}
          className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 sm:mt-14 sm:grid-cols-4 dark:border-white/10 dark:bg-white/10"
        >
          {PROFILE_V2.highlights.map((item) => (
            <div
              key={item.value}
              className="flex flex-col items-center justify-center bg-white px-4 py-4 text-center sm:px-5 sm:py-5 dark:bg-zinc-950"
            >
              <p className="font-mono text-sm font-semibold text-zinc-950 sm:text-base dark:text-zinc-50">
                {item.value}
              </p>
              <p className="mt-1 text-[11px] text-zinc-500 sm:text-xs dark:text-zinc-400">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
