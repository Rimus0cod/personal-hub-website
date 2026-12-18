import { useEffect, useId, useRef, useState } from 'react';
import { ExternalLink, Menu, X } from 'lucide-react';
import { LOCALES, LOCALE_META, localizePath, type Locale } from '@/i18n';

interface NavLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

interface MobileNavProps {
  locale: Locale;
  pathname: string;
  navItems: NavLinkItem[];
  labels: {
    openMenu: string;
    closeMenu: string;
    menuTitle: string;
    languageLabel: string;
  };
}

export default function MobileNav({
  locale,
  pathname,
  navItems,
  labels,
}: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const drawerId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={drawerId}
        aria-label={open ? labels.closeMenu : labels.openMenu}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-text-primary transition-colors hover:border-border-strong hover:bg-surface-elevated"
      >
        {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>

      {open && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-xs transition-opacity duration-150"
          />
          <div
            id={drawerId}
            role="dialog"
            aria-modal="true"
            aria-label={labels.menuTitle}
            className="fixed inset-x-4 top-4 z-50 mx-auto max-h-[calc(100dvh-2rem)] max-w-lg overflow-y-auto overscroll-contain rounded-2xl border border-border bg-surface p-5 shadow-2xl transition-transform duration-150"
          >
            <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
              <span className="text-sm font-semibold text-text-primary">{labels.menuTitle}</span>
              <button
                ref={closeRef}
                type="button"
                aria-label={labels.closeMenu}
                onClick={() => {
                  setOpen(false);
                  triggerRef.current?.focus();
                }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-text-secondary hover:bg-surface-elevated hover:text-text-primary"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-text-primary transition-colors hover:bg-surface-elevated"
                >
                  <span>{item.label}</span>
                  {item.external && (
                    <ExternalLink size={15} className="text-text-secondary" aria-hidden="true" />
                  )}
                </a>
              ))}
            </nav>

            <div className="mt-5 border-t border-border pt-4">
              <p className="mb-2.5 text-xs font-medium text-text-muted">
                {labels.languageLabel}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {LOCALES.map((item) => {
                  const active = item === locale;
                  return (
                    <a
                      key={item}
                      href={localizePath(pathname, item)}
                      hrefLang={item}
                      aria-current={active ? 'page' : undefined}
                      data-analytics-event="language_select"
                      data-analytics-locale={item}
                      onClick={() => setOpen(false)}
                      className={`flex min-h-[44px] items-center justify-center rounded-xl border text-xs font-semibold transition-colors ${
                        active
                          ? 'border-accent bg-accent text-[#080D16]'
                          : 'border-border bg-bg text-text-secondary hover:border-border-strong hover:text-text-primary'
                      }`}
                    >
                      {LOCALE_META[item].shortLabel}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
