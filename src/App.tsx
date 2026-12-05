import React, { useEffect, useRef, useState } from 'react';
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

  const handleFocusContactForm = () => {
    setActiveSection('connect');
    const contactEl = document.getElementById('contact-form');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setTimeout(() => {
      nameInputRef.current?.focus();
    }, 350);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#080808] overflow-x-clip">
        <ScrollProgressBar />
        <CustomCursor />
        <Navbar activeSection={activeSection} onNavigate={setActiveSection} />

        <main className="flex-1">
          <HeroSection onHireMe={handleFocusContactForm} />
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

        <FooterSection />
      </div>
    </MotionConfig>
  );
}
