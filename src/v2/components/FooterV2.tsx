import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  CONTACT_CHANNELS_V2,
  PROFILE_V2,
  type ContactChannelV2,
} from '../data/portfolioV2';

interface FooterV2Props {
  isContactCopied: boolean;
  onCopyContact: () => void;
}

const CHANNEL_ICONS: Record<ContactChannelV2['id'], typeof Github> = {
  whatsapp: MessageCircle,
  linkedin: Linkedin,
  phone: Phone,
  github: Github,
};

export function FooterV2({ isContactCopied, onCopyContact }: FooterV2Props) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-50/70 pt-16 pb-28 sm:pt-20 md:pb-20 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-medium tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
              Contato Direto
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
              Vamos elevar o nível digital da sua empresa.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Pronto para elevar o nível digital da sua empresa? Me chame no WhatsApp
              para conversar sobre o seu projeto e receber uma proposta personalizada.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={PROFILE_V2.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 text-sm font-medium text-white transition-all hover:bg-zinc-800 active:scale-[0.97] dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400 dark:text-emerald-600" />
                <span>Chamar no WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onCopyContact}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 font-mono text-xs font-medium text-zinc-800 transition-all hover:border-zinc-300 active:scale-[0.97] dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-white/20"
              >
                {isContactCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Número copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{PROFILE_V2.phoneDisplay}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-6">
            {CONTACT_CHANNELS_V2.map((channel) => {
              const Icon = CHANNEL_ICONS[channel.id];
              const isCopyPhone = channel.id === 'phone';

              if (isCopyPhone) {
                return (
                  <button
                    key={channel.id}
                    type="button"
                    onClick={onCopyContact}
                    className="group flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3.5 text-left transition-all hover:border-zinc-300 active:scale-[0.98] dark:border-white/10 dark:bg-zinc-900/50 dark:hover:border-white/20"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                      <div>
                        <p className="text-sm font-medium text-zinc-950 dark:text-zinc-100">
                          {channel.label}
                        </p>
                        <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                          {channel.handle}
                        </p>
                      </div>
                    </div>
                    <Copy className="h-3.5 w-3.5 text-zinc-400 transition-colors group-hover:text-zinc-900 dark:group-hover:text-zinc-100" />
                  </button>
                );
              }

              return (
                <a
                  key={channel.id}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3.5 transition-all hover:border-zinc-300 active:scale-[0.98] dark:border-white/10 dark:bg-zinc-900/50 dark:hover:border-white/20"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                    <div>
                      <p className="text-sm font-medium text-zinc-950 dark:text-zinc-100">
                        {channel.label}
                      </p>
                      <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                        {channel.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-900 dark:group-hover:text-zinc-100" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-zinc-200 pt-6 font-mono text-xs text-zinc-500 sm:flex-row sm:items-center dark:border-white/10 dark:text-zinc-500">
          <p>
            © {currentYear} {PROFILE_V2.name}. Todos os direitos reservados.
          </p>
          <p>Sites de Alto Padrão · Caxias do Sul &amp; Brasil</p>
        </div>
      </div>
    </footer>
  );
}
