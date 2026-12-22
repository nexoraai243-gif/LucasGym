import { Activity, Clock, Dumbbell, Flame, Sparkles } from 'lucide-react';
import { FACILITIES } from '../data/gymData';
import { RevealOnScroll } from './RevealOnScroll';

const ICON_MAP = {
  Dumbbell,
  Flame,
  Sparkles,
  Clock,
  Activity,
} as const;

export function Facilities() {
  return (
    <section className="relative border-t border-white/8 bg-[#101010] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#D4AF37]">
              DIFERENCIAIS &amp; CONDIÇÕES
            </p>
            <h2
              className="mt-3 font-display text-4xl font-bold uppercase leading-none tracking-tight text-white sm:text-5xl lg:text-6xl"
              style={{ textWrap: 'balance' }}
            >
              PORQUÊ ESCOLHER O <span className="text-gold-gradient">GINÁSIO VIP.</span>
            </h2>
          </div>
        </RevealOnScroll>

        {/* Asymmetric bento layout for the 5 core features */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-6">
          {FACILITIES.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            // First 2 items span 3 columns each on md+; remaining 3 span 2 columns each
            const colSpan = idx < 2 ? 'md:col-span-3' : 'md:col-span-2';

            return (
              <RevealOnScroll key={item.number} delayMs={idx * 65} className={colSpan}>
                <div className="group flex h-full flex-col justify-between border border-white/10 bg-[#050505] p-7 transition-colors duration-300 hover:border-[#D4AF37]/50 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display tabular-nums text-sm font-semibold tracking-[0.2em] text-[#D4AF37]">
                        {item.number}.
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center border border-white/10 bg-[#101010] text-[#D4AF37] transition-colors duration-300 group-hover:border-[#D4AF37]/50 group-hover:bg-[#D4AF37]/10">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    <h3 className="mt-7 font-display text-2xl font-bold uppercase tracking-wide text-white transition-colors group-hover:text-[#F2D58A]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
                      {item.description}
                    </p>
                  </div>

                  <div
                    aria-hidden="true"
                    className="mt-8 h-[1px] w-full bg-gradient-to-r from-[#D4AF37]/40 via-white/10 to-transparent transition-opacity duration-300 group-hover:from-[#D4AF37]"
                  />
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
