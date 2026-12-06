import React, { useRef, useState } from 'react';
import { Github, Globe, Instagram, Linkedin, Mail } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { NAV_LINKS, PERSONAL_INFO, PROJECTS } from '../data/portfolio';
import { EXPO_EASE, ScrubbedDivider } from './MotionPrimitives';
import { WhatsAppIcon } from './SocialIcons';

const WORDMARK_LETTERS = ['a', 'b', 'd', 'u', 'l', 'l', 'a', 'h'] as const;

interface FooterSectionProps {
  onNavigate?: (sectionId: string) => void;
  onOpenArchive?: () => void;
  onOpenStory?: () => void;
}

export function FooterSection({
  onNavigate,
  onOpenArchive,
  onOpenStory,
}: FooterSectionProps) {
  const [activeTapIndex, setActiveTapIndex] = useState<number | null>(null);
  const wordmarkRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const isWordmarkInView = useInView(wordmarkRef, {
    once: true,
    amount: 0.35,
  });
  const flagshipProjects = PROJECTS.filter((project) => project.featured);

  const handleTapLetter = (index: number) => {
    setActiveTapIndex(index);
    setTimeout(() => {
      setActiveTapIndex((prev) => (prev === index ? null : prev));
    }, 420);
  };

  const handleInternalLink = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(sectionId);
  };

  return (
    <footer className="relative bg-[#080808] py-16 sm:py-20 overflow-x-clip">
      <ScrubbedDivider className="absolute top-0 inset-x-0" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-12 lg:px-20">
        {/* Top Row: Clean Minimal Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Brand + Short Bio */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              onClick={(e) => handleInternalLink(e, 'home')}
              className="inline-block font-display text-xl sm:text-2xl font-extrabold tracking-[-0.03em] text-white hover:text-[#FF5A1F] transition-colors duration-150 ease-out"
            >
              {PERSONAL_INFO.brand}
            </a>
            <p className="max-w-sm text-sm text-[#A3A3A3] leading-relaxed">
              Product Designer &amp; Frontend Developer crafting thoughtful digital products under{' '}
              <span className="text-white font-medium">
                {PERSONAL_INFO.studioName}
              </span>
              .
            </p>
            <p className="text-xs text-[#737373] tracking-wide">
              {PERSONAL_INFO.philosophyTagline}
            </p>
          </div>

          {/* Right Columns: Navigation, Selected Work, Connect */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#737373]">
                Navigation
              </p>
              <ul className="space-y-2.5 text-[#A3A3A3]">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={(e) => handleInternalLink(e, link.id)}
                      className="hover:text-white transition-colors duration-150 ease-out whitespace-nowrap"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#about"
                    onClick={(e) => handleInternalLink(e, 'about')}
                    className="hover:text-white transition-colors duration-150 ease-out whitespace-nowrap"
                  >
                    About
                  </a>
                </li>
                {onOpenStory && (
                  <li>
                    <a
                      href="/story"
                      onClick={(event) => {
                        event.preventDefault();
                        onOpenStory();
                      }}
                      className="text-[#FF5A1F] hover:text-white transition-colors duration-150 ease-out whitespace-nowrap"
                    >
                      Full Story →
                    </a>
                  </li>
                )}
                <li>
                  <a
                    href="#contact-form"
                    onClick={(e) => handleInternalLink(e, 'contact-form')}
                    className="hover:text-white transition-colors duration-150 ease-out whitespace-nowrap"
                  >
                    Send Message
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#737373]">
                Work
              </p>
              <ul className="space-y-2.5 text-[#A3A3A3]">
                {flagshipProjects.map((project) => (
                  <li key={project.id}>
                    <a
                      href={project.primaryUrl ?? '/projects'}
                      target={project.primaryUrl ? '_blank' : undefined}
                      rel={project.primaryUrl ? 'noopener noreferrer' : undefined}
                      className="hover:text-white transition-colors duration-150 ease-out whitespace-nowrap"
                    >
                      {project.title.split(' — ')[0]}
                    </a>
                  </li>
                ))}
                {onOpenArchive && (
                  <li>
                    <a
                      href="/projects"
                      onClick={(event) => {
                        event.preventDefault();
                        onOpenArchive();
                      }}
                      className="text-[#FF5A1F] hover:text-white transition-colors duration-150 ease-out whitespace-nowrap"
                    >
                      Full Gallery →
                    </a>
                  </li>
                )}
              </ul>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#737373]">
                Connect
              </p>
              <ul className="space-y-2.5 text-[#A3A3A3]">
                <li>
                  <a
                    href={PERSONAL_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors duration-150 ease-out whitespace-nowrap"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={PERSONAL_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors duration-150 ease-out whitespace-nowrap"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={PERSONAL_INFO.aboutMeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors duration-150 ease-out whitespace-nowrap"
                  >
                    About.me
                  </a>
                </li>
                <li>
                  <a
                    href={PERSONAL_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors duration-150 ease-out whitespace-nowrap"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={PERSONAL_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat with Abdullah on WhatsApp"
                    className="hover:text-white transition-colors duration-150 ease-out whitespace-nowrap"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="hover:text-white transition-colors duration-150 ease-out whitespace-nowrap"
                  >
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Giant Oversized Interactive Wordmark with One-Time Viewport Wave Ripple */}
        <div className="mt-14 sm:mt-20 pt-10 pb-4 sm:pb-6 overflow-visible">
          <div
            ref={wordmarkRef}
            role="heading"
            aria-level={2}
            aria-label="abdullah"
            data-testid="footer-wordmark"
            data-wave-triggered={isWordmarkInView ? 'true' : 'false'}
            className="flex items-baseline justify-center w-full text-[clamp(2.6rem,13.2vw,11.2rem)] font-display font-extrabold tracking-[-0.045em] leading-[0.86] text-white select-none"
          >
            {WORDMARK_LETTERS.map((letter, index) => (
              <motion.span
                key={`${letter}-${index}`}
                className="inline-block"
                animate={
                  isWordmarkInView && !shouldReduceMotion
                    ? { y: [0, -14, 0] }
                    : undefined
                }
                transition={{
                  duration: 0.52,
                  delay: index * 0.035,
                  ease: EXPO_EASE,
                }}
              >
                <span
                  data-letter={letter}
                  onClick={() => handleTapLetter(index)}
                  className={`footer-wordmark-letter ${
                    activeTapIndex === index ? 'is-jumped' : ''
                  }`.trim()}
                >
                  {letter}
                </span>
              </motion.span>
            ))}
          </div>
        </div>

        {/* Bottom Copyright, OrionDev Credit & Verified Social Icons */}
        <div className="mt-4 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A3A3A3]">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2.5 gap-y-1 text-center sm:text-left">
            <p>© 2026 Abdullah Orewole. All rights reserved.</p>
            <span aria-hidden="true" className="text-[#525252]">
              ·
            </span>
            <p className="text-[#737373]">
              <span className="text-[#A3A3A3] font-medium">
                {PERSONAL_INFO.studioName}
              </span>{' '}
              · {PERSONAL_INFO.philosophyTagline}
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center justify-center w-11 h-11 text-[#A3A3A3] hover:text-white transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-xl"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center justify-center w-11 h-11 text-[#A3A3A3] hover:text-white transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-xl"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.aboutMeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="About.me"
              className="inline-flex items-center justify-center w-11 h-11 text-[#A3A3A3] hover:text-white transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-xl"
            >
              <Globe className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="inline-flex items-center justify-center w-11 h-11 text-[#A3A3A3] hover:text-white border border-transparent hover:border-[#FF5A1F]/40 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-xl"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Abdullah on WhatsApp"
              title="WhatsApp"
              data-testid="footer-whatsapp-link"
              className="inline-flex items-center justify-center w-11 h-11 text-[#A3A3A3] hover:text-white border border-transparent hover:border-[#FF5A1F]/40 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-xl"
            >
              <WhatsAppIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Email"
              title="Email"
              className="inline-flex items-center justify-center w-11 h-11 text-[#A3A3A3] hover:text-white border border-transparent hover:border-[#FF5A1F]/40 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-xl"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
