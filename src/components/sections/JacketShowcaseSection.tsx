import { useEffect, useRef } from 'react';
import { buildWhatsAppUrl } from '../../data/brand';
import { gsap } from '../../lib/motion';
import { ArrowUpRightIcon } from '../ui/BrandIcons';

/**
 * Octógono vazado de linha fina (inspirado diretamente nas referências Cold Ops),
 * com resposta sutil de preenchimento e deslocamento diagonal da seta no hover.
 */
function OctagonCta({
  href,
  size = 'desktop',
}: {
  href: string;
  size?: 'desktop' | 'mobile';
}) {
  const isDesktop = size === 'desktop';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center text-white no-underline ${
        isDesktop ? 'gap-2.5 lg:gap-3.5' : 'gap-2.5'
      }`}
    >
      <span
        className={`relative flex shrink-0 items-center justify-center ${
          isDesktop ? 'h-[48px] w-[48px] lg:h-[68px] lg:w-[68px]' : 'h-[48px] w-[48px]'
        }`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          className="absolute inset-0 h-full w-full overflow-visible"
        >
          <polygon
            points="30,3 70,3 97,30 97,70 70,97 30,97 3,70 3,30"
            className="fill-transparent stroke-white/60 transition-all duration-300 ease-out group-hover:fill-white/12 group-hover:stroke-white"
            strokeWidth="1.6"
          />
        </svg>
        <ArrowUpRightIcon
          className={`relative z-10 text-white/90 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white ${
            isDesktop ? 'h-3.5 w-3.5 lg:h-4 lg:w-4' : 'h-3.5 w-3.5'
          }`}
        />
      </span>

      <span className="flex flex-col text-left">
        <span
          className={`font-medium uppercase tracking-[0.1em] text-white/75 transition-colors duration-200 group-hover:text-white ${
            isDesktop
              ? 'text-[8.5px] leading-snug lg:text-[10px]'
              : 'text-[8.5px] leading-tight'
          }`}
        >
          {isDesktop ? 'Solicitar orçamento' : 'Orçamento'}
        </span>
        <span
          className={`mt-0.5 font-semibold tracking-[0.04em] text-white ${
            isDesktop
              ? 'text-[11px] leading-tight lg:text-[14px]'
              : 'text-[11px] leading-tight'
          }`}
        >
          SOB MEDIDA
        </span>
      </span>
    </a>
  );
}

/**
 * Seção Editorial de Personalização — Jaqueta Corporativa Ello.
 * - Palco proporcional 16:9.4 ativo a partir de `md:` (tablets 768px+ e desktop)
 * - Palco mobile dedicado abaixo de `md` (< 768px)
 * - Sem logo solto duplicado (o bordado oficial Ello já está na própria jaqueta)
 */
export function JacketShowcaseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-jacket-type]',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          stagger: 0.14,
          scrollTrigger: { trigger: el, start: 'top 82%', once: true },
        }
      );

      gsap.fromTo(
        '[data-jacket-enter]',
        { scale: 0.95, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 80%', once: true },
        }
      );

      gsap.to('[data-jacket-type-parallax]', {
        yPercent: 3,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.1,
        },
      });

      gsap.fromTo(
        '[data-jacket-float]',
        { y: 12, rotate: -7.5 },
        {
          y: -10,
          rotate: -4.5,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        }
      );

      gsap.fromTo(
        '[data-jacket-callout]',
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          ease: 'power3.out',
          stagger: 0.09,
          scrollTrigger: { trigger: el, start: 'top 74%', once: true },
        }
      );

      gsap.fromTo(
        '[data-jacket-line]',
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.9,
          delay: 0.2,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 74%', once: true },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const whatsappUrl = buildWhatsAppUrl(
    'Olá, Ello Uniformes! Gostaria de consultar a personalização de jaquetas corporativas com a logo da minha empresa.'
  );

  return (
    <section
      ref={sectionRef}
      id="personalizacao"
      className="relative z-30 scroll-mt-[var(--header-height)] overflow-hidden py-14 text-white md:py-12 lg:py-9"
      style={{
        background:
          'radial-gradient(ellipse 74% 72% at 50% 48%, #5e7386 0%, #495d6f 48%, #344453 100%)',
      }}
    >
      {/* Textura sutil de grão editorial sobre o fundo azul-ardósia */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.045] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Iluminação suave nas bordas superior e inferior */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-16 bg-gradient-to-b from-black/22 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-16 bg-gradient-to-t from-black/24 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* =====================================================================
            TABLET & DESKTOP STAGE (md+) — Palco proporcional 16:9.4 responsivo
           ===================================================================== */}
        <div className="relative mx-auto hidden aspect-[16/9.4] w-full max-w-[1340px] md:block lg:aspect-[16/9.2]">
          {/* CAMADA 1 (z-10): Tipografia editorial condensada ATRÁS da jaqueta */}
          <div
            data-jacket-type-parallax
            className="pointer-events-none absolute inset-0 z-10 select-none"
          >
            <h2
              data-jacket-type
              className="font-editorial absolute left-[1.5%] top-[4.5%] m-0 bg-gradient-to-r from-white via-white/95 to-white/55 bg-clip-text text-[clamp(1.75rem,4.1vw,5.05rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.015em] text-transparent lg:text-[clamp(2.5rem,4.9vw,5.05rem)]"
            >
              Quando a peça
              <br />
              é bem feita,
              <br />
              a marca se impõe
            </h2>

            <p
              data-jacket-type
              className="font-editorial absolute bottom-[4.5%] right-[1.5%] m-0 bg-gradient-to-l from-white via-white/95 to-white/60 bg-clip-text text-right text-[clamp(2.1rem,4.6vw,4.75rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.015em] text-transparent"
            >
              Conforto real,
              <br />
              presença forte
            </p>
          </div>

          {/* Micro-copy editorial — Canto superior direito */}
          <div
            data-jacket-callout
            className="pointer-events-none absolute right-[1.5%] top-[4.5%] z-20 select-none text-right text-[9px] font-medium uppercase leading-[1.55] tracking-[0.08em] text-white/75 lg:text-[11px] lg:leading-[1.6]"
          >
            Uniforme não é detalhe.
            <br />
            É a primeira impressão
            <br />
            da sua empresa.
          </div>

          {/* CAMADA 2 (z-20): Jaqueta central transparente flutuando INTEIRA no palco */}
          <div className="pointer-events-none absolute left-[49.5%] top-[50.5%] z-20 w-[36.5%] -translate-x-1/2 -translate-y-1/2">
            <div data-jacket-enter className="w-full">
              <div
                data-jacket-float
                className="relative w-full will-change-transform"
                style={{
                  filter: 'drop-shadow(0 34px 40px rgba(10, 18, 26, 0.56))',
                }}
              >
                <img
                  src="./images/jaqueta-softshell.png"
                  alt="Jaqueta corporativa softshell grafite personalizada com a logo Ello Uniformes no peito"
                  className="h-auto w-full object-contain"
                  loading="eager"
                />
              </div>
            </div>
          </div>

          {/* CAMADA 3 (z-25): Linhas diagonais SVG precisas no viewBox 1600x920 */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1600 920"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-25 h-full w-full"
          >
            <line
              data-jacket-line
              x1="256"
              y1="447"
              x2="568"
              y2="363"
              stroke="rgba(255,255,255,0.88)"
              strokeWidth="1.3"
            />
            <line
              data-jacket-line
              x1="968"
              y1="299"
              x2="1344"
              y2="185"
              stroke="rgba(255,255,255,0.88)"
              strokeWidth="1.3"
            />
          </svg>

          {/* CAMADA 4 (z-30): Caixas de mira 1px POSICIONADAS SOBRE A JAQUETA */}
          <div
            data-jacket-callout
            aria-hidden="true"
            className="pointer-events-none absolute left-[35.5%] top-[39.5%] z-30 h-[22%] w-[10.5%] border border-white/90"
          >
            <span className="absolute -top-[1px] left-[-1px] -translate-y-full whitespace-nowrap bg-white px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.07em] text-[#141a20] lg:px-2 lg:text-[10px]">
              Modelagem
            </span>
          </div>

          <div
            data-jacket-callout
            aria-hidden="true"
            className="pointer-events-none absolute left-[50%] top-[32.5%] z-30 h-[17%] w-[10.5%] border border-white/90"
          >
            <span className="absolute -top-[1px] right-[-1px] -translate-y-full whitespace-nowrap bg-white px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.07em] text-[#141a20] lg:px-2 lg:text-[10px]">
              Bordado
            </span>
          </div>

          {/* CAMADA 5 (z-30): Cards de Zoom Macro com etiqueta branca sólida */}
          <div
            data-jacket-callout
            className="absolute left-[1.5%] top-[46%] z-30 w-[14.5%]"
          >
            <span className="inline-block whitespace-nowrap bg-white px-1.5 py-0.5 text-[8px] font-bold uppercase leading-none tracking-[0.07em] text-[#141a20] lg:px-2.5 lg:py-1 lg:text-[10px]">
              Seleção de tecido
            </span>
            <div className="aspect-square w-full overflow-hidden border border-white/90 bg-[#181d22] shadow-[0_18px_36px_rgba(0,0,0,0.28)]">
              <img
                src="./images/macro-jacket-fabric.jpg"
                alt="Close-up da costura estruturada de ombro e tecido técnico softshell"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div
            data-jacket-callout
            className="absolute right-[1.5%] top-[17.5%] z-30 w-[14.5%]"
          >
            <span className="inline-block whitespace-nowrap bg-white px-1.5 py-0.5 text-[8px] font-bold uppercase leading-none tracking-[0.07em] text-[#141a20] lg:px-2.5 lg:py-1 lg:text-[10px]">
              Bordado &amp; zíper
            </span>
            <div className="aspect-square w-full overflow-hidden border border-white/90 bg-[#181d22] shadow-[0_18px_36px_rgba(0,0,0,0.28)]">
              <img
                src="./images/macro-jacket-embroidery.jpg"
                alt="Close-up do bordado Ello Uniformes e puxador vermelho no zíper da jaqueta"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* CTA Octogonal Minimalista — Meio direito */}
          <div
            data-jacket-callout
            className="absolute right-[1.8%] top-[53%] z-30 lg:right-[2%]"
          >
            <OctagonCta href={whatsappUrl} size="desktop" />
          </div>

          {/* Micro-specs — Canto inferior esquerdo */}
          <div
            data-jacket-callout
            className="pointer-events-none absolute bottom-[8.5%] left-[1.5%] z-20 select-none text-[9px] font-medium leading-[1.65] tracking-[0.02em] text-white/80 lg:text-[11px]"
          >
            <div>Softshell estruturado</div>
            <div>Modelagem própria</div>
            <div>Bordado de alta definição</div>
          </div>

          {/* Barra de rodapé editorial sutil — Base esquerda */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[2%] left-[1.5%] z-20 select-none text-[8.5px] font-medium tracking-[0.06em] text-white/60 lg:text-[10px]"
          >
            Ello Uniformes · Confecção própria · Chopinzinho, PR
          </div>
        </div>

        {/* =====================================================================
            MOBILE STAGE (< md / < 768px) — Fiel à Referência 1
           ===================================================================== */}
        <div className="flex flex-col gap-10 md:hidden">
          <div className="relative mx-auto min-h-[600px] w-full max-w-[460px] sm:min-h-[640px]">
            <h2
              data-jacket-type
              className="font-editorial pointer-events-none absolute left-0 top-0 z-10 m-0 select-none bg-gradient-to-r from-white via-white/95 to-white/60 bg-clip-text text-[clamp(1.95rem,9vw,3rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.015em] text-transparent"
            >
              Quando a
              <br />
              peça é
              <br />
              bem feita,
              <br />
              a marca
              <br />
              se impõe
            </h2>

            <div className="absolute right-0 top-[2%] z-30">
              <OctagonCta href={whatsappUrl} size="mobile" />
            </div>

            <div className="pointer-events-none absolute left-1/2 top-[59%] z-20 w-[72%] max-w-[300px] -translate-x-1/2 -translate-y-1/2">
              <div data-jacket-enter className="w-full">
                <div
                  data-jacket-float
                  className="w-full will-change-transform"
                  style={{
                    filter: 'drop-shadow(0 28px 34px rgba(10, 18, 26, 0.55))',
                  }}
                >
                  <img
                    src="./images/jaqueta-softshell.png"
                    alt="Jaqueta corporativa softshell grafite personalizada com a logo Ello Uniformes no peito"
                    className="h-auto w-full object-contain"
                    loading="eager"
                  />
                </div>
              </div>
            </div>

            <p
              data-jacket-type
              className="font-editorial pointer-events-none absolute bottom-1 right-0 z-10 m-0 select-none bg-gradient-to-l from-white via-white/95 to-white/60 bg-clip-text text-right text-[clamp(2rem,9vw,3rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.015em] text-transparent"
            >
              Conforto real,
              <br />
              presença forte
            </p>
          </div>

          <div className="mx-auto w-full max-w-[460px]">
            <div className="mb-4 flex items-end justify-between gap-4">
              <h3 className="font-editorial m-0 text-[1.75rem] font-bold uppercase leading-[0.96] tracking-[-0.01em] text-white">
                Detalhes
                <br />
                de ateliê
              </h3>
              <span className="rounded-sm bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#141a20]">
                23 anos
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <span className="inline-block bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-[#141a20]">
                  Seleção de tecido
                </span>
                <div className="aspect-square w-full overflow-hidden border border-white/90 bg-[#181d22]">
                  <img
                    src="./images/macro-jacket-fabric.jpg"
                    alt="Close-up da costura de ombro e tecido técnico softshell"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              <div>
                <span className="inline-block bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-[#141a20]">
                  Bordado &amp; zíper
                </span>
                <div className="aspect-square w-full overflow-hidden border border-white/90 bg-[#181d22]">
                  <img
                    src="./images/macro-jacket-embroidery.jpg"
                    alt="Close-up do bordado Ello Uniformes e puxador vermelho no zíper"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
