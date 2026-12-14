import { ArrowRight, BadgeCheck, Microscope, ScanLine, type LucideIcon } from 'lucide-react';
import { IMAGES } from '../../data';
import { Eyebrow, Img, Reveal, type BookHandler } from '../ui';

interface Feature {
  icon: LucideIcon;
  title: string;
  text: string;
}

const FEATURES: Feature[] = [
  {
    icon: Microscope,
    title: 'Лечение под микроскопом',
    text: 'Видим то, что не видно глазом: каналы, трещины и края реставраций.',
  },
  {
    icon: ScanLine,
    title: 'Цифровая диагностика',
    text: '3D-томография и внутриротовой скан вместо слепков — за 10 минут.',
  },
  {
    icon: BadgeCheck,
    title: 'Гарантия по договору',
    text: 'До 5 лет на пломбы и коронки, пожизненно — на импланты.',
  },
];

export function About({ onBook }: { onBook: BookHandler }) {
  return (
    <section id="about" className="container-x py-20 lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <Reveal className="relative lg:col-span-6">
          <div className="overflow-hidden rounded-[28px] shadow-luxe">
            <Img
              src={IMAGES.aboutClinic}
              alt="Интерьер кабинета стоматологии"
              className="aspect-[4/3] w-full object-cover transition duration-700 hover:scale-[1.04]"
            />
          </div>
          <div className="absolute -bottom-8 -right-2 hidden w-56 overflow-hidden rounded-[22px] border-4 border-pearl shadow-luxe sm:block lg:-right-8">
            <Img
              src={IMAGES.aboutConsultation}
              alt="Консультация врача с пациентом"
              className="aspect-square w-full object-cover"
            />
          </div>
          <span className="absolute -left-3 top-6 rounded-full bg-ink px-5 py-2.5 font-serif italic text-white shadow-luxe">
            с 2011 года
          </span>
        </Reveal>

        <div className="lg:col-span-6 lg:pl-10">
          <Reveal>
            <Eyebrow>О клинике</Eyebrow>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.12] lg:text-5xl">
              Тишина, точность
              <br />и <em className="italic text-golddark">уважение</em> к вашему времени
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-ink/65">
              Мы намеренно не гонимся за потоком: один кабинет — один пациент, план лечения
              фиксируем в договоре, а каждый этап показываем на экране 3D-снимка.
            </p>
          </Reveal>

          <div className="mt-9 space-y-5">
            {FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Reveal key={feature.title} delay={index * 0.08}>
                  <div className="flex gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-mist text-teal">
                      <Icon />
                    </span>
                    <span>
                      <span className="block font-extrabold">{feature.title}</span>
                      <span className="mt-1 block leading-relaxed text-ink/60">{feature.text}</span>
                    </span>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.25}>
            <button
              type="button"
              onClick={() => onBook()}
              className="group mt-10 inline-flex items-center gap-2 font-extrabold text-golddark"
            >
              Назначить визит
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
