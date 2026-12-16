import { ArrowRight } from 'lucide-react';
import {
  SERVICES,
  buildServiceWhatsAppUrl,
  type ServiceItem,
} from '../data/studioData';
import { BrandAccentRule, WhatsAppIcon } from './BrandIcons';
import { Reveal } from './Reveal';
import { StudioImage } from './StudioImage';

interface ServicesSectionProps {
  onExploreService: (service: ServiceItem) => void;
  onBookService: (serviceTitle: string) => void;
}

export function ServicesSection({ onExploreService, onBookService }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-carbon-weave relative py-24 sm:py-28 lg:py-36">
      <div className="studio-hairline absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Editorial header */}
        <Reveal className="flex flex-col justify-between gap-6 border-b border-[#C7C9CC]/14 pb-10 lg:flex-row lg:items-end lg:pb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#00D6E8]">
              Our Premium Services
            </p>
            <h2 className="mt-4 font-display text-3xl leading-[1.12] tracking-[0.05em] uppercase text-[#F5F5F3] text-balance sm:text-4xl lg:text-5xl">
              Crafted Protection for Every Drive.
            </h2>
            <BrandAccentRule className="mt-6" />
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#9BA0A6] sm:text-[15px]">
            Every vehicle differs in size, paintwork, and condition. Quotations are shared directly
            through WhatsApp so you receive accurate, transparent guidance for your car or bike.
          </p>
        </Reveal>

        {/* 2-column cinematic service grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-2 lg:gap-10">
          {SERVICES.map((service, index) => (
            <Reveal
              key={service.id}
              delayClass={index % 2 === 1 ? 'delay-100' : ''}
              className="h-full"
            >
              <article className="group surface-brushed-metal flex h-full flex-col overflow-hidden rounded-sm border border-[#C7C9CC]/15 transition-colors duration-300 hover:border-[#00D6E8]/45">
                {/* Large cinematic photograph */}
                <button
                  type="button"
                  onClick={() => onExploreService(service)}
                  aria-label={`Explore ${service.shortTitle}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#08090B] text-left cursor-pointer"
                >
                  <StudioImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackLabel={service.shortTitle}
                    className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${service.imagePositionClass}`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101112]/80 via-[#08090B]/10 to-transparent"
                  />
                  <span className="absolute bottom-4 left-5 font-display text-3xl leading-none tracking-[0.08em] text-[#F5F5F3]/90 tabular-nums sm:left-7 sm:text-4xl">
                    {service.number}
                  </span>
                </button>

                {/* Card content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <p className="text-xs tracking-[0.16em] uppercase text-[#9BA0A6]">
                      {service.vehicleScope}
                      <span className="mx-2 text-[#C7C9CC]/30" aria-hidden="true">·</span>
                      Quote on WhatsApp
                    </p>

                    <h3 className="mt-3 font-display text-2xl leading-snug tracking-[0.05em] uppercase text-[#F5F5F3] tabular-nums sm:text-[1.65rem]">
                      <span className="text-[#00D6E8]">{service.number}</span>
                      <span className="mx-2.5 text-[#C7C9CC]/40" aria-hidden="true">—</span>
                      {service.title}
                    </h3>

                    <p className="mt-3.5 text-[15px] leading-relaxed text-[#C7C9CC]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#C7C9CC]/12 pt-6">
                    <button
                      type="button"
                      onClick={() => onExploreService(service)}
                      className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#C7C9CC] transition-colors duration-200 hover:text-[#00D6E8] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Explore Service</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </button>

                    <div className="flex items-center gap-2.5">
                      <a
                        href={buildServiceWhatsAppUrl(service.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Book ${service.shortTitle} directly on WhatsApp`}
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-sm border border-[#C7C9CC]/24 px-3.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#F5F5F3] transition-colors duration-200 hover:border-[#00D6E8] hover:text-[#00D6E8] whitespace-nowrap shrink-0"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5 text-[#00D6E8]" />
                        <span>WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => onBookService(service.title)}
                        className="inline-flex h-10 items-center justify-center rounded-sm bg-[#F5F5F3] px-4 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#08090B] transition-colors duration-200 hover:bg-[#00D6E8] cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
