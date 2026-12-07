import { motion } from 'framer-motion';
import {
  Briefcase,
  Cpu,
  Home,
  Layers,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { PROFILE_V2 } from '../v2/data/portfolioV2';
import { SPRING_LAYOUT } from '../lib/motion';

interface MobileDockProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

const DOCK_ITEMS = [
  { id: 'hero', label: 'Início', icon: Home },
  { id: 'expertise', label: 'Serviços', icon: Layers },
  { id: 'projects', label: 'Projetos', icon: Briefcase },
  { id: 'lab', label: 'Visual', icon: Sparkles },
  { id: 'stack', label: 'Extras', icon: Cpu },
] as const;

export function MobileDock({ activeSection, onNavigate }: MobileDockProps) {
  return (
    <div className="pointer-events-none fixed right-3 bottom-3 left-3 z-40 flex justify-center md:hidden">
      <nav
        aria-label="Navegação rápida mobile"
        className="pointer-events-auto flex w-full max-w-[390px] items-center justify-between gap-1 rounded-2xl border border-zinc-200/90 bg-white/88 p-1.5 shadow-2xl shadow-black/12 backdrop-blur-xl dark:border-white/15 dark:bg-zinc-900/88 dark:shadow-black/60"
      >
        {DOCK_ITEMS.map(({ id, label, icon: Icon }) => {
          const active = activeSection === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              aria-label={label}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-2 text-[10px] font-medium transition-colors active:scale-[0.94] ${
                active
                  ? 'text-zinc-950 dark:text-white'
                  : 'text-zinc-500 dark:text-zinc-400'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="mobile-dock-pill"
                  transition={SPRING_LAYOUT}
                  className="absolute inset-0 -z-10 rounded-xl border border-zinc-200/80 bg-zinc-100 dark:border-white/15 dark:bg-white/12"
                />
              )}
              <Icon className="h-4 w-4" strokeWidth={active ? 2.1 : 1.75} />
              <span>{label}</span>
            </button>
          );
        })}

        <div className="mx-0.5 h-7 w-px bg-zinc-200 dark:bg-white/10" />

        <a
          href={PROFILE_V2.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar no WhatsApp"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-zinc-950 shadow-sm shadow-emerald-500/25 transition-transform active:scale-[0.92]"
        >
          <MessageCircle className="h-4.5 w-4.5" strokeWidth={2.2} />
        </a>
      </nav>
    </div>
  );
}
