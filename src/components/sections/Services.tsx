import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type Service } from '../../data';
import { Eyebrow, Reveal, type BookHandler } from '../ui';

function ServiceCard({
  service,
  index,
  onBook,
}: {
  service: Service;
  index: number;
  onBook: BookHandler;
}) {
  return (
    <article className="group flex h-full flex-col rounded-[24px] border border-white/10 bg-white/[0.04] p-7 transition duration-500 hover:-translate-y-1.5 hover:border-gold/50 hover:bg-white/[0.07]">
      <div className="flex items-start justify-between">
        <span className="font-serif text-lg italic text-gold">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white/70">
          {service.tag}
        </span>
      </div>

      <h3 className="mt-5 font-serif text-[26px] font-semibold leading-snug">{service.title}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-white/55">{service.description}</p>

      <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
        <span className="text-lg font-extrabold">{service.price}</span>
        <button
          type="button"
          onClick={() => onBook(service.title)}
          aria-label={`Записаться: ${service.title}`}
          className="flex items-center gap-1.5 font-bold text-gold transition hover:gap-2.5"
        >
          Записаться <ArrowUpRight size={18} />
        </button>
      </div>
    </article>
  );
}

export function Services({ onBook }: { onBook: BookHandler }) {
  return (
    <section id="services" className="bg-ink py-20 text-pearl lg:py-28">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Услуги и цены</Eyebrow>
              <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight lg:text-5xl">
                Всё для улыбки —
                <br />в одном месте
              </h2>
            </div>
            <p className="max-w-sm text-[15px] leading-relaxed text-white/55">
              Точную стоимость называем после диагностики и фиксируем в плане лечения. Никаких
              «вскрылось в процессе».
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <Reveal key={service.id} delay={(index % 3) * 0.08}>
              <ServiceCard service={service} index={index} onBook={onBook} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
