import { Link } from 'react-router-dom';
import { BRAND, UNIFORM_LINES, buildWhatsAppUrl } from '../../data/brand';
import { CameraIcon, ChatIcon } from '../ui/BrandIcons';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0d0c0c] text-[var(--ink-light)]">
      <div className="site-container grid grid-cols-1 gap-10 py-16 md:grid-cols-12 md:py-20">
        <div className="flex flex-col gap-5 md:col-span-5">
          <img
            src="./images/logo-ello-light.png"
            alt="Ello Uniformes"
            className="h-14 w-auto self-start object-contain"
          />
          <p className="m-0 max-w-sm text-[0.95rem] leading-[1.6] text-[var(--ink-light-muted)]">
            Há {BRAND.years} anos confeccionando uniformes empresariais e escolares em{' '}
            {BRAND.city}/{BRAND.state}.
          </p>
          <div className="flex flex-wrap items-center gap-5 pt-1">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex items-center gap-2 bg-[var(--accent-action)] px-5 py-3 text-sm font-semibold text-white no-underline hover:bg-[var(--accent-action-hover)]"
            >
              <ChatIcon className="h-4 w-4" />
              <span>{BRAND.whatsappDisplay}</span>
            </a>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-clean text-sm text-[var(--ink-light)]/85 hover:text-white"
            >
              <CameraIcon className="h-4 w-4" />
              <span>{BRAND.instagramHandle}</span>
            </a>
          </div>
        </div>

        <div className="md:col-span-3">
          <h2 className="m-0 mb-4 text-sm font-semibold text-white">Linhas</h2>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
            {UNIFORM_LINES.map((line) => (
              <li key={line.slug}>
                <Link
                  to={`/linhas/${line.slug}`}
                  className="text-sm text-[var(--ink-light-muted)] no-underline transition-colors hover:text-white"
                >
                  {line.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="m-0 mb-4 text-sm font-semibold text-white">Ello</h2>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
            <li>
              <Link to="/atelie" className="text-sm text-[var(--ink-light-muted)] no-underline hover:text-white">
                O Ateliê
              </Link>
            </li>
            <li>
              <Link to="/contato" className="text-sm text-[var(--ink-light-muted)] no-underline hover:text-white">
                Contato
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="m-0 mb-4 text-sm font-semibold text-white">Onde estamos</h2>
          <p className="m-0 text-sm leading-[1.6] text-[var(--ink-light-muted)]">
            {BRAND.city} · {BRAND.state}
          </p>
        </div>
      </div>

      <div className="site-container flex flex-col justify-between gap-2 border-t border-[var(--line-dark)] py-6 text-xs text-[var(--ink-light-muted)] sm:flex-row">
        <p className="m-0">© {year} {BRAND.name}</p>
        <p className="m-0">{BRAND.years} anos de confecção própria</p>
      </div>
    </footer>
  );
}
