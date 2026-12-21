import { useEffect, useRef } from 'react';
import { PROCESS_STEPS } from '../../data/brand';
import { gsap } from '../../lib/motion';

export function ProcessStorySection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-process-heading]',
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
        '[data-process-step]',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: 'top 82%', once: true },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="processo"
      className="surface-light relative z-30 scroll-mt-[var(--header-height)] bg-[var(--bg-white)] py-20 text-[var(--ink-dark)] md:py-24"
    >
      <div className="site-container">
        <h2
          data-process-heading
          className="font-display m-0 mb-12 text-[clamp(2.4rem,4.6vw,3.9rem)] uppercase leading-[1.18] text-[var(--ink-dark)]"
        >
          Da conversa à entrega
        </h2>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <div key={step.index} data-process-step>
              <h3 className="m-0 text-xl font-bold text-[var(--ink-dark)]">{step.title}</h3>
              <p className="m-0 mt-2.5 text-[0.95rem] leading-[1.6] text-[var(--ink-dark-muted)]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
