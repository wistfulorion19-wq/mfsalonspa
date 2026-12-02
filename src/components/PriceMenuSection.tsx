import { PRICE_MENU, type PriceCategory, type ServiceCategoryId } from '../data/salonData';
import { ImageWithFallback } from './ImageWithFallback';
import { Reveal } from './Reveal';

interface PriceMenuSectionProps {
  selectedCategory: 'all' | ServiceCategoryId;
  onSelectCategory: (category: 'all' | ServiceCategoryId) => void;
}

function PriceCategoryBlock({ category }: { category: PriceCategory }) {
  return (
    <div className="glossy-card p-6 sm:p-8 border-2 border-[#C9983A]/75">
      <div className="flex items-center gap-5 pb-5 border-b-2 border-[#C9983A]">
        <div className="glossy-image-frame w-14 h-14 bg-[#F5E1E7] border-2 border-[#C9983A] shrink-0">
          <ImageWithFallback
            src={category.image}
            alt={category.imageAlt}
            className="w-full h-full object-cover"
            fallbackTitle={category.title}
          />
        </div>
        <div className="min-w-0">
          <h3 className="font-sans text-[15px] sm:text-[17px] leading-[1.3] text-[#292426] font-semibold tracking-[-0.01em]">
            {category.title}
          </h3>
          <p className="font-sans text-[14px] sm:text-[15px] font-normal leading-[1.6] text-[#713D50]/80 mt-0.5">
            {category.subtitle}
          </p>
        </div>
      </div>

      <ul className="divide-y divide-[#EAD0D7]/80">
        {category.items.map((item) => (
          <li
            key={`${category.id}-${item.name}`}
            className="py-4 flex items-baseline justify-between gap-4 group"
          >
            <span className="font-sans text-[14px] sm:text-[16px] font-normal leading-[1.6] text-[#292426]/90 group-hover:text-[#713D50] transition-colors">
              {item.name}
            </span>
            <span
              aria-hidden="true"
              className="hidden sm:block flex-1 border-b border-dotted border-[#C9983A]/70 mx-2"
            />
            <span className="gold-foil-text font-sans font-semibold text-[15px] sm:text-[16px] leading-[1.4] tabular-nums shrink-0">
              {item.price}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PriceMenuSection({
  selectedCategory,
  onSelectCategory,
}: PriceMenuSectionProps) {
  const nailCategory = PRICE_MENU.find((c) => c.id === 'nail-care')!;
  const hairCategory = PRICE_MENU.find((c) => c.id === 'hair-services')!;
  const lashesCategory = PRICE_MENU.find((c) => c.id === 'lashes-brows')!;
  const spaCategory = PRICE_MENU.find((c) => c.id === 'spa-massage')!;

  const activeSingleCategory =
    selectedCategory === 'all' ? null : PRICE_MENU.find((c) => c.id === selectedCategory);

  const filterTabs: Array<{ id: 'all' | ServiceCategoryId; label: string }> = [
    { id: 'all', label: 'All Services' },
    { id: 'nail-care', label: 'Nail Care' },
    { id: 'hair-services', label: 'Hair Services' },
    { id: 'lashes-brows', label: 'Lashes & Brows' },
    { id: 'spa-massage', label: 'Spa & Massage' },
  ];

  return (
    <section
      id="price-list"
      className="py-20 md:py-28 lg:py-32 bg-[radial-gradient(circle_at_80%_10%,#FFFFFF_0%,#FFF7FA_52%,#F9EBF0_100%)] border-t border-[#C9983A]/50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 md:mb-16">
          <div className="space-y-4 max-w-xl">
            <p className="font-sans text-[11px] sm:text-[12px] tracking-[2.5px] uppercase text-[#8E6315] font-semibold">
              Our Service Menu
            </p>
            <h2 className="font-serif text-[clamp(2.35rem,4vw,3.75rem)] leading-[1.08] tracking-[-0.5px] md:tracking-[-1px] text-[#292426] font-medium text-balance">
              Little Luxuries. Beautiful Prices.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter price menu by category"
            className="glossy-card flex flex-wrap items-center gap-1.5 p-1.5 border-2 border-[#C9983A]"
          >
            {filterTabs.map((tab) => {
              const isSelected = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => onSelectCategory(tab.id)}
                  className={`px-4 py-2 font-sans text-[13px] sm:text-[14px] font-semibold tracking-[0.3px] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9983A] ${
                    isSelected
                      ? 'glossy-btn-rose text-white border border-[#F1D48A]'
                      : 'text-[#713D50] hover:text-[#8E6315] border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {selectedCategory === 'all' ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
            <div className="space-y-10">
              <Reveal>
                <PriceCategoryBlock category={nailCategory} />
              </Reveal>
              <Reveal delay={0.05}>
                <PriceCategoryBlock category={lashesCategory} />
              </Reveal>
              <Reveal delay={0.1}>
                <PriceCategoryBlock category={spaCategory} />
              </Reveal>
            </div>

            <div>
              <Reveal delay={0.08}>
                <PriceCategoryBlock category={hairCategory} />
              </Reveal>
            </div>
          </div>
        ) : (
          activeSingleCategory && (
            <Reveal className="max-w-3xl">
              <PriceCategoryBlock category={activeSingleCategory} />
            </Reveal>
          )
        )}

        <Reveal className="glossy-gold-surface mt-14 px-6 py-4 border-2 border-[#C9983A] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-sans text-[15px] font-normal leading-[1.7] text-[#292426]/85 italic">
            Prices are based on our posted salon menu. Please contact us to confirm service details
            and availability.
          </p>
          <span className="font-sans text-[11px] sm:text-[12px] tracking-[2.5px] uppercase text-[#5D3D08] font-semibold whitespace-nowrap">
            Magic Fix Beauty Salon Menu
          </span>
        </Reveal>
      </div>
    </section>
  );
}
