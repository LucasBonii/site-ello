import { useEffect, useRef, useState } from 'react';
import { FAQ_ITEMS } from '../../data/brand';
import { gsap } from '../../lib/motion';
import { PlusIcon } from '../ui/BrandIcons';

export function FaqSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);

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

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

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
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const buttonId = `${item.id}-trigger`;
              const panelId = `${item.id}-panel`;

              return (
                <div
                  key={item.id}
                  data-faq-item
                  className="border-b border-[var(--line-light)]"
                >
                  <h3 className="m-0">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-6 border-0 bg-transparent py-5 text-left text-base font-semibold text-[var(--ink-dark)] transition-colors duration-200 hover:text-[var(--accent-action)]"
                    >
                      <span>{item.question}</span>
                      <span
                        aria-hidden="true"
                        className={`flex h-7 w-7 shrink-0 items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
                          isOpen
                            ? 'rotate-45 text-[var(--accent-action)]'
                            : 'rotate-0 text-[var(--ink-dark)]'
                        }`}
                      >
                        <PlusIcon className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p
                        className={`m-0 max-w-[62ch] pb-6 text-[0.95rem] leading-[1.65] text-[var(--ink-dark-muted)] transition-transform duration-400 ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
                          isOpen ? 'translate-y-0' : '-translate-y-2'
                        }`}
                      >
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
