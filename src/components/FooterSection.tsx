import React, { useState } from 'react';
import { Github, Globe, Instagram, Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO, PROJECTS } from '../data/portfolio';

const WORDMARK_LETTERS = ['a', 'b', 'd', 'u', 'l', 'l', 'a', 'h'] as const;

export function FooterSection() {
  const [activeTapIndex, setActiveTapIndex] = useState<number | null>(null);
  const flagshipProjects = PROJECTS.filter((project) => project.featured);

  const handleTapLetter = (index: number) => {
    setActiveTapIndex(index);
    setTimeout(() => {
      setActiveTapIndex((prev) => (prev === index ? null : prev));
    }, 420);
  };

  return (
    <footer className="bg-[#080808] border-t border-white/[0.08] pt-16 pb-10 sm:pt-20 overflow-x-clip">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Top Row: Clean Minimal Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Brand + Short Bio */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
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
                      className="hover:text-white transition-colors duration-150 ease-out whitespace-nowrap"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#about"
                    className="hover:text-white transition-colors duration-150 ease-out whitespace-nowrap"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#contact-form"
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
                      href={project.primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors duration-150 ease-out whitespace-nowrap"
                    >
                      {project.title.split(' — ')[0]}
                    </a>
                  </li>
                ))}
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

        {/* Giant Oversized Interactive Wordmark */}
        <div className="mt-14 sm:mt-20 pt-10 pb-4 sm:pb-6 overflow-visible">
          <div
            role="heading"
            aria-level={2}
            aria-label="abdullah"
            data-testid="footer-wordmark"
            className="flex items-baseline justify-center w-full text-[clamp(2.25rem,12.5vw,5.5rem)] font-display font-extrabold tracking-[-0.045em] leading-[0.86] text-white select-none sm:text-[clamp(3.5rem,14.5vw,13.25rem)]"
          >
            {WORDMARK_LETTERS.map((letter, index) => (
              <span
                key={`${letter}-${index}`}
                data-letter={letter}
                onClick={() => handleTapLetter(index)}
                className={`footer-wordmark-letter ${
                  activeTapIndex === index ? 'is-jumped' : ''
                }`.trim()}
              >
                {letter}
              </span>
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

          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-1.5 text-[#A3A3A3] hover:text-white transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-md"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-1.5 text-[#A3A3A3] hover:text-white transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-md"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.aboutMeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="About.me"
              className="p-1.5 text-[#A3A3A3] hover:text-white transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-md"
            >
              <Globe className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="p-1.5 text-[#A3A3A3] hover:text-white transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-md"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Email"
              className="p-1.5 text-[#A3A3A3] hover:text-white transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-md"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
