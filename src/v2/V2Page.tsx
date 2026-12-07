import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { MobileDock } from '../components/MobileDock';
import { ScrollProgress } from '../components/ScrollProgress';
import { Toast, type ToastMessage } from '../components/Toast';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';
import { useTheme } from '../hooks/useTheme';
import { DifferentialsSectionV2 } from './components/DifferentialsSectionV2';
import { ExpertiseBentoV2 } from './components/ExpertiseBentoV2';
import { FooterV2 } from './components/FooterV2';
import { HeroV2 } from './components/HeroV2';
import { KineticRibbonV2 } from './components/KineticRibbonV2';
import { NavbarV2 } from './components/NavbarV2';
import { ParallaxLabV2 } from './components/ParallaxLabV2';
import { ProjectsSectionV2 } from './components/ProjectsSectionV2';
import { NAV_ITEMS_V2, PROFILE_V2 } from './data/portfolioV2';

export function V2Page() {
  const { theme, toggleTheme } = useTheme();
  const { copiedText, copy } = useCopyToClipboard(2600);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.title =
      'Érick Vinicius — Sites de Alto Padrão, Presença Digital & Automação';
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS_V2.map((item) =>
      document.getElementById(item.id),
    ).filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -56% 0px',
        threshold: [0.1, 0.3, 0.6],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((id: string) => {
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const handleCopyContact = useCallback(async () => {
    const ok = await copy(PROFILE_V2.phoneDisplay);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }

    setToast({
      id: Date.now(),
      title: ok
        ? 'WhatsApp copiado para a área de transferência'
        : 'Número para contato',
      description: PROFILE_V2.phoneDisplay,
    });

    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 3200);
  }, [copy]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const isContactCopied = copiedText === PROFILE_V2.phoneDisplay;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-zinc-950 transition-colors duration-200 dark:bg-zinc-950 dark:text-zinc-50">
        <ScrollProgress />

        <NavbarV2
          activeSection={activeSection}
          onNavigate={handleNavigate}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main>
          <HeroV2
            isContactCopied={isContactCopied}
            onCopyContact={handleCopyContact}
          />
          <KineticRibbonV2 />
          <ExpertiseBentoV2 />
          <ProjectsSectionV2 />
          <ParallaxLabV2 />
          <DifferentialsSectionV2 />
        </main>

        <FooterV2
          isContactCopied={isContactCopied}
          onCopyContact={handleCopyContact}
        />

        <MobileDock
          activeSection={activeSection}
          onNavigate={handleNavigate}
        />
        <Toast toast={toast} onDismiss={dismissToast} />
      </div>
    </MotionConfig>
  );
}
