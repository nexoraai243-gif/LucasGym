import { Dumbbell, MapPin } from 'lucide-react';
import { useState } from 'react';
import { GYM_INFO } from '../data/gymData';
import { RevealOnScroll } from './RevealOnScroll';

export function About() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="sobre" className="relative border-t border-white/8 bg-[#050505] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial copy column */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <RevealOnScroll>
              <div>
                <p className="text-xs font-semibold tracking-[0.24em] text-[#D4AF37]">
                  SOBRE O GINÁSIO
                </p>
                <h2
                  className="mt-4 font-display text-4xl font-bold uppercase leading-[1.02] tracking-tight text-white sm:text-5xl lg:text-6xl"
                  style={{ textWrap: 'balance' }}
                >
                  MAIS DO QUE UM GINÁSIO.{' '}
                  <span className="text-gold-gradient">UM ESTILO DE VIDA.</span>
                </h2>

                <div className="mt-8 space-y-5 text-base leading-relaxed text-[#A1A1A1]">
                  <p>
                    O <strong className="font-semibold text-white">LUCAS GYM</strong> é um espaço
                    dedicado a quem leva a evolução física a sério. Aqui, cada treino é construído
                    com foco em disciplina, força, consistência e superação real.
                  </p>
                  <p>
                    Situado na <strong className="font-semibold text-white">Via Expresso, Luanda</strong>,
                    reunimos equipamentos de qualidade, acompanhamento próximo e um ambiente focado
                    para que cada sessão aproxime os teus objetivos dos teus resultados.
                  </p>
                </div>

                {/* Location strip */}
                <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6 text-sm text-white">
                  <MapPin className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <span>{GYM_INFO.location}</span>
                </div>
              </div>
            </RevealOnScroll>

            {/* Real verified gym facts (strictly truthful, tabular-nums, zero invented statistics) */}
            <RevealOnScroll delayMs={120}>
              <div className="mt-12 grid grid-cols-3 border-t border-white/10 pt-8">
                <div className="pr-4">
                  <p className="font-display tabular-nums text-2xl font-bold text-[#D4AF37] sm:text-3xl">
                    05:00–21:00
                  </p>
                  <p className="mt-1 text-xs tracking-[0.08em] text-[#A1A1A1]">Segunda a Sábado</p>
                </div>
                <div className="border-l border-white/10 px-4">
                  <p className="font-display tabular-nums text-2xl font-bold text-white sm:text-3xl">
                    4
                  </p>
                  <p className="mt-1 text-xs tracking-[0.08em] text-[#A1A1A1]">Modalidades</p>
                </div>
                <div className="border-l border-white/10 pl-4">
                  <p className="font-display tabular-nums text-2xl font-bold text-[#D4AF37] sm:text-3xl">
                    5.0 / 5
                  </p>
                  <p className="mt-1 text-xs tracking-[0.08em] text-[#A1A1A1]">Classificação Google</p>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          {/* Editorial photography column */}
          <div className="lg:col-span-6">
            <RevealOnScroll delayMs={80} className="h-full">
              <div className="group relative h-full min-h-[360px] overflow-hidden border border-white/10 bg-[#101010] lg:min-h-[540px]">
                {!imgError ? (
                  <img
                    src="/src/assets/images/about_studio_lucas_1797549792892.jpg"
                    alt="Interior moderno do LUCAS GYM com equipamentos de musculação e iluminação dourada"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full min-h-[360px] flex-col items-center justify-center bg-[#101010] p-8 text-center">
                    <Dumbbell className="h-10 w-10 text-[#D4AF37]" />
                    <p className="mt-4 font-display text-2xl tracking-wider text-white">LUCAS GYM</p>
                    <p className="mt-1 text-sm text-[#A1A1A1]">{GYM_INFO.location}</p>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent"
                />

                {/* Subtle editorial caption at bottom */}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 sm:p-8">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.22em] text-[#F2D58A]">
                      {GYM_INFO.tagline}
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      {GYM_INFO.shortLocation}
                    </p>
                  </div>
                  <span className="hidden h-[1px] w-16 bg-[#D4AF37]/70 sm:block" aria-hidden="true" />
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
