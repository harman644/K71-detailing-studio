import { CarFront, Focus, Layers, ShieldCheck } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/studioData';
import { BrandAccentRule } from './BrandIcons';
import { Reveal } from './Reveal';

function PillarIcon({ iconKey }: { iconKey: 'focus' | 'shield' | 'vehicle' | 'layers' }) {
  const props = { className: 'h-6 w-6 text-[#00D6E8]', strokeWidth: 1.35, 'aria-hidden': true as const };
  switch (iconKey) {
    case 'focus':
      return <Focus {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'vehicle':
      return <CarFront {...props} />;
    case 'layers':
      return <Layers {...props} />;
  }
}

export function WhyChooseSection() {
  return (
    <section className="bg-matte-charcoal relative py-24 sm:py-28 lg:py-32">
      <div className="studio-hairline absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#00D6E8]">
            Why Choose K71
          </p>
          <h2 className="mt-4 font-display text-3xl leading-[1.12] tracking-[0.05em] uppercase text-[#F5F5F3] text-balance sm:text-4xl lg:text-5xl">
            The K71 Difference.
          </h2>
          <BrandAccentRule className="mt-6" />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#C7C9CC]/14">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <Reveal
              key={item.number}
              delayClass={idx === 1 ? 'delay-75' : idx === 2 ? 'delay-150' : idx === 3 ? 'delay-200' : ''}
            >
              <div className="group flex h-full flex-col border-t border-[#C7C9CC]/16 pt-7 transition-colors duration-300 hover:border-[#00D6E8] lg:border-t-0 lg:px-8 lg:py-4 lg:first:pl-0 lg:last:pr-0">
                <div className="flex items-center justify-between">
                  <PillarIcon iconKey={item.iconKey} />
                  <span className="font-display text-sm tracking-[0.16em] text-[#9BA0A6] tabular-nums">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-8 font-display text-xl leading-snug tracking-[0.06em] uppercase text-[#F5F5F3]">
                  {item.title}
                </h3>

                <p className="mt-3 text-[15px] leading-relaxed text-[#C7C9CC]">
                  {item.description}
                </p>

                <span
                  aria-hidden="true"
                  className="mt-8 h-px w-8 bg-[#C7C9CC]/25 transition-all duration-300 group-hover:w-14 group-hover:bg-[#00D6E8]"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
