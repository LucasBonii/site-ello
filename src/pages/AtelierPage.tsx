import { Link } from 'react-router-dom';
import { BRAND, MACRO_DETAILS, buildWhatsAppUrl } from '../data/brand';
import { ChatIcon } from '../components/ui/BrandIcons';

export function AtelierPage() {
  return (
    <>
      <section className="bg-[#0d0c0c] pb-16 pt-[calc(var(--header-height)+3rem)] text-[var(--ink-light)] md:pb-24">
        <div className="site-container">
          <h1 className="font-display m-0 max-w-[16ch] text-[clamp(3rem,6vw,5.2rem)] uppercase leading-[1.18] text-white">
            {BRAND.years} anos de confecção em {BRAND.city}
          </h1>
          <p className="m-0 mt-5 max-w-[52ch] text-lg leading-[1.6] text-[var(--ink-light-muted)]">
            Da escolha do tecido ao bordado final, produzimos uniformes empresariais e escolares
            com acabamento firme e atendimento próximo.
          </p>

          <div className="mt-12 aspect-[16/9] w-full overflow-hidden bg-[var(--bg-dark-surface)]">
            <img
              src="./images/atelier-craft.jpg"
              alt="Mesa de corte do ateliê com tecido grafite, tesoura de alfaiate e cones de linha vermelha e cinza"
              className="h-full w-full object-cover"
              loading="eager"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#141313] py-20 text-[var(--ink-light)]">
        <div className="site-container grid grid-cols-1 gap-7 md:grid-cols-3">
          {MACRO_DETAILS.map((macro) => (
            <div key={macro.id}>
              <div className="aspect-[4/3] overflow-hidden bg-[#0d0c0c]">
                <img
                  src={macro.image}
                  alt={macro.imageAlt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <h2 className="m-0 mt-4 text-lg font-bold text-white">{macro.title}</h2>
              <p className="m-0 mt-1.5 text-sm leading-[1.55] text-[var(--ink-light-muted)]">
                {macro.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="surface-light bg-[var(--bg-light)] py-20 text-[var(--ink-dark)]">
        <div className="site-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <h2 className="font-display m-0 max-w-[14ch] text-[clamp(2.4rem,4.5vw,3.8rem)] uppercase leading-[1.18]">
            Vamos conversar sobre o seu uniforme?
          </h2>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex items-center gap-2.5 bg-[var(--accent-action)] px-6 py-4 text-sm font-bold uppercase tracking-[0.04em] text-white no-underline hover:bg-[var(--accent-action-hover)]"
            >
              <ChatIcon className="h-4 w-4" />
              <span>Falar no WhatsApp</span>
            </a>
            <Link to="/contato" className="link-clean text-sm text-[var(--ink-dark)]">
              <span>Montar mensagem</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
