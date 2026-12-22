import { Facebook, Instagram } from 'lucide-react';
import { useState } from 'react';
import { GYM_INFO, NAV_LINKS } from '../data/gymData';

export function Footer() {
  const [socialNotice, setSocialNotice] = useState<string | null>(null);
  const currentYear = new Date().getFullYear();

  const handleSocialPlaceholder = (network: string) => {
    setSocialNotice(
      `Perfil oficial de ${network} em atualização. Contacta-nos pelo número ${GYM_INFO.phoneDisplay}.`,
    );
  };

  return (
    <footer className="border-t border-white/10 bg-[#050505] pt-16 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
          {/* Brand Wordmark Only (sem logo) */}
          <div className="md:col-span-5">
            <a
              href="#inicio"
              className="font-display inline-block text-3xl font-bold tracking-[0.16em] text-white"
            >
              GINÁSIO <span className="text-[#D4AF37]">VIP</span>
            </a>
            <p className="mt-3 text-xs font-semibold tracking-[0.22em] text-[#D4AF37]">
              {GYM_INFO.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A1A1A1]">
              Espaço de treino e bem-estar em Viana (Luanda-Sul / Engil 2), conhecido pelo ambiente
              descontraído, aulas de grupo animadas e acompanhamento próximo.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.2em] text-white">NAVEGAÇÃO</p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-xs font-medium tracking-[0.14em] text-[#A1A1A1] transition-colors hover:text-[#D4AF37]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info & Socials */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-[0.2em] text-white">INFORMAÇÕES</p>
            <div className="mt-4 space-y-2.5 text-sm text-[#A1A1A1]">
              <p>{GYM_INFO.location}</p>
              <p>
                <a
                  href={GYM_INFO.phoneHref}
                  className="tabular-nums text-white transition-colors hover:text-[#D4AF37]"
                >
                  {GYM_INFO.phoneDisplay}
                </a>
              </p>
              <p className="tabular-nums">Segunda a Sexta: 06:00–21:00</p>
              <p className="tabular-nums">Sábado: 07:00–12:00</p>
              <p>Domingo: Encerrado</p>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleSocialPlaceholder('Instagram')}
                aria-label="Instagram do Ginásio VIP"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-[#101010] text-[#A1A1A1] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                <Instagram className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleSocialPlaceholder('Facebook')}
                aria-label="Facebook do Ginásio VIP"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-[#101010] text-[#A1A1A1] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                <Facebook className="h-4 w-4" />
              </button>
            </div>

            {socialNotice && (
              <p className="mt-3 text-xs leading-relaxed text-[#F2D58A]" role="status">
                {socialNotice}
              </p>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#A1A1A1] sm:flex-row sm:items-center">
          <p>© {currentYear} Ginásio VIP. Todos os direitos reservados.</p>
          <p>{GYM_INFO.shortLocation}</p>
        </div>
      </div>
    </footer>
  );
}
