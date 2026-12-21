import { Link } from 'react-router-dom';
import { BRAND } from '../../data/brand';
import { ArrowRightIcon } from '../ui/BrandIcons';

export function AtelierManifestoSection() {
  return (
    <section
      id="atelie"
      className="surface-light scroll-mt-[var(--header-height)] bg-[var(--bg-light)] py-20 text-[var(--ink-dark)] md:py-28"
    >
      <div className="site-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <div className="aspect-[4/3] w-full overflow-hidden bg-[#e5e3dc]">
            <img
              src="./images/atelier-craft.jpg"
              alt="Mãos alinhando tecido grafite na mesa de corte com tesoura de alfaiate e cones de linha vermelha e cinza"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        <div className="lg:col-span-6">
          <h2 className="font-display m-0 max-w-[15ch] text-[clamp(2.5rem,4.6vw,4rem)] uppercase leading-[0.95] text-[var(--ink-dark)]">
            {BRAND.years} anos de confecção própria
          </h2>
          <p className="m-0 mt-5 max-w-[46ch] text-base leading-[1.68] text-[var(--ink-dark-muted)]">
            Em {BRAND.city}/{BRAND.state}, cuidamos do corte, da costura e do bordado dentro de casa.
            Atendimento direto, sem intermediários, para empresas e escolas da região.
          </p>
          <div className="mt-7">
            <Link
              to="/atelie"
              className="link-clean text-sm text-[var(--ink-dark)] hover:text-[var(--accent-action)]"
            >
              <span>Conheça o ateliê</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
