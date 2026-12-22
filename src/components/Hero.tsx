import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/clubData';

interface HeroProps {
  onExplorePrograms: () => void;
  onJoinClub: () => void;
}

export function Hero({ onExplorePrograms, onJoinClub }: HeroProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#111111] pt-20 pb-16 sm:pt-24 sm:pb-20"
    >
      <div className="absolute inset-0">
        <img
          src={IMAGES.heroBarbell}
          alt="Athlete preparing for a heavy deadlift inside Ironforge Fitness Club"
          loading="eager"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center scale-[1.01]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#111111]/95 via-[#111111]/72 to-[#111111]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-[#111111]/55"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-semibold tracking-[0.22em] text-[#C6FF00] sm:text-sm">
            Strength · Conditioning · Personal Coaching
          </p>

          <h1 className="font-display text-[clamp(2.8rem,7.2vw,5.75rem)] font-extrabold leading-[0.94] tracking-tight text-white">
            BUILD YOUR STRENGTH.
            <span className="block text-[#C6FF00]">DEFINE YOUR LIMITS.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E5E5E5] sm:text-lg">
            Train harder. Get stronger. Become the best version of yourself with expert guidance
            and world-class fitness facilities.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onJoinClub}
              className="inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#C6FF00] px-7 py-3.5 text-sm font-bold tracking-wider text-[#111111] transition-colors duration-200 hover:bg-white whitespace-nowrap"
            >
              <span>JOIN THE CLUB</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </button>

            <button
              type="button"
              onClick={onExplorePrograms}
              className="inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2 rounded-sm border border-white/30 bg-[#111111]/55 px-7 py-3.5 text-sm font-bold tracking-wider text-white backdrop-blur-sm transition-colors duration-200 hover:border-[#C6FF00] hover:text-[#C6FF00] whitespace-nowrap"
            >
              <span>EXPLORE PROGRAMS</span>
              <ArrowDownRight className="h-4 w-4" strokeWidth={2.25} />
            </button>
          </div>
        </div>

        <div className="mt-14 grid max-w-4xl grid-cols-1 gap-6 border-t border-white/15 pt-7 sm:grid-cols-3 sm:gap-8">
          <div>
            <p className="font-display text-2xl font-bold tracking-wide text-white tabular-nums">
              08 Disciplines
            </p>
            <p className="mt-1 text-sm text-[#BDBDBD]">
              Strength, hypertrophy, fat loss, cardio, and functional blocks.
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold tracking-wide text-white tabular-nums">
              05:00 – 22:30
            </p>
            <p className="mt-1 text-sm text-[#BDBDBD]">
              Extended weekday hours built around real training schedules.
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold tracking-wide text-white tabular-nums">
              3 Simple Tiers
            </p>
            <p className="mt-1 text-sm text-[#BDBDBD]">
              Flexible Basic, Pro, and Elite membership plans with zero clutter.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
