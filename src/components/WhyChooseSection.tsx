import {
  Dumbbell,
  Compass,
  CalendarRange,
  Flame,
  Layers,
  Users,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/clubData';
import { Reveal } from './Reveal';

const ICON_MAP: Record<string, typeof Dumbbell> = {
  equipment: Dumbbell,
  guidance: Compass,
  memberships: CalendarRange,
  environment: Flame,
  programs: Layers,
  community: Users,
};

export function WhyChooseSection() {
  return (
    <section className="border-t border-white/8 bg-[#161616] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C6FF00]">
              Built For Consistency
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.3rem,4.6vw,3.75rem)] font-extrabold leading-[0.98] tracking-tight text-white">
              WHY CHOOSE US
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#BDBDBD] sm:text-base">
            Every detail is engineered around keeping you focused, supported, and progressing week
            after week.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((feature, idx) => {
            const Icon = ICON_MAP[feature.id] ?? Dumbbell;
            return (
              <Reveal
                key={feature.id}
                delayMs={idx * 55}
                className="group rounded-sm border border-white/10 bg-[#1d1d1d] p-7 transition-colors duration-200 hover:border-[#C6FF00]/60"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#252525] text-[#C6FF00] transition-colors duration-200 group-hover:bg-[#C6FF00] group-hover:text-[#111111]">
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-wide text-white">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#BDBDBD]">
                  {feature.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
