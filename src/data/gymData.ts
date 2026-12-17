export const GYM_INFO = {
  name: 'LUCAS GYM',
  tagline: 'SEM LIMITES. SÓ RESULTADOS.',
  location: 'Via Expresso, Luanda, Angola',
  shortLocation: 'Via Expresso, Luanda',
  phoneDisplay: '+244 921 160 411',
  phoneHref: 'tel:+244921160411',
  whatsappHref: 'https://wa.me/244921160411',
  mapsHref: 'https://www.google.com/maps/search/?api=1&query=Lucas+Gym+Via+Expresso+Luanda',
  rating: '5.0',
  reviewCount: 3,
} as const;

export const NAV_LINKS = [
  { label: 'INÍCIO', href: '#inicio' },
  { label: 'SOBRE NÓS', href: '#sobre' },
  { label: 'SERVIÇOS', href: '#servicos' },
  { label: 'GALERIA', href: '#galeria' },
  { label: 'AVALIAÇÕES', href: '#avaliacoes' },
  { label: 'CONTACTO', href: '#contacto' },
] as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  focusDetail: string;
  image: string;
  imageAlt: string;
  whatsappText: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'aerobica',
    number: '01',
    title: 'AERÓBICA',
    shortDescription: 'Energia, resistência e movimento.',
    focusDetail:
      'Sessões dinâmicas concebidas para elevar a capacidade cardiovascular, melhorar a coordenação motora e acelerar a queima calórica num ambiente de alta energia.',
    image: '/src/assets/images/service_aerobica_lucas_1797549792979.jpg',
    imageAlt: 'Aula de aeróbica e condicionamento físico no LUCAS GYM em Luanda',
    whatsappText: 'Olá LUCAS GYM! Gostaria de saber mais informações sobre as aulas de Aeróbica.',
  },
  {
    id: 'bicicleta',
    number: '02',
    title: 'BICICLETA',
    shortDescription: 'Cardio e resistência física.',
    focusDetail:
      'Treino de ciclismo estacionário focado em potência, ritmo e superação cardiovascular, com bicicletas ergonómicas de elevado desempenho para todos os níveis.',
    image: '/src/assets/images/service_bicicleta_lucas_1797549794240.jpg',
    imageAlt: 'Estúdio de bicicleta e treino cardiovascular no LUCAS GYM',
    whatsappText: 'Olá LUCAS GYM! Gostaria de obter mais informações sobre as sessões de Bicicleta.',
  },
  {
    id: 'treino-personalizado',
    number: '03',
    title: 'TREINO PERSONALIZADO',
    shortDescription: 'Treinos adaptados aos teus objetivos.',
    focusDetail:
      'Planificação técnica estruturada para força, hipertrofia ou recomposição corporal, ajustada ao teu nível atual e ritmo de evolução contínua.',
    image: '/src/assets/images/service_treino_lucas_1797549794955.jpg',
    imageAlt: 'Treino personalizado de força com acompanhamento técnico no LUCAS GYM',
    whatsappText: 'Olá LUCAS GYM! Tenho interesse no serviço de Treino Personalizado.',
  },
  {
    id: 'aulas-privadas',
    number: '04',
    title: 'AULAS PRIVADAS',
    shortDescription: 'Acompanhamento e atenção individual.',
    focusDetail:
      'Sessões individuais com foco absoluto na correção postural, progressão de cargas e resultados consistentes num espaço dedicado.',
    image: '/src/assets/images/service_privadas_lucas_1797549794911.jpg',
    imageAlt: 'Aula privada individual no LUCAS GYM na Via Expresso, Luanda',
    whatsappText: 'Olá LUCAS GYM! Gostaria de agendar ou saber mais sobre Aulas Privadas.',
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  zone: string;
  spanClass: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    src: '/src/assets/images/about_studio_lucas_1797549792892.jpg',
    alt: 'Área principal de musculação e halteres do LUCAS GYM',
    caption: 'Equipamentos de precisão em ambiente focado no desempenho.',
    zone: 'Zona de Força',
    spanClass: 'md:col-span-7 aspect-[16/10]',
  },
  {
    id: 'gal-2',
    src: '/src/assets/images/hero_lucas_gym_1797549792471.jpg',
    alt: 'Atleta em treino intenso com halteres no LUCAS GYM',
    caption: 'Disciplina diária sem distrações.',
    zone: 'Treino Livre',
    spanClass: 'md:col-span-5 aspect-[4/3] md:aspect-auto',
  },
  {
    id: 'gal-3',
    src: '/src/assets/images/service_bicicleta_lucas_1797549794240.jpg',
    alt: 'Bicicletas estáticas de treino cardiovascular no LUCAS GYM',
    caption: 'Estação de bicicleta para resistência cardiovascular.',
    zone: 'Zona Cardiovascular',
    spanClass: 'md:col-span-4 aspect-[4/3]',
  },
  {
    id: 'gal-4',
    src: '/src/assets/images/service_treino_lucas_1797549794955.jpg',
    alt: 'Levantamento de peso com barra e orientação técnica',
    caption: 'Execução técnica e progressão real de força.',
    zone: 'Treino Personalizado',
    spanClass: 'md:col-span-4 aspect-[4/3]',
  },
  {
    id: 'gal-5',
    src: '/src/assets/images/service_privadas_lucas_1797549794911.jpg',
    alt: 'Sessão de treino individual com kettlebells',
    caption: 'Atenção dedicada para acelerar cada objetivo.',
    zone: 'Aulas Privadas',
    spanClass: 'md:col-span-4 aspect-[4/3]',
  },
  {
    id: 'gal-6',
    src: '/src/assets/images/service_aerobica_lucas_1797549792979.jpg',
    alt: 'Treino aeróbico e agilidade em grupo',
    caption: 'Ritmo, energia e movimento constante.',
    zone: 'Aeróbica',
    spanClass: 'md:col-span-12 aspect-[21/9]',
  },
];

export const FACILITIES = [
  {
    number: '01',
    title: 'Equipamentos de qualidade',
    description:
      'Material selecionado, robusto e bem conservado para treinos de força, cardio e condicionamento seguro.',
    icon: 'Dumbbell' as const,
  },
  {
    number: '02',
    title: 'Ambiente dedicado ao treino',
    description:
      'Espaço pensado para concentração, disciplina e consistência, rodeado de energia positiva.',
    icon: 'Flame' as const,
  },
  {
    number: '03',
    title: 'Casa de banho disponível',
    description:
      'Instalações sanitárias limpas e práticas para maior comodidade antes e depois de cada sessão.',
    icon: 'Sparkles' as const,
  },
  {
    number: '04',
    title: 'Horários convenientes',
    description:
      'Aberto das 05:00 às 21:00 de segunda a sábado, adaptando-se à tua rotina profissional e pessoal.',
    icon: 'Clock' as const,
  },
  {
    number: '05',
    title: 'Diferentes modalidades de treino',
    description:
      'Da aeróbica ao ciclismo estacionário, passando pelo treino personalizado e aulas privadas.',
    icon: 'Activity' as const,
  },
] as const;

export const REVIEWS = [
  {
    id: 'rev-1',
    quote: 'Bom gym 💪🏿',
    rating: 5,
    source: 'Avaliação Google',
  },
  {
    id: 'rev-2',
    quote: 'Óptimo ginásio',
    rating: 5,
    source: 'Avaliação Google',
  },
  {
    id: 'rev-3',
    quote: 'Boa qualidade de material',
    rating: 5,
    source: 'Avaliação Google',
  },
] as const;

export interface ScheduleDay {
  dayIndex: number; // 0 = Sunday, 1 = Monday ... 6 = Saturday
  day: string;
  short: string;
  hours: string;
  isOpen: boolean;
}

export const SCHEDULE: ScheduleDay[] = [
  { dayIndex: 1, day: 'Segunda-feira', short: 'SEG', hours: '05:00–21:00', isOpen: true },
  { dayIndex: 2, day: 'Terça-feira', short: 'TER', hours: '05:00–21:00', isOpen: true },
  { dayIndex: 3, day: 'Quarta-feira', short: 'QUA', hours: '05:00–21:00', isOpen: true },
  { dayIndex: 4, day: 'Quinta-feira', short: 'QUI', hours: '05:00–21:00', isOpen: true },
  { dayIndex: 5, day: 'Sexta-feira', short: 'SEX', hours: '05:00–21:00', isOpen: true },
  { dayIndex: 6, day: 'Sábado', short: 'SÁB', hours: '05:00–21:00', isOpen: true },
  { dayIndex: 0, day: 'Domingo', short: 'DOM', hours: 'ENCERRADO', isOpen: false },
];
