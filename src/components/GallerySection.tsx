import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/salonData';
import { ImageWithFallback } from './ImageWithFallback';
import { Reveal } from './Reveal';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrevious = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrevious();
      if (event.key === 'ArrowRight') showNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrevious, showNext]);

  const activeItem: GalleryItem | null =
    activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="py-20 md:py-28 lg:py-32 bg-[radial-gradient(circle_at_20%_80%,#FFF8FA_0%,#F9EDF1_50%,#F3DCE4_100%)] border-t border-[#C9983A]/50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <div className="space-y-4 max-w-xl">
            <p className="font-sans text-[11px] sm:text-[12px] tracking-[2.5px] uppercase text-[#8E6315] font-semibold">
              The Beauty Edit
            </p>
            <h2 className="font-serif text-[clamp(2.35rem,4vw,3.75rem)] leading-[1.08] tracking-[-0.5px] md:tracking-[-1px] text-[#292426] font-medium text-balance">
              A Glimpse of Beauty.
            </h2>
          </div>
          <p className="font-sans text-[clamp(0.9375rem,1.15vw,1.0625rem)] font-normal text-[#292426]/75 max-w-[44ch] leading-[1.75]">
            Editorial scenes reflecting the serene atmosphere, treatments, and styling focus of
            Magic Fix Beauty Salon.
          </p>
        </Reveal>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-7 space-y-7">
          {GALLERY_ITEMS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05} className="break-inside-avoid">
              <figure className="glossy-card group border-2 border-[#C9983A]/75 overflow-hidden transition-all duration-300 hover:border-[#9E7322] hover:-translate-y-1">
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${item.title} in gallery lightbox`}
                  className="relative block w-full text-left overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9983A]"
                >
                  <div className={`glossy-image-frame w-full bg-[#F5E1E7] ${item.aspectClass}`}>
                    <ImageWithFallback
                      src={item.image}
                      alt={item.imageAlt}
                      className={`w-full h-full object-cover ${
                        item.objectPosition ?? 'object-center'
                      } transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                      fallbackTitle={item.title}
                    />
                  </div>

                  <span
                    aria-hidden="true"
                    className="glossy-gold-surface absolute top-4 right-4 w-9 h-9 border border-[#C9983A] text-[#5D3D08] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  >
                    <Expand className="w-4 h-4" strokeWidth={1.6} />
                  </span>
                </button>

                <figcaption className="px-5 py-4 flex items-baseline justify-between gap-4 border-t border-[#C9983A]/45">
                  <div className="min-w-0">
                    <p className="font-sans text-[11px] tracking-[2.2px] uppercase text-[#9B4967] font-semibold">
                      {item.category}
                    </p>
                    <p className="font-sans text-[17px] sm:text-[18px] font-medium leading-[1.3] text-[#292426] mt-1 truncate">
                      {item.title}
                    </p>
                  </div>
                  <span className="gold-foil-text font-serif italic text-lg font-semibold tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#3B1E2A]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="glossy-card relative w-full max-w-4xl border-2 border-[#D4A64A] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[#C9983A]/45">
              <div>
                <p className="font-sans text-[11px] tracking-[2.2px] uppercase text-[#8E6315] font-semibold">
                  {activeItem.category} · 0{activeIndex + 1} / 0{GALLERY_ITEMS.length}
                </p>
                <h3 className="font-sans text-[clamp(1.125rem,1.5vw,1.375rem)] font-semibold leading-[1.3] text-[#292426] mt-0.5">
                  {activeItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
                className="w-10 h-10 inline-flex items-center justify-center text-[#292426] hover:text-[#8E6315] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9983A]"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="relative bg-[#F5E1E7] max-h-[68vh] flex items-center justify-center overflow-hidden">
              <ImageWithFallback
                src={activeItem.image}
                alt={activeItem.imageAlt}
                loading="eager"
                className="max-h-[68vh] w-auto max-w-full object-contain"
                fallbackTitle={activeItem.title}
              />

              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous image"
                className="glossy-btn-gold absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-11 h-11 border border-[#C9983A] text-[#5D3D08] flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9983A]"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={1.6} />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="glossy-btn-gold absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-11 h-11 border border-[#C9983A] text-[#5D3D08] flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9983A]"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={1.6} />
              </button>
            </div>

            <div className="px-5 sm:px-6 py-4 bg-[#FFFDF8]/90 border-t border-[#C9983A]/45 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="font-sans text-[15px] font-normal leading-[1.7] text-[#292426]/78">{activeItem.caption}</p>
              <span className="font-sans text-[12px] text-[#8E6315] font-semibold tracking-[0.3px]">Use arrow keys or Esc</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
