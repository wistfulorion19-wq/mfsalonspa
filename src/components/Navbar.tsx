import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/salonData';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  onNavigate: (href: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 28);

      const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));
      const scrollPosition = window.scrollY + 140;

      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const element = document.getElementById(sectionIds[i]);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(`#${sectionIds[i]}`);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileOpen]);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setIsMobileOpen(false);
    setActiveSection(href);
    onNavigate(href);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isScrolled || isMobileOpen
          ? 'bg-[#FDF5F7]/85 backdrop-blur-xl border-b border-[#C9983A]/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_10px_28px_-14px_rgba(113,61,80,0.22)]'
          : 'bg-gradient-to-b from-white/45 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9983A]"
        >
          <BrandMark className="w-10 h-10 md:w-11 md:h-11 shrink-0" />
          <span className="flex flex-col leading-none">
            <span className="font-script text-[24px] sm:text-[27px] font-semibold tracking-[0.01em] text-[#292426] leading-none">
              Magic Fix
            </span>
            <span className="font-sans text-[9.5px] sm:text-[10.5px] font-semibold tracking-[0.26em] uppercase text-[#9B4967] leading-none mt-1">
              Beauty Salon
            </span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 lg:gap-9">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`relative py-1 font-sans text-[14px] font-medium tracking-[0.3px] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9983A] ${
                  isActive ? 'text-[#8E6315]' : 'text-[#292426]/80 hover:text-[#8E6315]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-gradient-to-r from-[#E4B95E] via-[#C9983A] to-[#8E6315] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setIsMobileOpen((prev) => !prev)}
          aria-expanded={isMobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#292426] hover:text-[#9B4967] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B4967]"
        >
          {isMobileOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
        </button>
      </div>

      {isMobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden bg-[#FDF5F7] border-t border-[#C47C91]/20 px-6 py-6"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#C47C91]/15">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`py-3.5 font-sans text-[15px] font-medium tracking-[0.3px] transition-colors ${
                    isActive ? 'text-[#9B4967]' : 'text-[#292426]/80 hover:text-[#9B4967]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
