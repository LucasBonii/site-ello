import { ReactNode, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import {
  destroySmoothScroll,
  initSmoothScroll,
  refreshScrollTrigger,
  scrollToElementById,
  scrollToTopImmediate,
} from '../../lib/motion';

interface SiteLayoutProps {
  children: ReactNode;
}

export function SiteLayout({ children }: SiteLayoutProps) {
  const { pathname, hash } = useLocation();
  const [transitionKey, setTransitionKey] = useState(0);

  useEffect(() => {
    initSmoothScroll();
    return () => {
      destroySmoothScroll();
    };
  }, []);

  useEffect(() => {
    setTransitionKey((k) => k + 1);

    if (hash) {
      const targetId = hash.replace('#', '');
      const timer = window.setTimeout(() => {
        if (scrollToElementById(targetId)) {
          refreshScrollTrigger();
        }
      }, 80);
      return () => window.clearTimeout(timer);
    }
    scrollToTopImmediate();
    const timer = window.setTimeout(refreshScrollTrigger, 120);
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  const handleSkipToContent = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const main = document.getElementById('main-content');
    if (main) {
      main.focus({ preventScroll: true });
      main.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[var(--bg-dark)] text-[var(--ink-light)]">
      <a href="#main-content" onClick={handleSkipToContent} className="skip-link">
        Pular para o conteúdo principal
      </a>

      {/* Barra sutil de transição ao trocar de página */}
      <div
        key={`bar-${transitionKey}`}
        aria-hidden="true"
        className="route-progress-bar pointer-events-none fixed inset-x-0 top-0 z-[100] h-[2px] bg-[var(--accent)]"
      />

      <Header />

      <main
        id="main-content"
        tabIndex={-1}
        key={pathname}
        className="page-transition-enter relative z-10 outline-none"
      >
        {children}
      </main>

      <Footer />
    </div>
  );
}
