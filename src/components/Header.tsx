import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenInquiry: () => void;
}

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
];

export function Header({ onOpenInquiry }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-gutter-lg flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#top"
          className="font-label text-[13px] font-medium uppercase tracking-[0.14em] text-on-surface hover:text-accent transition-colors duration-200 whitespace-nowrap shrink-0"
        >
          Lumen Studio
        </a>

        {/* Zone 2: Clean single-line nav links */}
        <nav aria-label="Main menu" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-label text-[12px] font-medium uppercase tracking-[0.12em] text-on-surface hover:text-accent underline-offset-4 hover:underline transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Zone 3: Single primary action (desktop) + mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenInquiry}
            className="hidden md:inline-flex items-center justify-center px-5 py-2 font-label text-[12px] font-medium uppercase tracking-[0.12em] text-on-primary bg-primary hover:bg-accent transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Inquire
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center gap-2 font-label text-[12px] font-medium uppercase tracking-[0.12em] text-on-surface border border-outline-variant px-3 py-2 hover:border-primary transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {mobileOpen ? <X size={15} /> : <Menu size={15} />}
            <span>{mobileOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-outline-variant bg-surface px-page-margin-mobile py-6"
        >
          <div className="flex flex-col gap-5">
            <nav aria-label="Mobile menu">
              <ul className="flex flex-col gap-4">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block font-label text-[14px] font-medium uppercase tracking-[0.12em] text-on-surface hover:text-accent py-1"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="pt-4 border-t border-outline-variant">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenInquiry();
                }}
                className="w-full py-3 font-label text-[12px] font-medium uppercase tracking-[0.12em] text-on-primary bg-primary hover:bg-accent transition-colors duration-200 cursor-pointer"
              >
                Start a Commission
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
