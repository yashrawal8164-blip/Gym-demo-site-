import { IMAGES } from '../data/clubData';
import { GymImage } from './GymImage';
import { Reveal } from './Reveal';

const PILLARS = [
  {
    index: '01',
    title: 'Modern Workout Environment',
    detail:
      'Purpose-built strength floor with matte black power racks, oak Olympic platforms, heavy hex dumbbells, and focused overhead lighting.',
  },
  {
    index: '02',
    title: 'Strength & Conditioning',
    detail:
      'Dedicated zones for heavy compound lifting, curved-treadmill sprint intervals, rowing ergometers, and indoor turf conditioning.',
  },
  {
    index: '03',
    title: 'Professional Fitness Guidance',
    detail:
      'Practical technique coaching, structured workout plans, and movement assessments designed to build confidence and steady progress.',
  },
  {
    index: '04',
    title: 'Motivating Training Atmosphere',
    detail:
      'No gimmicks or crowded clutter—just clean lanes, well-kept equipment, and members who come ready to put in honest work.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="border-t border-white/8 bg-[#111111] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#C6FF00]">
                About Ironforge
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.4rem,4.8vw,3.9rem)] font-extrabold leading-[0.98] tracking-tight text-white">
                MORE THAN JUST A GYM.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#BDBDBD] sm:text-[17px]">
                Ironforge Fitness Club is designed for people who take their training seriously,
                whether you are picking up a barbell for the first time or chasing a heavier total.
                Every square meter balances functional engineering with an atmosphere built to keep
                you focused.
              </p>
            </div>

            <div className="mt-10 divide-y divide-white/10 border-t border-white/10">
              {PILLARS.map((pillar) => (
                <div key={pillar.index} className="grid grid-cols-[2.5rem_1fr] gap-3 py-4">
                  <span className="font-display text-xl font-bold text-[#C6FF00] tabular-nums">
                    {pillar.index}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-wide text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#BDBDBD]">{pillar.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delayMs={120} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            <GymImage
              src={IMAGES.gymInterior}
              alt="Ironforge Fitness Club main training floor with matte black power racks"
              className="aspect-[16/10] rounded-sm sm:col-span-2 sm:aspect-[16/9]"
              imgClassName="transition-transform duration-500 hover:scale-[1.03]"
              fallbackTitle="Main Strength Floor"
            />
            <GymImage
              src={IMAGES.personalCoaching}
              alt="Personal trainer guiding barbell squat technique"
              className="aspect-[4/3] rounded-sm"
              imgClassName="object-top transition-transform duration-500 hover:scale-[1.04]"
              fallbackTitle="Personal Coaching"
            />
            <GymImage
              src={IMAGES.functionalGroup}
              alt="Athletes training with battle ropes and kettlebells on indoor turf"
              className="aspect-[4/3] rounded-sm"
              imgClassName="transition-transform duration-500 hover:scale-[1.04]"
              fallbackTitle="Functional Turf Zone"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
