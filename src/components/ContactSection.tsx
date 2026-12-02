import { Clock, ExternalLink, Facebook, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/salonData';
import { Reveal } from './Reveal';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="py-20 md:py-28 lg:py-32 bg-[radial-gradient(circle_at_12%_20%,#FFFFFF_0%,#FFF7FA_55%,#F9EBF0_100%)] border-t border-[#C9983A]/50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <Reveal className="lg:col-span-5 flex flex-col justify-between space-y-10">
            <div className="space-y-5">
              <p className="font-sans text-[11px] sm:text-[12px] tracking-[2.5px] uppercase text-[#8E6315] font-semibold">
                Come Say Hello
              </p>
              <h2 className="font-serif text-[clamp(2.35rem,4vw,3.75rem)] leading-[1.08] tracking-[-0.5px] md:tracking-[-1px] text-[#292426] font-medium text-balance">
                We&apos;d Love to See You.
              </h2>
              <p className="font-sans text-[clamp(0.9375rem,1.15vw,1.125rem)] font-normal leading-[1.78] text-[#292426]/78 max-w-[46ch]">
                Have questions about our services or want to know more about our prices? Get in
                touch with Magic Fix Beauty Salon.
              </p>
            </div>

            <dl className="glossy-card px-6 divide-y divide-[#C9983A]/30 border-2 border-[#C9983A]/70">
              <div className="py-5 flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#B5842B] shrink-0 mt-0.5" strokeWidth={1.6} />
                <div>
                  <dt className="font-sans text-[11px] tracking-[2.4px] uppercase text-[#8E6315] font-semibold">
                    Address
                  </dt>
                  <dd className="font-sans text-[15px] sm:text-base font-normal leading-[1.65] text-[#292426] mt-1">
                    {CONTACT_INFO.address}
                  </dd>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#B5842B] shrink-0 mt-0.5" strokeWidth={1.6} />
                <div>
                  <dt className="font-sans text-[11px] tracking-[2.4px] uppercase text-[#8E6315] font-semibold">
                    Phone
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`tel:${CONTACT_INFO.phone.replace(/[^\d+]/g, '') || '#'}`}
                      className="font-sans text-[15px] sm:text-base font-normal leading-[1.65] text-[#9B4967] hover:text-[#8E6315] underline underline-offset-4 decoration-[#C9983A] decoration-2 transition-colors"
                    >
                      {CONTACT_INFO.phone}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Facebook className="w-5 h-5 text-[#B5842B] shrink-0 mt-0.5" strokeWidth={1.6} />
                <div>
                  <dt className="font-sans text-[11px] tracking-[2.4px] uppercase text-[#8E6315] font-semibold">
                    Facebook
                  </dt>
                  <dd className="mt-1">
                    <a
                      href="#contact"
                      aria-label="Magic Fix Beauty Salon Facebook page link"
                      className="inline-flex items-center gap-1.5 font-sans text-[15px] sm:text-base font-normal leading-[1.65] text-[#9B4967] hover:text-[#8E6315] underline underline-offset-4 decoration-[#C9983A] decoration-2 transition-colors"
                    >
                      <span>{CONTACT_INFO.facebook}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#B5842B]" strokeWidth={1.75} />
                    </a>
                  </dd>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#B5842B] shrink-0 mt-0.5" strokeWidth={1.6} />
                <div>
                  <dt className="font-sans text-[11px] tracking-[2.4px] uppercase text-[#8E6315] font-semibold">
                    Business Hours
                  </dt>
                  <dd className="font-sans text-[15px] sm:text-base font-normal leading-[1.65] text-[#292426] mt-1">
                    {CONTACT_INFO.hours}
                  </dd>
                </div>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 flex">
            <div className="glossy-card w-full min-h-[440px] lg:min-h-full border-2 border-[#C9983A] p-4 sm:p-6 flex flex-col gap-4 relative overflow-hidden">
              <div className="flex items-center justify-between gap-4 border-b border-[#C9983A]/55 pb-3.5 px-2">
                <div>
                  <p className="font-sans text-[11px] tracking-[2.4px] uppercase text-[#8E6315] font-semibold">
                    Salon Location Map
                  </p>
                  <p className="font-sans text-[18px] sm:text-[20px] font-semibold leading-[1.3] text-[#292426] mt-0.5">
                    Magic Fix Beauty Salon
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-sans text-[11px] tracking-[2.2px] uppercase text-[#8E6315] font-semibold whitespace-nowrap">
                  <MapPin className="w-3.5 h-3.5 text-[#C9983A]" strokeWidth={1.75} />
                  <span>Google Maps</span>
                </span>
              </div>

              <div className="flex-1 min-h-[320px] sm:min-h-[380px] border border-[#C9983A]/70 bg-[#FDF5F7] overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
                <iframe
                  title="Magic Fix Beauty Salon Google Maps Location"
                  src={CONTACT_INFO.mapEmbedUrl}
                  className="w-full h-full min-h-[320px] sm:min-h-[380px] border-0 block"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>

              <div className="pt-2 border-t border-[#C9983A]/55 flex flex-wrap items-center justify-between gap-3 font-sans text-[13px] sm:text-[14px] font-normal leading-[1.6] text-[#292426]/75 px-2">
                <span>General inquiries welcome by phone or Facebook message</span>
                <span className="text-[#8E6315] font-semibold">{CONTACT_INFO.phone}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
