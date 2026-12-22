import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { PROGRAMS } from '../data/clubData';
import type { ProgramItem } from '../data/clubData';
import { GymImage } from './GymImage';
import { Reveal } from './Reveal';

interface ProgramsSectionProps {
  onSelectProgramGoal: (goal: string, programTitle: string) => void;
}

export function ProgramsSection({ onSelectProgramGoal }: ProgramsSectionProps) {
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);

  return (
    <section id="programs" className="border-t border-white/8 bg-[#161616] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C6FF00]">
              Training Disciplines
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.3rem,4.6vw,3.75rem)] font-extrabold leading-[0.98] tracking-tight text-white">
              FITNESS PROGRAMS
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#BDBDBD] sm:text-base">
            Eight focused training tracks designed to match your starting point, weekly schedule,
            and long-term performance goals.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAMS.map((program, idx) => (
            <Reveal
              key={program.id}
              delayMs={(idx % 4) * 60}
              className="group flex flex-col overflow-hidden rounded-sm border border-white/10 bg-[#1d1d1d] transition-colors duration-200 hover:border-[#C6FF00]/60"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <GymImage
                  src={program.image}
                  alt={`${program.title} at Ironforge Fitness Club`}
                  className="h-full w-full"
                  imgClassName={`${program.imagePosition} ${program.imageFilter ?? ''} transition-transform duration-500 group-hover:scale-105`}
                  fallbackTitle={program.title}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1d1d1d] via-transparent to-transparent opacity-80"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs text-[#BDBDBD]">
                  {program.category} <span aria-hidden="true">·</span>{' '}
                  <span className="tabular-nums">{program.sessionLength}</span>
                </p>

                <h3 className="mt-2 font-display text-2xl font-bold tracking-wide text-white transition-colors group-hover:text-[#C6FF00]">
                  {program.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#BDBDBD]">
                  {program.summary}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedProgram(program)}
                  className="mt-5 inline-flex min-h-[42px] cursor-pointer items-center justify-between border-t border-white/10 pt-3.5 text-xs font-bold tracking-wider text-white transition-colors hover:text-[#C6FF00]"
                >
                  <span>EXPLORE</span>
                  <ArrowUpRight className="h-4 w-4 text-[#C6FF00] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {selectedProgram ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="program-modal-title"
          onClick={() => setSelectedProgram(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-sm border border-white/15 bg-[#191919]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProgram(null)}
              className="absolute right-3 top-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm bg-[#111111]/85 text-white transition-colors hover:bg-[#C6FF00] hover:text-[#111111]"
              aria-label="Close program details"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden">
              <GymImage
                src={selectedProgram.image}
                alt={selectedProgram.title}
                className="h-full w-full"
                imgClassName={`${selectedProgram.imagePosition} ${selectedProgram.imageFilter ?? ''}`}
                fallbackTitle={selectedProgram.title}
              />
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium text-[#C6FF00]">
                {selectedProgram.category} <span aria-hidden="true">·</span>{' '}
                <span className="tabular-nums">{selectedProgram.sessionLength}</span>
              </p>
              <h3
                id="program-modal-title"
                className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
              >
                {selectedProgram.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#BDBDBD] sm:text-base">
                {selectedProgram.summary}
              </p>
              <div className="mt-5 grid grid-cols-1 gap-4 border-y border-white/10 py-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-[#BDBDBD]">Primary Focus</p>
                  <p className="mt-1 text-sm font-semibold text-white">{selectedProgram.focus}</p>
                </div>
                <div>
                  <p className="text-xs text-[#BDBDBD]">Typical Session</p>
                  <p className="mt-1 text-sm font-semibold text-white tabular-nums">
                    {selectedProgram.sessionLength} guided or self-paced
                  </p>
                </div>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedProgram.title;
                    setSelectedProgram(null);
                    onSelectProgramGoal(title, title);
                  }}
                  className="inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center rounded-sm bg-[#C6FF00] px-6 py-3 text-sm font-bold tracking-wider text-[#111111] transition-colors hover:bg-white"
                >
                  INQUIRE ABOUT {selectedProgram.title.toUpperCase()}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-sm border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
