const unsplash = (photoId: string, width = 1200): string =>
  `https://images.unsplash.com/${photoId}?q=80&w=${width}&auto=format&fit=crop`;

export interface GalleryItem {
  src: string;
  title: string;
  subtitle: string;
  /** Grid sizing classes for the asymmetric layout (kept literal for Tailwind). */
  className: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: unsplash('photo-1629909613654-28e377c37b09', 1400),
    title: 'Кабинет №1',
    subtitle: 'Лечение под микроскопом',
    className: 'aspect-[4/3] md:col-span-7 md:aspect-auto md:h-[520px]',
  },
  {
    src: unsplash('photo-1519494026892-80bbd2d6fd0d', 1000),
    title: 'Зона ожидания',
    subtitle: 'Свет, воздух и тишина',
    className: 'aspect-[4/3] md:col-span-5 md:aspect-auto md:h-[520px]',
  },
  {
    src: unsplash('photo-1606811841689-23dfddce3e95', 1000),
    title: 'Приём',
    subtitle: 'Без боли и стресса',
    className: 'aspect-[4/3] md:col-span-4 md:aspect-auto md:h-[380px]',
  },
  {
    src: unsplash('photo-1666214280557-f1b5022eb634', 1000),
    title: 'Консультация',
    subtitle: 'План лечения за один визит',
    className: 'aspect-[4/3] md:col-span-4 md:aspect-auto md:h-[380px] md:translate-y-10',
  },
  {
    src: unsplash('photo-1588776814546-1ffcf47267a5', 1000),
    title: 'Наши врачи',
    subtitle: 'Команда из 14 специалистов',
    className: 'aspect-[4/3] md:col-span-4 md:aspect-auto md:h-[380px]',
  },
  {
    src: unsplash('photo-1631217868264-e5b90bb7e133', 1200),
    title: 'Оборудование',
    subtitle: '3D-томограф и CAD/CAM',
    className: 'aspect-[4/3] md:col-span-5 md:aspect-auto md:h-[420px]',
  },
  {
    src: unsplash('photo-1551601651-2a8555f1a136', 1200),
    title: 'Хирургия',
    subtitle: 'Операционная по стандарту стационара',
    className: 'aspect-[4/3] md:col-span-7 md:aspect-auto md:h-[420px]',
  },
];

export interface Review {
  name: string;
  service: string;
  text: string;
  stars: number;
}

/** Demo reviews — replace with real reviews only after patient consent. */
export const REVIEWS: Review[] = [
  {
    name: 'Елена К.',
    service: 'Виниры E.max',
    text: 'Боялась стоматологов с детства. Здесь мне сначала показали 3D-модель улыбки, и только потом начали лечение. Результат — лучше, чем на макете.',
    stars: 5,
  },
  {
    name: 'Сергей В.',
    service: 'Имплантация',
    text: 'Поставили два импланта за один визит, на следующий день уже работал. Всё объясняли спокойным языком, без навязанных услуг. Цена не выросла в процессе.',
    stars: 5,
  },
  {
    name: 'Ольга М.',
    service: 'Ортодонтия · элайнеры',
    text: 'Носила элайнеры 11 месяцев. Каждые шесть недель — контроль и фото прогресса. Сейчас улыбаюсь на фотографиях так, как давно не могла.',
    stars: 5,
  },
];
