import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { BRAND, buildWhatsAppUrl } from '../../data/brand';
import { gsap } from '../../lib/motion';
import { ArrowDownIcon, ArrowRightIcon } from '../ui/BrandIcons';

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-hero-item]',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, ease: 'power3.out', stagger: 0.1 }
      );
      gsap.to('[data-hero-bg]', {
        yPercent: 5,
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
      <picture className="pointer-events-none absolute inset-0 z-0 block h-full w-full">
        <source media="(min-width: 768px)" srcSet="./images/hero-dark-desktop.jpg" />
        <img
          data-hero-bg
          src="./images/hero-dark-mobile.jpg"
          alt="Uniforme empresarial Ello: polo grafite com friso vermelho sutil na gola e nos punhos"
          className="h-[108%] w-full object-cover object-top md:object-center"
          loading="eager"
        />
      </picture>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#0d0c0c] via-[#0d0c0c]/60 to-transparent md:bg-[linear-gradient(to_right,#0d0c0c_0%,#0d0c0c_47%,rgba(13,12,12,0.55)_56%,transparent_72%)]"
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
              className="btn-press inline-flex items-center gap-3 bg-[var(--accent-action)] px-7 py-4 text-sm font-bold uppercase tracking-[0.04em] text-white no-underline hover:bg-[var(--accent-action-hover)]"
            >
              <span>Solicitar orçamento</span>
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="site-container relative z-10 mt-10 hidden items-center justify-between md:absolute md:inset-x-0 md:bottom-7 md:mt-0 md:flex">
        <Link
          to="/#linhas"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.08em] text-[var(--ink-light)]/75 no-underline transition-colors hover:text-white"
        >
          <ArrowDownIcon className="h-3.5 w-3.5" />
          <span>Role para ver</span>
        </Link>
      </div>
    </section>
  );
}
