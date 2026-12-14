import { useId, useState, type FormEvent, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Info, Loader2, ShieldCheck } from 'lucide-react';
import { SERVICE_OPTIONS } from '../../data';

type FormStatus = 'idle' | 'sending' | 'done';

interface FormErrors {
  name?: string;
  phone?: string;
}

interface BookingFormProps {
  initialService?: string;
  /** 'modal' shows an extra heading block above the fields. */
  variant?: 'page' | 'modal';
}

/** Pure validation — kept separate from the component for readability. */
function validate(name: string, phone: string): FormErrors {
  const errors: FormErrors = {};

  if (name.trim().length < 2) {
    errors.name = 'Укажите имя — минимум 2 символа';
  }
  if (phone.replace(/\D/g, '').length < 10) {
    errors.phone = 'Укажите телефон полностью, например +7 999 123-45-67';
  }

  return errors;
}

function FieldLabel({ htmlFor, children }: { htmlFor: string; children: ReactNode }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block text-[11px] font-extrabold uppercase tracking-widest text-ink/50"
    >
      {children}
    </label>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-2 text-[13px] font-semibold text-red-600">
      {message}
    </p>
  );
}

const inputClassName =
  'w-full rounded-2xl border border-ink/15 bg-white px-5 py-4 outline-none transition placeholder:text-ink/35 focus:border-gold focus:ring-2 focus:ring-gold/25';

export function BookingForm({ initialService, variant = 'page' }: BookingFormProps) {
  const reactId = useId().replace(/[^a-zA-Z0-9]/g, '');
  const fieldId = (field: string) => `${field}-${reactId}`;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(() =>
    initialService && SERVICE_OPTIONS.includes(initialService)
      ? initialService
      : SERVICE_OPTIONS[0],
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validate(name, phone);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus('sending');
    // Demo submit: no backend is connected, so no data leaves the browser.
    // Replace this timeout with a real API call when a backend exists.
    window.setTimeout(() => setStatus('done'), 900);
  };

  const handleReset = () => {
    setStatus('idle');
    setName('');
    setPhone('');
    setErrors({});
  };

  if (status === 'done') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="py-4 text-center"
        role="status"
      >
        <CheckCircle2 className="mx-auto text-teal" size={56} />
        <h3 className="mt-4 font-serif text-3xl font-semibold">
          Спасибо, {name.trim().split(' ')[0]}!
        </h3>
        <p className="mx-auto mt-3 max-w-sm leading-relaxed text-ink/65">
          Вы выбрали: <b>{service}</b>. Это демонстрационная форма — заявка не отправлялась на
          сервер. Подключите backend, чтобы получать реальные обращения.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-6 rounded-full border border-ink/20 px-6 py-3 font-bold transition hover:border-gold"
        >
          Отправить ещё одну
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {variant === 'modal' && (
        <>
          <p className="text-[11px] font-extrabold uppercase tracking-widest2 text-golddark">
            Запись на приём
          </p>
          <h3 className="mt-2 font-serif text-[32px] font-semibold leading-tight">
            Первый шаг к новой улыбке
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-ink/60">
            Перезвоним в течение 15 минут в рабочее время и подберём удобное окно.
          </p>
        </>
      )}
      {variant === 'page' && (
        <h3 className="font-serif text-3xl font-semibold">Записаться на консультацию</h3>
      )}

      <div className="mt-6 space-y-4">
        <div>
          <FieldLabel htmlFor={fieldId('name')}>Ваше имя</FieldLabel>
          <input
            id={fieldId('name')}
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Как к вам обращаться?"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            className={inputClassName}
          />
          <FieldError message={errors.name} />
        </div>

        <div>
          <FieldLabel htmlFor={fieldId('phone')}>Телефон</FieldLabel>
          <input
            id={fieldId('phone')}
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="+7 (___) ___-__-__"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            className={inputClassName}
          />
          <FieldError message={errors.phone} />
        </div>

        <div>
          <FieldLabel htmlFor={fieldId('service')}>Желаемая услуга</FieldLabel>
          <select
            id={fieldId('service')}
            value={service}
            onChange={(event) => setService(event.target.value)}
            className={inputClassName}
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="group mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-ink py-4 font-bold text-white shadow-luxe transition hover:bg-golddark disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        {status === 'sending' ? (
          <>
            <Loader2 className="animate-spin" size={18} /> Отправляем…
          </>
        ) : (
          <>
            Записаться на консультацию
            <ArrowRight size={18} className="transition group-hover:translate-x-1" />
          </>
        )}
      </button>

      <p className="mt-4 flex gap-2 text-[12.5px] leading-snug text-ink/45">
        <ShieldCheck size={16} className="mt-0.5 shrink-0 text-gold" />
        <span>
          Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности. Данные не передаются
          третьим лицам.
        </span>
      </p>
      <p className="mt-2 flex gap-2 text-[12.5px] leading-snug text-golddark">
        <Info size={16} className="mt-0.5 shrink-0" />
        <span>
          Демо-режим: форма никуда не отправляет данные — подключите backend для реальных заявок.
        </span>
      </p>
    </form>
  );
}
