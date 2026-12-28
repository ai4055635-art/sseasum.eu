import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { StarYakLogo } from './StarYakLogo';

const NAV_LINKS = [
  { href: '/#projekte', label: 'Projekte' },
  { href: '/downloads', label: 'Downloads' },
  { href: '/#ueber-uns', label: 'Über uns' },
  { href: '/#kundenservice', label: 'Kundenservice' },
  { href: '/#rechtliches', label: 'Rechtliches' },
];

interface NavbarProps {
  currentPath: '/' | '/downloads';
  onNavigate: (href: string) => void;
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#08080c]/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-base font-bold tracking-tight text-[#f4f3fb] transition-opacity hover:opacity-90"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full border border-white/[0.1] bg-white/[0.04] p-1">
            <StarYakLogo className="h-full w-full" />
          </span>
          <span className="font-display">StarYak Studios Entwicklungen</span>
        </a>

        {/* Zone 2: 5 Clean Single-Line Nav Links */}
        <nav
          aria-label="Hauptnavigation"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = link.href === '/downloads' && currentPath === '/downloads';
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 text-sm font-medium underline-offset-4 transition-colors duration-150 hover:text-[#f4f3fb] hover:underline ${
                  isActive ? 'text-[#f4f3fb] underline decoration-[#7c5cff]' : 'text-[#a9a7be]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="https://staryak.chat"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full bg-[#7c5cff] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#6c4dff] md:inline-flex"
          >
            <span>StarYak Chat öffnen</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/[0.1] bg-white/[0.04] text-[#f4f3fb] transition-colors hover:bg-white/[0.08] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-white/[0.08] bg-[#0b0b12] px-4 pb-5 pt-3 md:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = link.href === '/downloads' && currentPath === '/downloads';
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-full px-3 py-2 text-base font-medium transition-colors hover:bg-white/[0.06] hover:text-white ${
                    isActive ? 'bg-white/[0.06] text-white' : 'text-[#d8d6eb]'
                  }`}
                >
                  <span>{link.label}</span>
                </a>
              );
            })}
            <a
              href="https://staryak.chat"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#7c5cff] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6c4dff]"
            >
              <span>StarYak Chat öffnen</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
