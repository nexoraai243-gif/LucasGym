import { Clock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SCHEDULE } from '../data/gymData';
import { RevealOnScroll } from './RevealOnScroll';

interface LuandaStatus {
  timeString: string;
  dayIndex: number;
  isCurrentlyOpen: boolean;
}

function getLuandaStatus(): LuandaStatus {
  try {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat('pt-AO', {
      timeZone: 'Africa/Luanda',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const weekdayFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Africa/Luanda',
      weekday: 'short',
    });
    const hourPart = Number(
      new Intl.DateTimeFormat('en-US', {
        timeZone: 'Africa/Luanda',
        hour: 'numeric',
        hour12: false,
      }).format(now),
    );
    const wd = weekdayFormatter.format(now);
    const dayMap: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };
    const dayIndex = dayMap[wd] ?? now.getDay();
    const isCurrentlyOpen = dayIndex !== 0 && hourPart >= 5 && hourPart < 21;

    return {
      timeString: formatter.format(now),
      dayIndex,
      isCurrentlyOpen,
    };
  } catch {
    const now = new Date();
    const dayIndex = now.getDay();
    const hour = now.getHours();
    return {
      timeString: `${String(hour).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
      dayIndex,
      isCurrentlyOpen: dayIndex !== 0 && hour >= 5 && hour < 21,
    };
  }
}

export function Schedule() {
  const [luandaStatus, setLuandaStatus] = useState<LuandaStatus>(getLuandaStatus);
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(luandaStatus.dayIndex);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLuandaStatus(getLuandaStatus());
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const selectedDay =
    SCHEDULE.find((item) => item.dayIndex === selectedDayIndex) ?? SCHEDULE[0];

  // Clock dial geometry: 24h cycle represented cleanly, 05:00 to 21:00 = 16 hours (240deg arc)
  const radius = 104;
  const circumference = 2 * Math.PI * radius;
  const openArcFraction = 16 / 24;
  const openArcLength = circumference * openArcFraction;

  return (
    <section className="relative border-t border-white/8 bg-[#101010] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: Precision Clock-Inspired Visual */}
            <div className="lg:col-span-5">
              <div className="relative flex flex-col items-center justify-center border border-white/10 bg-[#050505] p-8 sm:p-10">
                <div className="flex w-full items-center justify-between text-xs tracking-[0.18em] text-[#A1A1A1]">
                  <span>HORÁRIO DE LUANDA</span>
                  <span className="tabular-nums text-white">{luandaStatus.timeString}</span>
                </div>

                {/* Futuristic Orbital Chronometer SVG */}
                <div className="relative my-8 flex h-64 w-64 items-center justify-center">
                  <svg
                    viewBox="0 0 240 240"
                    className="h-full w-full"
                    role="img"
                    aria-label="Relógio de funcionamento das 05:00 às 21:00"
                  >
                    <defs>
                      <linearGradient id="goldArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#F2D58A" />
                        <stop offset="100%" stopColor="#D4AF37" />
                      </linearGradient>
                    </defs>

                    {/* Outer fine tick ring */}
                    {Array.from({ length: 24 }).map((_, i) => {
                      const angle = (i * 15 - 90) * (Math.PI / 180);
                      const innerR = i % 6 === 0 ? 112 : 115;
                      const outerR = 119;
                      return (
                        <line
                          key={i}
                          x1={120 + innerR * Math.cos(angle)}
                          y1={120 + innerR * Math.sin(angle)}
                          x2={120 + outerR * Math.cos(angle)}
                          y2={120 + outerR * Math.sin(angle)}
                          stroke={i >= 5 && i <= 21 ? '#D4AF37' : '#333333'}
                          strokeWidth={i % 6 === 0 ? 1.75 : 1}
                        />
                      );
                    })}

                    {/* Base track */}
                    <circle
                      cx="120"
                      cy="120"
                      r={radius}
                      fill="none"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="6"
                    />

                    {/* Active 05:00 - 21:00 arc when selected day is open */}
                    {selectedDay.isOpen && (
                      <circle
                        cx="120"
                        cy="120"
                        r={radius}
                        fill="none"
                        stroke="url(#goldArcGrad)"
                        strokeWidth="6"
                        strokeLinecap="butt"
                        strokeDasharray={`${openArcLength} ${circumference}`}
                        transform="rotate(-15 120 120)"
                      />
                    )}

                    {/* Inner hairline ring */}
                    <circle
                      cx="120"
                      cy="120"
                      r="84"
                      fill="none"
                      stroke="rgba(212,175,55,0.22)"
                      strokeWidth="1"
                    />
                  </svg>

                  {/* Center readout */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                    <span className="text-[11px] font-semibold tracking-[0.22em] text-[#D4AF37]">
                      {selectedDay.day.toUpperCase()}
                    </span>
                    <span
                      className={`mt-2 font-display tabular-nums text-3xl font-bold tracking-wide ${
                        selectedDay.isOpen ? 'text-white' : 'text-[#A1A1A1]'
                      }`}
                    >
                      {selectedDay.hours}
                    </span>
                    <span className="mt-2 text-[11px] tracking-[0.14em] text-[#A1A1A1]">
                      {selectedDay.isOpen ? '16 HORAS CONTÍNUAS' : 'DESCANSO SEMANAL'}
                    </span>
                  </div>
                </div>

                {/* Live status bar with explicit text & icon */}
                <div className="flex w-full items-center justify-between border-t border-white/10 pt-5 text-xs">
                  <div className="flex items-center gap-2 text-[#A1A1A1]">
                    <Clock className="h-4 w-4 text-[#D4AF37]" />
                    <span>Estado atual em Luanda</span>
                  </div>
                  <span
                    className={`font-semibold tracking-[0.14em] ${
                      luandaStatus.isCurrentlyOpen ? 'text-[#F2D58A]' : 'text-[#A1A1A1]'
                    }`}
                  >
                    {luandaStatus.isCurrentlyOpen ? 'ABERTO AGORA' : 'ENCERRADO AGORA'}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Editorial Weekly Schedule List */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.24em] text-[#D4AF37]">
                HORÁRIO DE FUNCIONAMENTO
              </p>
              <h2
                className="mt-3 font-display text-4xl font-bold uppercase leading-none tracking-tight text-white sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                DISCIPLINA TODOS OS <span className="text-gold-gradient">DIAS.</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
                Portas abertas desde as 05:00 da manhã até às 21:00, de segunda a sábado, para
                treinares antes do trabalho ou ao final do dia.
              </p>

              <div className="mt-9 divide-y divide-white/10 border-y border-white/10">
                {SCHEDULE.map((item) => {
                  const isToday = item.dayIndex === luandaStatus.dayIndex;
                  const isSelected = item.dayIndex === selectedDayIndex;

                  return (
                    <button
                      key={item.day}
                      type="button"
                      onClick={() => setSelectedDayIndex(item.dayIndex)}
                      className={`flex w-full items-center justify-between px-4 py-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D4AF37] ${
                        isSelected
                          ? 'bg-[#050505] text-white'
                          : 'bg-transparent text-[#E5E5E5] hover:bg-white/[0.03]'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`w-10 font-display text-sm font-semibold tracking-[0.16em] ${
                            isSelected ? 'text-[#D4AF37]' : 'text-[#A1A1A1]'
                          }`}
                        >
                          {item.short}
                        </span>
                        <span className="text-sm font-medium sm:text-base">{item.day}</span>
                        {isToday && (
                          <span className="text-[11px] font-semibold tracking-[0.14em] text-[#D4AF37]">
                            · HOJE
                          </span>
                        )}
                      </div>

                      <span
                        className={`font-display tabular-nums text-base font-semibold tracking-wider sm:text-lg ${
                          item.isOpen
                            ? isSelected
                              ? 'text-[#F2D58A]'
                              : 'text-white'
                            : 'text-[#A1A1A1]'
                        }`}
                      >
                        {item.hours}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
