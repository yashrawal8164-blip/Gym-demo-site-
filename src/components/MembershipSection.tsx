import { Check, ArrowRight } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/clubData';
import { Reveal } from './Reveal';

interface MembershipSectionProps {
  onSelectPlan: (planName: string) => void;
}

export function MembershipSection({ onSelectPlan }: MembershipSectionProps) {
  return (
    <section id="membership" className="border-t border-white/8 bg-[#161616] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#C6FF00]">
            Flexible Options · Editable Sample Prices
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.3rem,4.6vw,3.75rem)] font-extrabold leading-[0.98] tracking-tight text-white">
            MEMBERSHIP PLANS
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#BDBDBD] sm:text-base">
            All figures displayed below are sample demo prices for presentation purposes and can be
            updated to match your club&apos;s actual rate card.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
          {MEMBERSHIP_PLANS.map((plan, idx) => {
            const isPro = plan.highlighted;
            return (
              <Reveal
                key={plan.id}
                delayMs={idx * 80}
                className={`flex flex-col rounded-sm p-7 transition-transform duration-200 hover:-translate-y-1 sm:p-8 ${
                  isPro
                    ? 'border-2 border-[#C6FF00] bg-[#C6FF00] text-[#111111]'
                    : 'border border-white/12 bg-[#1d1d1d] text-white'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3
                    className={`font-display text-3xl font-extrabold tracking-wide ${
                      isPro ? 'text-[#111111]' : 'text-white'
                    }`}
                  >
                    {plan.name}
                  </h3>
                  {isPro ? (
                    <span className="text-xs font-bold tracking-widest text-[#111111]">
                      POPULAR
                    </span>
                  ) : null}
                </div>

                <p
                  className={`mt-2.5 text-sm leading-relaxed ${
                    isPro ? 'text-[#252525]' : 'text-[#BDBDBD]'
                  }`}
                >
                  {plan.tagline}
                </p>

                <div
                  className={`mt-7 border-y py-6 ${
                    isPro ? 'border-[#111111]/20' : 'border-white/10'
                  }`}
                >
                  <div className="flex items-baseline gap-2">
                    <span
                      className={`font-display text-6xl font-extrabold leading-none tracking-tight tabular-nums ${
                        isPro ? 'text-[#111111]' : 'text-white'
                      }`}
                    >
                      {plan.priceMonthly}
                    </span>
                    <span
                      className={`text-sm font-medium ${
                        isPro ? 'text-[#252525]' : 'text-[#BDBDBD]'
                      }`}
                    >
                      / month
                    </span>
                  </div>
                  <p
                    className={`mt-1.5 text-xs ${
                      isPro ? 'text-[#252525]' : 'text-[#BDBDBD]'
                    }`}
                  >
                    {plan.billingNote}
                  </p>
                </div>

                <ul className="mt-7 flex-1 space-y-3.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isPro ? 'text-[#111111]' : 'text-[#C6FF00]'
                        }`}
                        strokeWidth={2.75}
                      />
                      <span
                        className={`text-sm font-medium ${
                          isPro ? 'text-[#111111]' : 'text-white'
                        }`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onSelectPlan(plan.name)}
                  className={`mt-9 inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-sm font-bold tracking-wider transition-colors duration-200 ${
                    isPro
                      ? 'bg-[#111111] text-[#C6FF00] hover:bg-[#252525] hover:text-white'
                      : 'border border-white/25 bg-transparent text-white hover:border-[#C6FF00] hover:bg-[#C6FF00] hover:text-[#111111]'
                  }`}
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
