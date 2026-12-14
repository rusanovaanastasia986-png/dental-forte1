# Дентал Форте — премиальная стоматология

React + TypeScript + Tailwind CSS + Framer Motion + Lucide Icons.

## Запуск

```bash
npm install
npm run dev          # http://127.0.0.1:5173
npm run build        # production build in dist/
npm run typecheck    # strict TypeScript check (noUnusedLocals included)
npm run format       # Prettier (config: .prettierrc.json)
npm run format:check
```

## Структура проекта

```
src/
  data/                 # all site content, no markup
    site.ts             #   contacts, nav links, main images
    content.ts          #   services, doctors (typed)
    gallery.ts          #   gallery items, reviews (typed)
    index.ts            #   single entry point: import ... from './data'
  hooks/
    hooks.ts            #   useBodyLock, useKeydown, useScrolledPast
  components/
    ui/                 # Reveal, Eyebrow, Img, Modal, cx(), BookHandler type
    layout/             # Header (desktop + mobile menu), Footer
    sections/           # Hero, About, Services, Doctors, Gallery (+lightbox),
                        # Reviews, FinalCta, BookingSection, Contacts
    booking/            # BookingForm (validation in a pure validate() function)
    modals/             # BookingModal, PrivacyModal — thin wrappers over ui/Modal
  App.tsx               # composition only: sections + modal state
  main.tsx
```

## Что внутри

- Hero, «О клинике», услуги с ценами, врачи (арочные фото)
- **Галерея** — асимметричная сетка, лайтбокс со стрелками и клавиатурой
- **Отзывы** — 3 демонстрационных, с пометкой о демо-характере
- **CTA** — «Ваша новая улыбка начинается с первого шага»
- **Контакты и футер** — демо-адрес/телефон, часы работы, соцсети, Google-карта, политика конфиденциальности (модалка), копирайт
- Форма записи (имя, телефон, услуга) с валидацией — **демо-режим:** данные на сервер не отправляются (`handleSubmit` в `BookingForm.tsx`)
- Анимации появления при скролле, hover-состояния, мобильное меню; учитывается `prefers-reduced-motion`
- Адаптив: 1440 / 1280 / 768 / 390 / 375

## Заменить перед запуском

Телефон, адрес, e-mail и соцсети — в `src/data/site.ts` и `Contacts.tsx`; карту — `ClinicMap` в `src/components/sections/Contacts.tsx`; текст политики — `PrivacyModal` в `src/components/modals/`.
