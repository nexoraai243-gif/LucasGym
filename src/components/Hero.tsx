import { ArrowDown, ArrowUpRight, Star } from 'lucide-react';
import { useState } from 'react';
import { GYM_INFO } from '../data/gymData';
import { GoldParticles } from './GoldParticles';

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="inicio"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#050505] pt-20 pb-20"
    >
      {/* Full-bleed hero image with fallback */}
      <div className="absolute inset-0 bg-[#050505]">
        {!imgError ? (
          <img
            src="/src/assets/images/hero_lucas_gym_1797549792471.jpg"
            alt="Atleta a treinar no Ginásio VIP em Viana, Luanda"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center opacity-75"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(circle_at_70%_35%,rgba(212,175,55,0.22),transparent_55%),linear-gradient(135deg,#050505_0%,#12100a_100%)]" />
        )}

        {/* Measured cinematic scrims ensuring >= 4.5:1 text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/78 to-[#050505]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/65"
        />
      </div>

      {/* Subtle floating metallic gold dust motes */}
      <GoldParticles density={24} />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Architectural Google Rating callout (sharp edges, zero-pill discipline) */}
          <div className="mb-7 inline-flex items-center gap-3 border border-[#D4AF37]/40 bg-[#050505]/75 px-4 py-2 backdrop-blur-md">
            <div className="flex items-center gap-1 text-[#D4AF37]" aria-hidden="true">
              <Star className="h-3.5 w-3.5 fill-[#D4AF37]" />
            </div>
            <span className="tabular-nums text-xs font-semibold tracking-[0.18em] text-[#F2D58A]">
              {GYM_INFO.rating} ★ ({GYM_INFO.reviewCount} AVALIAÇÕES NO GOOGLE)
            </span>
          </div>

          {/* Monumental headline */}
          <h1
            className="font-display text-5xl font-bold uppercase leading-[0.96] tracking-tight text-white sm:text-7xl lg:text-[5.5rem]"
            style={{ textWrap: 'balance' }}
          >
            O TEU CORPO.
            <br />
            A TUA <span className="text-gold-gradient">FORÇA.</span>
          </h1>

          {/* Subtle animated gold line */}
          <div className="relative mt-6 h-[2px] w-40 overflow-hidden bg-white/15">
            <div className="animate-gold-sweep h-full w-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
          </div>

          {/* Subtitle */}
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E5E5E5] sm:text-lg">
            Espaço de treino e bem-estar em Viana (Luanda-Sul / Engil 2), conhecido pelo ambiente
            descontraído, aulas de grupo animadas e acompanhamento próximo.
          </p>

          {/* Clean unboxed location & schedule line */}
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-[0.14em] text-[#A1A1A1]">
            <span>{GYM_INFO.shortLocation}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Seg–Sex 06:00–21:00 · Sáb 07:00–12:00</span>
          </div>

          {/* Dual CTA buttons */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#sobre"
              className="group inline-flex min-h-12 items-center gap-2.5 bg-[#D4AF37] px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-[#050505] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#F2D58A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
            >
              <span>EXPLORAR GINÁSIO</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>

            <a
              href={GYM_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-12 items-center gap-2.5 border border-[#D4AF37]/60 bg-[#050505]/65 px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-white backdrop-blur-sm transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#F2D58A] hover:bg-[#101010] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
            >
              <span>CONTACTAR AGORA</span>
              <ArrowUpRight className="h-4 w-4 text-[#D4AF37] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#sobre"
        aria-label="Deslizar para explorar o ginásio"
        className="animate-scroll-cue absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#A1A1A1] transition-colors hover:text-[#D4AF37] sm:flex"
      >
        <span className="text-[10px] font-semibold tracking-[0.26em]">EXPLORAR</span>
        <span className="h-8 w-[1px] bg-gradient-to-b from-[#D4AF37] to-transparent" />
      </a>
    </section>
  );
}
