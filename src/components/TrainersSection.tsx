import { TRAINERS } from '../data/clubData';
import { GymImage } from './GymImage';
import { Reveal } from './Reveal';

export function TrainersSection() {
  return (
    <section id="trainers" className="border-t border-white/8 bg-[#111111] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C6FF00]">
              Coaching Team · Sample Demo Profiles
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.3rem,4.6vw,3.75rem)] font-extrabold leading-[0.98] tracking-tight text-white">
              OUR TRAINERS
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#BDBDBD] sm:text-base">
            These fictional demo profiles showcase how your real coaching roster, specializations,
            and bios will appear once finalized.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRAINERS.map((trainer, idx) => (
            <Reveal
              key={trainer.id}
              delayMs={idx * 70}
              className="group flex flex-col overflow-hidden rounded-sm border border-white/10 bg-[#1a1a1a] transition-colors duration-200 hover:border-[#C6FF00]/55"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#252525]">
                <GymImage
                  src={trainer.image}
                  alt={`${trainer.name} — ${trainer.specialization} (placeholder trainer profile)`}
                  className="h-full w-full"
                  imgClassName={`${trainer.imagePosition} grayscale contrast-110 transition-all duration-500 group-hover:grayscale-0 group-hover:scale-[1.04]`}
                  fallbackTitle={trainer.name}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/60 to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col p-5 pt-4">
                <p className="text-xs text-[#BDBDBD]">
                  {trainer.role} <span aria-hidden="true">·</span> {trainer.availability}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold tracking-wide text-white">
                  {trainer.name}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[#C6FF00]">{trainer.specialization}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#BDBDBD]">{trainer.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
