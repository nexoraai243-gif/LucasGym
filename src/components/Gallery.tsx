import { ChevronLeft, ChevronRight, Dumbbell, Maximize2, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { GALLERY_PHOTOS } from '../data/gymData';
import { RevealOnScroll } from './RevealOnScroll';

export function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length,
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length));
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = selectedIndex !== null ? GALLERY_PHOTOS[selectedIndex] : null;

  return (
    <section id="galeria" className="relative border-t border-white/8 bg-[#050505] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.24em] text-[#D4AF37]">
                ESPAÇO &amp; ATMOSFERA
              </p>
              <h2
                className="mt-3 font-display text-4xl font-bold uppercase leading-none tracking-tight text-white sm:text-5xl lg:text-6xl"
                style={{ textWrap: 'balance' }}
              >
                GALERIA DO <span className="text-gold-gradient">GINÁSIO.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
              Um olhar sobre o ambiente descontraído, as aulas de grupo animadas e o espaço de
              treino do Ginásio VIP em Viana (Luanda-Sul / Engil 2). Seleciona qualquer fotografia
              para ampliar.
            </p>
          </div>
        </RevealOnScroll>

        {/* Asymmetrical editorial grid */}
        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
          {GALLERY_PHOTOS.map((photo, index) => {
            const hasFailed = failedImages[photo.id];
            return (
              <RevealOnScroll
                key={photo.id}
                delayMs={index * 55}
                className={photo.spanClass}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`Ampliar fotografia: ${photo.zone} — ${photo.caption}`}
                  className="group relative block h-full w-full overflow-hidden border border-white/10 bg-[#101010] text-left transition-colors duration-300 hover:border-[#D4AF37]/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
                >
                  {!hasFailed ? (
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                      }
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full min-h-[220px] w-full flex-col items-center justify-center bg-[#101010] p-6">
                      <Dumbbell className="h-8 w-8 text-[#D4AF37]" />
                      <span className="mt-2 font-display text-lg text-white">{photo.zone}</span>
                    </div>
                  )}

                  {/* Measured contrast scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-[#050505]/25 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95"
                  />

                  {/* Subtle architectural gold corners on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t border-l border-[#D4AF37] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r border-b border-[#D4AF37] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.2em] text-[#D4AF37]">
                        {photo.zone}
                      </p>
                      <p className="mt-1 text-sm font-medium text-white">{photo.caption}</p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 bg-[#050505]/70 text-white transition-colors group-hover:border-[#D4AF37] group-hover:text-[#D4AF37]">
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </div>
                </button>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada: ${activePhoto.zone}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/95 p-4 backdrop-blur-md sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-5xl border border-[#D4AF37]/35 bg-[#101010]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-3 text-xs tracking-[0.16em]">
                <span className="font-semibold text-[#D4AF37]">{activePhoto.zone}</span>
                <span aria-hidden="true" className="text-white/30">
                  /
                </span>
                <span className="tabular-nums text-[#A1A1A1]">
                  {String(selectedIndex + 1).padStart(2, '0')} de{' '}
                  {String(GALLERY_PHOTOS.length).padStart(2, '0')}
                </span>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Fechar galeria ampliada"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-white transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#050505]">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-sm text-[#E5E5E5]">{activePhoto.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Fotografia anterior"
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-white transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Próxima fotografia"
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-white transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
