import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, Navigate, useParams } from 'react-router-dom';
import { UNIFORM_LINES, buildWhatsAppUrl } from '../data/brand';
import { gsap, startSmoothScroll, stopSmoothScroll } from '../lib/motion';
import { WhatsAppComposer } from '../components/ui/WhatsAppComposer';
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from '../components/ui/BrandIcons';

export function LineDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const line = UNIFORM_LINES.find((item) => item.slug === slug);
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setLightboxIndex(null);
  }, [slug]);

  useEffect(() => {
    const el = pageRef.current;
    if (!el || !line) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-gallery-card]',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: '[data-gallery-section]', start: 'top 86%', once: true },
        }
      );

      gsap.fromTo(
        '[data-details-band]',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: '[data-details-section]', start: 'top 85%', once: true },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [line]);

  useEffect(() => {
    if (lightboxIndex === null || !line) return;

    const total = line.gallery.length;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % total));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
      }
    };

    stopSmoothScroll();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      startSmoothScroll();
    };
  }, [lightboxIndex, line]);

  if (!line) {
    return <Navigate to="/" replace />;
  }

  const otherLines = UNIFORM_LINES.filter((item) => item.slug !== line.slug);
  const activePhoto = lightboxIndex !== null ? line.gallery[lightboxIndex] : null;

  return (
    <div ref={pageRef} className="overflow-x-clip">
      {/* Seção 1: Hero da linha com foto editorial original */}
      <section className="bg-[#0d0c0c] pb-16 pt-[calc(var(--header-height)+2.5rem)] text-[var(--ink-light)] md:pb-24">
        <div className="site-container">
          <Link
            to="/#linhas"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-light-muted)] no-underline transition-colors hover:text-white"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            <span>Voltar às linhas</span>
          </Link>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <h1 className="font-display m-0 text-[clamp(3rem,6.5vw,5.2rem)] uppercase leading-[1.18] text-white">
                {line.title}
              </h1>
              <p className="m-0 mt-5 max-w-[44ch] text-lg font-medium leading-[1.45] text-[var(--ink-light)]">
                {line.subtitle}
              </p>
              <p className="m-0 mt-4 max-w-[52ch] text-base leading-[1.65] text-[var(--ink-light-muted)]">
                {line.editorialIntro}
              </p>

              <div className="mt-8">
                <a
                  href={buildWhatsAppUrl(
                    `Olá, Ello Uniformes! Vim pela página de ${line.title} e gostaria de conversar sobre ${line.whatsappTopic}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press inline-flex items-center justify-center bg-[var(--accent-action)] px-6 py-4 text-sm font-bold uppercase tracking-[0.04em] text-white no-underline hover:bg-[var(--accent-action-hover)]"
                >
                  <span>Consultar {line.shortTitle}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="mx-auto aspect-[3/4] w-full max-w-[460px] overflow-hidden bg-[var(--bg-dark-surface)] outline -outline-offset-1 outline-white/10">
                <img
                  src={line.image}
                  alt={line.imageAlt}
                  className="h-full w-full object-cover object-top"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galeria limpa de referências visuais (fotos sem badges ou ícones sobrepostos) */}
      <section
        data-gallery-section
        aria-label={`Exemplos visuais da linha ${line.title}`}
        className="border-t border-[var(--line-dark)] bg-[#141313] py-16 text-[var(--ink-light)] md:py-20"
      >
        <div className="site-container">
          <div className="mb-8 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between">
            <h2 className="font-display m-0 text-[clamp(2rem,3.6vw,3rem)] uppercase leading-[1.18] text-white">
              Referências visuais
            </h2>

            <p className="m-0 max-w-[40ch] text-xs leading-[1.6] text-[var(--ink-light-muted)] md:text-right">
              Imagens ilustrativas de demonstração · Cores, tecidos e bordados sob medida.
            </p>
          </div>

          <div className="-mx-[var(--container-pad)] flex snap-x snap-mandatory scroll-px-[var(--container-pad)] gap-4 overflow-x-auto px-[var(--container-pad)] pb-3 after:block after:w-[calc(var(--container-pad)-1rem)] after:shrink-0 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 md:after:hidden lg:grid-cols-4">
            {line.gallery.map((photo, index) => (
              <article
                key={photo.id}
                data-gallery-card
                className="group w-[76vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Ampliar foto: ${photo.caption}`}
                  className="block aspect-[3/4] w-full cursor-zoom-in overflow-hidden border-0 bg-[#0d0c0c] p-0 text-left outline -outline-offset-1 outline-white/10 focus-visible:outline-2 focus-visible:outline-[var(--focus-ring-dark)]"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </button>

                <p className="m-0 mt-3 text-sm leading-[1.5] text-[var(--ink-light-muted)]">
                  {photo.caption}
                </p>
              </article>
            ))}
          </div>

          <p className="m-0 mt-3 text-xs text-[var(--ink-light-muted)] md:hidden">
            Deslize para ver mais · Toque na foto para ampliar
          </p>
        </div>
      </section>

      {/* Seção 2: Grid editorial suíço — zero cards, zero numeração, zero tags */}
      <section
        data-details-section
        className="surface-light bg-[var(--bg-light)] py-20 text-[var(--ink-dark)] md:py-28"
      >
        <div className="site-container">
          {/* Faixa 1: Título + resumo à esquerda (4) / Especificações abertas em linhas à direita (8) */}
          <div
            data-details-band
            className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-4">
              <h2 className="font-display m-0 text-[clamp(2.2rem,3.8vw,3.4rem)] uppercase leading-[1.18] text-[var(--ink-dark)]">
                Detalhes da linha
              </h2>
              <p className="m-0 mt-4 max-w-[34ch] text-[0.95rem] leading-[1.65] text-[var(--ink-dark-muted)]">
                {line.summary}
              </p>

              <a
                href={buildWhatsAppUrl(
                  `Olá, Ello Uniformes! Gostaria de consultar grade e tecidos da linha ${line.title}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="link-clean mt-7 text-sm text-[var(--ink-dark)] hover:text-[var(--accent-action)]"
              >
                <span>Consultar grade e tecidos</span>
              </a>
            </div>

            <dl className="m-0 border-t border-[var(--line-light)] lg:col-span-8">
              {line.details.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1.5 border-b border-[var(--line-light)] py-5 sm:grid-cols-12 sm:items-baseline sm:gap-8"
                >
                  <dt className="text-sm font-semibold text-[var(--ink-dark)] sm:col-span-4">
                    {row.label}
                  </dt>
                  <dd className="m-0 text-[0.95rem] leading-[1.6] text-[var(--ink-dark-muted)] sm:col-span-8">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Faixa 2: Peças trabalhadas e aplicações em colunas abertas */}
          <div
            data-details-band
            className="mt-14 grid grid-cols-1 gap-10 border-t border-[var(--line-light)] pt-12 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-4">
              <h3 className="m-0 text-xl font-bold text-[var(--ink-dark)]">
                Peças e aplicações
              </h3>
              <p className="m-0 mt-2.5 max-w-[32ch] text-[0.95rem] leading-[1.6] text-[var(--ink-dark-muted)]">
                Confeccionamos sob demanda ou pronta entrega conforme a rotina de cada equipe.
              </p>
            </div>

            <div className="lg:col-span-4">
              <h4 className="m-0 mb-4 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--ink-dark-muted)]">
                Peças trabalhadas
              </h4>
              <ul className="m-0 list-none divide-y divide-[var(--line-light)] border-t border-[var(--line-light)] p-0">
                {line.pieces.map((piece) => (
                  <li
                    key={piece}
                    className="py-3 text-[0.95rem] leading-[1.5] text-[var(--ink-dark)]"
                  >
                    {piece}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4">
              <h4 className="m-0 mb-4 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--ink-dark-muted)]">
                Onde se aplica
              </h4>
              <ul className="m-0 list-none divide-y divide-[var(--line-light)] border-t border-[var(--line-light)] p-0">
                {line.applications.map((app) => (
                  <li
                    key={app}
                    className="py-3 text-[0.95rem] leading-[1.5] text-[var(--ink-dark-muted)]"
                  >
                    {app}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Seção 3: Montador de mensagem WhatsApp */}
      <section className="surface-light bg-[var(--bg-white)] py-16 text-[var(--ink-dark)] md:py-24">
        <div className="site-container grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display m-0 text-[clamp(2.2rem,3.6vw,3.2rem)] uppercase leading-[1.18] text-[var(--ink-dark)]">
              Fale sobre {line.shortTitle}
            </h2>
            <p className="m-0 mt-3 max-w-[38ch] text-base leading-[1.6] text-[var(--ink-dark-muted)]">
              Monte sua mensagem ao lado e abra o atendimento direto no WhatsApp.
            </p>
          </div>
          <div className="lg:col-span-7">
            <WhatsAppComposer key={line.slug} initialLine={line.title} compact />
          </div>
        </div>
      </section>

      {/* Seção 4: Outras linhas */}
      <section className="bg-[#141313] py-16 text-[var(--ink-light)]">
        <div className="site-container">
          <h2 className="font-display m-0 mb-8 text-3xl uppercase text-white">Outras linhas</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {otherLines.map((item) => (
              <Link
                key={item.slug}
                to={`/linhas/${item.slug}`}
                className="group flex items-center justify-between gap-4 border-t border-[var(--line-dark)] pt-5 text-white no-underline hover:text-[var(--accent)]"
              >
                <span className="text-lg font-bold">{item.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox limpo e acessível via Portal no body para manter position: fixed real */}
      {activePhoto &&
        lightboxIndex !== null &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Visualização ampliada: ${activePhoto.caption}`}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[110] flex items-center justify-center overscroll-contain bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92dvh] w-full max-w-[920px] flex-col border border-[var(--line-dark)] bg-[#0d0c0c]"
            >
              <div className="flex items-center justify-end border-b border-[var(--line-dark)] px-4 py-3 sm:px-5">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Fechar visualização ampliada"
                  className="btn-press inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[var(--line-dark)] bg-transparent text-white hover:border-white/40 hover:bg-white/10"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>

              <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#0a0909] p-3 sm:p-5">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="max-h-[68dvh] w-auto max-w-full object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line-dark)] px-4 py-3 sm:px-5">
                <p className="m-0 text-xs text-[var(--ink-light)] sm:text-sm">
                  {activePhoto.caption}
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? null : (prev - 1 + line.gallery.length) % line.gallery.length
                      )
                    }
                    aria-label="Foto anterior"
                    className="btn-press inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[var(--line-dark)] bg-[#141313] text-white hover:border-white/40"
                  >
                    <ArrowLeftIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? null : (prev + 1) % line.gallery.length
                      )
                    }
                    aria-label="Próxima foto"
                    className="btn-press inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[var(--line-dark)] bg-[#141313] text-white hover:border-white/40"
                  >
                    <ArrowRightIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
