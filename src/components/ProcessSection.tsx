import React from 'react';
import { Reveal } from './Reveal';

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
  return (
    <section
      id="process"
      className="border-t border-white/[0.08] bg-[#080808] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal variant="heading" className="mb-12 max-w-2xl">
          <p className="section-kicker mb-3">THE APPROACH</p>
          <h2 className="section-heading font-display text-3xl sm:text-4xl lg:text-5xl">
            <span>How I build</span>{' '}
            <span className="section-heading-muted">and design.</span>
          </h2>
          <p className="section-copy mt-4">
            A clear path from the first question to the finished detail.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {PROCESS_STEPS.map((step, index) => (
            <Reveal
              key={step.number}
              variant="skill"
              delayMs={index * 70}
              className="flex"
            >
              <article
                data-cursor-hover
                className="process-card flex min-h-[280px] w-full flex-col rounded-[20px] border border-white/[0.1] bg-[#0D0D0D] p-6 sm:p-7"
              >
                <p className="process-number" aria-hidden="true">
                  {step.number}
                </p>
                <h3 className="mt-5 font-display text-lg font-bold leading-snug text-white">
                  {step.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#A3A3A3]">
                  {step.description}
                </p>
                <p className="mt-7 border-t border-white/[0.08] pt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-[#737373]">
                  Abdullah · {step.number}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
