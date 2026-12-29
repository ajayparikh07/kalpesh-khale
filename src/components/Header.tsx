import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { StudioLogo } from './StitchArtwork';

const NAV_ITEMS = [
  { href: '#cast', label: 'CLIENTS' },
  { href: '#private-screening', label: 'MUSIC' },
  { href: '#proud-moments', label: 'WORK' },
  { href: '#services', label: 'SERVICES' },
  { href: '#the-artist', label: 'ABOUT' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      id="site-header"
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-state-change ${
        scrolled || mobileOpen
          ? 'bg-surface/95 backdrop-blur-md border-outline-variant/40'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-page-margin h-20 md:h-24 flex items-center justify-between gap-8">
        <a
          href="#hero"
          aria-label="Invention Studio — Home"
          className="shrink-0 whitespace-nowrap focus:outline-none focus-visible:ring-1 focus-visible:ring-primary"
        >
          <StudioLogo className="w-[140px] md:w-[170px] h-auto block" />
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="font-label text-label-sm uppercase text-on-surface hover:text-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-gutter-md shrink-0">
          <a
            href="#contact"
            className="bg-primary text-on-primary hover:bg-gold-bright px-4 lg:px-6 py-2.5 lg:py-3 rounded-sm font-label text-label-sm uppercase transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            WORK WITH KK
          </a>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 inline-flex items-center justify-center border border-outline-variant text-on-surface hover:border-primary hover:text-primary rounded-sm transition-colors duration-state-change"
          >
            {mobileOpen ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden bg-surface border-t border-outline-variant px-gutter-lg py-gutter-lg"
        >
          <ul className="flex flex-col gap-gutter-md">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 font-label text-label-lg uppercase text-on-surface hover:text-primary transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
