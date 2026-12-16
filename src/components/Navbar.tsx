import { useEffect, useState } from 'react';
import { Menu, Phone, X, Instagram } from 'lucide-react';
import { BRAND, buildGeneralWhatsAppUrl } from '../data/studioData';
import { WhatsAppIcon } from './BrandIcons';

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Experience', href: '#experience' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onOpenBooking: (service?: string) => void;
}

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled || mobileOpen
            ? 'bg-[#08090B]/92 backdrop-blur-md border-b border-[#C7C9CC]/12'
            : 'bg-gradient-to-b from-[#08090B]/80 via-[#08090B]/35 to-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-8 lg:h-20 lg:px-14">
          {/* Zone 1: Brand mark only */}
          <a
            href="#top"
            aria-label="K71 Detailing Studio Home"
            className="flex shrink-0 items-center whitespace-nowrap focus-visible:outline-offset-4"
          >
            <img
              src={BRAND.logoSrc}
              alt="K71 Detailing Studio"
              width={180}
              height={68}
              decoding="sync"
              className="h-9 w-auto object-contain sm:h-10 lg:h-11"
            />
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 lg:flex xl:gap-9"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  if (link.href === '#top') {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="group relative py-2 text-[13px] font-medium tracking-[0.14em] uppercase text-[#C7C9CC] transition-colors duration-200 hover:text-[#F5F5F3] whitespace-nowrap shrink-0"
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#00D6E8] transition-transform duration-200 ease-out group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action (plus mobile menu button) */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="hidden h-10 items-center justify-center rounded-sm border border-[#00D6E8]/70 bg-[#00D6E8] px-5 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#08090B] transition-colors duration-200 hover:bg-[#F5F5F3] hover:border-[#F5F5F3] cursor-pointer whitespace-nowrap shrink-0 lg:inline-flex"
            >
              Book Now
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#C7C9CC]/20 text-[#F5F5F3] transition-colors hover:border-[#00D6E8] hover:text-[#00D6E8] cursor-pointer lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen luxury drawer */}
      <div
        id="mobile-navigation-drawer"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-30 flex flex-col justify-between gap-6 overflow-y-auto bg-[#08090B] px-6 pb-8 pt-20 transition-all duration-300 ease-out lg:hidden ${
          mobileOpen
            ? 'pointer-events-auto opacity-100 translate-y-0'
            : 'pointer-events-none opacity-0 -translate-y-4'
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col border-t border-[#C7C9CC]/14">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => {
                setMobileOpen(false);
                if (link.href === '#top') {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="flex items-center justify-between border-b border-[#C7C9CC]/14 py-3.5 font-display text-[22px] tracking-[0.08em] uppercase text-[#F5F5F3] transition-colors hover:text-[#00D6E8]"
            >
              <span>{link.label}</span>
              <span className="font-sans text-xs tracking-[0.2em] text-[#9BA0A6] tabular-nums">
                0{idx + 1}
              </span>
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenBooking();
            }}
            className="flex h-12 w-full items-center justify-center rounded-sm bg-[#00D6E8] px-6 text-xs font-semibold tracking-[0.16em] uppercase text-[#08090B] cursor-pointer"
          >
            Book Your Detailing
          </button>

          <div className="grid grid-cols-2 gap-3">
            <a
              href={BRAND.phoneHref}
              className="flex h-11 items-center justify-center gap-2 rounded-sm border border-[#C7C9CC]/24 text-xs font-medium tracking-[0.12em] uppercase text-[#F5F5F3]"
            >
              <Phone className="h-4 w-4 text-[#00D6E8]" strokeWidth={1.5} />
              <span>Call Studio</span>
            </a>
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 items-center justify-center gap-2 rounded-sm border border-[#C7C9CC]/24 text-xs font-medium tracking-[0.12em] uppercase text-[#F5F5F3]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#00D6E8]" />
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#9BA0A6]">
            <a href={BRAND.phoneHref} className="tabular-nums hover:text-[#00D6E8]">
              {BRAND.phoneDisplay}
            </a>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-w-0 items-center gap-1.5 text-[#C7C9CC] hover:text-[#00D6E8]"
            >
              <Instagram className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
              <span className="truncate">{BRAND.instagramHandle}</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
