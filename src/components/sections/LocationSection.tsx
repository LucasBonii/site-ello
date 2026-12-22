import { useEffect, useRef, useState } from 'react';
import { BRAND, buildWhatsAppUrl } from '../../data/brand';
import { gsap } from '../../lib/motion';
import { ArrowUpRightIcon, MapPinIcon } from '../ui/BrandIcons';

export function LocationSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [darkMap, setDarkMap] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-location-left]',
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
        '[data-location-map]',
        { y: 24, opacity: 0 },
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
      id="localizacao"
      className="relative z-30 scroll-mt-[var(--header-height)] bg-[#141313] py-20 text-[var(--ink-light)] md:py-28"
    >
      <div className="site-container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
        {/* Coluna de informações */}
        <div data-location-left className="flex flex-col justify-between lg:col-span-5">
          <div>
            <h2 className="font-display m-0 text-[clamp(2.4rem,4.5vw,3.9rem)] uppercase leading-[1.18] text-white">
              Onde encontrar a Ello
            </h2>

            <p className="m-0 mt-4 max-w-[44ch] text-base leading-[1.65] text-[var(--ink-light-muted)]">
              Nossa confecção própria e atendimento presencial ficam no centro de{' '}
              {BRAND.city}/{BRAND.state}. Venha conhecer tecidos, acabamentos e consultar estoque
              de uniformes escolares à pronta entrega.
            </p>

            <dl className="m-0 mt-8 border-t border-[var(--line-dark)]">
              <div className="grid grid-cols-1 gap-1 border-b border-[var(--line-dark)] py-4 sm:grid-cols-12 sm:gap-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ink-light-muted)] sm:col-span-4">
                  Endereço
                </dt>
                <dd className="m-0 text-sm leading-[1.55] text-white sm:col-span-8">
                  {BRAND.streetAddress}
                  <br />
                  <span className="text-[var(--ink-light-muted)]">
                    {BRAND.neighborhood} · {BRAND.city}/{BRAND.state} · CEP {BRAND.postalCode}
                  </span>
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-1 border-b border-[var(--line-dark)] py-4 sm:grid-cols-12 sm:gap-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ink-light-muted)] sm:col-span-4">
                  Atendimento
                </dt>
                <dd className="m-0 text-sm leading-[1.55] text-[var(--ink-light-muted)] sm:col-span-8">
                  Empresarial sob encomenda · Escolares à pronta entrega
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={BRAND.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex items-center gap-2 bg-[var(--accent-action)] px-6 py-4 text-sm font-bold uppercase tracking-[0.04em] text-white no-underline hover:bg-[var(--accent-action-hover)]"
            >
              <span>Traçar rota no Google Maps</span>
              <ArrowUpRightIcon className="h-4 w-4 shrink-0" />
            </a>

            <a
              href={buildWhatsAppUrl(
                'Olá, Ello Uniformes! Gostaria de confirmar o melhor horário para uma visita na loja em Chopinzinho.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="link-clean text-sm text-[var(--ink-light)]/85 hover:text-white"
            >
              <span>Confirmar visita no WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Coluna do mapa */}
        <div
          data-location-map
          className="relative flex flex-col border border-[var(--line-dark)] bg-[#0d0c0c] p-2.5 sm:p-3.5 lg:col-span-7"
        >
          {/* Barra superior limpa */}
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-1 py-1 sm:mb-3">
            <span className="inline-flex items-center gap-1.5 text-xs text-[var(--ink-light-muted)]">
              <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
              <span>{BRAND.streetAddress} · {BRAND.neighborhood}</span>
            </span>

            <button
              type="button"
              onClick={() => setDarkMap((prev) => !prev)}
              aria-pressed={!darkMap}
              className="btn-press cursor-pointer border border-[var(--line-dark)] bg-[#141313] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--ink-light)] hover:border-white/35 hover:text-white"
            >
              {darkMap ? 'Mapa original' : 'Mapa escuro'}
            </button>
          </div>

          {/* Iframe do Google Maps */}
          <div className="relative min-h-[340px] flex-1 overflow-hidden border border-[var(--line-dark)] bg-[#141313] sm:min-h-[400px] lg:min-h-[450px]">
            <iframe
              title={`Mapa da localização da ${BRAND.name} em ${BRAND.city}/${BRAND.state}`}
              src={BRAND.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className={`block h-full w-full min-h-[340px] border-0 transition-[filter] duration-300 sm:min-h-[400px] lg:min-h-[450px] ${
                darkMap
                  ? '[filter:grayscale(100%)_invert(92%)_contrast(94%)_brightness(95%)_hue-rotate(180deg)]'
                  : ''
              }`}
            />
          </div>

          {/* Rodapé do mapa */}
          <div className="mt-2.5 flex items-center justify-end px-1 pt-1 text-xs sm:mt-3">
            <a
              href={BRAND.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-white no-underline transition-colors hover:text-[var(--accent)]"
            >
              <span>Abrir no Maps</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
