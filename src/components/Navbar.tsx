import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Navbar() {
  const { t, language } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll and close on Escape when mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKey);
    };
  }, [menuOpen]);

  const primaryLinks = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/about', label: t.nav.about },
    { to: '/doctors', label: t.nav.doctors },
    { to: '/services', label: t.nav.services },
    { to: '/pricing', label: t.nav.pricing },
    { to: '/patient-rights', label: t.nav.patientRights },
  ];

  const isDevanagari = language === 'mr' || language === 'hi';

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2.5 focus:text-sm focus:text-cream"
      >
        {t.meta.skipToContent}
      </a>

      <header
        className={`sticky top-0 z-40 bg-cream transition-colors duration-200 border-b ${
          scrolled || menuOpen ? 'border-border' : 'border-transparent'
        }`}
      >
        <div className="mx-auto flex h-[68px] lg:h-[76px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          {/* Wordmark */}
          <Link
            to="/"
            className="group flex flex-col justify-center shrink-0 min-h-[44px]"
            aria-label="AVYON CARE — Home"
          >
            <span className="font-sans text-[15px] sm:text-[17px] font-semibold tracking-[0.14em] text-ink leading-none">
              AVYON <span className="font-normal text-accent-text">CARE</span>
            </span>
            <span className="mt-1 text-[10px] tracking-[0.1em] uppercase text-ink-subtle leading-none">
              {t.nav.brandSubline}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6"
          >
            {primaryLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `relative py-2 whitespace-nowrap transition-colors duration-200 ${
                    isDevanagari ? 'text-[14px]' : 'text-[13.5px]'
                  } ${
                    isActive
                      ? 'font-medium text-ink after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-accent'
                      : 'text-ink-muted hover:text-ink after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:scale-x-0 after:bg-border-strong after:origin-left after:transition-transform after:duration-200 hover:after:scale-x-100'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <div className="h-4 w-px bg-border mx-0.5" aria-hidden="true" />

            <LanguageSwitcher variant="dropdown" />

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `inline-flex min-h-[40px] items-center whitespace-nowrap px-4 text-[13px] font-medium transition-colors duration-200 ${
                  isActive
                    ? 'bg-ink text-cream'
                    : 'bg-accent text-surface hover:bg-accent-hover'
                }`
              }
            >
              {t.nav.contact}
            </NavLink>
          </nav>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <LanguageSwitcher variant="dropdown" />
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
              className="flex h-11 w-11 items-center justify-center border border-border bg-surface text-ink transition-colors hover:border-ink cursor-pointer"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer — smooth expand/collapse using CSS grid row transition */}
        <div
          id="mobile-nav-drawer"
          aria-hidden={!menuOpen}
          className={`lg:hidden fixed inset-x-0 top-[68px] bottom-0 z-40 transition-opacity duration-250 ${
            menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        >
          {/* Scrim */}
          <div
            className="absolute inset-0 bg-ink/35"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Panel */}
          <nav
            aria-label="Mobile navigation"
            className={`relative flex max-h-[calc(100dvh-68px)] flex-col overflow-y-auto border-b border-border-strong bg-cream px-5 pb-8 pt-3 transition-transform duration-250 ease-out ${
              menuOpen ? 'translate-y-0' : '-translate-y-3'
            }`}
          >
            <ul className="divide-y divide-border border-y border-border">
              {[...primaryLinks, { to: '/contact', label: t.nav.contact, end: false }].map(
                (link) => (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      end={link.end}
                      tabIndex={menuOpen ? 0 : -1}
                      onClick={() => setMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex min-h-[54px] items-center justify-between text-[17px] transition-colors ${
                          isActive
                            ? 'font-medium text-accent-text'
                            : 'text-ink hover:text-accent-text'
                        }`
                      }
                    >
                      <span>{link.label}</span>
                      <span
                        className="text-xs text-ink-subtle"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </NavLink>
                  </li>
                ),
              )}
            </ul>

            <div className="mt-6">
              <p className="mb-2.5 text-[11px] font-medium tracking-[0.12em] uppercase text-ink-subtle">
                {t.nav.languageLabel}
              </p>
              <LanguageSwitcher
                variant="segmented"
                onSelect={() => setMenuOpen(false)}
              />
            </div>

            <div className="mt-6">
              <Link
                to="/contact"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center bg-accent px-5 text-sm font-medium text-surface transition-colors hover:bg-accent-hover"
              >
                {t.nav.contact}
              </Link>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
