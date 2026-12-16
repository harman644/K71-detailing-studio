import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { BRAND, STUDIO_IMAGES } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface HeroProps {
  onOpenBooking: (service?: string) => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#08090B] lg:max-h-[1060px]"
    >
      {/* Background cinematic studio photography with slow drift */}
      <div className="absolute inset-0 overflow-hidden">
        <StudioImage
          src={STUDIO_IMAGES.heroSuv}
          alt="Gloss black luxury SUV inside K71 Detailing Studio with dramatic overhead reflections and subtle cyan and red ambient lighting"
          fallbackLabel={BRAND.name}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="h-full w-full object-cover object-[68%_54%] sm:object-[66%_52%] animate-hero-drift"
        />
        <div className="hero-scrim-left absolute inset-0" aria-hidden="true" />
        <div className="hero-scrim-bottom absolute inset-0" aria-hidden="true" />
        <div className="studio-ambient-edge absolute inset-0" aria-hidden="true" />
      </div>

      {/* Editorial foreground content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-center px-5 pb-20 pt-28 sm:px-8 lg:px-14 lg:pb-24 lg:pt-32">
        <div className="max-w-2xl">
          <p className="animate-hero-reveal text-[11px] font-medium tracking-[0.28em] uppercase text-[#C7C9CC] sm:text-xs">
            Precision
            <span className="mx-2.5 text-[#00D6E8]" aria-hidden="true">•</span>
            Protection
            <span className="mx-2.5 text-[#EF1726]" aria-hidden="true">•</span>
            Perfection
          </p>

          <p className="animate-hero-reveal mt-6 font-display text-sm tracking-[0.32em] uppercase text-[#00D6E8] sm:text-base [animation-delay:80ms]">
            {BRAND.name}
          </p>

          <h1 className="animate-hero-reveal mt-4 font-display text-[clamp(2.55rem,5.4vw,4.75rem)] font-normal leading-[1.03] tracking-[0.04em] uppercase text-[#F5F5F3] text-balance [animation-delay:150ms]">
            Beyond Clean.
            <br />
            Into Perfection.
          </h1>

          <div
            aria-hidden="true"
            className="animate-hero-reveal mt-7 flex items-center gap-2 [animation-delay:210ms]"
          >
            <span className="h-px w-16 bg-[#00D6E8]" />
            <span className="h-px w-5 bg-[#EF1726]" />
            <span className="h-px w-10 bg-[#C7C9CC]/30" />
          </div>

          <p className="animate-hero-reveal mt-7 max-w-xl text-base leading-relaxed text-[#C7C9CC] sm:text-lg [animation-delay:260ms]">
            Premium Car &amp; Bike Detailing. Engineered for Protection. Designed to Impress.
          </p>

          <div className="animate-hero-reveal mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4 [animation-delay:330ms]">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex h-13 items-center justify-center gap-2.5 rounded-sm bg-[#00D6E8] px-7 text-[12px] font-semibold tracking-[0.16em] uppercase text-[#08090B] transition-colors duration-200 hover:bg-[#F5F5F3] cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Book Your Detailing</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </button>

            <a
              href="#services"
              className="inline-flex h-13 items-center justify-center rounded-sm border border-[#C7C9CC]/35 bg-[#08090B]/45 px-7 text-[12px] font-medium tracking-[0.16em] uppercase text-[#F5F5F3] backdrop-blur-sm transition-colors duration-200 hover:border-[#F5F5F3] hover:bg-[#101112]/80 whitespace-nowrap shrink-0"
            >
              Explore Our Services
            </a>
          </div>

          <p className="animate-hero-reveal mt-10 text-xs tracking-[0.18em] uppercase text-[#9BA0A6] [animation-delay:400ms]">
            {BRAND.locationShort}
            <span className="mx-3 text-[#C7C9CC]/30" aria-hidden="true">|</span>
            <a
              href={BRAND.phoneHref}
              className="text-[#C7C9CC] transition-colors hover:text-[#00D6E8] tabular-nums"
            >
              {BRAND.phoneDisplay}
            </a>
          </p>
        </div>
      </div>

      {/* Subtle scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to About K71"
        className="absolute bottom-7 left-5 z-10 hidden items-center gap-2.5 text-[11px] font-medium tracking-[0.24em] uppercase text-[#9BA0A6] transition-colors hover:text-[#F5F5F3] sm:left-8 md:inline-flex lg:left-14"
      >
        <ArrowDown className="h-3.5 w-3.5 text-[#00D6E8]" strokeWidth={1.6} aria-hidden="true" />
        <span>Scroll</span>
      </a>
    </section>
  );
}
