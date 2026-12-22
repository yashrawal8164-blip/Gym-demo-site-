import { Instagram, Mail, MessageCircle, Phone } from 'lucide-react';
import { CLUB_INFO, MEMBERSHIP_PLANS, NAV_LINKS, PROGRAMS } from '../data/clubData';

interface FooterProps {
  onSelectPlan: (planName: string) => void;
}

export function Footer({ onSelectPlan }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0c0c0c] pt-16 pb-10 text-[#BDBDBD]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="font-display text-3xl font-extrabold tracking-wide text-white transition-colors hover:text-[#C6FF00]"
            >
              {CLUB_INFO.name}
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#BDBDBD]">
              {CLUB_INFO.tagline} Modern strength, conditioning, and coaching showcase website.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={CLUB_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-[#161616] text-white transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${CLUB_INFO.whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-[#161616] text-white transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={CLUB_INFO.emailHref}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-[#161616] text-white transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={CLUB_INFO.phoneHref}
                aria-label="Call club"
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-[#161616] text-white transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-lg font-bold tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-[#C6FF00]">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-lg font-bold tracking-wider text-white">
              Programs
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PROGRAMS.slice(0, 6).map((program) => (
                <li key={program.id}>
                  <a href="#programs" className="transition-colors hover:text-[#C6FF00]">
                    {program.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-lg font-bold tracking-wider text-white">
              Memberships
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {MEMBERSHIP_PLANS.map((plan) => (
                <li key={plan.id}>
                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.name)}
                    className="cursor-pointer text-left transition-colors hover:text-[#C6FF00]"
                  >
                    {plan.name}
                  </button>
                </li>
              ))}
              <li>
                <a href="#inquiry" className="transition-colors hover:text-[#C6FF00]">
                  Request Info
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-lg font-bold tracking-wider text-white">
              Contact
            </h3>
            <div className="mt-4 space-y-2.5 text-sm">
              <p className="leading-snug">{CLUB_INFO.address}</p>
              <p>
                <a href={CLUB_INFO.phoneHref} className="tabular-nums transition-colors hover:text-[#C6FF00]">
                  {CLUB_INFO.phone}
                </a>
              </p>
              <p>
                <a href={CLUB_INFO.emailHref} className="break-all transition-colors hover:text-[#C6FF00]">
                  {CLUB_INFO.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#9e9e9e] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {CLUB_INFO.name}. All rights reserved.
          </p>
          <p>Demo showcase website · Sample prices, profiles, and contact details are placeholders.</p>
        </div>
      </div>
    </footer>
  );
}
