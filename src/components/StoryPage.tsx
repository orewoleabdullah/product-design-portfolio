import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  ChevronDown,
  Sparkles,
  Users,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolio';
import {
  STORY_ACADEMIC_PARAGRAPHS,
  STORY_AI_PARAGRAPHS,
  STORY_BELIEFS,
  STORY_CHAPTERS,
  STORY_CLOSING_QUOTE,
  STORY_COMMUNITY_ITEMS,
  STORY_COMPETITIONS,
  STORY_DIRECTION_PARAGRAPHS,
  STORY_HEADING_PARAGRAPHS,
  STORY_INTRO_PARAGRAPHS,
  STORY_LEARNING_PARAGRAPHS,
  STORY_LEARNING_STACK,
  STORY_META,
  STORY_PROJECT_MILESTONES,
} from '../data/story';
import { computeActiveStoryChapter } from '../utils/portfolioLogic';
import { FooterSection } from './FooterSection';
import { EXPO_EASE, MagneticWrapper, VIEWPORT_ONCE } from './MotionPrimitives';

interface StoryPageProps {
  onBackHome: (sectionId?: string) => void;
  onOpenArchive: () => void;
  onHireMe: () => void;
}

export function StoryPage({
  onBackHome,
  onOpenArchive,
  onHireMe,
}: StoryPageProps) {
  const [activeChapterId, setActiveChapterId] = useState<string>(
    STORY_CHAPTERS[0].id
  );
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    let rafId = 0;

    const updateActiveChapter = () => {
      rafId = 0;
      const offsets = STORY_CHAPTERS.map((chapter) => {
        const el = document.getElementById(chapter.id);
        return {
          id: chapter.id,
          top: el ? el.getBoundingClientRect().top : 99999,
        };
      });
      const nextId = computeActiveStoryChapter(offsets, 160);
      if (nextId) {
        setActiveChapterId((prev) => (prev === nextId ? prev : nextId));
      }
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateActiveChapter);
    };

    updateActiveChapter();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  const handleBackClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onBackHome();
  };

  const handleArchiveClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onOpenArchive();
  };

  const scrollToChapter = (chapterId: string) => {
    setMobileTocOpen(false);
    setActiveChapterId(chapterId);
    const el = document.getElementById(chapterId);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  const activeChapter =
    STORY_CHAPTERS.find((chapter) => chapter.id === activeChapterId) ??
    STORY_CHAPTERS[0];

  return (
    <div className="min-h-dvh flex flex-col bg-[#080808] overflow-x-clip">
      {/* Sticky Glassmorphic Story Navbar */}
      <motion.header
        initial={shouldReduceMotion ? false : { y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: EXPO_EASE }}
        className="sticky top-0 z-40 w-full bg-[#080808]/90 backdrop-blur-md border-b border-white/[0.08]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-8 md:px-12 h-16 md:h-20 flex items-center justify-between gap-2 sm:gap-3">
          <a
            href="/"
            data-testid="story-back-home"
            onClick={handleBackClick}
            className="inline-flex items-center gap-2 min-h-[44px] px-3 sm:px-4 py-2 rounded-full border border-white/[0.12] bg-white/[0.03] hover:border-[#FF5A1F]/60 text-xs sm:text-sm font-medium text-white transition-colors duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
          >
            <ArrowLeft
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FF5A1F]"
              aria-hidden="true"
            />
            <span className="hidden sm:inline">Back to Home</span>
            <span className="sm:hidden">Home</span>
          </a>

          <a
            href="/"
            onClick={handleBackClick}
            className="inline-flex items-center min-h-[44px] font-display text-lg sm:text-xl lg:text-2xl font-extrabold tracking-[-0.03em] text-white hover:text-[#FF5A1F] transition-colors duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-md px-1"
          >
            {PERSONAL_INFO.brand}
          </a>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <a
              href="/projects"
              data-testid="story-nav-projects"
              onClick={handleArchiveClick}
              className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-full border border-white/[0.12] bg-white/[0.02] hover:border-[#FF5A1F]/60 text-xs sm:text-sm font-medium text-[#D4D4D4] hover:text-white transition-colors duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
            >
              Projects
            </a>
            <MagneticWrapper>
              <button
                type="button"
                data-testid="story-hire-me"
                onClick={onHireMe}
                className="inline-flex items-center justify-center min-h-[44px] px-4 sm:px-5 py-2 rounded-full bg-[#FF5A1F] hover:bg-[#E04E18] text-xs sm:text-sm font-semibold text-white transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Hire Me
              </button>
            </MagneticWrapper>
          </div>
        </div>
      </motion.header>

      <main className="flex-1">
        <article className="relative bg-[#080808] pt-12 pb-20 sm:pt-16 sm:pb-24 md:pt-20 md:pb-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12">
            {/* Hero Header Block */}
            <motion.header
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EXPO_EASE }}
              className="max-w-3xl pb-10 sm:pb-12 border-b border-white/[0.08]"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF5A1F] mb-3">
                {STORY_META.kicker}
              </p>
              <h1 className="font-display text-[clamp(2.1rem,5.5vw,3.6rem)] font-extrabold tracking-[-0.035em] leading-[1.06] text-balance">
                <span className="text-white">{STORY_META.headingWhite}</span>{' '}
                <span className="text-[#737373]">{STORY_META.headingMuted}</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#D4D4D4] leading-relaxed max-w-2xl">
                {STORY_META.subtitle}
              </p>
              <p className="mt-4 font-mono text-[11px] sm:text-xs uppercase tracking-[0.1em] text-[#737373]">
                {STORY_META.metaStrip}
              </p>
            </motion.header>

            {/* Mobile Collapsible Chapter Strip */}
            <div className="lg:hidden mt-8">
              <div className="rounded-2xl border border-white/[0.1] bg-[#0D0D0D] overflow-hidden">
                <button
                  type="button"
                  aria-expanded={mobileTocOpen}
                  aria-controls="mobile-story-toc"
                  data-testid="mobile-story-toc-toggle"
                  onClick={() => setMobileTocOpen((prev) => !prev)}
                  className="w-full min-h-[48px] px-4 py-3 flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-medium text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF5A1F]"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-[#FF5A1F] shrink-0" />
                    <span className="text-[#737373] uppercase tracking-[0.12em] text-[10px] font-mono shrink-0">
                      Chapter
                    </span>
                    <span className="truncate text-white font-semibold">
                      {activeChapter.tocLabel}
                    </span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#A3A3A3] shrink-0 transition-transform duration-200 ${
                      mobileTocOpen ? 'rotate-180 text-[#FF5A1F]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {mobileTocOpen && (
                    <motion.nav
                      id="mobile-story-toc"
                      aria-label="Story chapters navigation"
                      initial={
                        shouldReduceMotion ? false : { height: 0, opacity: 0 }
                      }
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.22, ease: EXPO_EASE }}
                      className="border-t border-white/[0.08] px-3 py-2.5"
                    >
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                        {STORY_CHAPTERS.map((chapter) => {
                          const isActive = activeChapterId === chapter.id;
                          return (
                            <li key={chapter.id}>
                              <a
                                href={`#${chapter.id}`}
                                onClick={(event) => {
                                  event.preventDefault();
                                  scrollToChapter(chapter.id);
                                }}
                                className={`flex items-center gap-2.5 min-h-[42px] px-3 py-2 rounded-xl text-xs font-medium transition-colors duration-150 ${
                                  isActive
                                    ? 'bg-[#FF5A1F]/12 text-[#FF5A1F]'
                                    : 'text-[#A3A3A3] hover:text-white hover:bg-white/[0.03]'
                                }`}
                              >
                                <span
                                  aria-hidden="true"
                                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                    isActive ? 'bg-[#FF5A1F]' : 'bg-white/20'
                                  }`}
                                />
                                <span>{chapter.tocLabel}</span>
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    </motion.nav>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* 2-Column Editorial Reader Layout */}
            <div className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Left Sticky Table of Contents (Desktop) */}
              <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-28 self-start">
                <nav
                  aria-label="Story table of contents"
                  data-testid="desktop-story-toc"
                  className="rounded-[20px] border border-white/[0.1] bg-[#0D0D0D] p-5"
                >
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/[0.08]">
                    <BookOpen
                      className="w-3.5 h-3.5 text-[#FF5A1F]"
                      aria-hidden="true"
                    />
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A3A3A3]">
                      Chapters
                    </p>
                  </div>

                  <ul className="space-y-1">
                    {STORY_CHAPTERS.map((chapter) => {
                      const isActive = activeChapterId === chapter.id;
                      return (
                        <li key={chapter.id}>
                          <a
                            href={`#${chapter.id}`}
                            data-testid={`toc-link-${chapter.number}`}
                            data-active={isActive ? 'true' : 'false'}
                            onClick={(event) => {
                              event.preventDefault();
                              scrollToChapter(chapter.id);
                            }}
                            className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] ${
                              isActive
                                ? 'bg-white/[0.04] text-[#FF5A1F]'
                                : 'text-[#A3A3A3] hover:text-white hover:bg-white/[0.02]'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors duration-150 ${
                                isActive ? 'bg-[#FF5A1F]' : 'bg-white/20'
                              }`}
                            />
                            <span className="truncate">{chapter.tocLabel}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </aside>

              {/* Right Editorial Reading Column (68ch max measure, 1.75 line-height) */}
              <div className="lg:col-span-8 max-w-[68ch] space-y-16 sm:space-y-20">
                {/* Chapter 01 — Introduction */}
                <motion.section
                  id={STORY_CHAPTERS[0].id}
                  data-testid="story-chapter-01"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.5, ease: EXPO_EASE }}
                  className="scroll-mt-28"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#FF5A1F] mb-2">
                    Chapter 01
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-[-0.025em]">
                    {STORY_CHAPTERS[0].title}
                  </h2>
                  <div className="mt-5 space-y-5 text-base sm:text-[17px] leading-[1.75] text-[#D4D4D4]">
                    {STORY_INTRO_PARAGRAPHS.map((paragraph, index) => (
                      <p key={index} className={index === 0 ? 'text-white/95' : 'text-[#A3A3A3]'}>
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </motion.section>

                {/* Chapter 02 — My Academic Journey */}
                <motion.section
                  id={STORY_CHAPTERS[1].id}
                  data-testid="story-chapter-02"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.5, ease: EXPO_EASE }}
                  className="scroll-mt-28 pt-12 border-t border-white/[0.08]"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#FF5A1F] mb-2">
                    Chapter 02
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-[-0.025em]">
                    {STORY_CHAPTERS[1].title}
                  </h2>
                  <div className="mt-5 space-y-5 text-base sm:text-[17px] leading-[1.75] text-[#A3A3A3]">
                    {STORY_ACADEMIC_PARAGRAPHS.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                  <blockquote className="mt-6 rounded-r-2xl border-l-[3px] border-l-[#FF5A1F] bg-[#0D0D0D] border-y border-r border-white/[0.08] px-5 py-4 text-sm sm:text-base italic leading-[1.75] text-[#E5E5E5]">
                    B.Sc. Computer Science with Mathematics — pairing formal analytical rigor at OAU with independent software engineering practice.
                  </blockquote>
                </motion.section>

                {/* Chapter 03 — Discovering Technology and Finding My Direction */}
                <motion.section
                  id={STORY_CHAPTERS[2].id}
                  data-testid="story-chapter-03"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.5, ease: EXPO_EASE }}
                  className="scroll-mt-28 pt-12 border-t border-white/[0.08]"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#FF5A1F] mb-2">
                    Chapter 03
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-[-0.025em]">
                    {STORY_CHAPTERS[2].title}
                  </h2>
                  <div className="mt-5 space-y-5 text-base sm:text-[17px] leading-[1.75] text-[#A3A3A3]">
                    {STORY_DIRECTION_PARAGRAPHS.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </motion.section>

                {/* Chapter 04 — Learning by Building */}
                <motion.section
                  id={STORY_CHAPTERS[3].id}
                  data-testid="story-chapter-04"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.5, ease: EXPO_EASE }}
                  className="scroll-mt-28 pt-12 border-t border-white/[0.08]"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#FF5A1F] mb-2">
                    Chapter 04
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-[-0.025em]">
                    {STORY_CHAPTERS[3].title}
                  </h2>
                  <div className="mt-5 space-y-5 text-base sm:text-[17px] leading-[1.75] text-[#A3A3A3]">
                    {STORY_LEARNING_PARAGRAPHS.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {STORY_LEARNING_STACK.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-lg border border-white/[0.1] bg-[#0D0D0D] px-3 py-1.5 font-mono text-xs text-[#D4D4D4] whitespace-nowrap"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </motion.section>

                {/* Chapter 05 — The Projects That Tell My Story */}
                <motion.section
                  id={STORY_CHAPTERS[4].id}
                  data-testid="story-chapter-05"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.5, ease: EXPO_EASE }}
                  className="scroll-mt-28 pt-12 border-t border-white/[0.08]"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#FF5A1F] mb-2">
                    Chapter 05
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-[-0.025em]">
                    {STORY_CHAPTERS[4].title}
                  </h2>
                  <p className="mt-4 text-base sm:text-[17px] leading-[1.75] text-[#A3A3A3]">
                    Four milestone builds trace how design curiosity evolved into functional web, mobile, and full-stack software.
                  </p>

                  <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {STORY_PROJECT_MILESTONES.map((item) => (
                      <div
                        key={item.id}
                        data-testid={`story-milestone-${item.id}`}
                        className="rounded-2xl border border-white/[0.1] bg-[#0D0D0D] p-6 sm:p-7 h-full flex flex-col justify-start hover:border-[#FF5A1F]/40 transition-colors duration-150"
                      >
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#FF5A1F]">
                            {item.subtitle}
                          </p>
                          <h3 className="mt-1.5 font-display text-lg font-bold text-white leading-snug">
                            {item.title}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-[#A3A3A3]">
                            {item.summary}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {item.tools.map((tool) => (
                              <span
                                key={tool}
                                className="rounded-md border border-white/[0.08] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-[#A3A3A3]"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-auto pt-5">
                          <div className="pt-3 border-t border-white/[0.08]">
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#FF5A1F] transition-colors duration-150"
                            >
                              <span>{item.linkLabel}</span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-[#FF5A1F]" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.section>

                {/* Chapter 06 — Exploring Artificial Intelligence */}
                <motion.section
                  id={STORY_CHAPTERS[5].id}
                  data-testid="story-chapter-06"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.5, ease: EXPO_EASE }}
                  className="scroll-mt-28 pt-12 border-t border-white/[0.08]"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#FF5A1F] mb-2">
                    Chapter 06
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-[-0.025em]">
                    {STORY_CHAPTERS[5].title}
                  </h2>
                  <div className="mt-5 space-y-5 text-base sm:text-[17px] leading-[1.75] text-[#A3A3A3]">
                    {STORY_AI_PARAGRAPHS.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                  <div className="mt-6 rounded-2xl border border-white/[0.1] bg-[#0D0D0D] p-5 flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.12] flex items-center justify-center text-[#FF5A1F] shrink-0">
                      <Sparkles className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#FF5A1F]">
                        Federal Ministry of Education &amp; NESRI
                      </p>
                      <p className="mt-1 font-display text-base font-bold text-white">
                        DTA AI/ML Scholarship · Multi-Track AI &amp; ML Engineering Curriculum
                      </p>
                      <p className="mt-1 text-sm text-[#A3A3A3] leading-relaxed">
                        Completed certified tracks in <span className="text-white/90">AI-Powered Chatbots</span> and <span className="text-white/90">Computer Vision &amp; Image Processing</span>, actively studying <span className="text-white/90">Scalable ML on Big Data with Apache Spark</span>, alongside <span className="text-white/90">Python for Data Science, Deep Learning (TensorFlow, Keras, PyTorch), Cloud ML (AWS, Azure, Google Cloud), Model Serving, and MLOps</span>.
                      </p>
                    </div>
                  </div>
                </motion.section>

                {/* Chapter 07 — Beyond Technology: Competitions and Recognition */}
                <motion.section
                  id={STORY_CHAPTERS[6].id}
                  data-testid="story-chapter-07"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.5, ease: EXPO_EASE }}
                  className="scroll-mt-28 pt-12 border-t border-white/[0.08]"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#FF5A1F] mb-2">
                    Chapter 07
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-[-0.025em]">
                    {STORY_CHAPTERS[6].title}
                  </h2>
                  <div className="mt-6 space-y-4">
                    {STORY_COMPETITIONS.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-2xl border border-white/[0.1] bg-[#0D0D0D] p-5 sm:p-6 flex items-start gap-4"
                      >
                        <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.12] flex items-center justify-center text-[#FF5A1F] shrink-0">
                          <Award className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#FF5A1F]">
                            {item.badge}
                          </p>
                          <h3 className="mt-1 font-display text-lg font-bold text-white">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm sm:text-[15px] leading-[1.7] text-[#A3A3A3]">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.section>

                {/* Chapter 08 — Learning, Leadership and Community */}
                <motion.section
                  id={STORY_CHAPTERS[7].id}
                  data-testid="story-chapter-08"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.5, ease: EXPO_EASE }}
                  className="scroll-mt-28 pt-12 border-t border-white/[0.08]"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#FF5A1F] mb-2">
                    Chapter 08
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-[-0.025em]">
                    {STORY_CHAPTERS[7].title}
                  </h2>
                  <p className="mt-4 text-base sm:text-[17px] leading-[1.75] text-[#A3A3A3]">
                    Growth accelerates when learning is shared. Volunteering and collaborating across student developer and campus communities has shaped how I communicate, organize, and build alongside others.
                  </p>

                  <div className="mt-6 space-y-3.5">
                    {STORY_COMMUNITY_ITEMS.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-2xl border border-white/[0.1] bg-[#0D0D0D] p-5 flex items-start gap-3.5"
                      >
                        <div className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/[0.12] flex items-center justify-center text-[#FF5A1F] shrink-0">
                          <Users className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                            <h3 className="font-display text-base font-bold text-white">
                              {item.role}
                            </h3>
                            <span className="font-mono text-xs text-[#FF5A1F]">
                              · {item.organization}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#A3A3A3]">
                            {item.summary}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.section>

                {/* Chapter 09 — What I Believe In (6-Card 2x3 Bento Grid) */}
                <motion.section
                  id={STORY_CHAPTERS[8].id}
                  data-testid="story-chapter-09"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.5, ease: EXPO_EASE }}
                  className="scroll-mt-28 pt-12 border-t border-white/[0.08]"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#FF5A1F] mb-2">
                    Chapter 09
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-[-0.025em]">
                    {STORY_CHAPTERS[8].title}
                  </h2>

                  <div
                    data-testid="story-beliefs-grid"
                    className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
                  >
                    {STORY_BELIEFS.map((belief) => (
                      <div
                        key={belief.number}
                        className="rounded-2xl border border-white/[0.1] bg-[#0D0D0D] p-5 hover:border-[#FF5A1F]/40 transition-colors duration-150"
                      >
                        <p className="font-mono text-xs font-bold text-[#FF5A1F]">
                          {belief.number}
                        </p>
                        <h3 className="mt-2 font-display text-lg font-bold text-white">
                          {belief.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#A3A3A3]">
                          {belief.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.section>

                {/* Chapter 10 — The Direction I'm Heading & Closing Quote */}
                <motion.section
                  id={STORY_CHAPTERS[9].id}
                  data-testid="story-chapter-10"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.5, ease: EXPO_EASE }}
                  className="scroll-mt-28 pt-12 border-t border-white/[0.08]"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#FF5A1F] mb-2">
                    Chapter 10
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-[-0.025em]">
                    {STORY_CHAPTERS[9].title}
                  </h2>

                  <div className="mt-5 space-y-5 text-base sm:text-[17px] leading-[1.75] text-[#A3A3A3]">
                    {STORY_HEADING_PARAGRAPHS.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>

                  {/* Featured Closing Pull-Quote Card */}
                  <blockquote
                    data-testid="story-closing-quote"
                    className="mt-8 rounded-2xl border border-white/[0.1] border-l-[3px] border-l-[#FF5A1F] bg-[#0D0D0D] p-6 sm:p-8"
                  >
                    <p className="font-display text-lg sm:text-xl font-bold leading-relaxed text-white">
                      &ldquo;{STORY_CLOSING_QUOTE.quote}&rdquo;
                    </p>
                    <footer className="mt-4 font-mono text-xs text-[#FF5A1F]">
                      — {STORY_CLOSING_QUOTE.attribution}
                    </footer>
                  </blockquote>

                  {/* Bottom Editorial Navigation CTAs */}
                  <div className="mt-10 flex flex-wrap items-center gap-3.5">
                    <a
                      href="/projects"
                      data-testid="story-cta-projects"
                      onClick={handleArchiveClick}
                      className="group inline-flex items-center gap-2 min-h-[46px] px-6 py-3 rounded-full bg-[#FF5A1F] hover:bg-[#E04E18] text-sm font-semibold text-white transition-colors duration-150 ease-out whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span>Explore Project Gallery</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>

                    <a
                      href="/#connect"
                      data-testid="story-cta-connect"
                      onClick={(event) => {
                        event.preventDefault();
                        onBackHome('connect');
                      }}
                      className="inline-flex items-center justify-center min-h-[46px] px-6 py-3 rounded-full border border-white/[0.16] bg-white/[0.02] hover:border-[#FF5A1F] hover:bg-white/[0.05] text-sm font-semibold text-white transition-colors duration-150 ease-out whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
                    >
                      Get in Touch
                    </a>
                  </div>
                </motion.section>
              </div>
            </div>
          </div>
        </article>
      </main>

      <FooterSection
        onNavigate={(sectionId) => onBackHome(sectionId)}
        onOpenArchive={onOpenArchive}
      />
    </div>
  );
}
