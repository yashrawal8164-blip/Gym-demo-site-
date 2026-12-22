import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLUB_INFO, NAV_LINKS } from '../data/clubData';

interface NavbarProps {
  activeSection: string;
  onJoinClick: () => void;
}

export function Navbar({ activeSection, onJoinClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => setIsOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || isOpen
          ? 'border-b border-white/10 bg-[#111111]/95 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#111111]/90 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6 lg:gap-8 lg:px-8">
        <a
          href="#home"
          className="font-display text-xl font-extrabold tracking-wide text-white transition-colors hover:text-[#C6FF00] whitespace-nowrap shrink-0 sm:text-2xl"
        >
          {CLUB_INFO.name}
        </a>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#C6FF00]' : 'text-[#BDBDBD] hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#C6FF00] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              onJoinClick();
            }}
            className="hidden cursor-pointer items-center justify-center rounded-sm bg-[#C6FF00] px-5 py-2.5 text-xs font-bold tracking-wider text-[#111111] transition-colors duration-200 hover:bg-white whitespace-nowrap shrink-0 sm:inline-flex"
          >
            JOIN NOW
          </button>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-white/15 bg-[#1b1b1b] text-white transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00] lg:hidden"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isOpen ? (
        <nav
          aria-label="Mobile"
          className="border-t border-white/10 bg-[#111111] px-4 pb-6 pt-3 lg:hidden"
        >
          <div className="flex flex-col divide-y divide-white/8">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`flex min-h-[46px] items-center justify-between text-base font-medium transition-colors ${
                    isActive ? 'text-[#C6FF00]' : 'text-white hover:text-[#C6FF00]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-[#BDBDBD]">{isActive ? 'Active' : ''}</span>
                </a>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              onJoinClick();
            }}
            className="mt-5 flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-sm bg-[#C6FF00] px-6 py-3 text-sm font-bold tracking-wider text-[#111111] transition-colors hover:bg-white"
          >
            JOIN NOW
          </button>
        </nav>
      ) : null}
    </header>
  );
}
