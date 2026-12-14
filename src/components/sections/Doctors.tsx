import { ArrowRight, Stethoscope } from 'lucide-react';
import { DOCTORS, type Doctor } from '../../data';
import { Eyebrow, Img, Reveal, type BookHandler } from '../ui';

function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <article className="group">
      <div className="overflow-hidden rounded-t-[999px] rounded-b-[24px] shadow-soft">
        <Img
          src={doctor.photo}
          alt={`${doctor.name}, ${doctor.role}`}
          className="aspect-[3/4] w-full object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
      <h3 className="mt-5 font-serif text-[22px] font-semibold">{doctor.name}</h3>
      <p className="mt-1 text-sm font-bold text-golddark">{doctor.role}</p>
      <p className="mt-2 flex items-center gap-2 text-sm text-ink/55">
        <Stethoscope size={15} className="text-sage" />
        {doctor.experience} · {doctor.specialization}
      </p>
    </article>
  );
}

export function Doctors({ onBook }: { onBook: BookHandler }) {
  return (
    <section id="doctors" className="container-x py-20 lg:py-28">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Наши врачи</Eyebrow>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight lg:text-5xl">
              Руки, которым
              <br />
              доверяют <em className="italic text-golddark">улыбки</em>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onBook()}
            className="group flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 font-bold transition hover:border-gold hover:text-golddark"
          >
            Подобрать врача
            <ArrowRight size={17} className="transition group-hover:translate-x-1" />
          </button>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {DOCTORS.map((doctor, index) => (
          <Reveal key={doctor.name} delay={index * 0.08}>
            <DoctorCard doctor={doctor} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
