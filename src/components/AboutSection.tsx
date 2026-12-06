import React from 'react';
import { ArrowRight, Compass, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ABOUT_CONTENT, PERSONAL_INFO } from '../data/portfolio';
import {
  EXPO_EASE,
  ScrubbedDivider,
  SectionHeadingReveal,
  SPRING_UI,
  useResponsiveSlideOffset,
  VIEWPORT_ONCE,
} from './MotionPrimitives';

interface AboutSectionProps {
  onOpenStory?: () => void;
}

export function AboutSection({ onOpenStory }: AboutSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const slideOffset = useResponsiveSlideOffset(18, 12);

  return (
    <section
      id="about"
      aria-label="About and working philosophy"
      className="relative bg-[#080808] py-16 sm:py-20 md:py-28"
    >
      <ScrubbedDivider className="absolute top-0 inset-x-0" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 md:px-12 lg:px-20">
        <SectionHeadingReveal
          kicker={`ABOUT · ${PERSONAL_INFO.studioName.toUpperCase()}`}
          whiteText="Building with purpose"
          mutedText="and craft."
          copy={PERSONAL_INFO.philosophyTagline}
          className="max-w-2xl mb-10 sm:mb-12"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 md:gap-8">
          {/* Left Card: My Story */}
          <motion.article
            data-testid="about-story-card"
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, x: -slideOffset, y: 12 }
            }
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={SPRING_UI}
            className="glass-surface rounded-[20px] p-6 sm:p-7 md:p-8 h-full flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.12] flex items-center justify-center text-[#FF5A1F] shrink-0">
                  <Compass className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    {ABOUT_CONTENT.storyTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A3A3A3] mt-0.5">
                    Obafemi Awolowo University · {PERSONAL_INFO.studioName}
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm sm:text-[15px] text-[#A3A3A3] leading-relaxed">
                {ABOUT_CONTENT.storyParagraphs.map((paragraph, idx) => (
                  <p key={idx} className={idx === 0 ? 'text-white/90' : ''}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-6">
                <a
                  href="/story"
                  data-testid="read-full-story-cta"
                  onClick={(event) => {
                    if (!onOpenStory) return;
                    event.preventDefault();
                    onOpenStory();
                  }}
                  className="group inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-white/[0.16] bg-white/[0.02] hover:bg-[#FF5A1F] hover:border-[#FF5A1F] text-xs sm:text-sm font-semibold text-white transition-colors duration-150 ease-out whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
                >
                  <span>Read My Full Story</span>
                  <ArrowRight
                    className="w-4 h-4 text-[#FF5A1F] group-hover:text-white transition-all duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs text-[#737373]">
              <span className="font-mono-tabular uppercase tracking-[0.12em]">
                {PERSONAL_INFO.educationBadge}
              </span>
              <span className="text-[#FF5A1F] font-semibold">
                {PERSONAL_INFO.studioName}
              </span>
            </div>
          </motion.article>

          {/* Right Card: Working Philosophy & Currently Exploring */}
          <motion.article
            data-testid="about-philosophy-card"
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, x: slideOffset, y: 12 }
            }
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ ...SPRING_UI, delay: 0.08 }}
            className="glass-surface rounded-[20px] p-6 sm:p-7 md:p-8 h-full flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.12] flex items-center justify-center text-[#FF5A1F] shrink-0">
                  <Sparkles className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    {ABOUT_CONTENT.philosophyTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A3A3A3] mt-0.5">
                    Principles guiding how I learn and ship
                  </p>
                </div>
              </div>

              <ol className="space-y-2.5">
                {ABOUT_CONTENT.principles.map((principle) => (
                  <motion.li
                    key={principle.number}
                    whileHover={shouldReduceMotion ? undefined : { x: 2 }}
                    transition={{ duration: 0.16, ease: EXPO_EASE }}
                    className="rounded-xl border border-white/[0.06] bg-white/[0.015] px-4 py-3 flex items-baseline gap-3 transition-colors duration-150 hover:border-[#FF5A1F]/70"
                  >
                    <span className="font-mono-tabular text-xs sm:text-sm font-bold text-[#FF5A1F] shrink-0">
                      {principle.number}
                    </span>
                    <span className="text-sm sm:text-[15px] font-semibold text-white">
                      {principle.text}
                    </span>
                  </motion.li>
                ))}
              </ol>
            </div>

            <div className="mt-6 pt-5 border-t border-white/[0.08]">
              <p className="section-kicker mb-3">CURRENTLY EXPLORING</p>
              <ul
                data-testid="currently-exploring-pills"
                className="flex flex-wrap gap-2"
              >
                {ABOUT_CONTENT.currentlyExploring.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1.5 text-xs font-medium text-white/90 whitespace-nowrap transition-colors duration-150 hover:border-[#FF5A1F]/60"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
