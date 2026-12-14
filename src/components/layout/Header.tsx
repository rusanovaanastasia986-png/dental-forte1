import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Menu, Phone, X } from 'lucide-react';
import { NAV_LINKS, PHONE_DISPLAY, PHONE_HREF } from '../../data';
import { useBodyLock, useScrolledPast } from '../../hooks';
import { cx, type BookHandler } from '../ui';

const HEADER_HEIGHT = 'h-[72px]';

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-3" aria-label="Дентал Форте — на главную">
      <span className="grid h-11 w-11 place-items-center rounded-full bg-ink font-serif text-xl text-gold">
        Д
      </span>
      <span className="leading-none">
        <span className="block font-serif text-[19px] font-semibold tracking-wide">
          Дентал Форте
        </span>
        <span className="mt-1 block text-[10px] font-bold uppercase tracking-widest2 text-golddark">
          стоматология
        </span>
      </span>
    </a>
  );
}

function DesktopNav() {
  return (
    <nav className="hidden items-center gap-8 lg:flex" aria-label="Основная навигация">
      {NAV_LINKS.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="group relative text-[13px] font-bold uppercase tracking-[0.12em] text-ink/70 transition hover:text-ink"
        >
          {link.label}
          <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
        </a>
      ))}
    </nav>
  );
}

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  onBook: BookHandler;
}

function MobileMenu({ open, onClose, onBook }: MobileMenuProps) {
  useBodyLock(open);

  const handleBook = () => {
    onClose();
    onBook();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex flex-col bg-ink text-pearl lg:hidden"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35 }}
        >
          <div className={cx('flex items-center justify-between px-5', HEADER_HEIGHT)}>
            <span className="font-serif text-xl">Дентал Форте</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть меню"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/20"
            >
              <X />
            </button>
          </div>

          <nav
            className="flex flex-1 flex-col justify-center gap-1 px-8"
            aria-label="Мобильная навигация"
          >
            {NAV_LINKS.map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={onClose}
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.06 * index }}
                className="flex items-center justify-between border-b border-white/10 py-5 font-serif text-3xl"
              >
                {link.label}
                <ChevronRight className="text-gold" />
              </motion.a>
            ))}
          </nav>

          <div className="space-y-3 px-8 pb-10">
            <button
              type="button"
              onClick={handleBook}
              className="w-full rounded-full bg-gold py-4 font-bold text-ink"
            >
              Записаться на консультацию
            </button>
            <a href={PHONE_HREF} className="flex items-center justify-center gap-2 py-2 font-bold">
              <Phone size={17} /> {PHONE_DISPLAY}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Header({ onBook }: { onBook: BookHandler }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolledPast();

  return (
    <>
      <header
        className={cx(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled ? 'bg-pearl/90 shadow-soft backdrop-blur-xl' : 'bg-transparent',
        )}
      >
        <div className={cx('container-x flex items-center justify-between', HEADER_HEIGHT)}>
          <Logo />
          <DesktopNav />

          <div className="hidden items-center gap-5 lg:flex">
            <a href={PHONE_HREF} className="flex items-center gap-2.5 hover:text-golddark">
              <Phone size={16} className="text-gold" />
              <span className="leading-tight">
                <span className="block text-sm font-extrabold tracking-wide">{PHONE_DISPLAY}</span>
                <span className="block text-[11px] font-semibold text-ink/50">
                  Пн–Сб 9:00–21:00
                </span>
              </span>
            </a>
            <button
              type="button"
              onClick={() => onBook()}
              className="group flex items-center gap-1 rounded-full bg-ink px-6 py-3 text-sm font-bold text-white transition hover:bg-golddark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              Записаться
              <ChevronRight size={16} className="transition group-hover:translate-x-0.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Открыть меню"
            aria-expanded={menuOpen}
            className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 lg:hidden"
          >
            <Menu />
          </button>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} onBook={onBook} />
    </>
  );
}
