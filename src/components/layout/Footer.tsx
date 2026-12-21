import { Link } from 'react-router-dom';
import { BRAND, UNIFORM_LINES, buildWhatsAppUrl } from '../../data/brand';

export function Footer() {
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-30 overflow-hidden bg-[#0d0c0c] text-[var(--ink-light)]">
      {/* Faixa fotográfica full-width fundida ao fundo escuro */}
      <div className="relative h-[200px] w-full overflow-hidden sm:h-[250px] md:h-[310px]">
        <img
          src="./images/atelier-craft.jpg"
          alt="Mesa de corte do ateliê Ello Uniformes com tesoura de alfaiate e linhas"
          className="h-full w-full object-cover object-center"
          loading="lazy"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-black/35 to-[#0d0c0c]"
        />
        <div className="site-container absolute inset-x-0 bottom-5 sm:bottom-7">
          <p className="m-0 text-xs font-medium uppercase tracking-[0.1em] text-white/80">
            {BRAND.years} anos de confecção própria em {BRAND.city}/{BRAND.state}
          </p>
        </div>
      </div>

      {/* Corpo editorial limpo */}
      <div className="site-container grid grid-cols-1 gap-10 py-12 md:grid-cols-12 md:py-16">
        <div className="md:col-span-5">
          <img
            src="./images/logo-ello-light.png"
            alt="Ello Uniformes"
            className="h-11 w-auto object-contain"
          />
          <p className="m-0 mt-5 max-w-[38ch] text-[0.95rem] leading-[1.6] text-[var(--ink-light-muted)]">
            Uniformes empresariais, escolares, linha branca e agro/brim com acabamento próprio.
          </p>

          <div className="mt-6 flex flex-col gap-1.5">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit text-lg font-semibold tabular-nums text-white no-underline transition-colors hover:text-[var(--accent)]"
            >
              {BRAND.whatsappDisplay}
            </a>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit text-sm text-[var(--ink-light-muted)] no-underline transition-colors hover:text-white"
            >
              {BRAND.instagramHandle}
            </a>
          </div>
        </div>

        <div className="md:col-span-4">
          <h2 className="m-0 mb-4 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ink-light-muted)]">
            Linhas
          </h2>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
            {UNIFORM_LINES.map((line) => (
              <li key={line.slug}>
                <Link
                  to={`/linhas/${line.slug}`}
                  className="text-sm text-[var(--ink-light)]/85 no-underline transition-colors hover:text-white"
                >
                  {line.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="m-0 mb-4 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ink-light-muted)]">
            Ello
          </h2>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
            <li>
              <Link
                to="/atelie"
                className="text-sm text-[var(--ink-light)]/85 no-underline transition-colors hover:text-white"
              >
                O Ateliê
              </Link>
            </li>
            <li>
              <Link
                to="/contato"
                className="text-sm text-[var(--ink-light)]/85 no-underline transition-colors hover:text-white"
              >
                Contato
              </Link>
            </li>
            <li>
              <Link
                to="/#duvidas"
                className="text-sm text-[var(--ink-light)]/85 no-underline transition-colors hover:text-white"
              >
                Perguntas frequentes
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={handleBackToTop}
                className="cursor-pointer border-0 bg-transparent p-0 text-sm text-[var(--ink-light-muted)] transition-colors hover:text-white"
              >
                Voltar ao topo
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Wordmark monumental */}
      <div className="site-container overflow-hidden pb-6 pt-2">
        <p
          aria-hidden="true"
          className="font-editorial m-0 select-none whitespace-nowrap text-center text-[clamp(2.8rem,10.8vw,9.4rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.025em] text-white/[0.08]"
        >
          Ello Uniformes<span className="text-[var(--accent)]/75">.</span>
        </p>
      </div>

      {/* Barra legal */}
      <div className="site-container flex flex-col justify-between gap-2 border-t border-[var(--line-dark)] py-6 text-xs text-[var(--ink-light-muted)] sm:flex-row">
        <p className="m-0">
          © {year} {BRAND.name}
        </p>
        <p className="m-0">
          {BRAND.city} · {BRAND.state}
        </p>
      </div>
    </footer>
  );
}
