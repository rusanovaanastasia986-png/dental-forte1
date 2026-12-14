import { useCallback, useEffect, useState } from 'react';

/** Locks body scroll while `locked` is true (modals, mobile menu, lightbox). */
export function useBodyLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [locked]);
}

/** Subscribes `onKey` to keydown events while `active` is true. */
export function useKeydown(active: boolean, onKey: (event: KeyboardEvent) => void): void {
  useEffect(() => {
    if (!active) return;

    const listener = (event: KeyboardEvent) => onKey(event);
    document.addEventListener('keydown', listener);
    return () => document.removeEventListener('keydown', listener);
  }, [active, onKey]);
}

/** True once the page is scrolled past `offset` pixels. */
export function useScrolledPast(offset = 24): boolean {
  const [scrolled, setScrolled] = useState(false);

  const update = useCallback(() => {
    setScrolled(window.scrollY > offset);
  }, [offset]);

  useEffect(() => {
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [update]);

  return scrolled;
}
