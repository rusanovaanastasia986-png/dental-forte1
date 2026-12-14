import { NAV_LINKS, PHONE_DISPLAY, PHONE_HREF, WORKING_HOURS } from '../../data';
import type { BookHandler } from '../ui';

interface FooterProps {
  onBook: BookHandler;
  onPrivacy: () => void;
}

export function Footer({ onBook, onPrivacy }: FooterProps) {
  return (
    <footer className="bg-ink text-white">
      <div className="container-x py-14">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10 font-serif text-xl text-gold">
                Д
              </span>
              <span className="font-serif text-[22px] font-semibold">Дентал Форте</span>
            </div>
            <p className="mt-4 max-w-sm leading-relaxed text-white/55">
              Премиальная стоматология: лечение без боли, цифровая диагностика и честные цены.
            </p>
          </div>

          <nav aria-label="Навигация в подвале">
            <p className="text-[11px] font-extrabold uppercase tracking-widest2 text-gold">
              Навигация
            </p>
            <ul className="mt-4 space-y-2.5 text-white/65">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a className="transition hover:text-gold" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-widest2 text-gold">
              Контакты
            </p>
            <ul className="mt-4 space-y-2.5 text-white/65">
              <li>ул. Тверская, 12 (демо)</li>
              <li>
                <a href={PHONE_HREF} className="font-bold text-white hover:text-gold">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>{WORKING_HOURS}</li>
              <li>
                <button
                  type="button"
                  onClick={() => onBook()}
                  className="font-bold text-gold hover:underline"
                >
                  Записаться на консультацию
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-[13px] text-white/45 sm:flex-row">
          <p>
            © 2011–2026 «Дентал Форте». Демонстрационный сайт. Имеются противопоказания — необходима
            консультация специалиста.
          </p>
          <button
            type="button"
            onClick={onPrivacy}
            className="shrink-0 underline-offset-4 transition hover:text-gold hover:underline"
          >
            Политика конфиденциальности
          </button>
        </div>
      </div>
    </footer>
  );
}
