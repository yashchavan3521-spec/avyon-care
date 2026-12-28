import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { Language } from '../types';

const LANGUAGE_OPTIONS: { code: Language; label: string; short: string }[] = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'mr', label: 'मराठी', short: 'मराठी' },
  { code: 'hi', label: 'हिन्दी', short: 'हिन्दी' },
];

interface LanguageSwitcherProps {
  variant?: 'dropdown' | 'segmented';
  onSelect?: () => void;
}

export function LanguageSwitcher({ variant = 'dropdown', onSelect }: LanguageSwitcherProps) {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open || variant !== 'dropdown') return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open, variant]);

  const current = LANGUAGE_OPTIONS.find((item) => item.code === language) ?? LANGUAGE_OPTIONS[0];

  if (variant === 'segmented') {
    return (
      <div role="group" aria-label={t.nav.languageLabel} className="grid grid-cols-3 border border-border bg-surface">
        {LANGUAGE_OPTIONS.map((option, idx) => {
          const isActive = option.code === language;
          return (
            <button
              key={option.code}
              type="button"
              onClick={() => {
                setLanguage(option.code);
                onSelect?.();
              }}
              aria-pressed={isActive}
              lang={option.code}
              className={`min-h-[44px] px-2 text-sm font-medium transition-colors cursor-pointer ${
                idx > 0 ? 'border-l border-border' : ''
              } ${
                isActive
                  ? 'bg-ink text-cream'
                  : 'text-ink hover:bg-beige'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.nav.languageLabel}: ${current.label}`}
        className="inline-flex min-h-[40px] items-center gap-1.5 border border-border bg-surface px-2.5 sm:px-3 text-xs sm:text-[13px] font-medium text-ink transition-colors hover:border-ink cursor-pointer"
      >
        <Globe className="h-3.5 w-3.5 text-ink-muted shrink-0" aria-hidden="true" />
        <span lang={current.code} className="leading-none">
          {current.short}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-ink-muted transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t.nav.languageLabel}
          className="absolute right-0 mt-1.5 min-w-[144px] border border-border-strong bg-surface py-1 z-50"
        >
          {LANGUAGE_OPTIONS.map((option) => {
            const isSelected = option.code === language;
            return (
              <li key={option.code} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  lang={option.code}
                  onClick={() => {
                    setLanguage(option.code);
                    setOpen(false);
                    onSelect?.();
                  }}
                  className={`flex w-full min-h-[40px] items-center justify-between px-3.5 text-left text-sm transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-beige/70 font-medium text-ink'
                      : 'text-ink-muted hover:bg-beige/40 hover:text-ink'
                  }`}
                >
                  <span>{option.label}</span>
                  {isSelected && <Check className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
