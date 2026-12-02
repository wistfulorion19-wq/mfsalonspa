import { SALON_IMAGES } from '../data/salonData';
import { ImageWithFallback } from './ImageWithFallback';
import { Reveal } from './Reveal';

const HIGHLIGHTS = [
  {
    index: '01',
    title: 'Beauty & Self-Care',
    detail: 'Quiet moments dedicated to restoring your glow and everyday confidence.',
  },
  {
    index: '02',
    title: 'Hair & Nail Styling',
    detail: 'Tailored cuts, nourishing hair treatments, and polished manicure finishes.',
  },
  {
    index: '03',
    title: 'Relaxation & Wellness',
    detail: 'Soothing hand, foot, and full-body spa rituals in a welcoming space.',
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 md:py-28 lg:py-32 bg-[radial-gradient(circle_at_85%_20%,#FFFFFF_0%,#FFF7FA_55%,#FBEBF1_100%)] border-t border-[#C9983A]/50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative">
              <div className="glossy-image-frame aspect-[4/3] w-full bg-[#F5E1E7] border-2 border-[#C9983A]">
                <ImageWithFallback
                  src={SALON_IMAGES.brandRitual}
                  alt="Amber glass hair serums, mother-of-pearl comb, silk ribbon, and towels on travertine stone"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  fallbackTitle="The Magic Fix Experience"
                />
              </div>
              <div className="mt-4 flex items-center justify-between font-sans text-[11px] tracking-[2.2px] uppercase text-[#8E6315] font-semibold">
                <span>Editorial Care</span>
                <span>Curated Beauty Essentials</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6 order-1 lg:order-2 space-y-7">
            <div className="flex items-center gap-4 font-sans text-[11px] sm:text-[12px] tracking-[2.5px] uppercase text-[#8E6315] font-semibold">
              <span>The Magic Fix Experience</span>
              <span className="inline-block w-12 h-[2px] bg-gradient-to-r from-[#E4B95E] to-[#9E7322]" aria-hidden="true" />
            </div>

            <h2 className="font-serif text-[clamp(2.35rem,4vw,3.75rem)] leading-[1.08] tracking-[-0.5px] md:tracking-[-1px] text-[#292426] font-medium text-balance">
              Your Beauty Deserves a Little Magic.
            </h2>

            <p className="font-sans text-[clamp(0.9375rem,1.15vw,1.125rem)] font-normal leading-[1.78] text-[#292426]/78 max-w-[54ch]">
              At Magic Fix Beauty Salon, beauty is all about confidence, self-expression, and taking
              time for yourself. From beautiful nails and stylish hair transformations to relaxing
              spa treatments, discover beauty services designed to make you feel your best.
            </p>

            <div className="glossy-card px-6 divide-y divide-[#C9983A]/30 border-2 border-[#C9983A]/70">
              {HIGHLIGHTS.map((item) => (
                <div key={item.index} className="py-4 flex items-start gap-5">
                  <span className="gold-foil-text font-serif text-xl italic font-semibold tabular-nums shrink-0 pt-0.5">
                    {item.index}
                  </span>
                  <div>
                    <h3 className="font-sans text-[clamp(1.125rem,1.35vw,1.3125rem)] font-semibold leading-[1.3] tracking-[-0.01em] text-[#292426]">
                      {item.title}
                    </h3>
                    <p className="font-sans text-[15px] font-normal text-[#292426]/68 mt-1 leading-[1.7]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
