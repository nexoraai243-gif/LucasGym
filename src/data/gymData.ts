export const GYM_INFO = {
  name: 'GINÁSIO VIP',
  displayName: 'Ginásio VIP',
  tagline: 'AMBIENTE DESCONTRAÍDO. ENERGIA REAL.',
  location: 'Viana (Luanda-Sul / Engil 2), logo após o Shoprite e bem próximo/atrás do Colégio Luisão do Saber',
  shortLocation: 'Viana (Luanda-Sul / Engil 2)',
  referencePoints: 'Logo após o Shoprite e bem próximo/atrás do Colégio Luisão do Saber',
  phoneDisplay: '933 534 540',
  phoneFullDisplay: '+244 933 534 540',
  phoneHref: 'tel:+244933534540',
  whatsappHref: 'https://wa.me/244933534540',
  smsHref: 'sms:+244933534540',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=Gin%C3%A1sio+VIP+Viana+Luanda+Sul+Engil+2+Shoprite+Col%C3%A9gio+Luis%C3%A3o+do+Saber',
  rating: '4,6',
  reviewCount: 5,
  festiveNote: 'Horário habitual — confirme antes de ir nesta época festiva.',
} as const;

export const NAV_LINKS = [
  { label: 'INÍCIO', href: '#inicio' },
  { label: 'SOBRE NÓS', href: '#sobre' },
  { label: 'ATIVIDADES', href: '#servicos' },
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
    shortDescription: 'Energia, resistência e movimento em grupo.',
    focusDetail:
      'Sessões dinâmicas já promovidas pelo Ginásio VIP, pensadas para melhorar o condicionamento cardiovascular, queimar calorias e manter a motivação em alta com um ambiente descontraído.',
    image: '/src/assets/images/service_aerobica_lucas_1797549792979.jpg',
    imageAlt: 'Sessão de aeróbica no Ginásio VIP em Viana, Luanda',
    whatsappText: 'Olá Ginásio VIP! Gostaria de saber informações sobre as sessões de Aeróbica.',
  },
  {
    id: 'zumba',
    number: '02',
    title: 'ZUMBA',
    shortDescription: 'Ritmo, dança e aulas de grupo animadas.',
    focusDetail:
      'Aulas vibrantes que juntam música contagiante e exercícios aeróbicos, transformando o treino numa experiência divertida e cheia de energia positiva.',
    image: '/src/assets/images/service_bicicleta_lucas_1797549794240.jpg',
    imageAlt: 'Aula de grupo animada no Ginásio VIP em Luanda-Sul',
    whatsappText: 'Olá Ginásio VIP! Gostaria de obter informações sobre as aulas de Zumba.',
  },
  {
    id: 'fitkuduro',
    number: '03',
    title: 'FITKUDURO',
    shortDescription: 'Intensidade com a energia autêntica de Angola.',
    focusDetail:
      'Treino cardiovascular de alto ritmo inspirado no kuduro, combinando coordenação, resistência e diversão em sessões coletivas cheias de força.',
    image: '/src/assets/images/service_treino_lucas_1797549794955.jpg',
    imageAlt: 'Treino intenso de fitkuduro e condicionamento no Ginásio VIP',
    whatsappText: 'Olá Ginásio VIP! Gostaria de saber mais sobre as sessões de Fitkuduro.',
  },
  {
    id: 'jogos-recreativos',
    number: '04',
    title: 'JOGOS RECREATIVOS',
    shortDescription: 'Convívio, bem-estar e espírito de equipa.',
    focusDetail:
      'Atividades recreativas e desafios em grupo já promovidos no espaço, fortalecendo o bem-estar físico, a socialização e o ambiente acolhedor do ginásio.',
    image: '/src/assets/images/service_privadas_lucas_1797549794911.jpg',
    imageAlt: 'Atividades e acompanhamento próximo no Ginásio VIP em Viana',
    whatsappText: 'Olá Ginásio VIP! Gostaria de informações sobre os Jogos Recreativos e próximas atividades.',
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
    alt: 'Espaço de treino e equipamentos do Ginásio VIP em Viana',
    caption: 'Espaço de treino e bem-estar em Viana (Luanda-Sul / Engil 2).',
    zone: 'Espaço de Treino',
    spanClass: 'md:col-span-7 aspect-[16/10]',
  },
  {
    id: 'gal-2',
    src: '/src/assets/images/hero_lucas_gym_1797549792471.jpg',
    alt: 'Treino de força e foco no Ginásio VIP',
    caption: 'Dedicação e acompanhamento próximo em cada sessão.',
    zone: 'Treino Livre',
    spanClass: 'md:col-span-5 aspect-[4/3] md:aspect-auto',
  },
  {
    id: 'gal-3',
    src: '/src/assets/images/service_bicicleta_lucas_1797549794240.jpg',
    alt: 'Ambiente cardiovascular e resistência no Ginásio VIP',
    caption: 'Energia e ritmo para elevar a resistência física.',
    zone: 'Resistência',
    spanClass: 'md:col-span-4 aspect-[4/3]',
  },
  {
    id: 'gal-4',
    src: '/src/assets/images/service_treino_lucas_1797549794955.jpg',
    alt: 'Acompanhamento próximo durante treino no Ginásio VIP',
    caption: 'Orientação técnica num ambiente motivador.',
    zone: 'Acompanhamento',
    spanClass: 'md:col-span-4 aspect-[4/3]',
  },
  {
    id: 'gal-5',
    src: '/src/assets/images/service_privadas_lucas_1797549794911.jpg',
    alt: 'Sessão funcional no Ginásio VIP em Luanda',
    caption: 'Apoio próximo para evoluíres com segurança.',
    zone: 'Bem-Estar',
    spanClass: 'md:col-span-4 aspect-[4/3]',
  },
  {
    id: 'gal-6',
    src: '/src/assets/images/service_aerobica_lucas_1797549792979.jpg',
    alt: 'Aulas de grupo animadas no Ginásio VIP',
    caption: 'Aulas de grupo animadas: aeróbica, zumba, fitkuduro e jogos recreativos.',
    zone: 'Aulas de Grupo',
    spanClass: 'md:col-span-12 aspect-[21/9]',
  },
];

export const FACILITIES = [
  {
    number: '01',
    title: 'Ambiente descontraído',
    description:
      'Um espaço acolhedor em Viana (Luanda-Sul / Engil 2) onde treinas com leveza, foco e boa energia.',
    icon: 'Flame' as const,
  },
  {
    number: '02',
    title: 'Aulas de grupo animadas',
    description:
      'Sessões dinâmicas que já incluíram aeróbica, zumba, fitkuduro e jogos recreativos para todos os ritmos.',
    icon: 'Activity' as const,
  },
  {
    number: '03',
    title: 'Acompanhamento próximo',
    description:
      'Atenção próxima durante o treino para te ajudar a evoluir com confiança e consistência.',
    icon: 'Dumbbell' as const,
  },
  {
    number: '04',
    title: 'Horários acessíveis',
    description:
      'Segunda a sexta das 06h às 21h e sábado das 07h às 12h. Domingo encerrado (confirme nesta época festiva).',
    icon: 'Clock' as const,
  },
  {
    number: '05',
    title: 'Localização prática em Viana',
    description:
      'Fácil de encontrar em Luanda-Sul / Engil 2, logo após o Shoprite e bem próximo/atrás do Colégio Luisão do Saber.',
    icon: 'Sparkles' as const,
  },
] as const;

export const REVIEWS = [
  {
    id: 'rev-1',
    quote: 'Uma maravilha',
    rating: 5,
    source: 'Avaliação Google · há 7 meses',
  },
] as const;

export interface ScheduleDay {
  dayIndex: number; // 0 = Sunday, 1 = Monday ... 6 = Saturday
  day: string;
  short: string;
  hours: string;
  durationLabel: string;
  startHour: number;
  endHour: number;
  isOpen: boolean;
}

export const SCHEDULE: ScheduleDay[] = [
  {
    dayIndex: 1,
    day: 'Segunda-feira',
    short: 'SEG',
    hours: '06:00–21:00',
    durationLabel: '15 HORAS CONTÍNUAS',
    startHour: 6,
    endHour: 21,
    isOpen: true,
  },
  {
    dayIndex: 2,
    day: 'Terça-feira',
    short: 'TER',
    hours: '06:00–21:00',
    durationLabel: '15 HORAS CONTÍNUAS',
    startHour: 6,
    endHour: 21,
    isOpen: true,
  },
  {
    dayIndex: 3,
    day: 'Quarta-feira',
    short: 'QUA',
    hours: '06:00–21:00',
    durationLabel: '15 HORAS CONTÍNUAS',
    startHour: 6,
    endHour: 21,
    isOpen: true,
  },
  {
    dayIndex: 4,
    day: 'Quinta-feira',
    short: 'QUI',
    hours: '06:00–21:00',
    durationLabel: '15 HORAS CONTÍNUAS',
    startHour: 6,
    endHour: 21,
    isOpen: true,
  },
  {
    dayIndex: 5,
    day: 'Sexta-feira',
    short: 'SEX',
    hours: '06:00–21:00',
    durationLabel: '15 HORAS CONTÍNUAS',
    startHour: 6,
    endHour: 21,
    isOpen: true,
  },
  {
    dayIndex: 6,
    day: 'Sábado',
    short: 'SÁB',
    hours: '07:00–12:00',
    durationLabel: '5 HORAS CONTÍNUAS',
    startHour: 7,
    endHour: 12,
    isOpen: true,
  },
  {
    dayIndex: 0,
    day: 'Domingo',
    short: 'DOM',
    hours: 'ENCERRADO',
    durationLabel: 'DESCANSO SEMANAL',
    startHour: 0,
    endHour: 0,
    isOpen: false,
  },
];
