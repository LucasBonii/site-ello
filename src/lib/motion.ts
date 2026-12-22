import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;

/**
 * Inicializa Lenis com rolagem macia e cinematográfica sincronizada ao GSAP ScrollTrigger.
 */
export function initSmoothScroll(): Lenis | null {
  if (typeof window === 'undefined') return null;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  if (activeLenis) return activeLenis;

  const lenis = new Lenis({
    lerp: 0.065,
    smoothWheel: true,
    wheelMultiplier: 0.88,
    touchMultiplier: 1.0,
  });

  lenis.on('scroll', ScrollTrigger.update);

  tickerCallback = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  activeLenis = lenis;
  return lenis;
}

export function destroySmoothScroll(): void {
  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
  }
  if (activeLenis) {
    activeLenis.destroy();
    activeLenis = null;
  }
}

export function scrollToTopImmediate(): void {
  if (activeLenis) {
    activeLenis.scrollTo(0, { immediate: true });
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

export function scrollToTopSmooth(): void {
  if (activeLenis) {
    activeLenis.scrollTo(0, { duration: 1.0 });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

export function scrollToElementById(id: string): boolean {
  if (typeof document === 'undefined') return false;
  const target = document.getElementById(id);
  if (!target) return false;

  if (activeLenis) {
    activeLenis.scrollTo(target, { offset: 0, duration: 0.9 });
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  return true;
}

export function stopSmoothScroll(): void {
  activeLenis?.stop();
}

export function startSmoothScroll(): void {
  activeLenis?.start();
}

export function refreshScrollTrigger(): void {
  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });
}

export { gsap, ScrollTrigger };
