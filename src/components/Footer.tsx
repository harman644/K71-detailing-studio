import { Instagram, MapPin, Phone } from 'lucide-react';
import {
  BRAND,
  SERVICES,
  buildGeneralWhatsAppUrl,
  type ServiceItem,
} from '../data/studioData';
import { BrandAccentRule, WhatsAppIcon } from './BrandIcons';

interface FooterProps {
  onSelectService: (service: ServiceItem) => void;
  onOpenBooking: (service?: string) => void;
}

const FOOTER_NAV = [
  { label: 'Home', href: '#top' },
  { label: 'About K71', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Studio Experience', href: '#experience' },
  { label: 'Transformation Gallery', href: '#gallery' },
  { label: 'Instagram', href: '#instagram' },
  { label: 'Location & Contact', href: '#contact' },
];

export function Footer({ onSelectService, onOpenBooking }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-matte-obsidian relative border-t border-[#C7C9CC]/16">
      <div className="studio-hairline absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="mx-auto max-w-[1440px] px-5 pb-12 pt-20 sm:px-8 lg:px-14 lg:pt-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <a href="#top" aria-label="Back to top" className="inline-block">
              <img
                src={BRAND.logoSrc}
                alt="K71 Detailing Studio"
                width={210}
                height={78}
                className="h-13 w-auto object-contain"
              />
            </a>
            <p className="mt-6 font-display text-lg tracking-[0.14em] uppercase text-[#F5F5F3]">
              {BRAND.name}
            </p>
            <p className="mt-2 font-display text-base italic tracking-[0.04em] text-[#C7C9CC]">
              “{BRAND.tagline}”
            </p>
            <BrandAccentRule className="mt-6" />

            <div className="mt-7 flex items-center gap-3">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="K71 Detailing Studio on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#C7C9CC]/22 text-[#C7C9CC] transition-colors hover:border-[#00D6E8] hover:text-[#00D6E8]"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.6} />
              </a>
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Book on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#C7C9CC]/22 text-[#C7C9CC] transition-colors hover:border-[#00D6E8] hover:text-[#00D6E8]"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a
                href={BRAND.phoneHref}
                aria-label="Call K71 Detailing Studio"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#C7C9CC]/22 text-[#C7C9CC] transition-colors hover:border-[#00D6E8] hover:text-[#00D6E8]"
              >
                <Phone className="h-4 w-4" strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#00D6E8]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-[#C7C9CC] transition-colors hover:text-[#F5F5F3]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services column */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#00D6E8]">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="text-left text-sm text-[#C7C9CC] transition-colors hover:text-[#F5F5F3] cursor-pointer"
                  >
                    <span className="mr-2 text-xs text-[#9BA0A6] tabular-nums">
                      {service.number}
                    </span>
                    {service.shortTitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#00D6E8]">
              Studio Contact
            </h3>
            <div className="mt-5 space-y-4 text-sm text-[#C7C9CC]">
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-[#00D6E8]"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span>
                  {BRAND.addressLine1} {BRAND.addressLine2}
                </span>
              </p>
              <p>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2.5 text-[#F5F5F3] transition-colors hover:text-[#00D6E8] tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#00D6E8]" strokeWidth={1.6} aria-hidden="true" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
              </p>
              <p>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#00D6E8] break-all"
                >
                  <Instagram
                    className="h-4 w-4 shrink-0 text-[#00D6E8]"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span>{BRAND.instagramHandle}</span>
                </a>
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="mt-6 inline-flex h-10 items-center justify-center rounded-sm border border-[#00D6E8]/55 px-5 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F5F5F3] transition-colors hover:bg-[#00D6E8] hover:text-[#08090B] cursor-pointer whitespace-nowrap"
            >
              WhatsApp Enquiry
            </button>
          </div>
        </div>

        {/* Bottom quiet bar */}
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-[#C7C9CC]/12 pt-7 text-xs text-[#9BA0A6] sm:flex-row sm:items-center">
          <p>© {year} K71 Detailing Studio, Ropar. All rights reserved.</p>
          <p className="text-[#858B92]">
            Map features powered by Google Maps and subject to{' '}
            <a
              href="https://maps.google.com/help/terms_maps/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#C7C9CC]/25 underline-offset-2 hover:text-[#C7C9CC]"
            >
              Google Maps Terms
            </a>{' '}
            and{' '}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#C7C9CC]/25 underline-offset-2 hover:text-[#C7C9CC]"
            >
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
