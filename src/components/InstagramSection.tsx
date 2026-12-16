import { ArrowUpRight, Instagram } from 'lucide-react';
import { BRAND, INSTAGRAM_TILES } from '../data/studioData';
import { BrandAccentRule } from './BrandIcons';
import { Reveal } from './Reveal';
import { StudioImage } from './StudioImage';

export function InstagramSection() {
  return (
    <section id="instagram" className="bg-matte-obsidian relative py-24 sm:py-28 lg:py-32">
      <div className="studio-hairline absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#00D6E8]">
              {BRAND.instagramHandle}
            </p>
            <h2 className="mt-4 font-display text-3xl leading-[1.12] tracking-[0.05em] uppercase text-[#F5F5F3] text-balance sm:text-4xl lg:text-5xl">
              Follow the Detail.
            </h2>
            <BrandAccentRule className="mt-6" />
            <p className="mt-5 text-[15px] leading-relaxed text-[#C7C9CC]">
              Explore our latest detailing work, vehicle transformations and studio moments.
            </p>
          </div>

          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2.5 rounded-sm border border-[#C7C9CC]/32 bg-[#101112] px-6 text-xs font-semibold tracking-[0.15em] uppercase text-[#F5F5F3] transition-colors duration-200 hover:border-[#00D6E8] hover:text-[#00D6E8] whitespace-nowrap shrink-0 self-start lg:self-end"
          >
            <Instagram className="h-4 w-4 text-[#00D6E8]" strokeWidth={1.6} aria-hidden="true" />
            <span>Follow K71 on Instagram</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
          </a>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {INSTAGRAM_TILES.map((tile, idx) => (
            <Reveal
              key={tile.id}
              delayClass={idx % 3 === 1 ? 'delay-75' : idx % 3 === 2 ? 'delay-150' : ''}
            >
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${BRAND.instagramHandle} on Instagram — ${tile.label}`}
                className="group relative block aspect-square overflow-hidden rounded-sm border border-[#C7C9CC]/15 bg-[#101112]"
              >
                <StudioImage
                  src={tile.image}
                  alt={tile.alt}
                  fallbackLabel={tile.label}
                  className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108 ${tile.positionClass}`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#08090B]/68 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-3 text-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Instagram className="h-5 w-5 text-[#00D6E8]" strokeWidth={1.6} aria-hidden="true" />
                  <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#F5F5F3]">
                    {tile.label}
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
