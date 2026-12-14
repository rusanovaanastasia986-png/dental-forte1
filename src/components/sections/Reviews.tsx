import { Quote, Star } from 'lucide-react';
import { REVIEWS, type Review } from '../../data';
import { Eyebrow, Reveal, cx } from '../ui';

function Stars({ count }: { count: number }) {
  return (
    <div className="mt-4 flex text-gold" role="img" aria-label={`${count} из 5 звёзд`}>
      {Array.from({ length: count }, (_, index) => (
        <Star key={index} size={16} fill="currentColor" />
      ))}
    </div>
  );
}

function ReviewCard({ review, featured }: { review: Review; featured: boolean }) {
  return (
    <figure
      className={cx(
        'flex h-full flex-col rounded-[26px] p-8 shadow-soft transition duration-500 hover:-translate-y-1.5',
        featured ? 'bg-ink text-pearl md:-translate-y-4 md:hover:-translate-y-6' : 'bg-white',
      )}
    >
      <Quote className="text-gold" size={30} fill="currentColor" />
      <Stars count={review.stars} />
      <blockquote
        className={cx('mt-4 flex-1 leading-relaxed', featured ? 'text-white/80' : 'text-ink/70')}
      >
        «{review.text}»
      </blockquote>

      <figcaption
        className={cx(
          'mt-7 flex items-center gap-3 border-t pt-5',
          featured ? 'border-white/15' : 'border-ink/10',
        )}
      >
        <span
          className={cx(
            'grid h-11 w-11 place-items-center rounded-full font-serif text-lg',
            featured ? 'bg-gold text-ink' : 'bg-mist text-teal',
          )}
        >
          {review.name.charAt(0)}
        </span>
        <span>
          <span className="block font-extrabold">{review.name}</span>
          <span className={cx('text-sm', featured ? 'text-white/55' : 'text-ink/50')}>
            {review.service} · демонстрационный отзыв
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="container-x py-20 lg:py-28">
      <Reveal className="text-center">
        <div className="flex justify-center">
          <Eyebrow>Отзывы</Eyebrow>
        </div>
        <h2 className="mx-auto mt-4 max-w-2xl font-serif text-4xl font-semibold leading-tight lg:text-5xl">
          Истории довольных пациентов
        </h2>
        <p className="mt-4 text-sm font-semibold uppercase tracking-widest text-ink/40">
          Демонстрационные отзывы — реальные подтвержденные отзывы будут опубликованы после
          получения согласий пациентов
        </p>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {REVIEWS.map((review, index) => (
          <Reveal key={review.name} delay={index * 0.1}>
            <ReviewCard review={review} featured={index === 1} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
