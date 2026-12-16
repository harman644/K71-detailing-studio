import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronsLeftRight } from 'lucide-react';
import type { TransformationStudy } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface BeforeAfterSliderProps {
  study: TransformationStudy;
  aspectClass?: string;
}

export function BeforeAfterSlider({
  study,
  aspectClass = 'aspect-[16/10] lg:aspect-[16/9]',
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const beforeLayerRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const [percent, setPercent] = useState(50);

  const applyPosition = useCallback((next: number) => {
    const clamped = Math.max(4, Math.min(96, Math.round(next)));
    setPercent(clamped);
    if (beforeLayerRef.current) {
      beforeLayerRef.current.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    }
    if (dividerRef.current) {
      dividerRef.current.style.left = `${clamped}%`;
    }
  }, []);

  // Reset to 50% when switching study
  useEffect(() => {
    applyPosition(50);
  }, [study.id, applyPosition]);

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect || rect.width <= 0) return;
      const ratio = ((clientX - rect.left) / rect.width) * 100;
      applyPosition(ratio);
    },
    [applyPosition]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      applyPosition(percent - 4);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      applyPosition(percent + 4);
    } else if (e.key === 'Home') {
      e.preventDefault();
      applyPosition(10);
    } else if (e.key === 'End') {
      e.preventDefault();
      applyPosition(90);
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label={`Compare ${study.title}: drag left or right between unrefined stage and studio finish preview`}
      aria-valuemin={4}
      aria-valuemax={96}
      aria-valuenow={percent}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className={`relative w-full select-none overflow-hidden rounded-sm border border-[#C7C9CC]/20 bg-[#08090B] touch-none cursor-ew-resize ${aspectClass}`}
    >
      {/* After (Finished studio preview) */}
      <StudioImage
        src={study.image}
        alt={`${study.alt} — refined finish preview`}
        fallbackLabel={study.title}
        className={`pointer-events-none h-full w-full object-cover ${study.positionClass}`}
      />

      {/* Before (Optical unrefined preview clipped via clip-path) */}
      <div
        ref={beforeLayerRef}
        aria-hidden="true"
        className="slider-clip-initial pointer-events-none absolute inset-0"
      >
        <StudioImage
          src={study.image}
          alt=""
          fallbackLabel={study.title}
          className={`h-full w-full object-cover ${study.positionClass} ${study.beforeFilterClass}`}
        />
        <div className="before-haze-veil absolute inset-0 opacity-85" />
        <div className="absolute inset-0 bg-[#181A1C]/18" />
      </div>

      {/* Subtle corner contrast scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#08090B]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#08090B]/75 to-transparent"
      />

      {/* Unboxed minimal stage captions */}
      <div className="pointer-events-none absolute left-4 top-4 text-[11px] font-medium tracking-[0.2em] uppercase text-[#C7C9CC] sm:left-6 sm:top-5">
        {study.beforeLabel}
      </div>
      <div className="pointer-events-none absolute right-4 top-4 text-right text-[11px] font-medium tracking-[0.2em] uppercase text-[#00D6E8] sm:right-6 sm:top-5">
        {study.afterLabel}
      </div>

      {/* Subtle drag hint */}
      <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] font-medium tracking-[0.24em] uppercase text-[#C7C9CC]/85 whitespace-nowrap">
        Drag to Compare
      </div>

      {/* Vertical hairline divider & brushed metallic handle */}
      <div
        ref={dividerRef}
        aria-hidden="true"
        className="slider-divider-initial pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-[#F5F5F3]/85"
      >
        <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#00D6E8] bg-[#08090B]/92 text-[#F5F5F3] shadow-[0_6px_24px_rgba(0,0,0,0.75)]">
          <ChevronsLeftRight className="h-4 w-4 text-[#00D6E8]" strokeWidth={1.75} />
        </div>
      </div>
    </div>
  );
}
