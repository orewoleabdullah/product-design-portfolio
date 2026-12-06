import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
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
import { ProcessSection } from './components/ProcessSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ToolTicker } from './components/ToolTicker';
import { NAV_LINKS } from './data/portfolio';
import { type AppRoute, resolveAppRoute } from './utils/portfolioLogic';

const PhysicsPlaygroundSection = lazy(() =>
  import('./components/PhysicsPlaygroundSection').then((m) => ({
    default: m.PhysicsPlaygroundSection,
  }))
);

const ProjectsArchivePage = lazy(() =>
  import('./components/ProjectsArchivePage').then((m) => ({
    default: m.ProjectsArchivePage,
  }))
);

const StoryPage = lazy(() =>
  import('./components/StoryPage').then((m) => ({
    default: m.StoryPage,
  }))
);

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? resolveAppRoute(window.location.pathname) : '/'
  );
  const [activeSection, setActiveSection] = useState<string>('home');
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const pendingSectionRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePopState = () => {
      setRoute(resolveAppRoute(window.location.pathname));
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (route === '/projects') {
      document.title = 'Project Gallery & Archive — Abdullah Orewole | OrionDev';
    } else if (route === '/story') {
      document.title =
        'Beyond the Pixels and Code — The Story of Abdullah Orewole | OrionDev';
    } else {
      document.title = 'Abdullah Orewole — Product Designer & Frontend Developer';
    }
  }, [route]);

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

  useEffect(() => {
    if (route !== '/') return;

    if (pendingSectionRef.current) {
      const targetId = pendingSectionRef.current;
      pendingSectionRef.current = null;
      const timer = window.setTimeout(() => {
        scrollToSection(targetId);
        if (targetId === 'contact-form') {
          window.setTimeout(() => nameInputRef.current?.focus(), 420);
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [route, scrollToSection]);

  useEffect(() => {
    if (route !== '/') return;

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
  }, [route]);

  const scrollToTopImmediate = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleOpenArchive = useCallback(() => {
    if (typeof window !== 'undefined' && window.location.pathname !== '/projects') {
      window.history.pushState({}, '', '/projects');
    }
    setRoute('/projects');
    scrollToTopImmediate();
  }, [scrollToTopImmediate]);

  const handleOpenStory = useCallback(() => {
    if (typeof window !== 'undefined' && window.location.pathname !== '/story') {
      window.history.pushState({}, '', '/story');
    }
    setRoute('/story');
    scrollToTopImmediate();
  }, [scrollToTopImmediate]);

  const handleBackHome = useCallback(
    (sectionId?: string) => {
      if (sectionId) {
        pendingSectionRef.current = sectionId;
      }
      if (typeof window !== 'undefined' && window.location.pathname !== '/') {
        window.history.pushState({}, '', '/');
      }
      setRoute('/');
      if (!sectionId) {
        setActiveSection('home');
        scrollToTopImmediate();
      }
    },
    [scrollToTopImmediate]
  );

  const handleHireMeFromArchive = useCallback(() => {
    handleBackHome('contact-form');
  }, [handleBackHome]);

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
      <ScrollProgressBar />
      <CustomCursor />

      {route === '/projects' ? (
        <Suspense fallback={<div className="min-h-dvh bg-[#080808]" />}>
          <ProjectsArchivePage
            onBackHome={handleBackHome}
            onHireMe={handleHireMeFromArchive}
          />
        </Suspense>
      ) : route === '/story' ? (
        <Suspense fallback={<div className="min-h-dvh bg-[#080808]" />}>
          <StoryPage
            onBackHome={handleBackHome}
            onOpenArchive={handleOpenArchive}
            onHireMe={handleHireMeFromArchive}
          />
        </Suspense>
      ) : (
        <div className="min-h-dvh flex flex-col bg-[#080808] overflow-x-clip">
          <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

          <main className="flex-1">
            <HeroSection onGetToKnowMe={handleGoToStory} />
            <AboutSection onOpenStory={handleOpenStory} />
            <SkillsSection />
            <ToolTicker />
            <ProjectsSection onOpenArchive={handleOpenArchive} />
            <CursorDrawTrack />
            <ProcessSection />
            <ExperienceSection />
            <ConnectSection nameInputRef={nameInputRef} />
            <Suspense
              fallback={<div id="connect" className="min-h-[85dvh] bg-[#080808]" />}
            >
              <PhysicsPlaygroundSection onSayHi={handleFocusContactForm} />
            </Suspense>
          </main>

          <FooterSection
            onNavigate={scrollToSection}
            onOpenArchive={handleOpenArchive}
            onOpenStory={handleOpenStory}
          />
        </div>
      )}
    </MotionConfig>
  );
}
