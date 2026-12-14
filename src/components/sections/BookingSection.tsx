import { CheckCircle2 } from 'lucide-react';
import { BookingForm } from '../booking/BookingForm';
import { Eyebrow, Reveal } from '../ui';

const PERKS = [
  '15 минут — и окно подобрано',
  'Без предоплаты за консультацию',
  'Напоминание о визите накануне',
] as const;

export function BookingSection() {
  return (
    <section id="booking" className="container-x pb-20 lg:pb-28">
      <Reveal>
        <div className="grid overflow-hidden rounded-[32px] bg-white shadow-luxe lg:grid-cols-12">
          <div className="bg-ink p-8 text-white sm:p-12 lg:col-span-5 lg:p-14">
            <Eyebrow>Запись на приём</Eyebrow>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight">
              Оставьте заявку —
              <br />
              <em className="italic text-gold">мы перезвоним</em>
            </h2>
            <p className="mt-5 leading-relaxed text-white/65">
              Консультация включает осмотр, 3D-снимок при необходимости и план лечения с
              фиксированной стоимостью.
            </p>
            <ul className="mt-8 space-y-4">
              {PERKS.map((perk) => (
                <li key={perk} className="flex gap-3">
                  <CheckCircle2 className="shrink-0 text-gold" size={20} />
                  <span className="text-white/80">{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 sm:p-12 lg:col-span-7 lg:p-14">
            <BookingForm />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
