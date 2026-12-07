import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ExpertiseBento } from './components/ExpertiseBento';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { KineticRibbon } from './components/KineticRibbon';
import { MobileDock } from './components/MobileDock';
import { Navbar } from './components/Navbar';
import { ParallaxLab } from './components/ParallaxLab';
import { ProjectsSection } from './components/ProjectsSection';
import { ScrollProgress } from './components/ScrollProgress';
import { TechStack } from './components/TechStack';
import { Toast, type ToastMessage } from './components/Toast';
import { NAV_ITEMS, PROFILE } from './data/portfolio';
import { useCopyToClipboard } from './hooks/useCopyToClipboard';
import { useTheme } from './hooks/useTheme';
import { V2Page } from './v2/V2Page';

function isV2Route(): boolean {
  if (typeof window === 'undefined') return false;
  const normalizedPath = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  const normalizedHash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  return normalizedPath === '/v2' || normalizedHash === 'v2';
}

function HomePage() {
  const { theme, toggleTheme } = useTheme();
  const { copiedText, copy } = useCopyToClipboard(2600);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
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
    const ok = await copy(PROFILE.phoneDisplay);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }

    setToast({
      id: Date.now(),
      title: ok ? 'WhatsApp copiado para a área de transferência' : 'Número para contato',
      description: PROFILE.phoneDisplay,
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

  const isContactCopied = copiedText === PROFILE.phoneDisplay;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-zinc-950 transition-colors duration-200 dark:bg-zinc-950 dark:text-zinc-50">
        <ScrollProgress />

        <Navbar
          activeSection={activeSection}
          onNavigate={handleNavigate}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main>
          <Hero
            isContactCopied={isContactCopied}
            onCopyContact={handleCopyContact}
          />
          <KineticRibbon />
          <ExpertiseBento />
          <ProjectsSection />
          <ParallaxLab />
          <TechStack />
        </main>

        <Footer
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

export function App() {
  const [showV2, setShowV2] = useState<boolean>(isV2Route);

  useEffect(() => {
    const handleLocationChange = () => {
      setShowV2(isV2Route());
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  return showV2 ? <V2Page /> : <HomePage />;
}

export default App;
