import { Quote, Star } from 'lucide-react';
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
                <div className="flex items-center gap-1" aria-label="Classificação de 5 em 5 estrelas">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]"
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

        {/* 3 Real Review Cards with glassmorphism and gold accents */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEWS.map((review, idx) => (
            <RevealOnScroll key={review.id} delayMs={idx * 80}>
              <article className="group flex h-full flex-col justify-between border border-white/10 bg-white/[0.03] p-8 backdrop-blur-md transition-[border-color,background-color] duration-300 hover:border-[#D4AF37]/55 hover:bg-white/[0.05]">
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
                    <Quote className="h-5 w-5 text-[#D4AF37]/50 transition-colors group-hover:text-[#D4AF37]" />
                  </div>

                  <blockquote className="mt-8 font-display text-2xl font-semibold tracking-wide text-white sm:text-3xl">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-xs tracking-[0.14em] text-[#A1A1A1]">
                  <span>{review.source}</span>
                  <span className="tabular-nums font-semibold text-[#F2D58A]">5.0 ★</span>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
