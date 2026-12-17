import { ArrowUpRight } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';
import { GoldParticles } from './GoldParticles';
import { RevealOnScroll } from './RevealOnScroll';

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden border-t border-white/8 bg-[#101010] py-28 sm:py-36">
      {/* Ambient gold radial light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.14),transparent_65%)]"
      />

      <GoldParticles density={22} />

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <RevealOnScroll>
          <p className="text-xs font-semibold tracking-[0.26em] text-[#D4AF37]">
            {GYM_INFO.tagline}
          </p>

          <h2
            className="mx-auto mt-5 max-w-4xl font-display text-4xl font-bold uppercase leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl"
            style={{ textWrap: 'balance' }}
          >
            A MELHOR VERSÃO DE TI <span className="text-gold-gradient">COMEÇA AGORA.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#E5E5E5] sm:text-lg">
            Não esperes pelo momento perfeito. Começa a tua transformação.
          </p>

          <div className="mt-10 flex justify-center">
            <a
              href={GYM_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-14 items-center gap-3 bg-[#D4AF37] px-10 py-4 text-sm font-bold tracking-[0.18em] text-[#050505] transition-[background-color,transform] duration-200 hover:-translate-y-1 hover:bg-[#F2D58A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
            >
              <span>VAMOS TREINAR</span>
              <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
