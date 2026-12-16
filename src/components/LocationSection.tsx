import { Instagram, MapPin, Navigation, Phone } from 'lucide-react';
import { BRAND, buildGeneralWhatsAppUrl } from '../data/studioData';
import { BrandAccentRule, WhatsAppIcon } from './BrandIcons';
import { Reveal } from './Reveal';
import { StudioMap } from './StudioMap';

interface LocationSectionProps {
  quotaExceeded: boolean;
  onOpenBooking: (service?: string) => void;
}

export function LocationSection({ quotaExceeded, onOpenBooking }: LocationSectionProps) {
  return (
    <section id="contact" className="bg-matte-charcoal relative py-24 sm:py-28 lg:py-36">
      <div className="studio-hairline absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#00D6E8]">
            Location &amp; Contact
          </p>
          <h2 className="mt-4 font-display text-3xl leading-[1.12] tracking-[0.05em] uppercase text-[#F5F5F3] text-balance sm:text-4xl lg:text-5xl">
            Visit the Studio.
          </h2>
          <BrandAccentRule className="mt-6" />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-10">
          {/* Left: Studio contact panel */}
          <Reveal className="lg:col-span-5">
            <div className="surface-brushed-metal flex h-full flex-col justify-between rounded-sm border border-[#C7C9CC]/18 p-7 sm:p-10">
              <div>
                <p className="font-display text-2xl tracking-[0.08em] uppercase text-[#F5F5F3]">
                  {BRAND.name}
                </p>
                <p className="mt-1.5 text-xs tracking-[0.18em] uppercase text-[#9BA0A6]">
                  Rupnagar · Punjab
                </p>

                <dl className="mt-8 space-y-6 border-t border-[#C7C9CC]/14 pt-8">
                  <div className="flex items-start gap-4">
                    <MapPin
                      className="mt-1 h-4.5 w-4.5 shrink-0 text-[#00D6E8]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#9BA0A6]">
                        Studio Address
                      </dt>
                      <dd className="mt-1.5 text-[15px] leading-relaxed text-[#F5F5F3]">
                        {BRAND.addressLine1}
                        <br />
                        {BRAND.addressLine2}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone
                      className="mt-1 h-4.5 w-4.5 shrink-0 text-[#00D6E8]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#9BA0A6]">
                        Booking Number
                      </dt>
                      <dd className="mt-1.5">
                        <a
                          href={BRAND.phoneHref}
                          className="font-display text-2xl tracking-[0.08em] text-[#F5F5F3] transition-colors hover:text-[#00D6E8] tabular-nums"
                        >
                          {BRAND.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Instagram
                      className="mt-1 h-4.5 w-4.5 shrink-0 text-[#00D6E8]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#9BA0A6]">
                        Instagram
                      </dt>
                      <dd className="mt-1.5">
                        <a
                          href={BRAND.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[15px] text-[#C7C9CC] transition-colors hover:text-[#00D6E8] break-all"
                        >
                          {BRAND.instagramHandle}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              {/* Three prominent actions */}
              <div className="mt-10 space-y-3 border-t border-[#C7C9CC]/14 pt-8">
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-full items-center justify-center gap-2.5 rounded-sm bg-[#00D6E8] px-6 text-xs font-semibold tracking-[0.16em] uppercase text-[#08090B] transition-colors duration-200 hover:bg-[#F5F5F3] whitespace-nowrap"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp Booking</span>
                </a>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={BRAND.phoneHref}
                    className="flex h-12 items-center justify-center gap-2 rounded-sm border border-[#C7C9CC]/28 bg-[#08090B]/55 px-4 text-xs font-medium tracking-[0.15em] uppercase text-[#F5F5F3] transition-colors duration-200 hover:border-[#F5F5F3] hover:bg-[#101112] whitespace-nowrap"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#00D6E8]" strokeWidth={1.6} aria-hidden="true" />
                    <span>Call Now</span>
                  </a>

                  <a
                    href={BRAND.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 items-center justify-center gap-2 rounded-sm border border-[#C7C9CC]/28 bg-[#08090B]/55 px-4 text-xs font-medium tracking-[0.15em] uppercase text-[#F5F5F3] transition-colors duration-200 hover:border-[#F5F5F3] hover:bg-[#101112] whitespace-nowrap"
                  >
                    <Navigation
                      className="h-3.5 w-3.5 text-[#00D6E8]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span>Get Directions</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="mt-2 block w-full py-2 text-center text-xs tracking-[0.14em] text-[#9BA0A6] underline decoration-[#C7C9CC]/25 underline-offset-4 transition-colors hover:text-[#00D6E8] cursor-pointer"
                >
                  Or fill in your vehicle details via the enquiry form
                </button>
              </div>
            </div>
          </Reveal>

          {/* Right: Embedded dark Google Map */}
          <Reveal delayClass="delay-100" className="lg:col-span-7">
            <StudioMap quotaExceeded={quotaExceeded} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
