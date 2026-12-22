import { ArrowUpRight, MapPin, MessageCircle, MessageSquare, Phone } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';
import { RevealOnScroll } from './RevealOnScroll';

export function Location() {
  return (
    <section
      id="contacto"
      className="relative border-t border-white/8 bg-[#050505] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Contact Info & Direct Actions */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-xs font-semibold tracking-[0.24em] text-[#D4AF37]">
                  LOCALIZAÇÃO &amp; CONTACTO
                </p>
                <h2
                  className="mt-3 font-display text-4xl font-bold uppercase leading-none tracking-tight text-white sm:text-5xl lg:text-6xl"
                  style={{ textWrap: 'balance' }}
                >
                  ENCONTRA A <span className="text-gold-gradient">TUA FORÇA.</span>
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#A1A1A1]">
                  Visita o <strong className="font-semibold text-white">Ginásio VIP</strong> em{' '}
                  {GYM_INFO.shortLocation}, logo após o Shoprite e bem próximo/atrás do Colégio
                  Luisão do Saber.
                </p>

                <div className="mt-9 space-y-6 border-y border-white/10 py-7">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D4AF37]/40 bg-[#101010] text-[#D4AF37]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold tracking-[0.16em] text-[#A1A1A1]">
                        MORADA &amp; REFERÊNCIAS
                      </p>
                      <p className="mt-1 text-base font-medium text-white">{GYM_INFO.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D4AF37]/40 bg-[#101010] text-[#D4AF37]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold tracking-[0.16em] text-[#A1A1A1]">
                        TELEFONE / WHATSAPP
                      </p>
                      <a
                        href={GYM_INFO.phoneHref}
                        className="mt-1 inline-block font-display tabular-nums text-xl font-semibold tracking-wide text-white transition-colors hover:text-[#D4AF37]"
                      >
                        {GYM_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={GYM_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2.5 bg-[#D4AF37] px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-[#050505] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#F2D58A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>CONTACTAR VIA WHATSAPP</span>
                </a>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <a
                    href={GYM_INFO.phoneHref}
                    className="inline-flex min-h-12 items-center justify-center gap-2 border border-white/15 bg-[#101010] px-4 py-3 text-xs font-bold tracking-[0.12em] text-white transition-colors hover:border-[#D4AF37] hover:text-[#F2D58A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                  >
                    <Phone className="h-4 w-4 text-[#D4AF37]" />
                    <span>LIGAR</span>
                  </a>

                  <a
                    href={GYM_INFO.smsHref}
                    className="inline-flex min-h-12 items-center justify-center gap-2 border border-white/15 bg-[#101010] px-4 py-3 text-xs font-bold tracking-[0.12em] text-white transition-colors hover:border-[#D4AF37] hover:text-[#F2D58A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                  >
                    <MessageSquare className="h-4 w-4 text-[#D4AF37]" />
                    <span>MENSAGEM</span>
                  </a>

                  <a
                    href={GYM_INFO.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 border border-white/15 bg-[#101010] px-4 py-3 text-xs font-bold tracking-[0.12em] text-white transition-colors hover:border-[#D4AF37] hover:text-[#F2D58A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                  >
                    <span>DIREÇÕES</span>
                    <ArrowUpRight className="h-4 w-4 text-[#D4AF37]" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Dark Architectural Map Frame + Live Map Embed */}
            <div className="lg:col-span-7">
              <div className="relative flex h-full min-h-[380px] flex-col overflow-hidden border border-white/10 bg-[#101010] lg:min-h-[520px]">
                {/* Top map header bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#050505] px-5 py-3.5 text-xs">
                  <div className="flex items-center gap-2.5 text-white">
                    <MapPin className="h-4 w-4 text-[#D4AF37]" />
                    <span className="font-semibold tracking-[0.14em]">
                      VIANA (LUANDA-SUL / ENGIL 2)
                    </span>
                  </div>
                  <a
                    href={GYM_INFO.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold tracking-[0.12em] text-[#D4AF37] transition-colors hover:text-[#F2D58A]"
                  >
                    <span>OBTER DIREÇÕES</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                {/* Styled Google Map embed with architectural fallback grid behind */}
                <div className="relative flex-1 bg-[#0b0b0b]">
                  {/* Fallback architectural grid pattern visible if offline/loading */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 flex flex-col items-center justify-center bg-[linear-gradient(to_right,rgba(212,175,55,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,55,0.06)_1px,transparent_1px)] bg-[size:44px_44px] p-6 text-center"
                  >
                    <div className="flex h-14 w-14 items-center justify-center border border-[#D4AF37]/50 bg-[#050505] text-[#D4AF37]">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <p className="mt-4 font-display text-2xl tracking-wider text-white">
                      GINÁSIO VIP
                    </p>
                    <p className="mt-1 max-w-md text-sm text-[#A1A1A1]">{GYM_INFO.location}</p>
                  </div>

                  <iframe
                    title="Mapa de localização do Ginásio VIP em Viana (Luanda-Sul / Engil 2)"
                    src="https://maps.google.com/maps?q=Viana%20Luanda%20Sul%20Engil%202%20Shoprite%20Luanda%20Angola&t=&z=14&ie=UTF8&iwloc=&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="relative z-10 h-full min-h-[340px] w-full border-0 grayscale invert contrast-[0.92] opacity-85 transition-opacity duration-300 hover:opacity-100"
                  />
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
