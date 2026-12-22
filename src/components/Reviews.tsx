import { ArrowUpRight, Quote, Star } from 'lucide-react';
import { GYM_INFO, REVIEWS } from '../data/gymData';
import { RevealOnScroll } from './RevealOnScroll';

export function Reviews() {
  return (
    <section
      id="avaliacoes"
      className="relative border-t border-white/8 bg-[#050505] py-24 sm:py-32"
    >
      {/* Subtle radial gold glow in background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-96 w-full max-w-4xl -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-12 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.24em] text-[#D4AF37]">
                AVALIAÇÕES REAIS
              </p>
              <h2
                className="mt-3 font-display text-4xl font-bold uppercase leading-none tracking-tight text-white sm:text-5xl lg:text-6xl"
                style={{ textWrap: 'balance' }}
              >
                PESSOAS REAIS. <span className="text-gold-gradient">ENERGIA REAL.</span>
              </h2>
            </div>

            {/* Verified Google Rating summary */}
            <div className="flex items-center gap-6 border border-[#D4AF37]/30 bg-[#101010]/80 px-6 py-4 backdrop-blur-md">
              <div>
                <p className="font-display tabular-nums text-4xl font-bold leading-none text-white">
                  {GYM_INFO.rating}
                  <span className="text-xl text-[#A1A1A1]">/5</span>
                </p>
              </div>
              <div className="h-10 w-[1px] bg-white/10" aria-hidden="true" />
              <div>
                <div
                  className="flex items-center gap-1"
                  aria-label={`Classificação de ${GYM_INFO.rating} em 5 estrelas`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < 4
                          ? 'fill-[#D4AF37] text-[#D4AF37]'
                          : 'fill-[#D4AF37]/60 text-[#D4AF37]'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-1.5 text-xs font-medium tracking-[0.06em] text-[#A1A1A1]">
                  Baseado em {GYM_INFO.reviewCount} avaliações no Google
                </p>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* Featured real review + Google profile summary */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {REVIEWS.map((review, idx) => (
            <RevealOnScroll key={review.id} delayMs={idx * 80} className="lg:col-span-7">
              <article className="group flex h-full flex-col justify-between border border-white/10 bg-white/[0.03] p-8 backdrop-blur-md transition-[border-color,background-color] duration-300 hover:border-[#D4AF37]/55 hover:bg-white/[0.05] sm:p-10">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1" aria-label="5 estrelas">
                      {Array.from({ length: review.rating }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote className="h-6 w-6 text-[#D4AF37]/50 transition-colors group-hover:text-[#D4AF37]" />
                  </div>

                  <blockquote className="mt-10 font-display text-4xl font-semibold tracking-wide text-white sm:text-5xl">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-5 text-xs tracking-[0.14em] text-[#A1A1A1]">
                  <span>{review.source}</span>
                  <span className="tabular-nums font-semibold text-[#F2D58A]">5,0 ★</span>
                </div>
              </article>
            </RevealOnScroll>
          ))}

          <RevealOnScroll delayMs={120} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between border border-[#D4AF37]/25 bg-[#101010] p-8 sm:p-10">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37]">
                  PERFIL NO GOOGLE
                </p>
                <p className="mt-5 font-display tabular-nums text-5xl font-bold leading-none text-white">
                  {GYM_INFO.rating}
                  <span className="text-2xl text-[#A1A1A1]"> / 5</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1A1]">
                  Classificação registada no Google com base em {GYM_INFO.reviewCount} avaliações de
                  quem conhece o ambiente descontraído e o acompanhamento próximo do Ginásio VIP.
                </p>
              </div>

              <div className="mt-10 border-t border-white/10 pt-5">
                <a
                  href={GYM_INFO.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#D4AF37] transition-colors hover:text-[#F2D58A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
                >
                  <span>VER TODAS NO GOOGLE</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
