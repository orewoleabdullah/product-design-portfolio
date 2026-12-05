import React, { useEffect, useState } from 'react';
import { FileDown, Menu, X } from 'lucide-react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolio';
import { EXPO_EASE, MagneticWrapper, SPRING_UI } from './MotionPrimitives';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.header
      initial={shouldReduceMotion ? false : { y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: EXPO_EASE }}
      className="sticky top-0 z-40 w-full bg-[#080808]/90 backdrop-blur-md border-b border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-5 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-2 md:gap-3 lg:gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="font-display text-lg sm:text-xl lg:text-2xl font-extrabold tracking-[-0.03em] text-white hover:text-[#FF5A1F] transition-colors duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-md px-1"
        >
          {PERSONAL_INFO.brand}
        </a>

        {/* Zone 2: Center glassmorphic pill navigation (tablet/desktop) */}
        <LayoutGroup id="primary-nav">
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-0.5 lg:gap-1.5 px-1.5 lg:px-2.5 py-1.5 rounded-full glass-pill"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-2.5 lg:px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-medium transition-colors duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] ${
                    isActive
                      ? 'text-[#FF5A1F]'
                      : 'text-[#A3A3A3] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      data-testid="active-nav-pill"
                      transition={SPRING_UI}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-white/[0.08] border border-[#FF5A1F]/40"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>
        </LayoutGroup>

        {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <MagneticWrapper>
            <a
              href={PERSONAL_INFO.resumeUrl}
              download="Abdullah_Orewole_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 lg:px-4 lg:py-2 rounded-full border border-[#FF5A1F]/45 bg-transparent hover:border-[#FF5A1F] text-xs lg:text-sm font-medium text-white transition-colors duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
            >
              <FileDown className="w-3.5 h-3.5 lg:w-4 lg:h-4 shrink-0" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </MagneticWrapper>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/[0.12] bg-white/[0.03] text-white hover:border-[#FF5A1F]/50 transition-colors duration-150 ease-out shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EXPO_EASE }}
            className="md:hidden border-t border-white/[0.12] bg-[#080808]/95 backdrop-blur-xl px-4 py-4"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`block w-full px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-150 ease-out ${
                        isActive
                          ? 'text-[#FF5A1F] bg-white/[0.04]'
                          : 'text-[#A3A3A3] hover:text-white hover:bg-white/[0.03]'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
