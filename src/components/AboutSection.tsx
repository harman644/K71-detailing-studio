import { BRAND, STUDIO_IMAGES } from '../data/studioData';
import { BrandAccentRule } from './BrandIcons';
import { Reveal } from './Reveal';
import { StudioImage } from './StudioImage';

export function AboutSection() {
  return (
    <section id="about" className="bg-matte-charcoal relative py-24 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Studio photography framed with subtle metallic hairline */}
          <Reveal className="lg:col-span-6">
            <div className="group relative h-full min-h-[340px] overflow-hidden rounded-sm border border-[#C7C9CC]/18 bg-[#08090B] sm:min-h-[440px]">
              <StudioImage
                src={STUDIO_IMAGES.ceramicWork}
                alt="Detailing technician wearing black gloves carefully applying ceramic coating inside the studio"
                fallbackLabel="Studio Craftsmanship"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] lg:absolute lg:inset-0"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B]/75 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-6 py-5 text-[11px] tracking-[0.2em] uppercase text-[#C7C9CC]">
                <span>K71 Studio Bay</span>
                <span className="text-[#9BA0A6]">Rupnagar · Punjab</span>
              </div>
            </div>
          </Reveal>

          {/* Right: Editorial magazine copy */}
          <Reveal delayClass="delay-100" className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#00D6E8]">
              About K71
            </p>

            <h2 className="mt-4 font-display text-3xl leading-[1.12] tracking-[0.05em] uppercase text-[#F5F5F3] text-balance sm:text-4xl lg:text-[2.95rem]">
              Where Detailing Becomes an Art.
            </h2>

            <BrandAccentRule className="mt-7" />

            <p className="mt-8 max-w-xl text-base leading-[1.8] text-[#C7C9CC] sm:text-[17px]">
              At K71 Detailing Studio, we believe every vehicle deserves exceptional care. From
              premium car washing to advanced ceramic coating, graphene coating and paint
              protection film, we deliver professional automotive care with attention to every
              detail.
            </p>

            <p className="mt-5 max-w-xl text-[15px] leading-[1.8] text-[#9BA0A6]">
              Located on Ropar Bypass near Shagun Dhaba, our dedicated studio welcomes both cars
              and motorcycles with calm, methodical workmanship under focused lighting—treating
              every painted panel, edge, and cabin surface with respect.
            </p>

            <div className="mt-10 border-t border-[#C7C9CC]/16 pt-8">
              <p className="font-display text-lg leading-snug tracking-[0.1em] uppercase text-[#F5F5F3] sm:text-xl">
                “Your Vehicle. Our Passion. Every Detail Matters.”
              </p>
              <p className="mt-4 text-xs tracking-[0.16em] text-[#9BA0A6]">
                Cars &amp; Motorcycles
                <span className="mx-2.5 text-[#00D6E8]" aria-hidden="true">·</span>
                {BRAND.locationShort}
                <span className="mx-2.5 text-[#00D6E8]" aria-hidden="true">·</span>
                Direct WhatsApp Quotations
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
