import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import {
  EXPERIENCE_FRAMES,
  TRANSFORMATION_STUDIES,
} from '../data/studioData';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { StudioImage } from './StudioImage';

export type LightboxState =
  | { kind: 'experience'; index: number }
  | { kind: 'transformation'; index: number }
  | null;

interface LightboxModalProps {
  state: LightboxState;
  onChange: (next: LightboxState) => void;
}

export function LightboxModal({ state, onChange }: LightboxModalProps) {
  useEffect(() => {
    if (!state) return;
    const total =
      state.kind === 'experience' ? EXPERIENCE_FRAMES.length : TRANSFORMATION_STUDIES.length;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onChange(null);
      } else if (state.kind === 'experience' && e.key === 'ArrowRight') {
        onChange({ kind: 'experience', index: (state.index + 1) % total });
      } else if (state.kind === 'experience' && e.key === 'ArrowLeft') {
        onChange({ kind: 'experience', index: (state.index - 1 + total) % total });
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [state, onChange]);

  if (!state) return null;

  const isExperience = state.kind === 'experience';
  const total = isExperience ? EXPERIENCE_FRAMES.length : TRANSFORMATION_STUDIES.length;

  const goPrev = () =>
    onChange({ kind: state.kind, index: (state.index - 1 + total) % total });
  const goNext = () =>
    onChange({ kind: state.kind, index: (state.index + 1) % total });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Full-screen studio image viewer"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#08090B]/96 p-4 backdrop-blur-md sm:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onChange(null);
      }}
    >
      {/* Top bar */}
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
        <p className="text-xs tracking-[0.22em] uppercase text-[#9BA0A6] tabular-nums">
          <span className="text-[#F5F5F3]">{String(state.index + 1).padStart(2, '0')}</span>
          <span className="mx-1.5 text-[#C7C9CC]/30">/</span>
          {String(total).padStart(2, '0')}
          <span className="mx-3 text-[#C7C9CC]/25" aria-hidden="true">|</span>
          {isExperience ? 'Studio Experience' : 'Illustrative Finish Preview'}
        </p>

        <button
          type="button"
          onClick={() => onChange(null)}
          aria-label="Close full-screen viewer"
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#C7C9CC]/25 text-[#F5F5F3] transition-colors hover:border-[#00D6E8] hover:text-[#00D6E8] cursor-pointer"
        >
          <X className="h-5 w-5" strokeWidth={1.6} />
        </button>
      </div>

      {/* Main media */}
      <div className="mx-auto my-4 flex w-full max-w-6xl flex-1 items-center justify-center overflow-hidden">
        {isExperience ? (
          <div className="relative max-h-[72vh] w-full overflow-hidden rounded-sm border border-[#C7C9CC]/18 bg-[#101112]">
            <StudioImage
              src={EXPERIENCE_FRAMES[state.index].image}
              alt={EXPERIENCE_FRAMES[state.index].alt}
              fallbackLabel={EXPERIENCE_FRAMES[state.index].title}
              className="mx-auto max-h-[72vh] w-full object-contain"
            />
          </div>
        ) : (
          <div className="w-full max-w-5xl">
            <BeforeAfterSlider
              study={TRANSFORMATION_STUDIES[state.index]}
              aspectClass="aspect-[16/10] max-h-[70vh]"
            />
          </div>
        )}
      </div>

      {/* Caption & navigation */}
      <div className="mx-auto flex w-full max-w-6xl flex-col justify-between gap-4 border-t border-[#C7C9CC]/14 pt-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-xl tracking-[0.06em] uppercase text-[#F5F5F3]">
            {isExperience
              ? EXPERIENCE_FRAMES[state.index].title
              : TRANSFORMATION_STUDIES[state.index].title}
          </h3>
          <p className="mt-1 text-sm text-[#9BA0A6]">
            {isExperience
              ? EXPERIENCE_FRAMES[state.index].caption
              : TRANSFORMATION_STUDIES[state.index].summary}
          </p>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous image"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#C7C9CC]/24 text-[#F5F5F3] transition-colors hover:border-[#00D6E8] hover:text-[#00D6E8] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#C7C9CC]/24 text-[#F5F5F3] transition-colors hover:border-[#00D6E8] hover:text-[#00D6E8] cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </div>
  );
}
