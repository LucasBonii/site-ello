import { useEffect, useRef } from 'react';
import { BRAND, buildWhatsAppUrl } from '../../data/brand';
import { gsap } from '../../lib/motion';
import { WhatsAppComposer } from '../ui/WhatsAppComposer';
import { PhoneIcon } from '../ui/BrandIcons';

export function ConversionCtaSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-cta-left]',
        { x: -24, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.78,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        }
      );
      gsap.fromTo(
        '[data-cta-right]',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.82,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 82%', once: true },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="orcamento"
      className="surface-light relative z-30 scroll-mt-[var(--header-height)] bg-[var(--bg-white)] py-20 text-[var(--ink-dark)] md:py-28"
    >
      <div className="site-container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
        <div data-cta-left className="lg:col-span-5">
          <h2 className="font-display m-0 text-[clamp(2.5rem,4.6vw,4.1rem)] uppercase leading-[1.18] text-[var(--ink-dark)]">
            Peça seu orçamento pelo WhatsApp
          </h2>
          <p className="m-0 mt-4 max-w-[40ch] text-base leading-[1.6] text-[var(--ink-dark-muted)]">
            Monte a mensagem ao lado e fale direto com nosso atendimento em {BRAND.city}/
            {BRAND.state}.
          </p>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="link-clean mt-7 text-sm text-[var(--ink-dark)] hover:text-[var(--accent-action)]"
          >
            <PhoneIcon className="h-4 w-4" />
            <span>{BRAND.whatsappDisplay}</span>
          </a>
        </div>

        <div data-cta-right className="lg:col-span-7">
          <WhatsAppComposer />
        </div>
      </div>
    </section>
  );
}
