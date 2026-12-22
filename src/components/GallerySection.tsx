import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/clubData';
import type { GalleryItem } from '../data/clubData';
import { GymImage } from './GymImage';
import { Reveal } from './Reveal';

const CATEGORIES: Array<'All' | GalleryItem['category']> = [
  'All',
  'Facility',
  'Strength',
  'Conditioning',
  'Coaching',
];

export function GallerySection() {
  const [filter, setFilter] = useState<'All' | GalleryItem['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((current) => {
      if (current === null) return null;
      return (current - 1 + visibleItems.length) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((current) => {
      if (current === null) return null;
      return (current + 1) % visibleItems.length;
    });
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="border-t border-white/8 bg-[#111111] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C6FF00]">
              Inside The Club
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.3rem,4.6vw,3.75rem)] font-extrabold leading-[0.98] tracking-tight text-white">
              TRAINING GALLERY
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 rounded-sm border border-white/10 bg-[#1a1a1a] p-1"
            role="tablist"
            aria-label="Filter gallery photos"
          >
            {CATEGORIES.map((category) => {
              const isSelected = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setFilter(category);
                    setLightboxIndex(null);
                  }}
                  className={`cursor-pointer rounded-sm px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#C6FF00] text-[#111111]'
                      : 'text-[#BDBDBD] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item, idx) => {
            const spanWide = filter === 'All' && item.span === 'wide';
            return (
              <Reveal
                key={item.id}
                delayMs={(idx % 4) * 45}
                className={spanWide ? 'sm:col-span-2' : ''}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`group relative block w-full cursor-pointer overflow-hidden rounded-sm border border-white/10 bg-[#1b1b1b] text-left transition-colors hover:border-[#C6FF00]/65 ${
                    spanWide ? 'aspect-[16/9]' : 'aspect-[4/3]'
                  }`}
                  aria-label={`Open ${item.title} in lightbox`}
                >
                  <GymImage
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full"
                    imgClassName={`${item.imagePosition} ${item.imageFilter ?? ''} transition-transform duration-500 group-hover:scale-105`}
                    fallbackTitle={item.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/20 to-transparent opacity-85 transition-opacity duration-200 group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
                    <div>
                      <p className="text-[11px] font-medium text-[#C6FF00]">{item.category}</p>
                      <h3 className="font-display text-xl font-bold tracking-wide text-white">
                        {item.title}
                      </h3>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#111111]/80 text-white transition-colors group-hover:bg-[#C6FF00] group-hover:text-[#111111]">
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {activePhoto && lightboxIndex !== null ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute right-4 top-4 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-white/20 bg-[#1a1a1a] text-white transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
            aria-label="Close gallery viewer"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm border border-white/20 bg-[#1a1a1a]/90 text-white transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00] sm:left-6"
            aria-label="Previous photograph"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm border border-white/20 bg-[#1a1a1a]/90 text-white transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00] sm:right-6"
            aria-label="Next photograph"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <div
            className="flex w-full max-w-5xl flex-col overflow-hidden rounded-sm border border-white/15 bg-[#151515]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-h-[72vh] w-full overflow-hidden bg-black">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                className={`max-h-[72vh] w-full object-contain ${activePhoto.imageFilter ?? ''}`}
              />
            </div>
            <div className="flex flex-col gap-2 border-t border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-medium text-[#C6FF00]">{activePhoto.category}</p>
                <h3 className="font-display text-2xl font-bold tracking-wide text-white">
                  {activePhoto.title}
                </h3>
                <p className="mt-1 text-sm text-[#BDBDBD]">{activePhoto.caption}</p>
              </div>
              <p className="text-sm font-medium text-[#BDBDBD] tabular-nums shrink-0">
                {lightboxIndex + 1} / {visibleItems.length}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
