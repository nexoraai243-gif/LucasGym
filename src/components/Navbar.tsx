import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { GYM_INFO, NAV_LINKS } from '../data/gymData';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-white/10 bg-[#050505]/95 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#050505]/80 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:h-20 sm:px-6 lg:px-8">
        {/* Zone 1: Pure text wordmark (no logo icon) */}
        <a
          href="#inicio"
          onClick={() => setMobileOpen(false)}
          className="font-display whitespace-nowrap shrink-0 text-2xl font-bold tracking-[0.14em] text-white transition-colors hover:text-[#F2D58A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
        >
          GINÁSIO <span className="text-[#D4AF37]">VIP</span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative whitespace-nowrap shrink-0 py-1 text-xs font-semibold tracking-[0.16em] text-[#A1A1A1] transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-[#D4AF37] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action CTA + mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={GYM_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden whitespace-nowrap shrink-0 bg-[#D4AF37] px-5 py-2.5 text-xs font-bold tracking-[0.14em] text-[#050505] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#F2D58A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] sm:inline-flex"
          >
            CONTACTAR
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="inline-flex h-11 w-11 items-center justify-center border border-white/15 bg-[#101010]/80 text-white transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Smooth mobile navigation drawer */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-white/10 bg-[#050505]/98 transition-[max-height,opacity] duration-300 lg:hidden ${
          mobileOpen ? 'max-h-[480px] opacity-100' : 'pointer-events-none max-h-0 border-t-transparent opacity-0'
        }`}
      >
        <nav aria-label="Menu móvel" className="mx-auto flex max-w-7xl flex-col px-6 py-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="border-b border-white/8 py-3.5 font-display text-xl font-semibold tracking-[0.14em] text-white transition-colors hover:text-[#D4AF37]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={GYM_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-6 flex min-h-12 items-center justify-center bg-[#D4AF37] px-6 py-3 text-xs font-bold tracking-[0.16em] text-[#050505] transition-colors hover:bg-[#F2D58A]"
          >
            CONTACTAR AGORA
          </a>
        </nav>
      </div>
    </header>
  );
}
