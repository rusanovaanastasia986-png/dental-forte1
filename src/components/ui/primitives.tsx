import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { IMAGES } from '../../data';

/** Opens the booking modal; optionally preselects a service. */
export type BookHandler = (service?: string) => void;

interface RevealProps {
  children: ReactNode;
  /** Stagger delay in seconds. */
  delay?: number;
  /** Vertical travel distance in px. */
  y?: number;
  className?: string;
}

/** Fades/slides content in on scroll. Respects prefers-reduced-motion. */
export function Reveal({ children, delay = 0, y = 28, className }: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: reduceMotion ? 0 : 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

/** Small gold label with a leading rule, used above section headings. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-widest2 text-golddark">
      <span className="h-px w-10 bg-gold" aria-hidden="true" />
      {children}
    </p>
  );
}

interface ImgProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}

/** Image with a graceful fallback if the source fails to load. */
export function Img({ src, alt, className, eager = false }: ImgProps) {
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      className={className}
      onError={(event) => {
        const image = event.currentTarget;
        if (image.src !== IMAGES.fallback) image.src = IMAGES.fallback;
      }}
    />
  );
}

/** Joins truthy class names. Keeps conditional Tailwind classes readable. */
export function cx(...classes: Array<string | false | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
