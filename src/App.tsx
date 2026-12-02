import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PriceMenuSection } from './components/PriceMenuSection';
import { SignatureServicesSection } from './components/SignatureServicesSection';
import { WhyMagicFixSection } from './components/WhyMagicFixSection';
import type { ServiceCategoryId } from './data/salonData';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ServiceCategoryId>('all');

  const scrollToSection = useCallback((href: string) => {
    const id = href.replace(/^#/, '');
    const element = document.getElementById(id);
    if (!element) return;

    const headerOffset = 72;
    const top = element.getBoundingClientRect().top + window.scrollY - headerOffset;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  }, []);

  const handleSelectCategory = useCallback(
    (category: ServiceCategoryId) => {
      setSelectedCategory(category);
      scrollToSection('#price-list');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen bg-[#FDF5F7] text-[#292426] flex flex-col">
      <Navbar onNavigate={scrollToSection} />

      <main className="flex-1">
        <HeroSection onNavigate={scrollToSection} />
        <AboutSection />
        <SignatureServicesSection onSelectCategory={handleSelectCategory} />
        <PriceMenuSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        <GallerySection />
        <WhyMagicFixSection />
        <ContactSection />
      </main>

      <Footer onNavigate={scrollToSection} onSelectCategory={handleSelectCategory} />
    </div>
  );
}
