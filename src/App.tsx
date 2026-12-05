import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ConnectSection } from './components/ConnectSection';
import { CursorDrawTrack } from './components/CursorDrawTrack';
import { CustomCursor } from './components/CustomCursor';
import { ExperienceSection } from './components/ExperienceSection';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { PhysicsPlaygroundSection } from './components/PhysicsPlaygroundSection';
import { ProcessSection } from './components/ProcessSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ToolTicker } from './components/ToolTicker';
import { NAV_LINKS } from './data/portfolio';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.1,
      duration: 1.1,
      smoothWheel: true,
      touchMultiplier: 1.5,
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

  useEffect(() => {
    const sectionIds = [
      ...NAV_LINKS.map((link) => link.id),
      'about',
      'contact-form',
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          const id = visible[0].target.id;
          if (id === 'contact-form') {
            setActiveSection('connect');
          } else if (id === 'about') {
            setActiveSection('home');
          } else {
            setActiveSection(id);
          }
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'contact-form') {
      setActiveSection('connect');
    } else if (sectionId === 'about') {
      setActiveSection('home');
    } else {
      setActiveSection(sectionId);
    }

    const targetEl = document.getElementById(sectionId);
    if (!targetEl) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetEl, {
        offset: -72,
        duration: 1.1,
      });
    } else {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleGoToStory = useCallback(() => {
    scrollToSection('about');
  }, [scrollToSection]);

  const handleFocusContactForm = useCallback(() => {
    scrollToSection('contact-form');
    setTimeout(() => {
      nameInputRef.current?.focus();
    }, 400);
  }, [scrollToSection]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh flex flex-col bg-[#080808] overflow-x-clip">
        <ScrollProgressBar />
        <CustomCursor />
        <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

        <main className="flex-1">
          <HeroSection onGetToKnowMe={handleGoToStory} />
          <AboutSection />
          <SkillsSection />
          <ToolTicker />
          <ProjectsSection />
          <CursorDrawTrack />
          <ProcessSection />
          <ExperienceSection />
          <ConnectSection nameInputRef={nameInputRef} />
          <PhysicsPlaygroundSection onSayHi={handleFocusContactForm} />
        </main>

        <FooterSection onNavigate={scrollToSection} />
      </div>
    </MotionConfig>
  );
}
