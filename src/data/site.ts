/** Demo contact details — replace with real clinic data before launch. */
export const PHONE_DISPLAY = '+7 (495) 120-45-67';
export const PHONE_HREF = 'tel:+74951204567';
export const EMAIL = 'hello@dentalforte.ru';
export const ADDRESS = 'ул. Тверская, 12 · демонстрационный адрес';
export const WORKING_HOURS = 'Пн–Пт 9:00–21:00 · Сб 10:00–18:00';

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Услуги', href: '#services' },
  { label: 'Врачи', href: '#doctors' },
  { label: 'Галерея', href: '#gallery' },
  { label: 'Отзывы', href: '#reviews' },
  { label: 'Контакты', href: '#contacts' },
];

/** Builds an optimized Unsplash URL. */
const unsplash = (photoId: string, width = 1200): string =>
  `https://images.unsplash.com/${photoId}?q=80&w=${width}&auto=format&fit=crop`;

export const IMAGES = {
  heroDoctor: unsplash('photo-1622253692010-333f2da6031d', 1100),
  heroTreatment: unsplash('photo-1606811841689-23dfddce3e95', 900),
  aboutClinic: unsplash('photo-1629909613654-28e377c37b09', 1200),
  aboutConsultation: unsplash('photo-1666214280557-f1b5022eb634', 900),
  ctaPortrait: unsplash('photo-1494790108377-be9c29b29330', 1800),
  fallback: unsplash('photo-1606811841689-23dfddce3e95', 1000),
} as const;
