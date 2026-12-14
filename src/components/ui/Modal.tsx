import type { ReactNode } from 'react';
import { useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useBodyLock, useKeydown } from '../../hooks';
import { cx } from './primitives';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** Panel width utility class. Defaults to the narrow booking size. */
  panelClassName?: string;
}

/**
 * Shared modal shell: backdrop, Escape-to-close, body scroll lock.
 * Renders nothing while closed.
 */
export function Modal({ open, onClose, title, children, panelClassName }: ModalProps) {
  const closeOnEscape = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    },
    [onClose],
  );

  useBodyLock(open);
  useKeydown(open, closeOnEscape);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.button
            type="button"
            aria-label="Закрыть"
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-ink/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={cx(
              'relative max-h-[92vh] w-full overflow-y-auto rounded-t-[28px] bg-pearl p-7 shadow-luxe sm:rounded-[28px] sm:p-9',
              panelClassName ?? 'max-w-lg',
            )}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть окно"
              className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-mist transition hover:bg-cream"
            >
              <X size={18} />
            </button>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
