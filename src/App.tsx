import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AppDetailModal } from './components/AppDetailModal';
import { AppsSection } from './components/AppsSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar, type NavSection } from './components/Navbar';
import type { CosmicApp } from './types/app';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [selectedApp, setSelectedApp] = useState<CosmicApp | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    // Keep native hardware-composited momentum scrolling on touchscreens for zero-lag flicks
    if (prefersReduced || !isFinePointer) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Track active section cleanly for the floating pill navbar
  useEffect(() => {
    const appsEl = document.getElementById('apps');
    if (!appsEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setActiveSection(entry.isIntersecting ? 'apps' : 'home');
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: 0,
      }
    );

    observer.observe(appsEl);
    return () => observer.disconnect();
  }, []);

  // Pause smooth scrolling when detail modal is open
  useEffect(() => {
    if (selectedApp) {
      lenisRef.current?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      lenisRef.current?.start();
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedApp]);

  const scrollToSection = useCallback((section: NavSection) => {
    const targetId = section === 'home' ? '#home' : '#apps';
    const targetEl = document.querySelector<HTMLElement>(targetId);
    if (!targetEl) return;

    setActiveSection(section);

    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetEl, {
        offset: section === 'apps' ? -24 : 0,
        duration: 1.2,
      });
    } else {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-[#06223d]">
        <div aria-hidden="true" className="sky-backdrop" />
        <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

        <main>
          <Hero onGetStarted={() => scrollToSection('apps')} />
          <AppsSection onSelectApp={setSelectedApp} />
        </main>

        <Footer />

        <AppDetailModal app={selectedApp} onClose={() => setSelectedApp(null)} />
      </div>
    </MotionConfig>
  );
}

export default App;
