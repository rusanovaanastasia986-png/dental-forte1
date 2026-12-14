export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  tag: string;
}

export const SERVICES: Service[] = [
  {
    id: 'therapy',
    title: 'Лечение зубов',
    description:
      'Кариес, пульпит и художественная реставрация под микроскопом — бережно и без боли.',
    price: 'от 6 900 ₽',
    tag: 'Микроскоп',
  },
  {
    id: 'implant',
    title: 'Имплантация',
    description:
      'Швейцарские и немецкие системы, навигационная хирургия и пожизненная гарантия на имплант.',
    price: 'от 29 900 ₽',
    tag: '3D-навигация',
  },
  {
    id: 'veneer',
    title: 'Виниры и коронки',
    description:
      'Керамика E.max с цифровым моделированием улыбки: результат вы видите до начала лечения.',
    price: 'от 18 900 ₽',
    tag: 'Digital Smile',
  },
  {
    id: 'ortho',
    title: 'Ортодонтия',
    description:
      'Брекеты и элайнеры для взрослых и подростков с прогнозируемым результатом по 3D-снимку.',
    price: 'от 4 900 ₽/мес',
    tag: 'Элайнеры',
  },
  {
    id: 'hygiene',
    title: 'Профессиональная гигиена',
    description: 'Ультразвук, Air Flow и полировка. Здоровые дёсны и свежее дыхание за один визит.',
    price: 'от 5 900 ₽',
    tag: 'За 60 минут',
  },
  {
    id: 'kids',
    title: 'Детская стоматология',
    description:
      'Адаптация без страха: игровые приёмы, лечение во сне по показаниям и заботливые врачи.',
    price: 'от 3 900 ₽',
    tag: 'Без слёз',
  },
];

/** Options for the booking form's service dropdown. */
export const SERVICE_OPTIONS: string[] = [
  'Консультация и диагностика',
  ...SERVICES.map((service) => service.title),
  'Другое',
];

export interface Doctor {
  name: string;
  role: string;
  experience: string;
  specialization: string;
  photo: string;
}

const doctorPhoto = (photoId: string): string =>
  `https://images.unsplash.com/${photoId}?q=80&w=800&auto=format&fit=crop`;

export const DOCTORS: Doctor[] = [
  {
    name: 'Анна Волкова',
    role: 'Главный врач · терапевт',
    experience: '16 лет опыта',
    specialization: 'Микроскоп, реставрации',
    photo: doctorPhoto('photo-1559839734-2b71ea197ec2'),
  },
  {
    name: 'Дмитрий Орлов',
    role: 'Хирург-имплантолог',
    experience: '13 лет опыта',
    specialization: 'Имплантация, костная пластика',
    photo: doctorPhoto('photo-1612349317150-e413f6a5b16d'),
  },
  {
    name: 'Мария Соколова',
    role: 'Ортопед · виниры',
    experience: '11 лет опыта',
    specialization: 'E.max, цифровое моделирование',
    photo: doctorPhoto('photo-1594824476967-48c8b964273f'),
  },
  {
    name: 'Игорь Захаров',
    role: 'Ортодонт',
    experience: '12 лет опыта',
    specialization: 'Элайнеры, брекеты',
    photo: doctorPhoto('photo-1622253692010-333f2da6031d'),
  },
];
