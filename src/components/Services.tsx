import { ArrowUpRight, ChevronDown, Dumbbell } from 'lucide-react';
import { useState } from 'react';
import { GYM_INFO, SERVICES } from '../data/gymData';
import { RevealOnScroll } from './RevealOnScroll';

export function Services() {
  const [expandedId, setExpandedId] = useState<string | null>(SERVICES[0].id);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const toggleService = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="servicos"
      className="relative border-t border-white/8 bg-[#101010] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.24em] text-[#D4AF37]">
                AULAS &amp; ATIVIDADES
              </p>
              <h2
                className="mt-3 font-display text-4xl font-bold uppercase leading-none tracking-tight text-white sm:text-5xl lg:text-6xl"
                style={{ textWrap: 'balance' }}
              >
                TREINA COM <span className="text-gold-gradient">ENERGIA.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
              No Ginásio VIP já promovemos sessões com aeróbica, zumba, fitkuduro e jogos
              recreativos, num ambiente descontraído e com acompanhamento próximo.
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service, idx) => {
            const isExpanded = expandedId === service.id;
            const hasFailed = failedImages[service.id];
            const waUrl = `${GYM_INFO.whatsappHref}?text=${encodeURIComponent(service.whatsappText)}`;

            return (
              <RevealOnScroll key={service.id} delayMs={idx * 70}>
                <article
                  className={`group flex h-full flex-col overflow-hidden border bg-[#050505] transition-colors duration-300 ${
                    isExpanded
                      ? 'border-[#D4AF37]/60'
                      : 'border-white/10 hover:border-[#D4AF37]/45'
                  }`}
                >
                  {/* Visual frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101010]">
                    {!hasFailed ? (
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [service.id]: true }))
                        }
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[#101010] p-6 text-center">
                        <Dumbbell className="h-8 w-8 text-[#D4AF37]" />
                        <span className="mt-3 font-display text-xl text-white">
                          {service.title}
                        </span>
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/25 to-transparent"
                    />

                    {/* Gold hairline indicator bar on hover */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#D4AF37] to-[#F2D58A] transition-transform duration-300 group-hover:scale-x-100"
                    />
                  </div>

                  {/* Card body */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                    <div>
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-display tabular-nums text-sm font-semibold tracking-[0.2em] text-[#D4AF37]">
                          {service.number}.
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleService(service.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] text-[#A1A1A1] transition-colors hover:text-[#F2D58A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                        >
                          <span>{isExpanded ? 'MENOS DETALHES' : 'VER DETALHES'}</span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180 text-[#D4AF37]' : ''
                            }`}
                          />
                        </button>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-wide text-white transition-colors group-hover:text-[#F2D58A] sm:text-3xl">
                        {service.title}
                      </h3>

                      <p className="mt-2 text-base font-medium text-[#E5E5E5]">
                        {service.shortDescription}
                      </p>

                      {isExpanded && (
                        <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-relaxed text-[#A1A1A1]">
                          {service.focusDetail}
                        </p>
                      )}
                    </div>

                    <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#D4AF37] transition-colors hover:text-[#F2D58A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
                      >
                        <span>INFORMAR-ME VIA WHATSAPP</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
