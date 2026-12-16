import { useEffect, useState } from 'react';
import { BRAND } from '../data/studioData';

export function Preloader() {
  const [phase, setPhase] = useState<'visible' | 'leaving' | 'gone'>('visible');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setPhase('gone');
      return;
    }

    const leaveTimer = window.setTimeout(() => setPhase('leaving'), 900);
    const doneTimer = window.setTimeout(() => setPhase('gone'), 1450);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'gone') return null;

  return (
    <div
      aria-hidden={phase === 'leaving'}
      onClick={() => setPhase('leaving')}
      className={`fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#08090B] px-6 transition-all duration-500 ease-out ${
        phase === 'leaving' ? 'pointer-events-none opacity-0 -translate-y-3' : 'opacity-100 translate-y-0'
      }`}
    >
      <div className="flex flex-col items-center gap-6">
        <img
          src={BRAND.logoSrc}
          alt="K71 Detailing Studio"
          width={320}
          height={120}
          decoding="sync"
          className="h-20 w-auto max-w-[260px] object-contain sm:h-24 sm:max-w-[320px] animate-hero-reveal"
        />
        <div className="h-px w-48 overflow-hidden bg-[#25282B]">
          <div className="animate-preloader-sweep h-full w-full bg-gradient-to-r from-[#00D6E8] via-[#C7C9CC] to-[#EF1726]" />
        </div>
        <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#9BA0A6]">
          Ropar · Punjab
        </p>
      </div>
    </div>
  );
}
