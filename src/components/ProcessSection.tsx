import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  EXPO_EASE,
  ScrubbedDivider,
  SectionHeadingReveal,
  VIEWPORT_ONCE,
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

export function ProcessSection() {
  const shouldReduceMotion = useReducedMotion();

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
          {PROCESS_STEPS.map((step, index) => {
            const cardDelay = index * 0.075;
            return (
              <motion.article
                key={step.number}
                data-cursor-hover
                data-testid={`process-card-${step.number}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.55,
                  delay: cardDelay,
                  ease: EXPO_EASE,
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                className="process-card flex h-full min-h-[260px] w-full flex-col justify-between rounded-[20px] border border-white/[0.1] bg-[#0D0D0D] p-6 sm:p-7 md:p-8 hover:border-[rgba(255,90,31,0.35)]"
              >
                <div>
                  <motion.p
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{
                      duration: 0.45,
                      delay: cardDelay + 0.12,
                      ease: EXPO_EASE,
                    }}
                    className="process-number"
                    aria-hidden="true"
                  >
                    {step.number}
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
          })}
        </div>
      </div>
    </section>
  );
}
