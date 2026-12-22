import { useEffect, useRef, useState } from 'react';
import { ANATOMY_CALLOUTS, MACRO_DETAILS, buildWhatsAppUrl } from '../../data/brand';
import { gsap } from '../../lib/motion';
import { SectionStitchSeam } from '../stitch/SectionStitchSeam';

interface PoloHotspot {
  id: string;
  title: string;
  description: string;
  x: number;
  y: number;
  zoomImage: string;
  zoomPosition: string;
  isMacro: boolean;
  align: 'left' | 'right';
}

const HOTSPOTS: PoloHotspot[] = [
  {
    id: 'gola',
    title: 'Gola & Friso Vermelho',
    description: 'Ribana estruturada que mantém a forma após lavagens.',
    x: 41,
    y: 23,
    zoomImage: './images/anatomy-polo-dark.jpg',
    zoomPosition: '41% 22%',
    isMacro: false,
    align: 'right',
  },
  {
    id: 'bordado',
    title: 'Área de Bordado',
    description: 'Alta densidade de pontos sem repuxar o tecido.',
    x: 59,
    y: 35,
    zoomImage: './images/macro-embroidery.jpg',
    zoomPosition: '50% 50%',
    isMacro: true,
    align: 'left',
  },
  {
    id: 'malha',
    title: 'Malha Piquet',
    description: 'Trama respirável e encorpada para uso contínuo.',
    x: 39,
    y: 56,
    zoomImage: './images/macro-piquet.jpg',
    zoomPosition: '50% 50%',
    isMacro: true,
    align: 'right',
  },
  {
    id: 'costura',
    title: 'Barra Galoneira',
    description: 'Pesponto duplo que acompanha o movimento sem abrir.',
    x: 57,
    y: 83,
    zoomImage: './images/macro-coverstitch.jpg',
    zoomPosition: '50% 50%',
    isMacro: true,
    align: 'left',
  },
];

export function GarmentAnatomySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);

  const activeId = pinnedId ?? hoveredId;
  const activeSpot = HOTSPOTS.find((s) => s.id === activeId) ?? null;

  useEffect(() => {
    if (!pinnedId) return;
    const onPointerDown = (e: PointerEvent) => {
      if (stageRef.current && !stageRef.current.contains(e.target as Node)) {
        setPinnedId(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPinnedId(null);
        setHoveredId(null);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [pinnedId]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-quality-header]',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        }
      );
      gsap.fromTo(
        '[data-spec-left]',
        { x: -24, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.78,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: 'top 78%', once: true },
        }
      );
      gsap.fromTo(
        '[data-spec-right]',
        { x: 24, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.78,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: 'top 78%', once: true },
        }
      );
      gsap.fromTo(
        '[data-polo-stage]',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 80%', once: true },
        }
      );
      gsap.fromTo(
        '[data-macro-card]',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: '[data-macro-grid]', start: 'top 86%', once: true },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const leftItems = ANATOMY_CALLOUTS.filter((c) => c.align === 'left');
  const rightItems = ANATOMY_CALLOUTS.filter((c) => c.align === 'right');

  return (
    <section
      ref={sectionRef}
      id="qualidade"
      className="relative z-20 scroll-mt-[var(--header-height)] bg-[#141313] py-16 text-[var(--ink-light)] shadow-[0_-28px_70px_rgba(0,0,0,0.85)] md:py-22 lg:py-24"
    >
      {/* Costura galoneira sticky exclusiva desta seção */}
      <SectionStitchSeam containerRef={sectionRef} />

      <div className="site-container relative z-10 pl-9 md:pl-14 lg:pl-16">
        <div
          data-quality-header
          className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end md:mb-8"
        >
          <h2 className="font-display m-0 max-w-[18ch] text-[clamp(2.4rem,4.6vw,3.9rem)] uppercase leading-[1.18] text-white">
            Qualidade que se vê de perto
          </h2>
          <a
            href={buildWhatsAppUrl(
              'Olá, Ello Uniformes! Gostaria de saber mais sobre tecidos, bordado e opções de acabamento.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="link-clean self-start text-sm text-[var(--ink-light)]/85 hover:text-white sm:self-auto"
          >
            <span>Consultar tecidos</span>
          </a>
        </div>

        {/* Layout simétrico limpo: 2 specs à esquerda + Polo com pontos/tooltips + 2 specs à direita */}
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="order-2 flex flex-col gap-9 md:col-span-1 lg:order-1 lg:col-span-3">
            {leftItems.map((item) => (
              <div key={item.id} data-spec-left>
                <h3 className="m-0 text-lg font-bold text-white">{item.title}</h3>
                <p className="m-0 mt-2 text-sm leading-[1.6] text-[var(--ink-light-muted)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="order-1 md:col-span-2 lg:order-2 lg:col-span-6">
            <div
              ref={stageRef}
              data-polo-stage
              className="relative mx-auto aspect-square w-full max-w-[520px]"
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') setHoveredId(null);
              }}
            >
              <img
                src="./images/anatomy-polo-dark.jpg"
                alt="Camisa polo grafite estruturada com friso vermelho fino na gola e nos punhos"
                className="h-full w-full object-contain"
                style={{
                  maskImage: 'radial-gradient(ellipse 64% 70% at 50% 50%, #000 54%, transparent 95%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 64% 70% at 50% 50%, #000 54%, transparent 95%)',
                }}
                loading="eager"
              />

              {/* Pontos interativos com card flutuante + seta apontando ao ponto */}
              {HOTSPOTS.map((spot) => {
                const isOpen = activeId === spot.id;
                return (
                  <div
                    key={spot.id}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                  >
                    <button
                      type="button"
                      aria-label={`Ver detalhe: ${spot.title}`}
                      aria-expanded={isOpen}
                      onPointerEnter={(e) => {
                        if (e.pointerType === 'mouse') setHoveredId(spot.id);
                      }}
                      onPointerLeave={(e) => {
                        if (e.pointerType === 'mouse') {
                          setHoveredId((prev) => (prev === spot.id ? null : prev));
                        }
                      }}
                      onClick={() => {
                        setPinnedId((prev) => (prev === spot.id ? null : spot.id));
                        setHoveredId(null);
                      }}
                      className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0"
                    >
                      <span
                        aria-hidden="true"
                        className={`hotspot-ring absolute inset-0 rounded-full ${
                          isOpen ? 'bg-[var(--accent)]' : 'bg-white/60'
                        }`}
                      />
                      <span
                        aria-hidden="true"
                        className={`relative block h-3 w-3 rounded-full border-2 border-[#141313] transition-transform duration-200 ${
                          isOpen ? 'scale-125 bg-[var(--accent)]' : 'bg-white'
                        }`}
                      />
                    </button>

                    {/* Tooltip lateral em telas sm+ */}
                    {isOpen && (
                      <div
                        role="tooltip"
                        className={`tooltip-pop absolute top-1/2 z-30 hidden w-[230px] -translate-y-1/2 items-center gap-3 border border-white/20 bg-[#0d0c0c]/95 p-2.5 shadow-2xl backdrop-blur-sm sm:flex ${
                          spot.align === 'right'
                            ? 'left-full ml-3'
                            : 'right-full mr-3'
                        }`}
                      >
                        {/* Setinha apontando para o ponto */}
                        <span
                          aria-hidden="true"
                          className={`absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-white/20 bg-[#0d0c0c] ${
                            spot.align === 'right'
                              ? '-left-[6px] border-b border-l'
                              : '-right-[6px] border-r border-t'
                          }`}
                        />
                        <div className="h-14 w-14 shrink-0 overflow-hidden bg-[#1a1919]">
                          <img
                            src={spot.zoomImage}
                            alt=""
                            aria-hidden="true"
                            className="h-full w-full object-cover"
                            style={{
                              objectPosition: spot.zoomPosition,
                              transform: spot.isMacro ? 'scale(1.12)' : 'scale(2.1)',
                            }}
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="m-0 text-xs font-bold leading-snug text-white">
                            {spot.title}
                          </p>
                          <p className="m-0 mt-1 text-[11px] leading-snug text-[var(--ink-light-muted)]">
                            {spot.description}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Card flutuante centralizado no mobile (< sm) para nunca cortar nas bordas */}
              {activeSpot && (
                <div
                  role="tooltip"
                  className="tooltip-pop absolute inset-x-1 bottom-2 z-30 flex items-center gap-3 border border-white/25 bg-[#0d0c0c]/95 p-3 shadow-2xl backdrop-blur-sm sm:hidden"
                >
                  <div className="h-14 w-14 shrink-0 overflow-hidden bg-[#1a1919]">
                    <img
                      src={activeSpot.zoomImage}
                      alt=""
                      aria-hidden="true"
                      className="h-full w-full object-cover"
                      style={{
                        objectPosition: activeSpot.zoomPosition,
                        transform: activeSpot.isMacro ? 'scale(1.12)' : 'scale(2.1)',
                      }}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="m-0 text-xs font-bold leading-snug text-white">
                      {activeSpot.title}
                    </p>
                    <p className="m-0 mt-1 text-[11px] leading-snug text-[var(--ink-light-muted)]">
                      {activeSpot.description}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="order-3 flex flex-col gap-9 md:col-span-1 lg:col-span-3">
            {rightItems.map((item) => (
              <div key={item.id} data-spec-right>
                <h3 className="m-0 text-lg font-bold text-white">{item.title}</h3>
                <p className="m-0 mt-2 text-sm leading-[1.6] text-[var(--ink-light-muted)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Três closes reais abaixo */}
        <div data-macro-grid className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 md:mt-16 md:grid-cols-3">
          {MACRO_DETAILS.map((macro) => (
            <article key={macro.id} data-macro-card>
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#0d0c0c]">
                <img
                  src={macro.image}
                  alt={macro.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
                  loading="eager"
                />
              </div>
              <h3 className="m-0 mt-4 text-lg font-bold text-white">{macro.title}</h3>
              <p className="m-0 mt-1.5 text-sm leading-[1.55] text-[var(--ink-light-muted)]">
                {macro.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
