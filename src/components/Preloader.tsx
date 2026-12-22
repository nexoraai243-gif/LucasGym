import { useEffect, useState } from 'react';
import { GYM_INFO } from '../data/gymData';

export function Preloader() {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'done';
    }
    return 'visible';
  });

  useEffect(() => {
    if (phase === 'done') return;

    const fadeTimer = window.setTimeout(() => setPhase('fading'), 650);
    const doneTimer = window.setTimeout(() => setPhase('done'), 1050);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] transition-opacity duration-400 ${
        phase === 'fading' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center px-6 text-center">
        <span className="font-display text-4xl font-bold tracking-[0.22em] text-white sm:text-5xl">
          GINÁSIO <span className="text-[#D4AF37]">VIP</span>
        </span>
        <div className="relative mt-5 h-[2px] w-44 overflow-hidden bg-white/10">
          <div className="animate-gold-sweep h-full w-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
        </div>
        <span className="mt-4 text-[11px] font-medium tracking-[0.34em] text-[#A1A1A1]">
          {GYM_INFO.tagline}
        </span>
      </div>
    </div>
  );
}
