import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { UNIFORM_LINES } from '../../data/brand';
import { gsap } from '../../lib/motion';

export function UniformLinesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-lines-heading]',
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
        '[data-line-card]',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          ease: 'power3.out',
          stagger: 0.09,
          scrollTrigger: { trigger: el, start: 'top 82%', once: true },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="linhas"
      className="relative z-10 scroll-mt-[var(--header-height)] bg-[#0d0c0c] py-20 text-[var(--ink-light)] md:py-24 lg:sticky lg:top-0"
    >
      <div className="site-container">
        <div
          data-lines-heading
          className="mb-10 md:mb-12"
        >
          <h2 className="font-display m-0 text-[clamp(2.4rem,4.8vw,3.9rem)] uppercase leading-[1.18] text-white">
            Nossas linhas
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {UNIFORM_LINES.map((line) => (
            <article key={line.slug} data-line-card className="group flex flex-col">
              <Link
                to={`/linhas/${line.slug}`}
                className="relative block aspect-[3/4] w-full overflow-hidden bg-[var(--bg-dark-surface)]"
              >
                <img
                  src={line.image}
                  alt={line.imageAlt}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  loading="lazy"
                />
              </Link>

              <div className="mt-4 flex items-center justify-between gap-3">
                <h3 className="m-0 text-lg font-bold text-white">
                  <Link
                    to={`/linhas/${line.slug}`}
                    className="text-inherit no-underline transition-colors group-hover:text-[var(--accent)]"
                  >
                    {line.shortTitle}
                  </Link>
                </h3>
                <span className="text-xs font-medium tracking-[0.06em] tabular-nums text-[var(--ink-light-muted)] transition-colors group-hover:text-[var(--accent)]">
                  {line.index}
                </span>
              </div>
              <p className="m-0 mt-1.5 text-sm leading-[1.5] text-[var(--ink-light-muted)]">
                {line.subtitle}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
