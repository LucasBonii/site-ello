import { Link, useLocation } from 'react-router-dom';
import { BRAND, UNIFORM_LINES, buildWhatsAppUrl } from '../../data/brand';
import { scrollToElementById, scrollToTopSmooth } from '../../lib/motion';

export function Footer() {
  const year = new Date().getFullYear();
  const location = useLocation();

  const handleBackToTop = () => {
    scrollToTopSmooth();
  };

  const handleAnchorClick = (hashId: string) => {
    if (location.pathname === '/') {
      window.setTimeout(() => scrollToElementById(hashId), 20);
    }
  };

  return (
    <footer className="relative z-30 overflow-hidden border-t border-[var(--line-dark)] bg-[#0d0c0c] text-[var(--ink-light)]">
      {/* Corpo editorial compacto */}
      <div className="site-container grid grid-cols-1 gap-10 pb-2 pt-12 md:grid-cols-12 md:pb-3 md:pt-14">
        <div className="md:col-span-5">
          <img
            src="./images/logo-ello-light.png"
            alt="Ello Uniformes"
            className="h-11 w-auto object-contain"
          />
          <p className="m-0 mt-4 max-w-[38ch] text-[0.95rem] leading-[1.6] text-[var(--ink-light-muted)]">
            Há {BRAND.years} anos confeccionando uniformes empresariais, escolares, linha branca e
            agro/brim em {BRAND.city}/{BRAND.state}.
          </p>

          <div className="mt-5 flex flex-col gap-1.5">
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

          <p className="m-0 mt-6 text-xs text-[var(--ink-light-muted)]/80">
            © {year} {BRAND.name} · {BRAND.city}, {BRAND.state}
          </p>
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
                to="/#localizacao"
                onClick={() => handleAnchorClick('localizacao')}
                className="text-sm text-[var(--ink-light)]/85 no-underline transition-colors hover:text-white"
              >
                Localização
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
                onClick={() => handleAnchorClick('duvidas')}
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

      {/* Detalhe compacto em contornos vazados com extensão full-width */}
      <div className="relative w-full overflow-hidden bg-[#0d0c0c] pb-3 pt-2 sm:pb-4 sm:pt-3">
        <svg
          aria-hidden="true"
          viewBox="0 0 1920 220"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="footer-wing-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f4f3ef" stopOpacity="0.22" />
              <stop offset="16%" stopColor="#f4f3ef" stopOpacity="0.72" />
              <stop offset="28%" stopColor="#f4f3ef" stopOpacity="0.6" />
              <stop offset="33%" stopColor="#f4f3ef" stopOpacity="0" />
              <stop offset="67%" stopColor="#f4f3ef" stopOpacity="0" />
              <stop offset="72%" stopColor="#f4f3ef" stopOpacity="0.6" />
              <stop offset="84%" stopColor="#f4f3ef" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#f4f3ef" stopOpacity="0.22" />
            </linearGradient>
          </defs>

          {/* Contorno suave contínuo de fundo */}
          <path
            d="M0,104 C210,72 410,126 640,94 C860,64 1080,122 1320,88 C1540,58 1740,106 1920,82"
            fill="none"
            stroke="rgba(244,243,239,0.08)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />

          {/* Linha principal de contorno nas laterais */}
          <path
            d="M0,132 C160,108 320,144 480,120 C560,110 610,116 640,116 M1280,122 C1330,122 1410,104 1560,128 C1700,150 1820,118 1920,126"
            fill="none"
            stroke="url(#footer-wing-stroke)"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />

          {/* Costura pontilhada principal nas laterais */}
          <path
            d="M0,142 C160,118 320,154 480,130 C560,120 610,126 640,126 M1280,132 C1330,132 1410,114 1560,138 C1700,160 1820,128 1920,136"
            fill="none"
            stroke="url(#footer-wing-stroke)"
            strokeWidth="1.15"
            strokeDasharray="6 6"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div className="relative z-10 mx-auto w-full max-w-[800px] px-5 sm:px-6">
          <img
            src="./images/footer-contours.png"
            alt="Ilustração em contornos com fita métrica, carretel, tesoura, máquina de costura e botão sobre linha de costura"
            className="pointer-events-none mx-auto block w-full select-none opacity-80 [mask-image:linear-gradient(to_right,transparent_0%,black_5%,black_95%,transparent_100%)]"
            loading="eager"
          />
        </div>
      </div>
    </footer>
  );
}
