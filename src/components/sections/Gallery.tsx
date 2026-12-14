import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../../data';
import { useBodyLock, useKeydown } from '../../hooks';
import { Eyebrow, Img, Reveal, cx } from '../ui';

function GalleryTile({ item, onOpen }: { item: GalleryItem; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Открыть фото: ${item.title}`}
      className="group relative block h-full w-full overflow-hidden rounded-[24px] shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    >
      <Img
        src={item.src}
        alt={`${item.title} — ${item.subtitle}`}
        className="h-full w-full object-cover transition duration-[900ms] group-hover:scale-[1.06]"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/0 to-transparent opacity-80 transition group-hover:opacity-100" />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-left text-white">
        <span>
          <span className="block font-serif text-2xl font-semibold">{item.title}</span>
          <span className="mt-1 block text-sm text-white/70">{item.subtitle}</span>
        </span>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/40 backdrop-blur transition group-hover:bg-gold group-hover:text-ink">
          <ArrowRight size={18} className="-rotate-45" />
        </span>
      </span>
    </button>
  );
}

const lightboxButtonClassName =
  'grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-gold hover:text-ink';

interface LightboxProps {
  index: number | null;
  onClose: () => void;
  onStep: (delta: number) => void;
}

function Lightbox({ index, onClose, onStep }: LightboxProps) {
  const isOpen = index !== null;

  const handleKeydown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onStep(1);
      if (event.key === 'ArrowLeft') onStep(-1);
    },
    [onClose, onStep],
  );

  useBodyLock(isOpen);
  useKeydown(isOpen, handleKeydown);

  const item = index !== null ? GALLERY_ITEMS[index] : null;

  return (
    <AnimatePresence>
      {isOpen && item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/90 p-4 backdrop-blur"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className={cx(lightboxButtonClassName, 'absolute right-5 top-5')}
          >
            <X />
          </button>
          <button
            type="button"
            onClick={() => onStep(-1)}
            aria-label="Предыдущее фото"
            className={cx(
              lightboxButtonClassName,
              'absolute left-3 top-1/2 z-10 -translate-y-1/2 sm:left-6',
            )}
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            onClick={() => onStep(1)}
            aria-label="Следующее фото"
            className={cx(
              lightboxButtonClassName,
              'absolute right-3 top-1/2 z-10 -translate-y-1/2 sm:right-6',
            )}
          >
            <ChevronRight />
          </button>

          <motion.figure
            key={index}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-h-[86vh] text-center"
          >
            <Img
              src={item.src}
              alt={item.title}
              className="mx-auto max-h-[76vh] w-auto max-w-full rounded-[20px] object-contain shadow-luxe"
            />
            <figcaption className="mt-4 font-serif text-xl text-white">
              {item.title}{' '}
              <span className="text-white/55">
                · {index + 1} / {GALLERY_ITEMS.length}
              </span>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const step = useCallback((delta: number) => {
    setActiveIndex((current) =>
      current === null ? current : (current + delta + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
    );
  }, []);

  return (
    <section id="gallery" className="overflow-hidden bg-cream/60 py-20 lg:py-32">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Галерея</Eyebrow>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.1] lg:text-[56px]">
              Интерьер, в котором
              <br />
              спокойно <em className="italic text-golddark">лечиться</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="max-w-md leading-relaxed text-ink/60 lg:ml-auto">
              Светлые кабинеты, тихая зона ожидания и оборудование последнего поколения. Нажмите на
              фотографию, чтобы рассмотреть детали.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-12 md:gap-6">
          {GALLERY_ITEMS.map((item, index) => (
            <Reveal
              key={item.title}
              delay={(index % 3) * 0.07}
              className={cx('col-span-1', item.className)}
            >
              <GalleryTile item={item} onOpen={() => setActiveIndex(index)} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-10 text-center text-sm text-ink/45">
            Фотографии интерьера носят демонстрационный характер.
          </p>
        </Reveal>
      </div>

      <Lightbox index={activeIndex} onClose={() => setActiveIndex(null)} onStep={step} />
    </section>
  );
}
