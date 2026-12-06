import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { computeActiveProcessCardIndex } from '../utils/portfolioLogic';
import {
  EXPO_EASE,
  ScrubbedDivider,
  SectionHeadingReveal,
} from './MotionPrimitives';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Start with real problems',
    description:
      'Every project begins with a practical need—from student GPA tracking to campus fintech.',
  },
  {
    number: '02',
    title: 'Design systems first',
    description:
      'Structured typography, reusable Figma components, and clear user flows before writing a line of code.',
  },
  {
    number: '03',
    title: 'Ship working interfaces',
    description:
      'Translating prototypes into fast, responsive, accessible HTML, CSS, and JavaScript.',
  },
  {
    number: '04',
    title: 'Refine through feedback',
    description:
      'Iterating layouts, micro-interactions, and performance until every detail feels effortless.',
  },
];

interface ProcessCardProps {
  step: (typeof PROCESS_STEPS)[number];
  index: number;
  columnCount: 1 | 2 | 4;
  isScrollActive: boolean;
  registerRef: (el: HTMLElement | null) => void;
}

function ProcessCard({
  step,
  index,
  columnCount,
  isScrollActive,
  registerRef,
}: ProcessCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(cardRef, { once: true, amount: 0.25 });
  const isRevealed = Boolean(shouldReduceMotion) || isInView;

  const setRefs = (el: HTMLElement | null) => {
    cardRef.current = el;
    registerRef(el);
  };

  // Sequential 140ms stagger across horizontal rows on desktop/tablet; quick local reveal on stacked mobile
  const staggerIndex =
    columnCount === 4 ? index : columnCount === 2 ? index % 2 : 0;
  const cardDelay = columnCount === 1 ? 0 : staggerIndex * 0.08;
  const numberDelay = staggerIndex * 0.14 + 0.08;

  return (
    <motion.article
      ref={setRefs}
      data-cursor-hover
      data-testid={`process-card-${step.number}`}
      data-scroll-active={isScrollActive ? 'true' : 'false'}
      data-number-revealed={isRevealed ? 'true' : 'false'}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{
        duration: 0.55,
        delay: cardDelay,
        ease: EXPO_EASE,
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
      className="process-card flex h-full min-h-[260px] w-full flex-col justify-between rounded-[20px] border border-white/[0.1] bg-[#0D0D0D] p-6 sm:p-7 md:p-8"
    >
      <div>
        <motion.p
          data-testid={`process-number-${step.number}`}
          initial={
            shouldReduceMotion
              ? { color: '#FF5A1F', opacity: 1, y: 0, scale: 1 }
              : { color: '#262626', opacity: 0.35, y: 10, scale: 0.94 }
          }
          animate={
            isRevealed
              ? { color: '#FF5A1F', opacity: 1, y: 0, scale: 1 }
              : { color: '#262626', opacity: 0.35, y: 10, scale: 0.94 }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                  duration: 0.52,
                  delay: numberDelay,
                  ease: EXPO_EASE,
                }
          }
          className="process-number"
          aria-hidden="true"
        >
          <span className="process-number-nudge">{step.number}</span>
        </motion.p>
        <h3 className="mt-5 font-display text-lg font-bold leading-snug text-white">
          {step.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#A3A3A3]">
          {step.description}
        </p>
      </div>
      <p className="mt-7 border-t border-white/[0.08] pt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-[#737373]">
        Abdullah · {step.number}
      </p>
    </motion.article>
  );
}

export function ProcessSection() {
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeCardIndex, setActiveCardIndex] = useState<number | null>(null);
  const [columnCount, setColumnCount] = useState<1 | 2 | 4>(4);

  useEffect(() => {
    const syncColumns = () => {
      if (window.innerWidth >= 1280) {
        setColumnCount(4);
      } else if (window.innerWidth >= 640) {
        setColumnCount(2);
      } else {
        setColumnCount(1);
      }
    };

    syncColumns();
    window.addEventListener('resize', syncColumns, { passive: true });
    return () => window.removeEventListener('resize', syncColumns);
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateActiveCard = () => {
      rafId = 0;
      const geometries = PROCESS_STEPS.map((_, idx) => {
        const el = cardRefs.current[idx];
        if (!el) return { top: -9999, height: 0 };
        const rect = el.getBoundingClientRect();
        return { top: rect.top, height: rect.height };
      });
      const nextIndex = computeActiveProcessCardIndex(
        geometries,
        window.innerHeight
      );
      setActiveCardIndex((prev) => (prev === nextIndex ? prev : nextIndex));
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateActiveCard);
    };

    updateActiveCard();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  return (
    <section
      id="process"
      className="relative bg-[#080808] py-16 sm:py-20 md:py-28"
    >
      <ScrubbedDivider className="absolute top-0 inset-x-0" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-12 lg:px-20">
        <SectionHeadingReveal
          kicker="THE APPROACH"
          whiteText="How I build"
          mutedText="and design."
          copy="A clear path from the first question to the finished detail."
          className="mb-10 sm:mb-12 max-w-2xl"
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 md:gap-8 xl:grid-cols-4">
          {PROCESS_STEPS.map((step, index) => (
            <ProcessCard
              key={step.number}
              step={step}
              index={index}
              columnCount={columnCount}
              isScrollActive={activeCardIndex === index}
              registerRef={(el) => {
                cardRefs.current[index] = el;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
