import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Gauge,
  Layers3,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { EASE_OUT_EXPO, VIEWPORT_CONFIG } from '../../lib/motion';

export function ParallaxLabV2() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');
  const [depthPercent, setDepthPercent] = useState(0);

  const amplitude = prefersReducedMotion ? 0 : isMobile ? 0.55 : 1;

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 28,
    mass: 0.25,
  });

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    setDepthPercent(Math.round(latest * 100));
  });

  const yBackdrop = useTransform(
    smoothProgress,
    [0, 1],
    [40 * amplitude, -40 * amplitude],
  );
  const yLeftPlane = useTransform(
    smoothProgress,
    [0, 1],
    [90 * amplitude, -90 * amplitude],
  );
  const xLeftPlane = useTransform(
    smoothProgress,
    [0, 1],
    [-18 * amplitude, 12 * amplitude],
  );

  const yCenterPlane = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    [36 * amplitude, 0, -36 * amplitude],
  );
  const rotateXCenter = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    [10 * amplitude, 0, -8 * amplitude],
  );
  const scaleCenter = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    [1 - 0.06 * amplitude, 1.02, 1 - 0.04 * amplitude],
  );

  const yRightPlane = useTransform(
    smoothProgress,
    [0, 1],
    [130 * amplitude, -130 * amplitude],
  );
  const xRightPlane = useTransform(
    smoothProgress,
    [0, 1],
    [18 * amplitude, -12 * amplitude],
  );

  const yCounterCard = useTransform(
    smoothProgress,
    [0, 1],
    [-60 * amplitude, 60 * amplitude],
  );

  const yMobileCard1 = useTransform(
    smoothProgress,
    [0, 1],
    [28 * amplitude, -42 * amplitude],
  );
  const yMobileCard2 = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    [48 * amplitude, 0, -28 * amplitude],
  );
  const yMobileCard3 = useTransform(
    smoothProgress,
    [0, 1],
    [76 * amplitude, -14 * amplitude],
  );

  return (
    <section
      id="lab"
      className="relative border-b border-zinc-200 pt-18 pb-16 sm:pt-26 sm:pb-24 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs font-medium tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
              03 / Experiência Visual
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
              Cada detalhe desenhado para encantar e converter.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              Role pela seção abaixo e sinta o padrão de acabamento aplicado nos projetos:
              profundidade visual fluida, carregamento instantâneo e jornada pensada para o
              seu cliente agir sem hesitar.
            </p>
          </motion.div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-zinc-200 bg-white px-3 py-1.5 font-mono text-[11px] text-zinc-600 sm:self-auto dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300">
            <Layers3 className="h-3.5 w-3.5 text-emerald-500" />
            <span>
              {prefersReducedMotion
                ? 'Modo Estático Ativo'
                : `EXPERIÊNCIA INTERATIVA · ${String(depthPercent).padStart(2, '0')}%`}
            </span>
          </div>
        </div>
      </div>

      {/* Sticky Scroll Runway */}
      <div
        ref={runwayRef}
        className={`relative mx-auto mt-10 max-w-6xl px-4 sm:px-6 lg:px-8 ${
          prefersReducedMotion ? 'min-h-0' : 'min-h-[125vh] md:min-h-[155vh]'
        }`}
      >
        <div className="sticky top-20 overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50 px-4 py-6 shadow-xl shadow-black/[0.04] sm:px-8 sm:py-10 dark:border-white/10 dark:bg-zinc-950 dark:shadow-black/50">
          <motion.div
            style={{ y: yBackdrop }}
            aria-hidden="true"
            className="bg-hairline-grid pointer-events-none absolute -inset-16 opacity-80 will-change-transform"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-400/[0.08]"
          />

          {/* Top Progress Bar */}
          <div className="relative z-20 mx-auto mb-6 flex max-w-4xl items-center justify-between gap-3 rounded-xl border border-zinc-200/80 bg-white/85 px-3.5 py-2 backdrop-blur-md sm:mb-10 sm:px-4 sm:py-2.5 dark:border-white/10 dark:bg-zinc-900/80">
            <span className="font-mono text-[10px] text-zinc-500 sm:text-[11px] dark:text-zinc-400">
              PADRÃO DE QUALIDADE
            </span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
              <motion.div
                style={{ scaleX: smoothProgress }}
                className="h-full origin-left rounded-full bg-gradient-to-r from-zinc-700 via-zinc-950 to-emerald-500 dark:from-zinc-400 dark:via-white dark:to-emerald-400"
              />
            </div>
            <span className="font-mono text-[10px] font-semibold text-zinc-900 sm:text-[11px] dark:text-zinc-100">
              {String(depthPercent).padStart(2, '0')}%
            </span>
          </div>

          {/* Mobile 3-Layer Depth Stack (< md) */}
          <div
            style={{ perspective: 1000 }}
            className="relative z-10 mx-auto flex max-w-md flex-col gap-3.5 md:hidden"
          >
            <motion.div
              style={{ y: yMobileCard1 }}
              className="rounded-2xl border border-zinc-200 bg-white/95 p-4 shadow-md backdrop-blur-md will-change-transform dark:border-white/10 dark:bg-zinc-900/90"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-950 dark:text-zinc-50">
                  <Gauge className="h-3.5 w-3.5 text-emerald-500" />
                  Velocidade de Carregamento
                </span>
                <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                  Abertura &lt; 1s
                </span>
              </div>
              <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                Seu cliente abre o site no computador ou no celular sem espera e sem travamentos.
              </p>
            </motion.div>

            <motion.div
              style={{
                y: yMobileCard2,
                rotateX: rotateXCenter,
                scale: scaleCenter,
              }}
              className="rounded-2xl border border-zinc-300 bg-zinc-950 p-5 text-white shadow-2xl will-change-transform dark:border-white/20 dark:bg-zinc-900"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-md border border-white/15 bg-white/10 px-2 py-0.5 font-mono text-[10px] text-zinc-200">
                  EXPERIÊNCIA DO USUÁRIO
                </span>
                <Sparkles className="h-4 w-4 text-emerald-400" />
              </div>
              <h3 className="mt-3 text-base font-semibold tracking-tight">
                Confiança imediata do primeiro clique ao WhatsApp
              </h3>
              <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[10px]">
                <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-center">
                  <p className="font-semibold text-white">98+</p>
                  <p className="text-zinc-400">Google</p>
                </div>
                <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-center">
                  <p className="font-semibold text-emerald-400">100%</p>
                  <p className="text-zinc-400">Responsivo</p>
                </div>
                <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-center">
                  <p className="font-semibold text-white">24/7</p>
                  <p className="text-zinc-400">Online</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              style={{ y: yMobileCard3 }}
              className="rounded-2xl border border-zinc-200 bg-white/95 p-4 shadow-md backdrop-blur-md will-change-transform dark:border-white/15 dark:bg-zinc-900/95"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-950 dark:text-zinc-50">
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-500" />
                  Automação Inteligente
                </span>
                <span className="font-mono text-[10px] text-zinc-400">
                  Resposta rápida
                </span>
              </div>
              <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                Triagem automática no WhatsApp para não perder nenhum orçamento.
              </p>
            </motion.div>
          </div>

          {/* Desktop 3D Multi-Plane Spatial Stage (md+) */}
          <div
            style={{ perspective: 1200 }}
            className="relative z-10 mx-auto hidden max-w-5xl grid-cols-12 items-center gap-5 py-6 md:grid"
          >
            {/* Left Column: Speed & Google Visibility */}
            <motion.div
              style={{ y: yLeftPlane, x: xLeftPlane }}
              className="col-span-4 space-y-5 will-change-transform"
            >
              <div className="rounded-2xl border border-zinc-200 bg-white/95 p-5 shadow-lg shadow-black/[0.03] backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/90 dark:shadow-black/30">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-800 dark:border-white/10 dark:bg-zinc-800 dark:text-zinc-200">
                    <Gauge className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-[10px] text-zinc-400">
                    VELOCIDADE
                  </span>
                </div>
                <h3 className="mt-4 text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                  Velocidade de Carregamento
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  Páginas leves que abrem em menos de 1 segundo em qualquer tela e reduzem a
                  desistência de visitantes.
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 font-mono text-[11px] dark:border-white/[0.07]">
                  <span className="text-zinc-500">Nota Google</span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    98 / 100
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-white/90 p-4 backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/80">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-zinc-600 dark:text-zinc-300">
                    <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
                    Crescimento de Contatos
                  </span>
                  <span className="text-zinc-400">Conversão</span>
                </div>
                <div className="mt-3 flex items-end gap-1.5">
                  {[38, 52, 46, 70, 64, 88, 76, 94, 84, 96].map((height, idx) => (
                    <span
                      key={idx}
                      style={{ height: `${Math.round(height * 0.36)}px` }}
                      className="flex-1 rounded-xs bg-zinc-900/15 dark:bg-white/20"
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Center Focal Card: User Experience */}
            <motion.div
              style={{
                y: yCenterPlane,
                rotateX: rotateXCenter,
                scale: scaleCenter,
              }}
              className="col-span-4 will-change-transform"
            >
              <div className="relative overflow-hidden rounded-2xl border border-zinc-300 bg-zinc-950 p-6 text-white shadow-2xl shadow-black/20 dark:border-white/20 dark:bg-zinc-900 dark:shadow-black/70">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-emerald-400/15 blur-2xl"
                />
                <div className="flex items-center justify-between">
                  <span className="rounded-md border border-white/15 bg-white/10 px-2 py-0.5 font-mono text-[10px] text-zinc-200">
                    EXPERIÊNCIA DO USUÁRIO
                  </span>
                  <Sparkles className="h-4 w-4 text-emerald-400" />
                </div>

                <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">
                  Design Boutique que Gera Confiança Imediata
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                  Leitura limpa, hierarquia elegante e botões estratégicos que guiam o
                  visitante naturalmente até o agendamento.
                </p>

                <div className="mt-6 space-y-2.5 font-mono text-[11px]">
                  {[
                    { k: 'Primeira Impressão', v: 'Alto Padrão' },
                    { k: 'Desktop & Mobile', v: '100% Adaptado' },
                    { k: 'Canal Direto', v: 'WhatsApp 1-Clique' },
                  ].map((row) => (
                    <div
                      key={row.k}
                      className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2"
                    >
                      <span className="text-zinc-400">{row.k}</span>
                      <span className="font-medium text-white">{row.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Column: Intelligent Automation & Security */}
            <div className="col-span-4 space-y-5">
              <motion.div
                style={{ y: yRightPlane, x: xRightPlane }}
                className="rounded-2xl border border-zinc-200 bg-white/95 p-5 shadow-xl shadow-black/[0.05] backdrop-blur-md will-change-transform dark:border-white/15 dark:bg-zinc-900/95 dark:shadow-black/40"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-800 dark:border-white/10 dark:bg-zinc-800 dark:text-zinc-200">
                    <MessageCircle className="h-4 w-4 text-emerald-500" />
                  </span>
                  <span className="font-mono text-[10px] text-zinc-400">
                    AUTOMAÇÃO IA
                  </span>
                </div>
                <h3 className="mt-4 text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                  Automação Inteligente
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  Respostas imediatas, triagem de interessados e envio organizado para sua
                  equipe sem perder nenhum contato.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2 border-t border-zinc-100 pt-3 font-mono text-[11px] dark:border-white/[0.07]">
                  <div>
                    <p className="text-zinc-400">Atendimento</p>
                    <p className="font-semibold text-zinc-950 dark:text-zinc-100">
                      24h / 7 dias
                    </p>
                  </div>
                  <div>
                    <p className="text-zinc-400">Operação</p>
                    <p className="font-semibold text-emerald-600 dark:text-emerald-400">
                      -70% manual
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                style={{ y: yCounterCard }}
                className="rounded-2xl border border-zinc-200 bg-white/90 p-4 backdrop-blur-md will-change-transform dark:border-white/10 dark:bg-zinc-900/85"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-zinc-800 dark:text-zinc-200">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                    Segurança &amp; Estabilidade
                  </span>
                  <span className="font-mono text-[10px] text-zinc-400">
                    GARANTIA
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center font-mono">
                  {[
                    { label: 'SSL', value: 'Ativo' },
                    { label: 'Online', value: '99.9%' },
                    { label: 'SEO', value: 'Pronto' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-lg border border-zinc-200/80 bg-zinc-50 py-2 dark:border-white/10 dark:bg-zinc-950/70"
                    >
                      <p className="text-xs font-semibold text-zinc-950 dark:text-zinc-100">
                        {item.value}
                      </p>
                      <p className="text-[10px] text-zinc-500">{item.label}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
