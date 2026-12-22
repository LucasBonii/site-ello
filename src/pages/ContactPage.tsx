import { BRAND, buildWhatsAppUrl } from '../data/brand';
import { WhatsAppComposer } from '../components/ui/WhatsAppComposer';
import { ArrowUpRightIcon, CameraIcon, MapPinIcon } from '../components/ui/BrandIcons';

export function ContactPage() {
  return (
    <section className="surface-light min-h-[calc(100svh-var(--header-height))] bg-[var(--bg-white)] pb-24 pt-[calc(var(--header-height)+3rem)] text-[var(--ink-dark)]">
      <div className="site-container grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h1 className="font-display m-0 text-[clamp(2.9rem,5.4vw,4.6rem)] uppercase leading-[1.18] text-[var(--ink-dark)]">
            Fale direto com a Ello
          </h1>
          <p className="m-0 mt-5 max-w-[42ch] text-base leading-[1.6] text-[var(--ink-dark-muted)]">
            Uniformes empresariais sob encomenda ou consulta de escolares à pronta entrega em{' '}
            {BRAND.city}/{BRAND.state}.
          </p>

          <div className="mt-9 flex flex-col gap-5">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display inline-flex w-fit items-center text-3xl text-[var(--ink-dark)] no-underline hover:text-[var(--accent-action)]"
            >
              <span className="tabular-nums">{BRAND.whatsappDisplay}</span>
            </a>

            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-clean w-fit text-sm text-[var(--ink-dark-muted)] hover:text-[var(--ink-dark)]"
            >
              <CameraIcon className="h-4 w-4" />
              <span>{BRAND.instagramHandle}</span>
            </a>

            <div className="mt-2 flex flex-col items-start border-t border-[var(--line-light)] pt-5">
              <p className="m-0 flex items-start gap-2 text-sm leading-[1.55] text-[var(--ink-dark-muted)]">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-action)]" />
                <span>
                  <strong className="font-semibold text-[var(--ink-dark)]">
                    {BRAND.streetAddress}
                  </strong>
                  <br />
                  {BRAND.neighborhood} · {BRAND.city}/{BRAND.state} · CEP {BRAND.postalCode}
                </span>
              </p>
              <a
                href={BRAND.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-clean mt-3 inline-flex w-fit text-sm text-[var(--ink-dark)] hover:text-[var(--accent-action)]"
              >
                <span>Ver no Google Maps</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <WhatsAppComposer key="contact" />
        </div>
      </div>
    </section>
  );
}
