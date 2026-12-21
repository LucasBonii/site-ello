import { Link, Navigate, useParams } from 'react-router-dom';
import { UNIFORM_LINES, buildWhatsAppUrl } from '../data/brand';
import { WhatsAppComposer } from '../components/ui/WhatsAppComposer';
import { ArrowLeftIcon } from '../components/ui/BrandIcons';

export function LineDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const line = UNIFORM_LINES.find((item) => item.slug === slug);

  if (!line) {
    return <Navigate to="/" replace />;
  }

  const otherLines = UNIFORM_LINES.filter((item) => item.slug !== line.slug);

  return (
    <>
      <section className="bg-[#0d0c0c] pb-16 pt-[calc(var(--header-height)+2.5rem)] text-[var(--ink-light)] md:pb-24">
        <div className="site-container">
          <Link
            to="/#linhas"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-light-muted)] no-underline hover:text-white"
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
              <div className="mx-auto aspect-[3/4] w-full max-w-[460px] overflow-hidden bg-[var(--bg-dark-surface)]">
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

      <section className="surface-light bg-[var(--bg-light)] py-16 text-[var(--ink-dark)] md:py-24">
        <div className="site-container grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display m-0 text-[clamp(2.2rem,3.8vw,3.2rem)] uppercase leading-[1.18] text-[var(--ink-dark)]">
              Detalhes da linha
            </h2>
            <dl className="m-0 mt-7 border-t border-[var(--line-light)]">
              {line.details.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1 border-b border-[var(--line-light)] py-4 sm:grid-cols-12 sm:gap-6"
                >
                  <dt className="text-sm font-semibold text-[var(--ink-dark)] sm:col-span-4">
                    {row.label}
                  </dt>
                  <dd className="m-0 text-[0.95rem] leading-[1.55] text-[var(--ink-dark-muted)] sm:col-span-8">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5">
            <h3 className="m-0 text-base font-bold text-[var(--ink-dark)]">Peças trabalhadas</h3>
            <ul className="m-0 mt-4 flex list-none flex-col gap-2.5 p-0 text-[0.95rem] text-[var(--ink-dark-muted)]">
              {line.pieces.map((piece) => (
                <li key={piece}>{piece}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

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
    </>
  );
}
