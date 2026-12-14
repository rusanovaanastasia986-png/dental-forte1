import type { ReactNode } from 'react';
import { Clock, Instagram, Mail, MapPin, Phone, Send, type LucideIcon } from 'lucide-react';
import { ADDRESS, EMAIL, PHONE_DISPLAY, PHONE_HREF } from '../../data';
import { Eyebrow, Reveal, type BookHandler } from '../ui';

interface ContactItem {
  icon: LucideIcon;
  title: string;
  content: ReactNode;
}

const CONTACT_ITEMS: ContactItem[] = [
  {
    icon: MapPin,
    title: 'Адрес клиники',
    content: <span className="text-ink/60">{ADDRESS}</span>,
  },
  {
    icon: Phone,
    title: 'Телефон',
    content: (
      <>
        <a href={PHONE_HREF} className="font-extrabold text-golddark hover:underline">
          {PHONE_DISPLAY}
        </a>
        <span className="block text-ink/50">демонстрационный номер</span>
      </>
    ),
  },
  {
    icon: Clock,
    title: 'Время работы',
    content: (
      <span className="text-ink/60">
        Пн–Пт 9:00–21:00 · Сб 10:00–18:00
        <br />
        Вс — выходной
      </span>
    ),
  },
  {
    icon: Mail,
    title: 'Почта',
    content: (
      <a href={`mailto:${EMAIL}`} className="text-ink/65 hover:text-golddark hover:underline">
        {EMAIL}
      </a>
    ),
  },
];

interface SocialLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

const SOCIAL_LINKS: SocialLink[] = [
  { label: 'Telegram', href: 'https://t.me/', icon: Send },
  { label: 'Instagram', href: 'https://instagram.com/', icon: Instagram },
  { label: 'Написать письмо', href: `mailto:${EMAIL}`, icon: Mail },
];

const MAP_EMBED_URL =
  'https://www.google.com/maps?q=%D0%A2%D0%B2%D0%B5%D1%80%D1%81%D0%BA%D0%B0%D1%8F+%D1%83%D0%BB%D0%B8%D1%86%D0%B0+12+%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0&output=embed';

function ContactList() {
  return (
    <ul className="mt-9 space-y-6">
      {CONTACT_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <li key={item.title} className="flex gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-mist text-teal">
              <Icon />
            </span>
            <span>
              <b className="block">{item.title}</b>
              {item.content}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function SocialButtons({ onBook }: { onBook: BookHandler }) {
  return (
    <div className="mt-9 flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => onBook()}
        className="rounded-full bg-ink px-7 py-3.5 font-bold text-white transition hover:bg-golddark"
      >
        Записаться на консультацию
      </button>
      {SOCIAL_LINKS.map((link) => {
        const Icon = link.icon;
        const isExternal = link.href.startsWith('http');
        return (
          <a
            key={link.label}
            href={link.href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noreferrer' : undefined}
            aria-label={link.label}
            className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 transition hover:border-gold hover:bg-gold hover:text-white"
          >
            <Icon size={19} />
          </a>
        );
      })}
    </div>
  );
}

function ClinicMap() {
  return (
    <div className="relative h-full min-h-[380px] overflow-hidden rounded-[28px] shadow-luxe">
      <iframe
        title="Карта: демонстрационное расположение клиники"
        src={MAP_EMBED_URL}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 h-full w-full grayscale-[35%] contrast-[1.05]"
      />
      <div className="pointer-events-none absolute bottom-5 left-5 rounded-2xl bg-pearl/95 px-5 py-4 shadow-luxe backdrop-blur">
        <p className="font-serif text-lg font-semibold">Дентал Форте</p>
        <p className="text-sm text-ink/60">м. Тверская · 3 минуты пешком</p>
      </div>
    </div>
  );
}

export function Contacts({ onBook }: { onBook: BookHandler }) {
  return (
    <section id="contacts" className="container-x pb-20">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow>Контакты</Eyebrow>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight lg:text-5xl">
              Мы рядом —
              <br />в центре города
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <ContactList />
          </Reveal>

          <Reveal delay={0.15}>
            <SocialButtons onBook={onBook} />
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <ClinicMap />
        </Reveal>
      </div>
    </section>
  );
}
