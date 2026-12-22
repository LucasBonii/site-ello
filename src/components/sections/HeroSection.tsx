import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { BRAND, buildWhatsAppUrl } from '../../data/brand';
import { gsap, scrollToElementById } from '../../lib/motion';

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-hero-item]',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.72, ease: 'power3.out', stagger: 0.08, clearProps: 'opacity,transform' }
      );
      gsap.to('[data-hero-bg]', {
        yPercent: -4,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative z-10 flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#0d0c0c] pb-10 pt-[var(--header-height)] md:justify-center md:pb-14"
    >
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <img
          data-hero-bg
          src="./images/hero-ello-1920.webp"
          srcSet="./images/hero-ello-1920.webp 1920w, ./images/hero-ello-3840.webp 3840w"
          sizes="(max-width: 767px) 178vh, 100vw"
          width={3840}
          height={2160}
          alt="Modelo vestindo camisa polo grafite em piquet estruturado em cenário arquitetônico de concreto escuro"
          className="h-[106%] w-full object-cover object-[68%_top] md:object-[center_top]"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#0d0c0c] via-[#0d0c0c]/55 to-[#0d0c0c]/15 md:bg-[linear-gradient(to_right,rgba(13,12,12,0.62)_0%,rgba(13,12,12,0.28)_38%,rgba(13,12,12,0.06)_58%,transparent_76%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-32 bg-gradient-to-t from-[#0d0c0c] to-transparent"
      />

      <div className="site-container relative z-10 flex flex-col justify-end md:justify-center">
        <div className="max-w-[620px]">
          <h1
            data-hero-item
            className="font-display m-0 text-[clamp(3.1rem,8vw,6.2rem)] uppercase leading-[1.18] tracking-[0.005em] text-white"
          >
            Feitos para
            <br />
            vestir a sua
            <br />
            marca<span className="text-[var(--accent)]">.</span>
          </h1>

          <p
            data-hero-item
            className="m-0 mt-5 max-w-[40ch] text-base leading-[1.55] text-[var(--ink-light)]/85 md:text-lg"
          >
            Uniformes empresariais e escolares confeccionados em {BRAND.city}/{BRAND.state} há{' '}
            {BRAND.years} anos.
          </p>

          <div data-hero-item className="mt-7 flex flex-wrap items-center gap-5">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex items-center justify-center bg-[var(--accent-action)] px-7 py-4 text-sm font-bold uppercase tracking-[0.04em] text-white no-underline hover:bg-[var(--accent-action-hover)]"
            >
              <span>Solicitar orçamento</span>
            </a>
          </div>
        </div>
      </div>

      <div className="site-container relative z-10 mt-10 hidden items-center justify-between md:absolute md:inset-x-0 md:bottom-7 md:mt-0 md:flex">
        <Link
          to="/#linhas"
          onClick={() => {
            window.setTimeout(() => scrollToElementById('linhas'), 20);
          }}
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.08em] text-[var(--ink-light)]/75 no-underline transition-colors hover:text-white"
        >
          <span aria-hidden="true" className="block h-4 w-px bg-current opacity-70" />
          <span>Role para ver</span>
        </Link>
      </div>
    </section>
  );
}
