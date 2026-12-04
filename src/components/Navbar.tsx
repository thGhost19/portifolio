import { motion } from 'framer-motion';
import { MessageCircle, Moon, Sun } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';
import { SPRING_LAYOUT } from '../lib/motion';
import type { Theme } from '../hooks/useTheme';

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({
  activeSection,
  onNavigate,
  theme,
  onToggleTheme,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-200/80 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-15 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('hero')}
          className="group flex items-center gap-2.5 text-left transition-transform active:scale-[0.97]"
        >
          <span className="relative h-8 w-8 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 dark:border-white/15 dark:bg-zinc-900">
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              className="h-full w-full object-cover object-top"
            />
          </span>
          <span className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              {PROFILE.name}
            </span>
            <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
              {PROFILE.role}
            </span>
          </span>
        </button>

        {/* Desktop Nav with Emil-style layoutId shared indicator */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-1 rounded-full border border-zinc-200 bg-zinc-100/70 p-1 md:flex dark:border-white/10 dark:bg-white/[0.03]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] ${
                  isActive
                    ? 'text-zinc-950 dark:text-zinc-50'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={SPRING_LAYOUT}
                    className="absolute inset-0 -z-10 rounded-full border border-zinc-200/90 bg-white shadow-xs dark:border-white/15 dark:bg-zinc-800/90"
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-all hover:bg-zinc-100 hover:text-zinc-950 active:scale-[0.95] dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-zinc-950 px-3 text-xs font-medium text-white transition-all hover:bg-zinc-800 active:scale-[0.97] sm:px-3.5 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
          >
            <MessageCircle className="h-3.5 w-3.5 text-emerald-400 dark:text-emerald-600" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
