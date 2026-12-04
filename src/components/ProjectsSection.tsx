import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  Github,
  Monitor,
  Smartphone,
} from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import { useMediaQuery } from '../hooks/useMediaQuery';
import {
  EASE_OUT_EXPO,
  SPRING_LAYOUT,
  SPRING_SNAPPY,
  VIEWPORT_CONFIG,
} from '../lib/motion';
import { SpotlightCard } from './SpotlightCard';

function FeaturedProjectShowcase({ project }: { project: ProjectItem }) {
  const isMobileScreen = useMediaQuery('(max-width: 767px)');
  const prefersReducedMotion = useReducedMotion();
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>(() =>
    isMobileScreen ? 'mobile' : 'desktop',
  );
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'center center'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
  });
  const cardScale = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [0.97, 1],
  );

  useEffect(() => {
    setViewport(isMobileScreen ? 'mobile' : 'desktop');
  }, [isMobileScreen]);

  return (
    <motion.div
      ref={cardRef}
      style={{ scale: cardScale }}
      className="will-change-transform"
    >
      <SpotlightCard>
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Case Study Details */}
          <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-5 lg:border-r lg:border-zinc-200 dark:lg:border-white/10">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Destaque Principal
                </span>
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {project.year}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl dark:text-zinc-50">
                {project.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                {project.client}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {project.summary}
              </p>

              <div className="mt-5 space-y-3 border-t border-zinc-100 pt-5 text-xs leading-relaxed dark:border-white/[0.07]">
                <div>
                  <span className="font-mono font-semibold text-zinc-900 uppercase dark:text-zinc-200">
                    Desafio:{' '}
                  </span>
                  <span className="text-zinc-600 dark:text-zinc-400">
                    {project.challenge}
                  </span>
                </div>
                <div>
                  <span className="font-mono font-semibold text-zinc-900 uppercase dark:text-zinc-200">
                    Solução:{' '}
                  </span>
                  <span className="text-zinc-600 dark:text-zinc-400">
                    {project.solution}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-zinc-100 pt-6 dark:border-white/[0.07]">
              <div className="grid grid-cols-3 gap-3">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-mono text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                      {metric.value}
                    </p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 text-sm font-medium text-white transition-all hover:bg-zinc-800 active:scale-[0.97] dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
                  >
                    <span>Visitar Site ao Vivo</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ver código-fonte de ${project.title} no GitHub`}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 text-sm font-medium text-zinc-900 transition-all hover:border-zinc-300 hover:bg-zinc-50 active:scale-[0.97] dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-white/20"
                  >
                    <Github className="h-4 w-4" />
                    <span>Código</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right: Interactive Live Browser / Mobile Mockup */}
          <div className="flex flex-col bg-zinc-50/80 p-4 sm:p-6 lg:col-span-7 dark:bg-zinc-950/70">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                <span className="hidden items-center gap-1.5 sm:flex">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                </span>
                <span className="max-w-[180px] truncate rounded-md border border-zinc-200 bg-white px-2.5 py-0.5 text-[11px] text-zinc-600 sm:ml-1 sm:max-w-xs dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300">
                  {project.liveUrl
                    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
                    : project.slug}
                </span>
              </div>

              {/* Viewport Toggle (Desktop vs Mobile-First) */}
              <div className="flex items-center gap-1 rounded-lg border border-zinc-200 bg-white p-1 dark:border-white/10 dark:bg-zinc-900">
                {(
                  [
                    { id: 'desktop', label: 'Desktop', icon: Monitor },
                    { id: 'mobile', label: 'Mobile', icon: Smartphone },
                  ] as const
                ).map(({ id, label, icon: Icon }) => {
                  const active = viewport === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setViewport(id)}
                      className={`relative inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors active:scale-[0.96] ${
                        active
                          ? 'text-zinc-950 dark:text-white'
                          : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId={`preview-device-${project.id}`}
                          transition={SPRING_LAYOUT}
                          className="absolute inset-0 rounded-md bg-zinc-100 dark:bg-white/10"
                        />
                      )}
                      <Icon className="relative z-10 h-3.5 w-3.5" />
                      <span className="relative z-10">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Preview Stage */}
            <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100/80 p-3 sm:p-4 dark:border-white/10 dark:bg-zinc-900/60">
              <motion.div
                layout
                transition={SPRING_SNAPPY}
                className={`relative overflow-hidden border border-zinc-300/80 bg-white shadow-xl dark:border-white/15 dark:bg-zinc-950 ${
                  viewport === 'desktop'
                    ? 'h-[360px] w-full rounded-xl sm:h-[420px]'
                    : 'h-[430px] w-[264px] rounded-[26px] ring-4 ring-zinc-900/10 sm:w-[292px] dark:ring-white/10'
                }`}
              >
                {!iframeLoaded && (
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-zinc-950/90 p-6 text-center">
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/20 border-t-white" />
                    <p className="font-mono text-xs text-zinc-300">
                      Carregando preview ao vivo...
                    </p>
                  </div>
                )}

                {project.liveUrl && (
                  <iframe
                    title={`Preview ao vivo — ${project.title}`}
                    src={project.liveUrl}
                    loading="lazy"
                    onLoad={() => setIframeLoaded(true)}
                    className="h-full w-full border-0 bg-white"
                  />
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir ${project.title} em nova aba`}
                    className="absolute right-3 bottom-3 z-20 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-zinc-950/85 px-2.5 py-1.5 font-mono text-[11px] font-medium text-white backdrop-blur-md transition-all hover:bg-zinc-900 active:scale-[0.96]"
                  >
                    <ExternalLink className="h-3 w-3" />
                    Abrir
                  </a>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

function SecondaryProjectCard({ project }: { project: ProjectItem }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      whileHover={{ y: -3 }}
      transition={SPRING_SNAPPY}
      className="h-full"
    >
      <SpotlightCard className="h-full">
        <div className="flex h-full flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                <FolderGit2 className="h-3 w-3" />
                {project.status === 'slot' ? 'Arquitetura / Case Slot' : 'Em Produção'}
              </span>
              <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                {project.year}
              </span>
            </div>

            <h3 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              {project.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {project.client}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {project.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-white/[0.07]">
            <div className="flex gap-4">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <p className="font-mono text-xs font-semibold text-zinc-950 dark:text-zinc-100">
                    {metric.value}
                  </p>
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs font-medium text-zinc-900 hover:underline dark:text-zinc-100"
              >
                Ver projeto
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                data/projects.ts
              </span>
            )}
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');

  const filteredProjects =
    selectedCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const secondaryProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="border-b border-zinc-200 py-18 sm:py-26 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="max-w-xl"
          >
            <p className="font-mono text-xs font-medium tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
              02 / Case Studies &amp; Sistemas
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
              Projetos em destaque.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              Produtos reais construídos com foco em clareza, velocidade e manutenibilidade.
              Estrutura modular pronta para expansão via{' '}
              <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs dark:bg-white/10">
                src/data/projects.ts
              </code>
              .
            </p>
          </motion.div>

          {/* Category Filter Tabs with layoutId */}
          <div
            role="tablist"
            aria-label="Filtrar projetos por categoria"
            className="flex w-full items-center gap-1 overflow-x-auto rounded-xl border border-zinc-200 bg-zinc-100/70 p-1 sm:w-auto dark:border-white/10 dark:bg-white/[0.03]"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`relative shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] ${
                    active
                      ? 'text-zinc-950 dark:text-white'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={SPRING_LAYOUT}
                      className="absolute inset-0 rounded-lg border border-zinc-200/80 bg-white shadow-2xs dark:border-white/15 dark:bg-zinc-800"
                    />
                  )}
                  <span className="relative z-10">{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 space-y-6 sm:mt-10">
          {featuredProjects.map((project) => (
            <FeaturedProjectShowcase key={project.id} project={project} />
          ))}

          <AnimatePresence mode="popLayout">
            {secondaryProjects.length > 0 && (
              <motion.div
                layout
                className="grid grid-cols-1 gap-5 md:grid-cols-2"
              >
                {secondaryProjects.map((project) => (
                  <SecondaryProjectCard key={project.id} project={project} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
