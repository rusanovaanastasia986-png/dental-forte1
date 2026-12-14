import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { IMAGES, PHONE_DISPLAY, PHONE_HREF } from '../../data';
import { Img, type BookHandler } from '../ui';

const STATS = [
  { value: '14', label: 'лет клинике' },
  { value: '9 800+', label: 'пациентов' },
  { value: '4.9', label: 'рейтинг' },
] as const;

export function Hero({ onBook }: { onBook: BookHandler }) {
  return (
    <section id="top" className="relative overflow-hidden pt-[72px]">
      <div
        className="texture-dots pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 top-20 h-[480px] w-[480px] rounded-full bg-mist blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative grid items-center gap-12 pb-16 pt-10 lg:grid-cols-12 lg:pb-24 lg:pt-16">
        <div className="lg:col-span-6">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/70 px-4 py-2 text-[11px] font-extrabold uppercase tracking-widest2 text-golddark"
          >
            <Sparkles size={14} /> Стоматология премиум-класса
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 font-serif text-[44px] font-semibold leading-[1.04] sm:text-6xl lg:text-[76px]"
          >
            Улыбка, которой
            <br />
            вы будете <em className="italic text-golddark">гордиться</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink/65"
          >
            Лечение без боли под микроскопом, цифровая диагностика и честный план лечения — до
            первого приёма.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={() => onBook()}
              className="group flex items-center justify-center gap-2 rounded-full bg-ink px-8 py-4 font-bold text-white shadow-luxe transition hover:bg-golddark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              Записаться на консультацию
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </button>
            <a
              href={PHONE_HREF}
              className="rounded-full border border-ink/20 bg-white/60 px-8 py-4 text-center font-bold transition hover:border-gold hover:text-golddark"
            >
              {PHONE_DISPLAY}
            </a>
          </motion.div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 divide-x divide-ink/10">
            {STATS.map((stat) => (
              <div key={stat.label} className="px-4 first:pl-0">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-serif text-2xl font-semibold lg:text-3xl">{stat.value}</dd>
                <dd className="mt-1 text-[11px] font-bold uppercase tracking-widest text-ink/50">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.8 }}
            className="relative ml-auto w-[92%] overflow-hidden rounded-t-[999px] rounded-b-[28px] shadow-luxe sm:w-[78%] lg:w-[84%]"
          >
            <Img
              src={IMAGES.heroDoctor}
              alt="Врач стоматологической клиники Дентал Форте"
              eager
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="absolute bottom-6 left-0 w-[58%] overflow-hidden rounded-[22px] border-4 border-pearl shadow-luxe sm:bottom-10 sm:w-[52%]"
          >
            <Img
              src={IMAGES.heroTreatment}
              alt="Лечение зубов в клинике"
              className="aspect-[4/3] w-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="absolute -top-2 left-2 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-luxe sm:left-6"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-mist text-teal">
              <ShieldCheck />
            </span>
            <span>
              <span className="flex text-gold" aria-hidden="true">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} size={12} fill="currentColor" />
                ))}
              </span>
              <span className="text-xs font-bold text-ink/70">4.9 · 620+ отзывов</span>
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
