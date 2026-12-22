import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { UNIFORM_LINES, buildWhatsAppUrl } from '../data/brand';
import { gsap } from '../lib/motion';
import { WhatsAppComposer } from '../components/ui/WhatsAppComposer';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CloseIcon,
  ExpandIcon,
} from '../components/ui/BrandIcons';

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

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-gallery-card]',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: '[data-gallery-section]', start: 'top 86%', once: true },
        }
      );

      gsap.fromTo(
        '[data-spec-cell]',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.68,
          ease: 'power3.out',
          stagger: 0.07,
          scrollTrigger: { trigger: '[data-details-section]', start: 'top 84%', once: true },
        }
      );

      gsap.fromTo(
        '[data-dossier-panel]',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.76,
          ease: 'power3.out',
          scrollTrigger: { trigger: '[data-details-section]', start: 'top 82%', once: true },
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

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, line]);

  if (!line) {
    return <Navigate to="/" replace />;
  }

  const otherLines = UNIFORM_LINES.filter((item) => item.slug !== line.slug);
  const activePhoto = lightboxIndex !== null ? line.gallery[lightboxIndex] : null;

  return (
    <div ref={pageRef} className="overflow-x-clip">
      {/* Seção 1: Hero da linha */}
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

      {/* Nova Seção: Galeria de demonstração (carrossel swipe no mobile, grade 4 colunas no desktop) */}
      <section
        data-gallery-section
        aria-label={`Exemplos visuais da linha ${line.title}`}
        className="border-t border-[var(--line-dark)] bg-[#141313] py-16 text-[var(--ink-light)] md:py-20"
      >
        <div className="site-container">
          <div className="mb-8 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-display m-0 text-[clamp(2rem,3.6vw,3rem)] uppercase leading-[1.18] text-white">
                Referências visuais
              </h2>
            </div>

            <p className="m-0 max-w-[40ch] text-xs leading-[1.6] text-[var(--ink-light-muted)] md:text-right">
              Imagens ilustrativas de demonstração · Personalizamos cores, tecidos e bordados sob
              medida.
            </p>
          </div>

          {/* Carrossel horizontal com snap no mobile, grade 4 colunas a partir de md */}
          <div className="-mx-[var(--container-pad)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--container-pad)] pb-3 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4">
            {line.gallery.map((photo, index) => {
              const num = String(index + 1).padStart(2, '0');
              return (
                <article
                  key={photo.id}
                  data-gallery-card
                  className="group w-[78vw] max-w-[310px] shrink-0 snap-start md:w-auto md:max-w-none"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`Ampliar foto ${num}: ${photo.caption}`}
                    className="relative block aspect-[3/4] w-full cursor-pointer overflow-hidden border-0 bg-[#0d0c0c] p-0 text-left outline -outline-offset-1 outline-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-[var(--focus-ring-dark)]"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      loading="lazy"
                    />

                    <span className="absolute left-3 top-3 bg-[#0d0c0c]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-white">
                      {photo.tag}
                    </span>

                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center bg-[#0d0c0c]/80 text-white/90 transition-colors group-hover:bg-[var(--accent-action)] group-hover:text-white"
                    >
                      <ExpandIcon className="h-3.5 w-3.5" />
                    </span>
                  </button>

                  <div className="mt-3 flex items-baseline gap-2.5">
                    <span className="text-[11px] font-semibold tabular-nums tracking-[0.06em] text-[var(--accent)]">
                      {num}
                    </span>
                    <p className="m-0 text-xs leading-[1.45] text-[var(--ink-light-muted)]">
                      {photo.caption}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="m-0 mt-3 text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--ink-light-muted)] md:hidden">
            Deslize para explorar · Toque na foto para ampliar
          </p>
        </div>
      </section>

      {/* Seção 2 Redesenhada: Ficha técnica simétrica + Dossiê escuro */}
      <section
        data-details-section
        className="surface-light bg-[var(--bg-light)] py-16 text-[var(--ink-dark)] md:py-24"
      >
        <div className="site-container">
          {/* Cabeçalho unificado alinhando as 12 colunas */}
          <div className="border-b border-[var(--line-light)] pb-6 md:pb-8">
            <h2 className="font-display m-0 text-[clamp(2.2rem,3.8vw,3.4rem)] uppercase leading-[1.18] text-[var(--ink-dark)]">
              Detalhes da linha
            </h2>
          </div>

          {/* Corpo equilibrado 7 + 5 com mesma altura */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Grade arquitetônica 2x2 */}
            <dl className="m-0 grid grid-cols-1 border-l border-t border-[var(--line-light)] bg-white/80 sm:grid-cols-2 lg:col-span-7">
              {line.details.map((row, index) => (
                <div
                  key={row.label}
                  data-spec-cell
                  className="flex flex-col justify-between gap-4 border-b border-r border-[var(--line-light)] p-6 md:p-7"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold tabular-nums tracking-[0.08em] text-[var(--accent-action)]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true" className="h-px flex-1 bg-[var(--line-light)]" />
                  </div>

                  <div>
                    <dt className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--ink-dark)]">
                      {row.label}
                    </dt>
                    <dd className="m-0 mt-2 text-[0.95rem] leading-[1.6] text-[var(--ink-dark-muted)]">
                      {row.value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>

            {/* Painel dossiê escuro de alto contraste */}
            <aside
              data-dossier-panel
              className="relative flex flex-col justify-between border border-[#141313] bg-[#141313] p-7 text-[var(--ink-light)] md:p-8 lg:col-span-5"
            >
              <div className="flex flex-col gap-7">
                <div>
                  <h3 className="m-0 text-xs font-bold uppercase tracking-[0.12em] text-white">
                    Peças trabalhadas
                  </h3>
                  <ul className="m-0 mt-4 list-none border-t border-[var(--line-dark)] p-0">
                    {line.pieces.map((piece, index) => (
                      <li
                        key={piece}
                        className="flex items-baseline justify-between gap-4 border-b border-[var(--line-dark)] py-3 text-sm leading-[1.45] text-[var(--ink-light)]/90"
                      >
                        <span>{piece}</span>
                        <span className="shrink-0 text-[11px] font-medium tabular-nums text-[var(--ink-light-muted)]">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="m-0 text-xs font-bold uppercase tracking-[0.12em] text-[var(--ink-light-muted)]">
                    Indicado para
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {line.applications.map((app) => (
                      <span
                        key={app}
                        className="border border-[var(--line-dark)] bg-[#1b1919] px-2.5 py-1.5 text-xs leading-tight text-[var(--ink-light)]/90"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-[var(--line-dark)] pt-5">
                <a
                  href={buildWhatsAppUrl(
                    `Olá, Ello Uniformes! Gostaria de consultar grade e tecidos da linha ${line.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white no-underline transition-colors hover:text-[var(--accent)]"
                >
                  <span>Consultar grade e tecidos</span>
                  <ArrowUpRightIcon className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </aside>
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
                <span className="text-xs font-medium tracking-[0.06em] tabular-nums text-[var(--ink-light-muted)] group-hover:text-[var(--accent)]">
                  {item.index}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox acessível */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada: ${activePhoto.caption}`}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm overscroll-contain sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92dvh] w-full max-w-[920px] flex-col border border-[var(--line-dark)] bg-[#0d0c0c]"
          >
            {/* Topo do lightbox */}
            <div className="flex items-center justify-between gap-4 border-b border-[var(--line-dark)] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ink-light-muted)]">
                <span className="tabular-nums text-[var(--accent)]">
                  {String(lightboxIndex + 1).padStart(2, '0')} / {String(line.gallery.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-white">{activePhoto.tag}</span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Fechar visualização ampliada"
                className="btn-press inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[var(--line-dark)] bg-transparent text-white hover:border-white/40 hover:bg-white/10"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            {/* Imagem */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#0a0909] p-3 sm:p-5">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[68dvh] w-auto max-w-full object-contain"
              />
            </div>

            {/* Legenda e navegação */}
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
        </div>
      )}
    </div>
  );
}
