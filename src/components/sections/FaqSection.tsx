import { useEffect, useRef } from 'react';
import { FAQ_ITEMS } from '../../data/brand';
import { gsap } from '../../lib/motion';
import { PlusIcon } from '../ui/BrandIcons';

export function FaqSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-faq-heading]',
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
        '[data-faq-item]',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 82%', once: true },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="duvidas"
      className="surface-light relative z-30 scroll-mt-[var(--header-height)] bg-[var(--bg-light)] py-20 text-[var(--ink-dark)] md:py-24"
    >
      <div className="site-container grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2
            data-faq-heading
            className="font-display m-0 text-[clamp(2.3rem,4vw,3.5rem)] uppercase leading-[1.18] text-[var(--ink-dark)]"
          >
            Perguntas frequentes
          </h2>
        </div>

        <div className="lg:col-span-8">
          <div className="border-t border-[var(--line-light)]">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.id}
                data-faq-item
                className="group border-b border-[var(--line-light)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-base font-semibold text-[var(--ink-dark)] transition-colors hover:text-[var(--accent-action)] [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="faq-icon flex h-7 w-7 shrink-0 items-center justify-center text-[var(--ink-dark)]"
                  >
                    <PlusIcon className="h-4 w-4" />
                  </span>
                </summary>
                <p className="m-0 max-w-[62ch] pb-6 text-[0.95rem] leading-[1.65] text-[var(--ink-dark-muted)]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
