import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react';
import { EXPERIENCE_FRAMES, type ExperienceFrame } from '../data/studioData';
import { BrandAccentRule } from './BrandIcons';
import { Reveal } from './Reveal';
import { StudioImage } from './StudioImage';

interface ExperienceSectionProps {
  onOpenLightbox: (frame: ExperienceFrame, index: number) => void;
}

export function ExperienceSection({ onOpenLightbox }: ExperienceSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = (nextIndex: number) => {
    const bounded = Math.max(0, Math.min(EXPERIENCE_FRAMES.length - 1, nextIndex));
    setActiveIndex(bounded);
    const track = trackRef.current;
    if (!track) return;
    const child = track.children[bounded] as HTMLElement | undefined;
    if (child) {
      child.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    }
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return;
    const firstChild = track.children[0] as HTMLElement;
    const step = firstChild.offsetWidth + 24;
    if (step <= 0) return;
    const idx = Math.round(track.scrollLeft / step);
    const bounded = Math.max(0, Math.min(EXPERIENCE_FRAMES.length - 1, idx));
    if (bounded !== activeIndex) {
      setActiveIndex(bounded);
    }
  };

  return (
    <section id="experience" className="bg-matte-obsidian relative py-24 sm:py-28 lg:py-36">
      <div className="studio-hairline absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#00D6E8]">
              Signature Detailing Experience
            </p>
            <h2 className="mt-4 font-display text-3xl leading-[1.12] tracking-[0.05em] uppercase text-[#F5F5F3] text-balance sm:text-4xl lg:text-5xl">
              Every Surface. Every Reflection. Every Detail.
            </h2>
            <BrandAccentRule className="mt-6" />
          </div>

          <div className="flex items-center gap-4 self-start lg:self-end">
            <span className="text-xs tracking-[0.22em] text-[#9BA0A6] tabular-nums">
              <span className="text-[#F5F5F3]">{String(activeIndex + 1).padStart(2, '0')}</span>
              <span className="mx-1.5 text-[#C7C9CC]/30">/</span>
              {String(EXPERIENCE_FRAMES.length).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous studio frame"
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#C7C9CC]/24 text-[#F5F5F3] transition-colors hover:border-[#00D6E8] hover:text-[#00D6E8] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex + 1)}
                disabled={activeIndex === EXPERIENCE_FRAMES.length - 1}
                aria-label="Next studio frame"
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#C7C9CC]/24 text-[#F5F5F3] transition-colors hover:border-[#00D6E8] hover:text-[#00D6E8] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Horizontal editorial image strip */}
      <div className="mx-auto mt-12 max-w-[1440px] px-5 sm:px-8 lg:mt-14 lg:px-14">
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {EXPERIENCE_FRAMES.map((frame, index) => (
            <figure
              key={frame.id}
              className="group w-[86%] shrink-0 snap-start sm:w-[68%] lg:w-[46%] xl:w-[42%]"
            >
              <button
                type="button"
                onClick={() => onOpenLightbox(frame, index)}
                aria-label={`View ${frame.title} full screen`}
                className="relative block aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#C7C9CC]/16 bg-[#101112] text-left cursor-pointer"
              >
                <StudioImage
                  src={frame.image}
                  alt={frame.alt}
                  fallbackLabel={frame.title}
                  className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${frame.positionClass}`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B]/70 via-transparent to-transparent"
                />
                <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#C7C9CC]/25 bg-[#08090B]/65 text-[#F5F5F3] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </button>

              <figcaption className="mt-5 flex items-start justify-between gap-4 border-t border-[#C7C9CC]/14 pt-4">
                <div>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#00D6E8]">
                    {frame.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl tracking-[0.04em] uppercase text-[#F5F5F3] sm:text-2xl">
                    {frame.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#9BA0A6]">
                    {frame.caption}
                  </p>
                </div>
                <span className="font-display text-sm tracking-[0.12em] text-[#9BA0A6] tabular-nums">
                  {frame.index}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Minimal indicator bars */}
        <div className="mt-6 flex items-center gap-2" role="tablist" aria-label="Select studio frame">
          {EXPERIENCE_FRAMES.map((frame, index) => (
            <button
              key={frame.id}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Show ${frame.title}`}
              onClick={() => scrollToIndex(index)}
              className="py-2 cursor-pointer"
            >
              <span
                className={`block h-0.5 transition-all duration-300 ${
                  index === activeIndex ? 'w-10 bg-[#00D6E8]' : 'w-4 bg-[#C7C9CC]/25 hover:bg-[#C7C9CC]/50'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
