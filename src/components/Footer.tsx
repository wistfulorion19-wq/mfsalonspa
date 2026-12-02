import { Facebook } from 'lucide-react';
import { CONTACT_INFO, NAV_LINKS, PRICE_MENU, type ServiceCategoryId } from '../data/salonData';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (href: string) => void;
  onSelectCategory: (category: ServiceCategoryId) => void;
}

export function Footer({ onNavigate, onSelectCategory }: FooterProps) {
  return (
    <footer className="bg-[radial-gradient(circle_at_30%_0%,#6B344A_0%,#4A2333_52%,#371725_100%)] text-[#FDF5F7] border-t-2 border-[#D4A64A] shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#D4A64A]/35">
          <div className="md:col-span-4 space-y-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#home');
              }}
              className="inline-flex items-center gap-3.5"
            >
              <BrandMark className="w-12 h-12 shrink-0" />
              <span className="flex flex-col leading-none">
                <span className="font-script text-[28px] sm:text-[32px] font-semibold tracking-[0.01em] text-white leading-none">
                  Magic Fix
                </span>
                <span className="font-sans text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] uppercase text-[#F1D48A] leading-none mt-1.5">
                  Beauty Salon
                </span>
              </span>
            </a>
            <p className="font-sans text-[15px] font-normal leading-[1.75] text-[#FDF5F7]/78 max-w-[36ch]">
              A contemporary beauty studio dedicated to thoughtful nail care, hair styling, lash
              and brow treatments, and serene spa moments.
            </p>
            <div className="pt-1">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#contact');
                }}
                aria-label="Magic Fix Beauty Salon on Facebook"
                className="inline-flex items-center gap-2.5 font-sans text-[11px] tracking-[2.2px] uppercase text-[#F1D48A] hover:text-white transition-colors font-semibold"
              >
                <Facebook className="w-4 h-4 text-[#D4A64A]" strokeWidth={1.6} />
                <span>{CONTACT_INFO.facebook}</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h3 className="font-sans text-[11px] tracking-[2.5px] uppercase text-[#F1D48A] font-semibold">
              Navigation
            </h3>
            <ul className="space-y-2.5 font-sans text-[15px] font-normal leading-[1.65] text-[#FDF5F7]/82">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.href);
                    }}
                    className="hover:text-[#F1D48A] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h3 className="font-sans text-[11px] tracking-[2.5px] uppercase text-[#F1D48A] font-semibold">
              Service Categories
            </h3>
            <ul className="space-y-2.5 font-sans text-[15px] font-normal leading-[1.65] text-[#FDF5F7]/82">
              {PRICE_MENU.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className="hover:text-[#F1D48A] transition-colors text-left cursor-pointer"
                  >
                    {cat.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h3 className="font-sans text-[11px] tracking-[2.5px] uppercase text-[#F1D48A] font-semibold">
              Salon Information
            </h3>
            <div className="space-y-3 font-sans text-[15px] font-normal leading-[1.65] text-[#FDF5F7]/82">
              <p>{CONTACT_INFO.address}</p>
              <p>
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/[^\d+]/g, '') || '#'}`}
                  className="hover:text-[#F1D48A] transition-colors"
                >
                  {CONTACT_INFO.phone}
                </a>
              </p>
              <p>{CONTACT_INFO.hours}</p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[13px] font-normal text-[#FDF5F7]/70">
            © 2026 Magic Fix Beauty Salon. All Rights Reserved.
          </p>
          <p className="font-sans text-[11px] tracking-[2.4px] uppercase text-[#F1D48A] font-semibold">
            Beauty Is Yours. Make It Magic.
          </p>
        </div>
      </div>
    </footer>
  );
}
