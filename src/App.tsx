import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MediaItem } from './data/mediaCatalog';
import { Navbar } from './components/Navbar';
import { ViewportRulers } from './components/ViewportRulers';
import { Section1SpiralHero } from './components/Section1SpiralHero';
import { Section2Viewfinder } from './components/Section2Viewfinder';
import { Section3PhysicsBubbles } from './components/Section3PhysicsBubbles';
import { Section4ScatterGallery } from './components/Section4ScatterGallery';
import { Section5Footer } from './components/Section5Footer';
import { LightboxModal } from './components/LightboxModal';
import { ContactModal } from './components/ContactModal';

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactDepartment, setContactDepartment] = useState('General');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleOpenContact = useCallback((department = 'General') => {
    setContactDepartment(department);
    setContactOpen(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white">
      <Navbar
        onNavigate={handleNavigate}
        onOpenContact={() => handleOpenContact('General')}
      />
      <ViewportRulers />

      <main>
        <Section1SpiralHero
          onSelectMedia={setSelectedMedia}
          onScrollToPortfolio={() => handleNavigate('portfolio')}
        />
        <Section2Viewfinder />
        <Section3PhysicsBubbles onSelectMedia={setSelectedMedia} />
        <Section4ScatterGallery onSelectMedia={setSelectedMedia} />
      </main>

      <Section5Footer onOpenContact={handleOpenContact} />

      <LightboxModal
        item={selectedMedia}
        onClose={() => setSelectedMedia(null)}
      />
      <ContactModal
        isOpen={contactOpen}
        initialDepartment={contactDepartment}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}

