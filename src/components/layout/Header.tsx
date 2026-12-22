import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { buildWhatsAppUrl } from '../../data/brand';
import { scrollToElementById } from '../../lib/motion';
import { CloseIcon, MenuIcon } from '../ui/BrandIcons';

const NAV_ITEMS = [
  { to: '/#linhas', hash: '#linhas', label: 'Linhas', isAnchor: true },
  { to: '/#qualidade', hash: '#qualidade', label: 'Qualidade', isAnchor: true },
  { to: '/atelie', hash: '', label: 'Ateliê', isAnchor: false },
  { to: '/contato', hash: '', label: 'Contato', isAnchor: false },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const location = useLocation();
  const isLightPageTop = location.pathname === '/contato';

  useEffect(() => {
    setMenuOpen(false);
    setHidden(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const onScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      setScrolled(currentY > 24);

      if (menuOpen || currentY <= 80) {
        setHidden(false);
        lastScrollY.current = currentY;
        return;
      }

      const delta = currentY - lastScrollY.current;
      // Ignora micro-oscilações de trackpad/inércia
      if (Math.abs(delta) < 8) return;

      if (delta > 0 && currentY > 100) {
        setHidden(true);
      } else if (delta < 0) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleNavClick = (item: (typeof NAV_ITEMS)[number]) => {
    setMenuOpen(false);
    setHidden(false);
    if (item.isAnchor && location.pathname === '/' && item.hash) {
      const targetId = item.hash.replace('#', '');
      window.setTimeout(() => {
        scrollToElementById(targetId);
      }, 20);
    }
  };

  return (
    <header
      onFocus={() => setHidden(false)}
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
        hidden && !menuOpen ? '-translate-y-full' : 'translate-y-0'
      } ${
        scrolled || menuOpen || isLightPageTop
          ? 'border-b border-[var(--line-dark)] bg-[#0d0c0c]/95 backdrop-blur-md'
          : 'border-b-0 bg-gradient-to-b from-[#0d0c0c]/80 via-[#0d0c0c]/25 to-transparent'
      }`}
      style={{ height: 'var(--header-height)' }}
    >
      <div className="site-container flex h-full items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center no-underline"
          aria-label="Ello Uniformes — Início"
        >
          <img
            src="./images/logo-ello-light.png"
            alt="Ello Uniformes"
            className="h-10 w-auto object-contain sm:h-11"
          />
        </Link>

        <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) =>
            item.isAnchor ? (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => handleNavClick(item)}
                className="text-sm font-medium text-[var(--ink-light)]/85 no-underline transition-colors duration-150 hover:text-white"
              >
                {item.label}
              </Link>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => handleNavClick(item)}
                className={({ isActive }) =>
                  `text-sm font-medium no-underline transition-colors duration-150 ${
                    isActive
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--ink-light)]/85 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press hidden items-center justify-center bg-[var(--accent-action)] px-4 py-2.5 text-sm font-semibold text-white no-underline hover:bg-[var(--accent-action-hover)] sm:inline-flex"
          >
            <span>Orçamento</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="btn-press inline-flex h-10 w-10 items-center justify-center border border-[var(--line-dark)] bg-[#0d0c0c]/80 text-white md:hidden"
          >
            {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-b border-[var(--line-dark)] bg-[#0d0c0c] px-6 py-6 md:hidden"
        >
          <nav aria-label="Navegação mobile" className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => handleNavClick(item)}
                className="font-display border-b border-[var(--line-dark)] pb-3 text-3xl uppercase tracking-wide text-white no-underline"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="btn-press mt-2 inline-flex items-center justify-center bg-[var(--accent-action)] px-5 py-3.5 text-sm font-semibold text-white no-underline"
            >
              <span>Falar no WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
