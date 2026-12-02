import { useEffect, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SALON_IMAGES } from '../data/salonData';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroSectionProps {
  onNavigate: (href: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [scrollOffset, setScrollOffset] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const onScroll = () => {
      const y = Math.min(window.scrollY, 700);
      setScrollOffset(y * 0.06);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[88vh] pt-28 pb-16 md:pt-36 md:pb-24 lg:pt-40 lg:pb-28 overflow-hidden bg-[radial-gradient(circle_at_18%_20%,#FFFFFF_0%,#FDF5F7_48%,#F7E1E8_100%)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[48%] h-[84%] bg-gradient-to-br from-[#F6DDE5]/75 via-[#EAD0D7]/55 to-[#FBF1DA]/50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 w-[36rem] h-[36rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.85)_0%,rgba(241,212,138,0.22)_45%,transparent_72%)]"
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-8">
            <div className="flex items-center gap-4 font-sans text-[11px] sm:text-[12px] tracking-[2.5px] uppercase text-[#8E6315] font-semibold">
              <span className="inline-block w-10 h-[2px] bg-gradient-to-r from-[#E4B95E] to-[#9E7322]" aria-hidden="true" />
              <span>Magic Fix Beauty Salon</span>
            </div>

            <h1 className="font-serif text-[clamp(3rem,5.95vw,5.5rem)] leading-[0.98] tracking-[-0.028em] lg:tracking-[-2.4px] text-[#292426] font-medium text-balance">
              Beauty Is Yours.
              <span className="block italic font-medium text-[#9B4967] mt-1">Make It Magic.</span>
            </h1>

            <p className="font-sans text-[clamp(0.9375rem,1.15vw,1.125rem)] font-normal leading-[1.75] text-[#292426]/78 max-w-[48ch]">
              Discover your beauty, express your style, and enjoy a little moment of self-care at
              Magic Fix Beauty Salon.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.button
                  type="button"
                  onClick={() => onNavigate('#services')}
                  whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.025 }}
                  whileTap={shouldReduceMotion ? undefined : { y: 0, scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  className="group glossy-btn-rose inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-white border-2 border-[#E4B95E] font-sans text-[14px] font-semibold tracking-[0.3px] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9983A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDF5F7]"
                >
                  <span>Explore Our Services</span>
                  <ArrowDownRight
                    className="w-4 h-4 text-[#F9E7B2] transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    strokeWidth={1.75}
                  />
                </motion.button>
              </motion.div>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.button
                  type="button"
                  onClick={() => onNavigate('#price-list')}
                  whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.025 }}
                  whileTap={shouldReduceMotion ? undefined : { y: 0, scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  className="glossy-btn-gold inline-flex items-center justify-center px-7 py-3.5 text-[#5D3D08] border-2 border-[#C9983A] font-sans text-[14px] font-semibold tracking-[0.3px] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9983A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDF5F7]"
                >
                  View Price List
                </motion.button>
              </motion.div>
            </div>

            <div className="pt-8 border-t border-[#C9983A]/50 flex flex-wrap items-center gap-x-6 gap-y-2 font-sans text-[11px] sm:text-[12px] tracking-[2.2px] uppercase text-[#713D50]/90 font-semibold">
              <span>Nail Care</span>
              <span aria-hidden="true" className="text-[#C9983A] font-bold">
                ·
              </span>
              <span>Hair Styling</span>
              <span aria-hidden="true" className="text-[#C9983A] font-bold">
                ·
              </span>
              <span>Lashes &amp; Brows</span>
              <span aria-hidden="true" className="text-[#C9983A] font-bold">
                ·
              </span>
              <span>Spa &amp; Massage</span>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-5 -right-5 w-full h-full border-2 border-[#D4A64A] shadow-[0_0_24px_rgba(212,166,74,0.22)] pointer-events-none"
              />

              <div
                className="glossy-image-frame aspect-[4/5] w-full bg-[#F5E1E7] border-2 border-[#C9983A]/85"
                style={{ transform: `translate3d(0, ${scrollOffset}px, 0)` }}
              >
                <ImageWithFallback
                  src={SALON_IMAGES.heroInterior}
                  alt="Magic Fix Beauty Salon sunlit interior with arched mirrors and cream seating"
                  loading="eager"
                  className="w-full h-full object-cover"
                  fallbackTitle="Magic Fix Beauty Salon"
                />
              </div>

              <div className="glossy-card relative sm:absolute sm:-bottom-6 sm:-left-6 border-2 border-[#C9983A] px-6 py-5 max-w-xs mt-4 sm:mt-0">
                <p className="font-sans text-[11px] tracking-[2.4px] uppercase text-[#8E6315] font-semibold mb-1.5">
                  Thoughtful Care
                </p>
                <p className="font-serif text-[clamp(1.25rem,1.5vw,1.45rem)] font-medium text-[#292426] leading-[1.25]">
                  Calm interiors, attentive care, and honest salon pricing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
