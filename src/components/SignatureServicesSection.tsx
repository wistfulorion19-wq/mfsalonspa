import { ArrowUpRight } from 'lucide-react';
import { SIGNATURE_SERVICES, type ServiceCategoryId } from '../data/salonData';
import { ImageWithFallback } from './ImageWithFallback';
import { Reveal } from './Reveal';

interface SignatureServicesSectionProps {
  onSelectCategory: (category: ServiceCategoryId) => void;
}

export function SignatureServicesSection({ onSelectCategory }: SignatureServicesSectionProps) {
  return (
    <section
      id="services"
      className="py-20 md:py-28 lg:py-32 bg-[radial-gradient(circle_at_15%_15%,#FFF7FA_0%,#F9EDF1_48%,#F3DCE4_100%)] border-t border-[#C9983A]/50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <div className="space-y-4 max-w-xl">
            <p className="font-sans text-[11px] sm:text-[12px] tracking-[2.5px] uppercase text-[#8E6315] font-semibold">
              What We Offer
            </p>
            <h2 className="font-serif text-[clamp(2.35rem,4vw,3.75rem)] leading-[1.08] tracking-[-0.5px] md:tracking-[-1px] text-[#292426] font-medium text-balance">
              Beauty, From Head to Toe.
            </h2>
          </div>
          <p className="font-sans text-[clamp(0.9375rem,1.15vw,1.0625rem)] font-normal text-[#292426]/75 max-w-[44ch] leading-[1.75]">
            Four focused beauty disciplines tailored for effortless grooming, luminous hair,
            defined features, and unhurried rest.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {SIGNATURE_SERVICES.map((service, idx) => {
            const isWide = idx === 0 || idx === 3;
            const colSpanClass = isWide ? 'md:col-span-7' : 'md:col-span-5';
            const aspectClass = isWide ? 'aspect-[16/10]' : 'aspect-[4/3] md:aspect-[4/4]';

            return (
              <Reveal key={service.id} delay={idx * 0.06} className={`${colSpanClass} flex`}>
                <article className="glossy-card group flex flex-col w-full border-2 border-[#C9983A]/75 transition-all duration-300 hover:border-[#9E7322] hover:-translate-y-1">
                  <div className={`glossy-image-frame w-full bg-[#F5E1E7] border-b border-[#C9983A]/50 ${aspectClass}`}>
                    <ImageWithFallback
                      src={service.image}
                      alt={service.imageAlt}
                      className={`w-full h-full object-cover ${
                        service.id === 'hair-services' ? 'object-top' : 'object-center'
                      } transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                      fallbackTitle={service.title}
                    />
                  </div>

                  <div className="flex flex-col flex-1 justify-between p-6 sm:p-8 space-y-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-4">
                        <span className="gold-foil-text font-serif italic text-xl font-semibold tabular-nums">
                          {service.index}.
                        </span>
                        <span className="h-[1.5px] flex-1 bg-gradient-to-r from-[#E4B95E] to-[#C9983A]/40" aria-hidden="true" />
                      </div>

                      <h3 className="font-sans text-[clamp(1.25rem,1.6vw,1.5rem)] leading-[1.3] tracking-[-0.015em] text-[#292426] font-semibold">
                        {service.title}
                      </h3>

                      <p className="font-sans text-[15px] sm:text-base font-normal text-[#292426]/78 leading-[1.75]">
                        {service.description}
                      </p>

                      <p className="font-sans text-[15px] font-normal text-[#292426]/60 leading-[1.7] pt-1">
                        {service.servicesList}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#C9983A]/35">
                      <button
                        type="button"
                        onClick={() => onSelectCategory(service.id)}
                        className="inline-flex items-center gap-2 font-sans text-[13px] sm:text-[14px] tracking-[0.3px] font-semibold text-[#8E6315] hover:text-[#9B4967] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9983A]"
                      >
                        <span className="border-b-2 border-[#C9983A] pb-0.5">View Services</span>
                        <ArrowUpRight
                          className="w-4 h-4 text-[#C9983A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.75}
                        />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
