import { useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import {
  BRAND,
  TRANSFORMATION_STUDIES,
  type TransformationStudy,
} from '../data/studioData';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { BrandAccentRule } from './BrandIcons';
import { Reveal } from './Reveal';
import { StudioImage } from './StudioImage';

interface TransformationGalleryProps {
  onOpenFullscreen: (study: TransformationStudy, index: number) => void;
  onBookService: (serviceTitle: string) => void;
}

export function TransformationGallery({
  onOpenFullscreen,
  onBookService,
}: TransformationGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStudy = TRANSFORMATION_STUDIES[activeIndex];

  return (
    <section id="gallery" className="bg-carbon-weave relative py-24 sm:py-28 lg:py-36">
      <div className="studio-hairline absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#00D6E8]">
              Transformation Gallery
            </p>
            <h2 className="mt-4 font-display text-3xl leading-[1.12] tracking-[0.05em] uppercase text-[#F5F5F3] text-balance sm:text-4xl lg:text-5xl">
              The Art of Transformation.
            </h2>
            <BrandAccentRule className="mt-6" />
          </div>

          <p className="max-w-lg text-sm leading-relaxed text-[#9BA0A6]">
            Interactive finish previews illustrating typical contrast between unrefined and
            freshly detailed surfaces. For real client vehicles completed at our Ropar studio,
            explore{' '}
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C7C9CC] underline decoration-[#00D6E8]/50 underline-offset-4 transition-colors hover:text-[#00D6E8]"
            >
              {BRAND.instagramHandle}
            </a>
            .
          </p>
        </Reveal>

        {/* Interactive category filter controls */}
        <div
          role="tablist"
          aria-label="Transformation categories"
          className="no-scrollbar mt-10 flex items-center gap-1.5 overflow-x-auto border-b border-[#C7C9CC]/14 pb-3 lg:mt-12"
        >
          {TRANSFORMATION_STUDIES.map((study, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={study.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                className={`relative h-10 rounded-sm px-4 text-xs font-medium tracking-[0.14em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#25282B] text-[#F5F5F3]'
                    : 'text-[#9BA0A6] hover:bg-[#141618] hover:text-[#C7C9CC]'
                }`}
              >
                {study.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-0 h-px bg-[#00D6E8]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Primary interactive comparison slider */}
        <div className="mt-8">
          <div className="relative">
            <BeforeAfterSlider study={activeStudy} />

            <button
              type="button"
              onClick={() => onOpenFullscreen(activeStudy, activeIndex)}
              aria-label={`Open ${activeStudy.title} in full screen`}
              className="absolute bottom-3.5 right-3.5 z-10 inline-flex h-10 items-center gap-2 rounded-sm border border-[#C7C9CC]/30 bg-[#08090B]/82 px-3.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#F5F5F3] backdrop-blur-sm transition-colors hover:border-[#00D6E8] hover:text-[#00D6E8] cursor-pointer sm:bottom-5 sm:right-5"
            >
              <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              <span className="hidden sm:inline">Full Screen</span>
            </button>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-5 border-b border-[#C7C9CC]/14 pb-8 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#9BA0A6]">
                Illustrative Finish Preview
                <span className="mx-2 text-[#C7C9CC]/30" aria-hidden="true">·</span>
                {activeStudy.label}
              </p>
              <h3 className="mt-2 font-display text-2xl tracking-[0.05em] uppercase text-[#F5F5F3]">
                {activeStudy.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#C7C9CC] sm:text-[15px]">
                {activeStudy.summary}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onBookService(activeStudy.relatedService)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-[#00D6E8]/60 bg-transparent px-5 text-xs font-medium tracking-[0.15em] uppercase text-[#F5F5F3] transition-colors hover:bg-[#00D6E8] hover:text-[#08090B] cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-end"
            >
              <span>Enquire for This Service</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Responsive thumbnail selector strip */}
        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {TRANSFORMATION_STUDIES.map((study, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={study.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Select ${study.title}`}
                aria-pressed={isActive}
                className={`group overflow-hidden rounded-sm border text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#00D6E8] bg-[#141618]'
                    : 'border-[#C7C9CC]/14 bg-[#08090B] opacity-75 hover:opacity-100 hover:border-[#C7C9CC]/35'
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <StudioImage
                    src={study.image}
                    alt={study.label}
                    fallbackLabel={study.label}
                    className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${study.positionClass}`}
                  />
                </div>
                <div className="px-3 py-2.5">
                  <p className="truncate text-[11px] font-medium tracking-[0.12em] uppercase text-[#C7C9CC]">
                    {study.label}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
