import { Clock, ExternalLink, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLUB_INFO } from '../data/clubData';
import { Reveal } from './Reveal';

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-white/8 bg-[#161616] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C6FF00]">
              Visit The Club · Editable Demo Details
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.3rem,4.6vw,3.75rem)] font-extrabold leading-[0.98] tracking-tight text-white">
              CONTACT &amp; LOCATION
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#BDBDBD] sm:text-base">
            Stop by during open hours for a tour or connect directly via WhatsApp, phone, email, or
            Instagram.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <Reveal className="flex flex-col justify-between gap-6 rounded-sm border border-white/10 bg-[#1d1d1d] p-7 lg:col-span-5 sm:p-8">
            <div className="space-y-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C6FF00]" />
                <div>
                  <p className="text-xs font-medium text-[#BDBDBD]">Club Address (Placeholder)</p>
                  <p className="mt-1 text-base font-medium leading-snug text-white">
                    {CLUB_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C6FF00]" />
                <div>
                  <p className="text-xs font-medium text-[#BDBDBD]">Phone</p>
                  <a
                    href={CLUB_INFO.phoneHref}
                    className="mt-1 inline-block text-base font-medium text-white tabular-nums transition-colors hover:text-[#C6FF00]"
                  >
                    {CLUB_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#C6FF00]" />
                <div>
                  <p className="text-xs font-medium text-[#BDBDBD]">Email</p>
                  <a
                    href={CLUB_INFO.emailHref}
                    className="mt-1 inline-block break-all text-base font-medium text-white transition-colors hover:text-[#C6FF00]"
                  >
                    {CLUB_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C6FF00]" />
                <div className="w-full">
                  <p className="text-xs font-medium text-[#BDBDBD]">Opening Hours</p>
                  <dl className="mt-2 space-y-1.5 text-sm">
                    {CLUB_INFO.hours.map((entry) => (
                      <div key={entry.days} className="flex items-center justify-between gap-4">
                        <dt className="text-[#BDBDBD]">{entry.days}</dt>
                        <dd className="font-semibold text-white tabular-nums">{entry.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row">
              <a
                href={`https://wa.me/${CLUB_INFO.whatsappDigits}?text=${encodeURIComponent('Hi Ironforge Fitness Club, I would like to book a tour or ask about memberships.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#C6FF00] px-4 py-2.5 text-xs font-bold tracking-wider text-[#111111] transition-colors hover:bg-white"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2.5} />
                <span>WHATSAPP</span>
              </a>
              <a
                href={CLUB_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-sm border border-white/20 px-4 py-2.5 text-xs font-bold tracking-wider text-white transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
              >
                <Instagram className="h-4 w-4" />
                <span>INSTAGRAM</span>
              </a>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="flex flex-col overflow-hidden rounded-sm border border-white/10 bg-[#1d1d1d] lg:col-span-7">
            <div className="relative h-[360px] w-full flex-1 bg-[#252525] lg:min-h-[420px]">
              <iframe
                title="Ironforge Fitness Club Location Map"
                src={CLUB_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 grayscale contrast-110 invert-[0.9] hue-rotate-180"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#1a1a1a] px-5 py-3.5">
              <p className="text-xs text-[#BDBDBD]">
                Demo map pin · Replace address in club settings before launch
              </p>
              <a
                href={CLUB_INFO.mapsDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C6FF00] transition-colors hover:text-white whitespace-nowrap"
              >
                <span>Open Directions</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
