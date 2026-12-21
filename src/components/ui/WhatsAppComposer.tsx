import { FormEvent, useMemo, useState } from 'react';
import { BRAND, UNIFORM_LINES, buildWhatsAppUrl } from '../../data/brand';
import { BuildingIcon, CapIcon, ChatIcon } from './BrandIcons';

interface WhatsAppComposerProps {
  initialLine?: string;
  compact?: boolean;
}

type AudienceProfile = 'Empresa' | 'Escola / Família';

export function WhatsAppComposer({
  initialLine = 'Uniformes Empresariais',
  compact = false,
}: WhatsAppComposerProps) {
  const [profile, setProfile] = useState<AudienceProfile>(
    initialLine.toLowerCase().includes('escolar') ? 'Escola / Família' : 'Empresa'
  );
  const [line, setLine] = useState<string>(initialLine);
  const [name, setName] = useState('');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  const lineOptions = useMemo(() => UNIFORM_LINES.map((item) => item.title), []);

  const composedMessage = useMemo(() => {
    const parts = [
      `Olá, ${BRAND.name}! Vim pelo site.`,
      `Perfil: ${profile}.`,
      `Interesse: ${line}.`,
    ];
    if (name.trim()) parts.push(`Nome / Empresa: ${name.trim()}.`);
    if (details.trim()) parts.push(`Detalhes: ${details.trim()}`);
    else parts.push('Gostaria de conversar sobre modelos, personalização e disponibilidade.');
    return parts.join(' ');
  }, [profile, line, name, details]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) {
      setError('Informe seu nome ou o nome da empresa/escola.');
      return;
    }
    setError('');
    const url = buildWhatsAppUrl(composedMessage);
    setStatusMessage('Abrindo conversa no WhatsApp com a sua mensagem pronta.');
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-[var(--bg-light)] ${compact ? 'p-6 md:p-7' : 'p-7 md:p-9'}`}
    >
      <fieldset className="m-0 border-0 p-0">
        <legend className="mb-3 text-sm font-semibold text-[var(--ink-dark)]">
          Uniforme para:
        </legend>
        <div className="grid grid-cols-2 gap-3">
          {(['Empresa', 'Escola / Família'] as AudienceProfile[]).map((option) => {
            const active = profile === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => {
                  setProfile(option);
                  if (option === 'Escola / Família') setLine('Uniformes Escolares');
                  else if (line === 'Uniformes Escolares') setLine('Uniformes Empresariais');
                }}
                aria-pressed={active}
                className={`btn-press flex items-center justify-center gap-2 border px-4 py-3 text-sm font-semibold ${
                  active
                    ? 'border-[var(--ink-dark)] bg-[var(--ink-dark)] text-white'
                    : 'border-[var(--line-light-strong)] bg-white text-[var(--ink-dark)] hover:border-[var(--ink-dark)]'
                }`}
              >
                {option === 'Empresa' ? (
                  <BuildingIcon className="h-4 w-4" />
                ) : (
                  <CapIcon className="h-4 w-4" />
                )}
                <span>{option}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="composer-line" className="mb-1.5 block text-sm font-medium text-[var(--ink-dark)]">
            Linha
          </label>
          <select
            id="composer-line"
            name="line"
            value={line}
            onChange={(e) => setLine(e.target.value)}
            className="w-full border border-[var(--line-light-strong)] bg-white px-3.5 py-3 text-base text-[var(--ink-dark)] sm:text-sm"
          >
            {lineOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="composer-name" className="mb-1.5 block text-sm font-medium text-[var(--ink-dark)]">
            Seu nome ou empresa
          </label>
          <input
            id="composer-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Ex.: Ana · Clínica Central"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'composer-name-error' : undefined}
            className="w-full border border-[var(--line-light-strong)] bg-white px-3.5 py-3 text-base text-[var(--ink-dark)] placeholder:text-[var(--ink-dark-muted)]/70 sm:text-sm"
          />
          {error && (
            <p id="composer-name-error" role="alert" className="m-0 mt-1.5 text-xs font-medium text-[var(--accent-action)]">
              {error}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="composer-details" className="mb-1.5 block text-sm font-medium text-[var(--ink-dark)]">
          Detalhes (opcional)
        </label>
        <textarea
          id="composer-details"
          name="details"
          rows={3}
          placeholder="Ex.: 20 camisas polo grafite bordadas ou consulta de tamanho escolar."
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          className="w-full resize-y border border-[var(--line-light-strong)] bg-white px-3.5 py-3 text-base text-[var(--ink-dark)] placeholder:text-[var(--ink-dark-muted)]/70 sm:text-sm"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          className="btn-press inline-flex items-center justify-center gap-2.5 bg-[var(--accent-action)] px-6 py-3.5 text-sm font-bold uppercase tracking-[0.04em] text-white hover:bg-[var(--accent-action-hover)]"
        >
          <ChatIcon className="h-4 w-4" />
          <span>Enviar no WhatsApp</span>
        </button>

        <span className="text-sm font-medium text-[var(--ink-dark-muted)]">
          {BRAND.whatsappDisplay}
        </span>
      </div>

      <p role="status" className="sr-only">
        {statusMessage}
      </p>
    </form>
  );
}
