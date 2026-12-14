import { ArrowRight, Phone } from 'lucide-react';
import { IMAGES, PHONE_DISPLAY, PHONE_HREF } from '../../data';
import { Eyebrow, Img, Reveal, type BookHandler } from '../ui';

export function FinalCta({ onBook }: { onBook: BookHandler }) {
  return (
    <section className="px-3 pb-20 sm:px-5 lg:px-8 lg:pb-28">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] shadow-luxe">
          <Img
            src={IMAGES.ctaPortrait}
            alt="Пациентка с красивой улыбкой"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/75 to-ink/20" />

          <div className="relative px-7 py-16 text-white sm:px-12 lg:px-20 lg:py-28">
            <Eyebrow>Начните сегодня</Eyebrow>
            <h2 className="mt-5 max-w-2xl font-serif text-[38px] font-semibold leading-[1.08] sm:text-5xl lg:text-[64px]">
              Ваша новая улыбка начинается с <em className="italic text-gold">первого шага</em>
            </h2>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/75">
              Запишитесь на консультацию и получите индивидуальный план лечения — с ценами, сроками
              и гарантией в договоре.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onBook()}
                className="group flex items-center justify-center gap-2 rounded-full bg-gold px-9 py-4 font-extrabold text-ink shadow-luxe transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                Записаться на консультацию
                <ArrowRight size={19} className="transition group-hover:translate-x-1" />
              </button>
              <a
                href={PHONE_HREF}
                className="flex items-center justify-center gap-2 font-bold text-white/90 transition hover:text-gold"
              >
                <Phone size={18} /> {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
