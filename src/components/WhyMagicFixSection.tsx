import { Heart, Sparkles, Tag, Users } from 'lucide-react';
import { Reveal } from './Reveal';

const FEATURES = [
  {
    index: '01',
    title: 'A Variety of Beauty Services',
    description:
      'Complete care across nail artistry, haircuts and color, lash and brow treatments, and soothing spa sessions.',
    icon: Sparkles,
  },
  {
    index: '02',
    title: 'Affordable Beauty Treatments',
    description:
      'Clear, accessible salon pricing designed for regular self-care moments without unexpected surprises.',
    icon: Tag,
  },
  {
    index: '03',
    title: 'A Welcoming Salon Experience',
    description:
      'A calm, comfortable setting where you can slow down, unwind, and feel genuinely looked after.',
    icon: Heart,
  },
  {
    index: '04',
    title: 'Beauty Services for Men and Women',
    description:
      'Thoughtful grooming, hair styling, coloring, and spa care tailored to every guest who walks in.',
    icon: Users,
  },
] as const;

export function WhyMagicFixSection() {
  return (
    <section className="py-20 md:py-28 lg:py-32 bg-[radial-gradient(circle_at_50%_0%,#FAEBF0_0%,#F2DCE3_55%,#E9C6D2_100%)] border-t border-[#C9983A]/55">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal className="max-w-3xl mx-auto text-center space-y-6 mb-16 md:mb-20">
          <div className="flex items-center justify-center gap-4 font-sans text-[11px] sm:text-[12px] tracking-[2.5px] uppercase text-[#8E6315] font-semibold">
            <span className="inline-block w-10 h-[2px] bg-gradient-to-r from-[#E4B95E] to-[#9E7322]" aria-hidden="true" />
            <span>Why Magic Fix</span>
            <span className="inline-block w-10 h-[2px] bg-gradient-to-r from-[#9E7322] to-[#E4B95E]" aria-hidden="true" />
          </div>

          <h2 className="font-serif text-[clamp(2.35rem,4vw,3.75rem)] leading-[1.08] tracking-[-0.5px] md:tracking-[-1px] text-[#292426] font-medium text-balance">
            Feel Good. Look Beautiful. Be You.
          </h2>

          <p className="font-sans text-[clamp(0.9375rem,1.15vw,1.125rem)] font-normal leading-[1.78] text-[#292426]/78 max-w-[54ch] mx-auto">
            Beauty is not about changing who you are. It&apos;s about celebrating yourself,
            feeling confident, and enjoying the little things that make you feel special.
          </p>
        </Reveal>

        <div className="glossy-card grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-2 border-[#C9983A] divide-y sm:divide-y-0 sm:divide-x divide-[#C9983A]/45">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <Reveal key={feature.index} delay={idx * 0.06} className="p-8 flex flex-col justify-between gap-8">
                <div className="flex items-center justify-between">
                  <div className="glossy-gold-surface w-11 h-11 border border-[#C9983A] flex items-center justify-center text-[#5D3D08]">
                    <Icon className="w-5 h-5" strokeWidth={1.6} />
                  </div>
                  <span className="gold-foil-text font-serif italic text-xl font-semibold tabular-nums">
                    {feature.index}
                  </span>
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-sans text-[clamp(1.125rem,1.4vw,1.3125rem)] font-semibold leading-[1.3] tracking-[-0.01em] text-[#292426]">
                    {feature.title}
                  </h3>
                  <p className="font-sans text-[15px] font-normal text-[#292426]/68 leading-[1.75]">
                    {feature.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
