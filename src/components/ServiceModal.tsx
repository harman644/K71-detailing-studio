import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { buildServiceWhatsAppUrl, type ServiceItem } from '../data/studioData';
import { BrandAccentRule, WhatsAppIcon } from './BrandIcons';
import { StudioImage } from './StudioImage';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (serviceTitle: string) => void;
}

export function ServiceModal({ service, onClose, onBookService }: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#08090B]/88 p-4 backdrop-blur-md sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="surface-brushed-metal relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-sm border border-[#C7C9CC]/24 shadow-[0_28px_80px_rgba(0,0,0,0.85)]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close service details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#C7C9CC]/28 bg-[#08090B]/75 text-[#F5F5F3] backdrop-blur-sm transition-colors hover:border-[#00D6E8] hover:text-[#00D6E8] cursor-pointer"
        >
          <X className="h-4.5 w-4.5" strokeWidth={1.6} />
        </button>

        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#08090B]">
          <StudioImage
            src={service.image}
            alt={service.imageAlt}
            fallbackLabel={service.shortTitle}
            className={`h-full w-full object-cover ${service.imagePositionClass}`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141618] via-transparent to-[#08090B]/35"
          />
        </div>

        <div className="p-6 sm:p-10">
          <p className="text-xs tracking-[0.22em] uppercase text-[#00D6E8] tabular-nums">
            Service {service.number}
            <span className="mx-2.5 text-[#C7C9CC]/30" aria-hidden="true">·</span>
            <span className="text-[#C7C9CC]">{service.vehicleScope}</span>
          </p>

          <h2
            id="service-modal-title"
            className="mt-3 font-display text-2xl tracking-[0.06em] uppercase text-[#F5F5F3] sm:text-4xl"
          >
            {service.title}
          </h2>
          <BrandAccentRule className="mt-5" />

          <p className="mt-6 text-base leading-relaxed text-[#F5F5F3]/92">
            {service.description}
          </p>
          <p className="mt-4 text-sm leading-[1.8] text-[#C7C9CC] sm:text-[15px]">
            {service.overview}
          </p>

          <div className="mt-8 border-t border-[#C7C9CC]/14 pt-6">
            <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-[#9BA0A6]">
              Studio Focus Areas
            </h3>
            <ul className="mt-4 space-y-3">
              {service.focusPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#C7C9CC]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-px w-4 shrink-0 bg-[#00D6E8]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-7 text-xs leading-relaxed text-[#9BA0A6]">
            Quotations depend on vehicle category, size, and surface condition. Connect with K71
            Detailing Studio on WhatsApp for an accurate estimate.
          </p>

          <div className="mt-6 flex flex-col gap-3 border-t border-[#C7C9CC]/14 pt-6 sm:flex-row sm:items-center sm:justify-end">
            <a
              href={buildServiceWhatsAppUrl(service.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-sm border border-[#C7C9CC]/28 px-5 text-xs font-medium tracking-[0.15em] uppercase text-[#F5F5F3] transition-colors hover:border-[#00D6E8] hover:text-[#00D6E8] whitespace-nowrap"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#00D6E8]" />
              <span>WhatsApp Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => {
                onClose();
                onBookService(service.title);
              }}
              className="inline-flex h-12 items-center justify-center rounded-sm bg-[#00D6E8] px-7 text-xs font-semibold tracking-[0.16em] uppercase text-[#08090B] transition-colors hover:bg-[#F5F5F3] cursor-pointer whitespace-nowrap"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
