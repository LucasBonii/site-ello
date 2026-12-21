import { useEffect, useRef } from 'react';
import { buildWhatsAppUrl } from '../../data/brand';
import { gsap } from '../../lib/motion';
import { ArrowUpRightIcon } from '../ui/BrandIcons';

/**
 * Seção de Jaqueta Personalizada inspirada diretamente nas duas referências:
 * - Fundo ardósia-aço atmosférico para destacar o volume da jaqueta preta
 * - Tipografia editorial dividida atrás do PNG transparente (efeito 3D real)
 * - Jaqueta flutuante em ângulo diagonal com logo Ello no peito
 * - 2 quadrados de mira transparentes sobre a peça ligados por linhas diagonais
 *   aos 2 quadrados de zoom macro com aba branca (edge-to-edge)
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
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: 'top 82%', once: true },
        }
      );

      gsap.fromTo(
        '[data-jacket-hero]',
        { y: 32, scale: 0.94, opacity: 0, rotate: -7 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          rotate: -5,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 78%', once: true },
        }
      );

      // Parallax oposto: texto de fundo desce levemente enquanto a jaqueta sobe e inclina
      gsap.to('[data-jacket-type-parallax]', {
        yPercent: 5,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.0,
        },
      });

      gsap.to('[data-jacket-hero]', {
        yPercent: -6,
        rotate: -1.5,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.0,
        },
      });

      gsap.fromTo(
        '[data-jacket-callout]',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: 'top 72%', once: true },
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
      className="relative z-30 scroll-mt-[var(--header-height)] overflow-hidden py-20 text-white md:py-24"
      style={{
        background:
          'radial-gradient(ellipse 68% 65% at 52% 48%, #474f5b 0%, #2a3038 48%, #181b20 100%)',
      }}
    >
      {/* Marca vertical ELLO no canto inferior esquerdo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-5 z-10 hidden select-none lg:block"
      >
        <span
          className="font-display block text-[clamp(3.2rem,5vw,4.6rem)] uppercase leading-none tracking-[0.06em] text-white/20"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          ELLO
        </span>
      </div>

      <div className="site-container relative z-10">
        {/* ================= DESKTOP STAGE (lg+) — Coordenadas exatas ================= */}
        <div className="relative mx-auto hidden aspect-[16/10] w-full max-w-[1220px] lg:block">
          {/* Tipografia editorial dividida ATRÁS da jaqueta transparente (z-10) */}
          <div
            data-jacket-type-parallax
            className="pointer-events-none absolute inset-0 z-10 select-none"
          >
            <h2
              data-jacket-type
              className="font-display absolute left-[21%] top-[19%] m-0 text-[clamp(2.6rem,4.9vw,4.5rem)] uppercase leading-[1.12] tracking-[0.01em] text-white/90"
            >
              Feita para
              <br />
              vestir a sua
              <br />
              equipe
            </h2>

            <p
              data-jacket-type
              className="font-display absolute bottom-[15%] right-[21%] m-0 text-right text-[clamp(2.1rem,3.9vw,3.6rem)] uppercase leading-[1.12] tracking-[0.01em] text-white/85"
            >
              Acabamento
              <br />
              de verdade
            </p>
          </div>

          {/* Botão circular minimalista superior direito */}
          <div
            data-jacket-callout
            className="absolute right-[2%] top-[5%] z-30 flex items-center gap-3.5"
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 text-white no-underline"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/45 transition-colors duration-200 group-hover:border-white group-hover:bg-white group-hover:text-[#181b20]">
                <ArrowUpRightIcon className="h-5 w-5" />
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.08em] text-white/90 group-hover:text-white">
                Solicitar
                <br />
                orçamento
              </span>
            </a>
          </div>

          {/* Jaqueta central transparente flutuando acima da tipografia (z-20) */}
          <div
            data-jacket-hero
            className="pointer-events-none absolute left-1/2 top-1/2 z-20 w-[44%] max-w-[540px] -translate-x-1/2 -translate-y-1/2"
            style={{
              filter: 'drop-shadow(0 38px 46px rgba(0, 0, 0, 0.58))',
            }}
          >
            <img
              src="./images/jaqueta-softshell.png"
              alt="Jaqueta corporativa escura personalizada com a logo Ello Uniformes no peito"
              className="h-auto w-full object-contain"
              loading="eager"
            />
          </div>

          {/* Quadrado de mira 1 — Modelagem (sobre ombro/manga) */}
          <div
            data-jacket-callout
            aria-hidden="true"
            className="pointer-events-none absolute left-[36%] top-[26%] z-30 h-[32%] w-[13%] border border-white/90"
          >
            <span className="absolute -top-[1px] left-0 -translate-y-full bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-[#181b20]">
              Modelagem
            </span>
          </div>

          {/* Quadrado de mira 2 — Bordado (sobre o peito/logo) */}
          <div
            data-jacket-callout
            aria-hidden="true"
            className="pointer-events-none absolute left-[52%] top-[27%] z-30 h-[16%] w-[11%] border border-white/90"
          >
            <span className="absolute -top-[1px] right-0 -translate-y-full bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-[#181b20]">
              Bordado
            </span>
          </div>

          {/* Macro Zoom Square 1 — Superior esquerdo (edge-to-edge) */}
          <div
            data-jacket-callout
            className="absolute left-[2%] top-[4%] z-30 w-[19%]"
          >
            <span className="inline-block bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.06em] text-[#181b20]">
              Seleção de tecido
            </span>
            <div className="aspect-square w-full overflow-hidden border border-white/95 bg-[#121316]">
              <img
                src="./images/macro-piquet.jpg"
                alt="Close-up da trama do tecido selecionado"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Macro Zoom Square 2 — Inferior direito (edge-to-edge) */}
          <div
            data-jacket-callout
            className="absolute bottom-[4%] right-[2%] z-30 w-[19%]"
          >
            <span className="inline-block bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.06em] text-[#181b20]">
              Bordado &amp; costura
            </span>
            <div className="aspect-square w-full overflow-hidden border border-white/95 bg-[#121316]">
              <img
                src="./images/macro-embroidery.jpg"
                alt="Close-up de bordado industrial em relevo com linhas branca e vermelha"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Linhas diagonais SVG precisas conectando miras aos zooms */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 625"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full"
          >
            <line
              x1="210"
              y1="230"
              x2="360"
              y2="162"
              stroke="rgba(255,255,255,0.9)"
              strokeWidth="1.25"
            />
            <line
              x1="630"
              y1="268"
              x2="790"
              y2="405"
              stroke="rgba(255,255,255,0.9)"
              strokeWidth="1.25"
            />
          </svg>
        </div>

        {/* ================= MOBILE & TABLET (< lg) — Palco em camadas ================= */}
        <div className="flex flex-col items-center gap-8 lg:hidden">
          <div className="relative mx-auto min-h-[470px] w-full max-w-[440px] sm:min-h-[540px]">
            {/* Tipografia superior esquerda (z-10, atrás da jaqueta) */}
            <h2
              data-jacket-type
              className="font-display pointer-events-none absolute left-0 top-0 z-10 m-0 select-none text-[clamp(2.35rem,11vw,3.4rem)] uppercase leading-[1.08] text-white/90"
            >
              Feita para
              <br />
              vestir a sua
              <br />
              equipe
            </h2>

            {/* Botão circular minimalista superior direito */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group absolute right-0 top-10 z-30 flex items-center gap-2 text-white no-underline sm:top-12"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/45 transition-colors duration-200 group-hover:border-white group-hover:bg-white group-hover:text-[#181b20]">
                <ArrowUpRightIcon className="h-4 w-4" />
              </span>
              <span className="text-[10px] font-bold uppercase leading-tight tracking-[0.06em] text-white/90">
                Solicitar
                <br />
                orçamento
              </span>
            </a>

            {/* Jaqueta transparente flutuante central (z-20, sobrepondo o texto) */}
            <div
              data-jacket-hero
              className="pointer-events-none absolute left-1/2 top-[48%] z-20 w-[80%] max-w-[340px] -translate-x-1/2 -translate-y-1/2 -rotate-6"
              style={{
                filter: 'drop-shadow(0 28px 36px rgba(0, 0, 0, 0.55))',
              }}
            >
              <img
                src="./images/jaqueta-softshell.png"
                alt="Jaqueta corporativa escura personalizada com a logo Ello Uniformes no peito"
                className="h-auto w-full object-contain"
                loading="eager"
              />
            </div>

            {/* Tipografia inferior direita (z-10, atrás da jaqueta) */}
            <p
              data-jacket-type
              className="font-display pointer-events-none absolute bottom-2 right-0 z-10 m-0 select-none text-right text-[clamp(1.95rem,9.2vw,2.8rem)] uppercase leading-[1.08] text-white/85"
            >
              Acabamento
              <br />
              de verdade
            </p>

            {/* Assinatura Ello no canto inferior esquerdo */}
            <img
              src="./images/logo-ello-light.png"
              alt="Ello Uniformes"
              className="pointer-events-none absolute bottom-6 left-1 z-30 h-9 w-auto object-contain opacity-95"
              loading="lazy"
            />
          </div>

          <div className="grid w-full grid-cols-2 gap-3.5">
            <div>
              <span className="inline-block bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.05em] text-[#181b20]">
                Seleção de tecido
              </span>
              <div className="aspect-square w-full overflow-hidden border border-white/95">
                <img
                  src="./images/macro-piquet.jpg"
                  alt="Close-up da trama do tecido selecionado"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            <div>
              <span className="inline-block bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.05em] text-[#181b20]">
                Bordado &amp; costura
              </span>
              <div className="aspect-square w-full overflow-hidden border border-white/95">
                <img
                  src="./images/macro-embroidery.jpg"
                  alt="Close-up de bordado industrial em relevo com linhas branca e vermelha"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
