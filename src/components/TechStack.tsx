import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TECH_STACK, type TechCategory } from '../data/portfolio';
import {
  EASE_OUT_EXPO,
  SPRING_LAYOUT,
  SPRING_SNAPPY,
  VIEWPORT_CONFIG,
} from '../lib/motion';

export function TechStack() {
  const [activeTab, setActiveTab] = useState<TechCategory['id']>('frontend');
  const currentCategory =
    TECH_STACK.find((category) => category.id === activeTab) ?? TECH_STACK[0];

  return (
    <section
      id="stack"
      className="border-b border-zinc-200 py-20 sm:py-28 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="max-w-xl"
          >
            <p className="font-mono text-xs font-medium tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
              04 / Stack Técnica
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
              Ferramentas escolhidas por confiabilidade e velocidade.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              Ecossistema enxuto e maduro para ir da prototipação ao deploy escalável em produção.
            </p>
          </motion.div>

          {/* Category Switcher with layoutId */}
          <div
            role="tablist"
            aria-label="Categorias da stack técnica"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-xl border border-zinc-200 bg-zinc-100/70 p-1 lg:self-auto dark:border-white/10 dark:bg-white/[0.03]"
          >
            {TECH_STACK.map((category) => {
              const active = category.id === activeTab;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(category.id)}
                  className={`relative rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] ${
                    active
                      ? 'text-zinc-950 dark:text-white'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="stack-tab-pill"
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

        {/* Active Stack Grid */}
        <div className="mt-10 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-zinc-900/40">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentCategory.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={SPRING_SNAPPY}
            >
              <div className="flex flex-col justify-between gap-2 border-b border-zinc-100 pb-5 sm:flex-row sm:items-center dark:border-white/[0.07]">
                <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                  {currentCategory.label}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {currentCategory.description}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {currentCategory.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-4 py-3.5 transition-colors hover:border-zinc-300 hover:bg-white dark:border-white/10 dark:bg-zinc-950/60 dark:hover:border-white/20 dark:hover:bg-zinc-900"
                  >
                    <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {item.name}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                      {item.role}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
